import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const apiToken = process.env.CLOUDFLARE_API_TOKEN;

if (!accountId || !apiToken) {
  throw new Error(
    'Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN before generating the hero image.',
  );
}

const model = '@cf/black-forest-labs/flux-1-schnell';
const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${model}`;
const outputPath = fileURLToPath(new URL('../public/images/trading-systems-hero.png', import.meta.url));

const response = await fetch(endpoint, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${apiToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    prompt:
      'Wide editorial illustration for an Indonesian engineering blog about algorithmic trading systems: abstract dark navy trading workstation, subtle candlestick chart and clean lines of code, restrained cyan and teal highlights, polished technical magazine art, no text, no logos, no people, landscape composition.',
  }),
});

if (!response.ok) {
  const details = (await response.text()).slice(0, 1000);
  throw new Error(`Cloudflare Workers AI request failed (${response.status}): ${details}`);
}

const contentType = response.headers.get('content-type') ?? '';
let image;

if (contentType.startsWith('image/')) {
  image = Buffer.from(await response.arrayBuffer());
} else {
  const payload = await response.json();
  const base64 = payload?.result?.image;
  if (typeof base64 !== 'string' || base64.length === 0) {
    throw new Error('Workers AI response did not contain result.image.');
  }
  image = Buffer.from(base64, 'base64');
}

if (image.length === 0) {
  throw new Error('Workers AI returned an empty image.');
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, image);
console.log(`Generated ${resolve(outputPath)}`);
