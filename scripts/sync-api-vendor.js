/**
 * Copies built @hoopcraft/shared into apps/api/vendor/shared
 * so Vercel CLI deploys (which only upload apps/api) can resolve the dependency.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sharedRoot = path.join(root, 'packages', 'shared');
const distDir = path.join(sharedRoot, 'dist');
const vendorDir = path.join(root, 'apps', 'api', 'vendor', 'shared');

function rimraf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

if (!fs.existsSync(distDir)) {
  console.error('packages/shared/dist missing — run: npm run build --prefix packages/shared');
  process.exit(1);
}

rimraf(vendorDir);
fs.mkdirSync(vendorDir, { recursive: true });

const pkg = JSON.parse(fs.readFileSync(path.join(sharedRoot, 'package.json'), 'utf8'));
const slimPkg = {
  name: pkg.name,
  version: pkg.version,
  private: true,
  main: 'dist/index.js',
  types: 'dist/index.d.ts',
  exports: {
    '.': {
      types: './dist/index.d.ts',
      default: './dist/index.js',
    },
  },
};
fs.writeFileSync(path.join(vendorDir, 'package.json'), JSON.stringify(slimPkg, null, 2) + '\n');
copyDir(distDir, path.join(vendorDir, 'dist'));

console.log(`Synced ${pkg.name}@${pkg.version} → apps/api/vendor/shared`);
