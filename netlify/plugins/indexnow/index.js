// After a production deploy is live, tell IndexNow (Bing, Yandex, Seznam, Naver; Bing feeds
// ChatGPT search and Copilot) which pages exist, so changes get recrawled sooner.
// The key is public on purpose: IndexNow checks that https://michiana.dev/<key>.txt holds it.
// Never fails the build or the deploy: any problem is logged and skipped.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const KEY = 'b85a206fb7dee3b6e2c0beabbf1f0412';
const HOST = 'michiana.dev';

export const onSuccess = async ({ constants, utils }) => {
  if (process.env.CONTEXT !== 'production') {
    console.log('IndexNow: skipped (not a production deploy).');
    return;
  }
  try {
    const xml = readFileSync(join(constants.PUBLISH_DIR, 'sitemap-0.xml'), 'utf8');
    const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(10000),
    });
    console.log(`IndexNow: sent ${urlList.length} URLs, HTTP ${res.status}.`);
    utils.status.show({ title: 'IndexNow', summary: `Sent ${urlList.length} URLs (HTTP ${res.status}).` });
  } catch (err) {
    console.log(`IndexNow: skipped after an error: ${err.message}`);
  }
};
