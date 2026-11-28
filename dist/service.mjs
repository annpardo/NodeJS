import { type } from 'arktype';
import { compute } from '@prisma/composer-prisma-cloud';
import nodeBuild from '@prisma/composer/node';
import { field, secretString } from '@prisma/composer/arktype';

// The values the runner needs from the platform. The tokens are secrets; the
// plain values arrive as platform variables, so their fields are wrapped with
// field() and read back as their inner type by service.input().
const input = type({
  argoDomain: field(type('string')),
  argoToken: secretString(),
  botToken: secretString(),
  chatId: field(type('string')),
});

const service = compute({
  name: 'web',
  deps: {},
  input,
  build: nodeBuild({
    module: import.meta.url,
    dir: './dist',
    entry: './server.mjs',
    dependencies: 'external',
  }),
});

export default service;
