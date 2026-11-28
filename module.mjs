import { appRoot } from '@prisma/composer';
import { variable } from '@prisma/composer-prisma-cloud';
import service from './service.mjs';

export default appRoot('nodejs', ({ provision }) => {
  const argoToken = provision(variable.secret({ name: 'ARGO_TOKEN' })); // Token for the fixed Cloudflare tunnel.
  const argoDomain = provision(variable({ name: 'ARGO_DOMAIN' })); // Domain the fixed Cloudflare tunnel serves.
  const botToken = provision(variable.secret({ name: 'BOT_TOKEN' })); // Telegram bot token that pushes the generated node links.
  const chatId = provision(variable({ name: 'CHAT_ID' })); // Telegram chat id that receives the node links.
  provision(service, { input: { argoToken, argoDomain, botToken, chatId } });
});
