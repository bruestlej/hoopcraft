import { writeFileSync } from 'fs';
import { join } from 'path';
import { PLAYS } from '../src/catalog';

function esc(value: string): string {
  return value.replace(/'/g, "''");
}

function pgArray(values: string[]): string {
  return `ARRAY[${values.map((v) => `'${esc(v)}'`).join(', ')}]::text[]`;
}

const values = PLAYS.map((p) => {
  const frames = esc(JSON.stringify(p.frames));
  return `('${esc(p.id)}', '${esc(p.slug)}', ${p.index}, '${esc(p.name)}', ${pgArray(p.aliases)}, '${esc(p.category)}', '${esc(p.difficulty)}', '${esc(p.definition)}', ${pgArray(p.coachingTips)}, ${pgArray(p.tags)}, '${frames}'::jsonb)`;
});

const sql = `-- Seed HoopCraft plays (generated)
truncate table public.quiz_attempts restart identity cascade;
truncate table public.user_progress cascade;
truncate table public.plays cascade;

insert into public.plays (
  id, slug, index, name, aliases, category, difficulty, definition, coaching_tips, tags, frames
) values
${values.join(',\n')};
`;

writeFileSync(join(__dirname, '..', '..', '..', 'supabase', 'seed.sql'), sql);
console.log(`Wrote seed.sql with ${PLAYS.length} plays`);
