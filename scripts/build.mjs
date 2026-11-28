// The app ships as its source, so the build assembles the runtime files into
// dist/: the entry, the service declaration it imports, and the runner script
// it spawns. dist/ is the directory build the deploy copies verbatim.
import { cp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const file of ['server.mjs', 'service.mjs', 'start.sh']) {
  await cp(join(root, file), join(dist, file));
}
console.log('[build] copied server.mjs, service.mjs, start.sh -> dist/');
