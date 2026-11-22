/** Runs the shell and all remotes in parallel for local development. */
import { spawn } from 'node:child_process';

const APPS = [
  ['catalog', 4201],
  ['orders', 4202],
  ['analytics', 4203],
  ['shell', 4200],
];

const children = APPS.map(([name, port]) => {
  const child = spawn('npx', ['ng', 'serve', name, '--port', String(port)], {
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true,
  });
  const prefix = `[${name}] `;
  for (const stream of [child.stdout, child.stderr]) {
    stream.on('data', (chunk) =>
      String(chunk)
        .split(/\r?\n/)
        .filter(Boolean)
        .forEach((line) => console.log(prefix + line)),
    );
  }
  return child;
});

const stop = () => children.forEach((child) => child.kill());
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
console.log('Shell: http://localhost:4200  |  remotes on 4201 (catalog), 4202 (orders), 4203 (analytics)');
