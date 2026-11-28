// Compute entry: serves a status page on the service's port on every
// interface, and runs the original runner script (start.sh) with the
// values the service declares as input.
import http from 'node:http';
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import service from './service.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const input = service.input();

const childEnv = {
  ...process.env,
  ARGO_DOMAIN: input.argoDomain,
  ARGO_TOKEN: input.argoToken.expose(),
  BOT_TOKEN: input.botToken.expose(),
  CHAT_ID: input.chatId,
};

const runner = spawn('bash', [join(here, 'start.sh')], {
  env: childEnv,
  stdio: 'inherit',
});
runner.on('exit', (code, signal) => {
  console.log(`[runner] start.sh exited (code=${code} signal=${signal}); the service keeps answering on its port.`);
});

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('sing-box node runner is running\n');
});

server.listen(service.port(), '0.0.0.0', () => {
  console.log(`[runner] status server listening on 0.0.0.0:${service.port()}`);
});
