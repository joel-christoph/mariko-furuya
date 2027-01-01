// Writes the message that tells Bing and the other search engines of https://www.indexnow.org which pages have changed. The workflow sends it after the publication.
// It writes nothing if no page has changed. Google does not take part. It reads the sitemap.
import fs from 'fs';
const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
const S = read('settings.json'), before = read('before.json'), now = read('docs/pages.json');
const site = (process.env.SITE_URL || S.siteUrl).replace(/^http:/, 'https:').replace(/\/?$/, '/'), urlList = Object.keys(now).filter(u => now[u].split(' ')[0] !== String(before[u]).split(' ')[0]);
if (S.public && S.indexNowKey && urlList.length) process.stdout.write(JSON.stringify({ host: new URL(site).host, key: S.indexNowKey, keyLocation: `${site}${S.indexNowKey}.txt`, urlList }));
