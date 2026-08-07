/**
 * Connectivity smoke test — prints pass/fail only (no secrets).
 * Usage: node scripts/verify-supabase.js
 */
const fs = require('fs');
const { resolve } = require('path');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnvFile(resolve(__dirname, '../.env'));
loadEnvFile(resolve(__dirname, '../apps/mobile/.env'));

const results = [];

function pass(name, detail) {
  results.push({ ok: true, name, detail });
  console.log(`PASS  ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(name, detail) {
  results.push({ ok: false, name, detail });
  console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
}

function decodeJwtPayload(token) {
  const part = token.split('.')[1];
  if (!part) throw new Error('not a JWT');
  const json = Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
  return JSON.parse(json);
}

async function rest(path, key, init = {}) {
  const url = process.env.SUPABASE_URL;
  const res = await fetch(`${url}${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { res, body };
}

async function main() {
  const url = process.env.SUPABASE_URL || '';
  const anon = process.env.SUPABASE_ANON_KEY || '';
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const mobileUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
  const mobileAnon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

  console.log('\n=== Env ===');
  if (url.includes('wwcksqdcdkmtiojmqqym') && !url.includes('YOUR_PROJECT')) {
    pass('SUPABASE_URL', url);
  } else {
    fail('SUPABASE_URL', 'missing or placeholder');
  }

  if (mobileUrl === url) pass('Mobile URL matches root');
  else fail('Mobile URL matches root', `${mobileUrl} vs ${url}`);

  if (mobileAnon && mobileAnon === anon) pass('Mobile anon key matches root');
  else fail('Mobile anon key matches root');

  try {
    const anonClaims = decodeJwtPayload(anon);
    if (anonClaims.role === 'anon' && anonClaims.ref === 'wwcksqdcdkmtiojmqqym') {
      pass('Anon JWT claims', `role=${anonClaims.role}`);
    } else {
      fail('Anon JWT claims', JSON.stringify({ role: anonClaims.role, ref: anonClaims.ref }));
    }
  } catch (e) {
    fail('Anon JWT claims', e.message);
  }

  try {
    const svcClaims = decodeJwtPayload(service);
    if (svcClaims.role === 'service_role' && svcClaims.ref === 'wwcksqdcdkmtiojmqqym') {
      pass('Service role JWT claims', `role=${svcClaims.role}`);
    } else {
      fail('Service role JWT claims', JSON.stringify({ role: svcClaims.role, ref: svcClaims.ref }));
    }
  } catch (e) {
    fail('Service role JWT claims', e.message);
  }

  if (service.includes('REPLACE_WITH') || service.includes('your_service')) {
    fail('Service role key present', 'still a placeholder');
  } else if (service.length > 40) {
    pass('Service role key present');
  } else {
    fail('Service role key present', 'too short');
  }

  console.log('\n=== Database (anon) ===');
  {
    const { res, body } = await rest('/rest/v1/plays?select=id&limit=1', anon, {
      headers: { Prefer: 'count=exact' },
    });
    const range = res.headers.get('content-range');
    if (res.ok && range && range.includes('/108')) {
      pass('Anon can read plays', `content-range=${range}`);
    } else {
      fail('Anon can read plays', `${res.status} ${JSON.stringify(body)} range=${range}`);
    }
  }

  {
    const { res, body } = await rest('/rest/v1/profiles?select=id&limit=1', anon);
    // anon without auth should get empty / RLS deny, not 401 from bad key
    if (res.status === 200) {
      pass('Anon profiles RLS reachable', `rows=${Array.isArray(body) ? body.length : '?'}`);
    } else if (res.status === 401 || res.status === 403) {
      fail('Anon key rejected by API', `${res.status} ${JSON.stringify(body)}`);
    } else {
      fail('Anon profiles query', `${res.status} ${JSON.stringify(body)}`);
    }
  }

  console.log('\n=== Database (service_role) ===');
  {
    const { res, body } = await rest('/rest/v1/plays?select=id,name&limit=3', service, {
      headers: { Prefer: 'count=exact' },
    });
    const range = res.headers.get('content-range');
    if (res.ok && Array.isArray(body) && body.length > 0) {
      pass('Service role reads plays', `${body.length} sample rows, range=${range}`);
    } else {
      fail('Service role reads plays', `${res.status} ${JSON.stringify(body)}`);
    }
  }

  {
    const { res, body } = await rest('/rest/v1/user_progress?select=user_id&limit=1', service);
    if (res.ok) pass('Service role reads user_progress');
    else fail('Service role reads user_progress', `${res.status} ${JSON.stringify(body)}`);
  }

  {
    const { res, body } = await rest('/rest/v1/quiz_attempts?select=id&limit=1', service);
    if (res.ok) pass('Service role reads quiz_attempts');
    else fail('Service role reads quiz_attempts', `${res.status} ${JSON.stringify(body)}`);
  }

  console.log('\n=== Auth Admin ===');
  {
    const { res, body } = await rest('/auth/v1/admin/users?page=1&per_page=1', service);
    if (res.ok) {
      const count = body?.users?.length ?? 0;
      pass('Auth admin API', `listed ${count} user(s) on page 1`);
    } else {
      fail('Auth admin API', `${res.status} ${JSON.stringify(body)}`);
    }
  }

  console.log('\n=== Signup trigger (create + cleanup) ===');
  const testEmail = `hoopcraft.probe.${Date.now()}@example.com`;
  const testPassword = `Probe-${Date.now()}!aA1`;
  let userId = null;
  try {
    const create = await rest('/auth/v1/admin/users', service, {
      method: 'POST',
      body: JSON.stringify({
        email: testEmail,
        password: testPassword,
        email_confirm: true,
        user_metadata: { display_name: 'Probe User' },
      }),
    });
    if (!create.res.ok) {
      fail('Create test user', `${create.res.status} ${JSON.stringify(create.body)}`);
    } else {
      userId = create.body.id;
      pass('Create test user', userId);

      // brief wait for trigger
      await new Promise((r) => setTimeout(r, 500));
      const profile = await rest(`/rest/v1/profiles?id=eq.${userId}&select=id,display_name`, service);
      if (profile.res.ok && Array.isArray(profile.body) && profile.body[0]?.id === userId) {
        pass('Profile auto-created on signup', `display_name=${profile.body[0].display_name}`);
      } else {
        fail('Profile auto-created on signup', JSON.stringify(profile.body));
      }

      const progress = await rest('/rest/v1/user_progress', service, {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify({
          user_id: userId,
          play_id: 'play-001',
          mastery: 10,
          views: 1,
          quiz_correct: 1,
          quiz_attempts: 1,
        }),
      });
      if (progress.res.ok) pass('Service role can write user_progress');
      else fail('Service role can write user_progress', `${progress.res.status} ${JSON.stringify(progress.body)}`);
    }
  } finally {
    if (userId) {
      const del = await rest(`/auth/v1/admin/users/${userId}`, service, { method: 'DELETE' });
      if (del.res.ok || del.res.status === 200) pass('Cleanup test user');
      else fail('Cleanup test user', `${del.res.status} ${JSON.stringify(del.body)}`);
    }
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== Summary: ${results.length - failed.length}/${results.length} passed ===\n`);
  if (failed.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
