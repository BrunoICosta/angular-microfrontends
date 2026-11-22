/**
 * Builds the shell and every remote, then assembles one static site:
 *
 *   dist/site/                      shell
 *   dist/site/remotes/<name>/       each remote (remoteEntry.json + chunks)
 *   dist/site/federation.manifest.json
 *
 * The manifest points at base-prefixed remote entries, so pass the same --base-href the site is served from.
 * Usage: node scripts/build-all.mjs [--base-href /some/path/]
 */
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const REMOTES = ['catalog', 'orders', 'analytics'];

const flagIndex = process.argv.indexOf('--base-href');
const baseHref = flagIndex > -1 ? process.argv[flagIndex + 1] : '/';
const normalizedBase = baseHref.endsWith('/') ? baseHref : `${baseHref}/`;

const run = (project, extra = []) => {
  const result = spawnSync('npx', ['ng', 'build', project, ...extra], {
    stdio: 'inherit',
    shell: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

rmSync('dist', { recursive: true, force: true });

for (const remote of REMOTES) {
  run(remote, ['--base-href', `${normalizedBase}remotes/${remote}/`]);
}
run('shell', ['--base-href', normalizedBase]);

const site = join('dist', 'site');
cpSync(join('dist', 'shell', 'browser'), site, { recursive: true });

for (const remote of REMOTES) {
  const target = join(site, 'remotes', remote);
  mkdirSync(target, { recursive: true });
  cpSync(join('dist', remote, 'browser'), target, { recursive: true });
}

// Absolute (base-prefixed) paths: a relative URL would be resolved by the browser as a
// bare module specifier when native federation imports the remote's chunks.
const manifest = Object.fromEntries(
  REMOTES.map((r) => [r, `${normalizedBase}remotes/${r}/remoteEntry.json`]),
);
writeFileSync(join(site, 'federation.manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

// Single-page app fallback for static hosts that serve 404.html on unknown paths.
cpSync(join(site, 'index.html'), join(site, '404.html'));

console.log(`\nSite ready in dist/site (base ${normalizedBase})`);
