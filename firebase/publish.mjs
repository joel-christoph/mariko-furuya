/* Puts the finished site on Firebase Hosting, with Google's own interface and no other program.

     node firebase/publish.mjs docs             publishes the folder "docs"
     node firebase/publish.mjs docs --domain    also connects the domain and prints the records that it needs

   FIREBASE_KEY  the whole text of the file from Google ("Generate new private key")
   HOST          "firebase" when the domain leads here. Before that, this is a test copy, and search engines leave it out.
   DOMAIN        the domain, without www */
import fs from 'node:fs'; import path from 'node:path'; import https from 'node:https'; import { createHash, createSign } from 'node:crypto'; import { gzipSync } from 'node:zlib';

const TOKEN = 'https://oauth2.googleapis.com/token', API = 'https://firebasehosting.googleapis.com/v1beta1/';
const folder = process.argv[2] || 'docs', connect = process.argv.includes('--domain'), live = process.env.HOST === 'firebase', DOMAIN = process.env.DOMAIN || '';
const stop = text => { console.error(text); process.exit(1); }, wait = ms => new Promise(r => setTimeout(r, ms));

/* The key meets Google only. Its text never goes into the log, not even when it is broken. */
let key; try { key = JSON.parse(process.env.FIREBASE_KEY); } catch { key = null; }
if (key?.type !== 'service_account' || !key.private_key || !key.client_email || !/^[a-z0-9-]{4,40}$/.test(key.project_id || '')) stop('FIREBASE_KEY does not hold the whole text of the file from Google. Copy it again, from the first { to the last }.');
const project = key.project_id;

/* What the server sends with each file. The last rule that fits an address wins.
   Only https, no frame on other sites, no camera and no place. The microphone is for the recordings on Mariko's editing page.
   Pictures, fonts and recordings may stay in the browser for ten minutes. All the rest is asked for each time, so a change is visible at once.
   "s-maxage" is for Google's own servers near the visitor. They keep a file for an hour, and each publication empties them. */
const config = {
  headers: [
    { glob: '**', headers: {
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "frame-ancestors 'none'",
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Permissions-Policy': 'camera=(), geolocation=(), microphone=(self), payment=(), usb=(), display-capture=()',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, must-revalidate',
      ...(live ? {} : { 'X-Robots-Tag': 'noindex' })
    } },
    { glob: '/assets/@(fonts|pictures|media)/**', headers: { 'Cache-Control': 'public, max-age=600, s-maxage=3600, stale-while-revalidate=86400' } }
  ]
};
/* Files for other programs, which no visitor needs */
const INSIDE = ['.nojekyll', 'CNAME', 'render.json'];

/* ---------- Google ---------- */
let pass = '';
const ask = async (method, url, body, type = 'application/json') => {
  for (let n = 1; ; n++) {
    let r, trouble;
    try { r = await fetch(url, { method, redirect: 'error', signal: AbortSignal.timeout(60000), headers: { ...(pass ? { Authorization: `Bearer ${pass}` } : {}), ...(body === undefined ? {} : { 'Content-Type': type }) }, body: body === undefined || typeof body === 'string' || body instanceof Uint8Array ? body : JSON.stringify(body) }); }
    catch (e) { trouble = e.cause?.code || e.name; }
    if (r?.ok) return r.json().catch(() => ({}));
    /* A busy server gets more time. Everything else is an answer. */
    if (n < 5 && (!r || r.status === 429 || r.status >= 500)) { await r?.body?.cancel(); await wait(n * n * 1000); continue; }
    const why = r ? `${r.status} ${(await r.json().catch(() => ({}))).error?.message || ''}` : trouble;
    throw Object.assign(new Error(`${method} ${new URL(url).pathname}: ${why}`), { status: r?.status });
  }
};
const signIn = async () => {
  const part = x => Buffer.from(JSON.stringify(x)).toString('base64url'), now = Math.floor(Date.now() / 1000);
  const text = `${part({ alg: 'RS256', typ: 'JWT' })}.${part({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/firebase.hosting', aud: TOKEN, iat: now, exp: now + 1800 })}`;
  let signed; try { signed = createSign('RSA-SHA256').update(text).sign(key.private_key, 'base64url'); } catch { stop('The private key in FIREBASE_KEY is broken. Copy the file from Google again.'); }
  pass = (await ask('POST', TOKEN, new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${text}.${signed}` }).toString(), 'application/x-www-form-urlencoded')).access_token;
  if (!pass) throw new Error('Google gave no access.');
  if (process.env.GITHUB_ACTIONS) console.log(`::add-mask::${pass}`);
};

/* ---------- The files ---------- */
const all = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => { const f = path.join(dir, e.name); if (e.isDirectory()) return all(f); if (!e.isFile()) stop(`${f} is neither a file nor a folder.`); return [f]; });
const files = {}, packed = new Map();
for (const f of all(folder)) {
  const name = path.relative(folder, f).split(path.sep).join('/'); if (INSIDE.includes(name)) continue;
  /* Google knows each file by the mark of its packed form. */
  const z = gzipSync(fs.readFileSync(f), { level: 9 }), mark = createHash('sha256').update(z).digest('hex'); files[`/${name}`] = mark; packed.set(mark, z);
}
if (!files['/index.html'] || !files['/404.html']) stop(`The folder "${folder}" does not hold the site.`);

/* ---------- Publish ---------- */
const publish = async site => {
  /* Without this, Google keeps every version for ever, and the free space runs out. */
  const KEEP = '10', now = await ask('GET', `${API}sites/${site}/config`);
  if (now.maxVersions !== KEEP) await ask('PATCH', `${API}sites/${site}/config?updateMask=maxVersions`, { maxVersions: KEEP });
  const version = (await ask('POST', `${API}sites/${site}/versions`, { config })).name;
  if (!new RegExp(`/?sites/${site}/versions/[\\w-]+$`).test(version || '')) throw new Error('Google made no new version.');
  const id = version.split('/').pop(), here = `${API}sites/${site}/versions/${id}`, names = Object.keys(files), missing = new Set(); let upload = '';
  for (let i = 0; i < names.length; i += 1000) {
    const r = await ask('POST', `${here}:populateFiles`, { files: Object.fromEntries(names.slice(i, i + 1000).map(n => [n, files[n]])) });
    for (const mark of r.uploadRequiredHashes || []) missing.add(mark); upload = r.uploadUrl || upload;
  }
  /* Only files that Google does not have yet, eight at a time */
  const queue = [...missing]; if (queue.some(mark => !packed.has(mark))) throw new Error('Google asks for a file that the site does not have.');
  if (queue.length && !/^https:\/\/[a-z-]+\.googleapis\.com\/[\w/-]+$/.test(upload)) throw new Error('The address for the files is not one of Google.');
  const send = async () => { for (let mark; (mark = queue.pop());) await ask('POST', `${upload}/${mark}`, packed.get(mark), 'application/octet-stream'); };
  await Promise.all(Array.from({ length: 8 }, send));
  const done = await ask('PATCH', `${here}?update_mask=status`, { status: 'FINALIZED' }); if (done.status !== 'FINALIZED') throw new Error('The new version is not complete.');
  /* Up to here, visitors see the old version. Now all of them see the new one. */
  await ask('POST', `${API}sites/${site}/releases?versionName=sites/${site}/versions/${id}`, { message: (process.env.GITHUB_SHA || '').slice(0, 7) });
  console.log(`${names.length} files, ${missing.size} of them new`);
  console.log(live ? `Online: https://${DOMAIN}/` : `Test copy: https://${site}.web.app/`);
};

/* ---------- The domain ---------- */
/* Asks Google's server directly, whatever the records of the domain say: does it answer for this address, with a valid certificate? So the records can change without a gap. */
const probe = (name, ip) => new Promise(done => {
  const q = https.request({ host: ip, servername: name, path: '/edit/version.json', headers: { Host: name }, timeout: 15000 }, r => { const until = r.socket.getPeerCertificate().valid_to; r.resume(); done(`${r.statusCode}${r.headers.location ? ` to ${r.headers.location}` : ''}${r.headers['x-robots-tag'] ? ', hidden from search engines' : ''}, certificate until ${until}`); });
  q.on('timeout', () => q.destroy(new Error('no answer'))); q.on('error', e => done(`not yet (${e.code || e.message})`)); q.end();
});
const domain = async site => {
  if (!/^[a-z0-9-]+\.[a-z]{2,}$/.test(DOMAIN)) stop('DOMAIN is missing.');
  const at = `${API}projects/${project}/sites/${site}/customDomains`; let ip = '199.36.158.100';
  for (const [name, target] of [[DOMAIN, ''], [`www.${DOMAIN}`, DOMAIN]]) {
    const look = () => ask('GET', `${at}/${name}`).catch(e => { if (e.status === 404) return null; throw e; });
    let x = await look();
    if (!x) { await ask('POST', `${at}?customDomainId=${name}`, { certPreference: 'GROUPED', ...(target ? { redirectTarget: target } : {}) }); for (let n = 0; n < 20 && !x?.requiredDnsUpdates?.desired; n++) { await wait(3000); x = await look(); } }
    console.log(`\n${name}${target ? ` (leads to ${target})` : ''}: ${x?.hostState}, ${x?.ownershipState}, certificate ${x?.cert?.state || 'not yet'}`);
    const rows = [x?.requiredDnsUpdates, x?.cert?.verification?.dns].flatMap(u => [...(u?.desired || []), ...(u?.discovered || [])]).flatMap(s => s.records || []).filter(r => ['ADD', 'REMOVE'].includes(r.requiredAction)).map(r => `  ${r.requiredAction}  ${r.type}  ${r.domainName}  ${r.rdata}`);
    for (const row of new Set(rows)) console.log(row);
    for (const i of x?.issues || []) console.log(`  ${i.message}`);
    ip = (x?.requiredDnsUpdates?.desired || []).flatMap(s => s.records || []).find(r => r.type === 'A')?.rdata || ip; console.log(`  Google's server at ${ip} answers for ${name}: ${await probe(name, ip)}`);
  }
};

try {
  await signIn();
  const list = (await ask('GET', `${API}projects/${project}/sites?pageSize=50`)).sites || [];
  const own = list.find(s => s.type === 'DEFAULT_SITE') || list[0] || await ask('POST', `${API}projects/${project}/sites?siteId=${project}`, {}), site = (own.name || '').split('/').pop();
  if (!/^[a-z0-9-]{3,63}$/.test(site)) throw new Error('The project has no site yet. Open "Hosting" at https://console.firebase.google.com/ and click "Get started".');
  await publish(site); if (connect) await domain(site);
} catch (e) { stop(e.message); }
