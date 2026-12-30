// Makes the files that need a browser: the PDFs, the posters and the pictures for shared links.
// It renders only what has changed since the files in the repository were made, so most runs end at once.
// GitHub runs it after build.mjs. On a computer:  node render.mjs --keep   writes the new files into the repository. CHROME= names another browser.
import fs from 'fs'; import path from 'path'; import http from 'http'; import { spawn } from 'child_process'; import { createHash } from 'crypto';

const keep = process.argv.includes('--keep'), MARKS = 'handouts/marks.json', OUT = 'docs';
const marks = fs.existsSync(MARKS) ? JSON.parse(fs.readFileSync(MARKS, 'utf8')) : {}, jobs = JSON.parse(fs.readFileSync(`${OUT}/render.json`, 'utf8')); fs.rmSync(`${OUT}/render.json`);
const main = h => (h.match(/<main[\s\S]*<\/main>/) || [h])[0], mark = j => createHash('sha1').update(j.type === 'share' ? j.html : main(fs.readFileSync(`${OUT}/${j.page}index.html`, 'utf8'))).digest('hex').slice(0, 12);
const todo = jobs.map(j => ({ ...j, mark: mark(j) })).filter(j => marks[j.keep] !== j.mark || !fs.existsSync(j.keep));
if (!todo.length) { console.log('PDFs and pictures are up to date'); process.exit(); }

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
let html = '';
const server = http.createServer((q, a) => {
  let f = decodeURIComponent(q.url.split(/[?#]/)[0]); if (f === '/share') { a.writeHead(200, { 'content-type': types['.html'] }); return a.end(html); }
  if (f.endsWith('/')) f += 'index.html'; f = path.join(OUT, path.normalize(f)); if (!fs.existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); a.end(fs.readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${server.address().port}/`;

/* A browser without a window, steered through its own debugging connection */
const dir = fs.mkdtempSync('/tmp/render-'), chrome = spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${dir}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const address = await new Promise((ok, no) => { let s = ''; chrome.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); chrome.on('error', no); setTimeout(() => no(new Error(`The browser did not start. ${s.slice(-300)}`)), 30000); });
const ws = new WebSocket(address), waiting = new Map(), events = []; let id = 0, session;
await new Promise(r => { ws.onopen = r; });
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const w = waiting.get(d.id); waiting.delete(d.id); d.error ? w[1](new Error(d.error.message)) : w[0](d.result); } else events.filter(e => e.name === d.method).forEach(e => { events.splice(events.indexOf(e), 1); e.ok(d.params); }); };
const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params, ...(session ? { sessionId: session } : {}) })); });
const event = name => new Promise(ok => events.push({ name, ok }));
const { targetId } = await send('Target.createTarget', { url: 'about:blank' }); session = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
await send('Page.enable'); await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
const run = async f => { const r = await send('Runtime.evaluate', { expression: `(${f})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };
const ready = async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); })); await new Promise(r => setTimeout(r, 350)); };
/* As JPEG, a photo needs a fifth of the space in a PDF. */
const smaller = async () => { for (const i of document.images) { const c = document.createElement('canvas'), k = Math.min(1, 1536 / i.naturalWidth); c.width = i.naturalWidth * k; c.height = i.naturalHeight * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); i.src = c.toDataURL('image/jpeg', 0.88); await i.decode(); } };
/* A long heading gets a smaller size until it needs three lines at most. */
const fit = () => { const h = document.querySelector('h1'); let z = parseFloat(getComputedStyle(h).fontSize); const lines = () => Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)); while (z > 50 && (lines() > 3 || h.scrollWidth > h.clientWidth)) { z -= 2; h.style.setProperty('font-size', `${z}px`, 'important'); } };

for (const j of todo) {
  const share = j.type === 'share'; html = j.html;
  await send('Emulation.setDeviceMetricsOverride', { width: share ? 1200 : 1280, height: share ? 630 : 900, deviceScaleFactor: 1, mobile: false });
  const loaded = event('Page.loadEventFired'); await send('Page.navigate', { url: share ? `${base}share` : base + j.page }); await loaded; await run(ready); let data;
  if (share) { await run(fit); data = (await send('Page.captureScreenshot', { format: 'jpeg', quality: 86 })).data; }
  else { if (j.type === 'poster') await run(smaller); const mm = n => n / 25.4; data = (await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: j.type === 'poster', paperWidth: mm(210), paperHeight: mm(297), marginTop: mm(15), marginBottom: mm(12), marginLeft: mm(14), marginRight: mm(14) })).data; }
  fs.writeFileSync(`${OUT}/${j.file}`, Buffer.from(data, 'base64')); if (keep) { fs.writeFileSync(j.keep, Buffer.from(data, 'base64')); marks[j.keep] = j.mark; }
}
if (keep) fs.writeFileSync(MARKS, JSON.stringify(marks, null, 1) + '\n');
console.log(`${todo.length} files rendered: ${todo.map(j => j.file).join(', ')}`);
const gone = new Promise(r => chrome.on('exit', r)); await send('Browser.close').catch(() => {}); await Promise.race([gone, new Promise(r => setTimeout(r, 4000))]);
try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* a folder in /tmp */ }
process.exit();
