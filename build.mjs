// Builds the whole site into ./docs. Run: node build.mjs   (needs Node 20+, Python 3 with fonttools and brotli for the fonts)
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { execFileSync } from 'child_process';
import { make, UNLISTED, GOAL } from './src/templates.mjs'; import { sensei } from './src/sensei.mjs'; import { editor } from './src/edit.mjs';
import { phrase } from './src/phrase.mjs';
import { correct, prune, texts } from './src/edits.mjs'; import { share } from './src/share.mjs'; import { hanamaru } from './src/art.mjs';

const read = (f, empty) => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : empty;
const S = { hide: [], hero: {}, groups: [], testimonials: [], availability: {}, rules: {}, designer: {}, ...read('settings.json') };
S.payments = { ways: [], stripe: {}, ...S.payments };
// "Prices for 2027": the year follows the calendar. From December on, it is the next year.
S.pricesYear = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0);
// Mariko's page writes settings.json, and sometimes somebody changes it by hand. A value of the wrong form could break a page or become code in it, so the site leaves it out.
const fits = (ok, name) => { if (!ok) console.warn(`settings.json: "${name}" has the wrong form. The site leaves it out.`); return ok; };
if (S.contact.whatsapp && !fits(/^[\w.+@:/\s()-]{3,60}$/.test(S.contact.whatsapp), 'contact.whatsapp')) S.contact.whatsapp = '';
if (S.contact.formEndpoint && !fits(/^https:\/\/[\w.-]+(?:\/[\w.~-]+)*\/?$/.test(S.contact.formEndpoint), 'contact.formEndpoint')) S.contact.formEndpoint = '';
if (!fits(['github', 'cloudflare'].includes(S.host ??= 'github'), 'host')) S.host = 'github';
if (S.googleVerification && !fits(/^[\w-]+$/.test(S.googleVerification), 'googleVerification')) S.googleVerification = '';
if (S.designer.name && !fits(/^[^<>"&]+$/.test(S.designer.name) && /^https:\/\/[^\s<>"]+$/.test(S.designer.url), 'designer')) S.designer = {};
// A group whose first day is over leaves the site.
S.groups = S.groups.filter(g => fits(/^(?:zero|N[1-5])$/.test(g.level) && /^\d{4}-\d\d-\d\d$/.test(g.start) && /^\d\d?:\d\d$/.test(g.time), 'groups') && g.places > 0 && g.start >= new Date().toISOString().slice(0, 10));
// On GitHub, the address comes from the settings of GitHub Pages. After a change of the domain, the next build uses the new one.
if (process.env.SITE_URL) S.siteUrl = process.env.SITE_URL.replace(/^http:/, 'https:').replace(/\/?$/, '/');
if (!/^https?:\/\/[\w.:-]+\/(?:[\w.~-]+\/)*$/.test(S.siteUrl)) throw new Error('"siteUrl" in settings.json needs the form https://example.com/');
// Ways to pay that open from the payment page. A wrong address would lead a student's money elsewhere, so each has its fixed form, and a test link of Stripe stays out.
// card: one link for every price, made at Stripe with "Customers choose what to pay". The payment page adds the amount. stripe: a link of its own for one price, such as a monthly subscription.
const LIVE = /^https:\/\/buy\.stripe\.com\/(?!test_)\w{8,60}$/, FORMS = { card: LIVE, portal: /^https:\/\/billing\.stripe\.com\/p\/login\/(?!test_)\w{8,60}$/, paypal: /^[A-Za-z0-9]{1,20}$/, bizum: /^\+?[\d ]{9,18}$/ };
for (const [k, form] of Object.entries(FORMS)) if (S.payments[k] && !fits(form.test(S.payments[k]), `payments.${k}`)) S.payments[k] = '';
S.links = Object.fromEntries(Object.entries(S.payments.stripe).filter(([k, v]) => v && fits(k in S.prices && LIVE.test(v), `payments.stripe.${k}`)));
S.byCard = !!(S.payments.card || Object.keys(S.links).length);
const OUT = 'docs';
const only = process.env.LANGS?.split(',');
const CODES = ['es', 'ca', 'en', 'de', 'fr', 'nl', 'ja', 'it', 'pt', 'pl', 'ro', 'cs', 'hu', 'sv', 'da', 'nb', 'fi', 'el', 'uk', 'ru'].filter(c => fs.existsSync(`src/content/${c}.mjs`) && (!only || only.includes(c)));
const langs = [];
for (const c of CODES) langs.push((await import(`./src/content/${c}.mjs`)).default);
// What Mariko has changed on her editing page
const edits = read('edits.json', {});
for (const L of langs) { correct(L, edits[L.code]); prune(L, S.hide, GOAL); }

const money = (L, n) => {
  const x = Number.isInteger(n) ? n : n.toFixed(2).replace('.', ['en', 'ja'].includes(L.code) ? '.' : ',');
  return ({ nl: `€\u00A0${x}`, en: `€${x}`, ja: `${x}ユーロ` })[L.code] || `${x}\u00A0€`;
};
/* perLesson and refund: a lesson of the weekly plan counts as a quarter of the month, also when somebody withdraws in the first 14 days (Directive 2011/83/EU, Article 14(3)). */
const quarter = Math.round(S.prices.oneMonth * 25) / 100, values = { ...S.prices, perLesson: quarter, refund: Math.round((S.prices.oneMonth - quarter) * 100) / 100, year: S.pricesYear };
/* Two rules that Mariko decides on her editing page: the price of a fifth lesson for two people (a quarter of the month, or the price of a single lesson), and the days for a lesson that somebody cancels in time. Until then, the site does not mention them. */
const fifthTwo = { month: Math.round(S.prices.twoMonth * 25) / 100, single: S.prices.two }[S.rules.fifthLessonForTwo], RULES = L => ({ fifthTwo: fifthTwo ? money(L, fifthTwo) : '', makeUp: S.rules.makeUpDays || '' });
const rules = L => Object.fromEntries(Object.entries(RULES(L)).map(([k, x]) => [k, x && `${L.code === 'ja' ? '' : ' '}${L.terms[k].replace('{x}', x)}`]));
/* How students pay. The site writes only the names of the ways. Mariko's number, her PayPal address and her bank account go to a student in a message, because this repository is public.
   by: every way. byMessage: the ways without a button or a number of their own on the payment page. */
const payBy = L => {
  const P = S.payments, on = ['transfer', ...P.ways, ...['paypal', 'bizum'].filter(k => P[k]), ...(S.byCard ? ['card'] : [])];
  const join = keys => { const t = Object.keys(L.pay.by).filter(k => keys.includes(k)).map(k => L.pay.by[k]); return L.code === 'ja' ? t.join('、') : new Intl.ListFormat(L.tag || L.code, { type: 'disjunction' }).format(t); };
  return { by: join(on), byMessage: join(on.filter(k => k !== 'card' && !P[k])) };
};
const paid = Object.fromEntries(langs.map(L => [L.code, payBy(L)]));
const fill = (L, s) => s.replace(/\{(fifthTwo|makeUp)\}/g, (m, k) => rules(L)[k]).replace(/\{(by|byMessage)\}/g, (m, k) => paid[L.code][k]).replace(/\{(\w+)\}/g, (m, k) => ['firstLessonMinutes', 'year'].includes(k) ? values[k] : values[k] === undefined ? m : money(L, values[k]))
  .replace(/ ([:;?!»])/g, (m, c) => (L.code === 'fr' ? `\u00A0${c}` : m)).replace(/« /g, '«\u00A0');

const media = fs.existsSync('media') ? fs.readdirSync('media').filter(f => /\.(mp3|m4a|wav|mp4|webm)$/i.test(f)) : [];
const handouts = fs.existsSync('handouts') ? fs.readdirSync('handouts').filter(f => /^[a-z]{2}-[a-z]+\.pdf$/.test(f)) : [];
const sheets = fs.readdirSync('pictures').filter(f => f.startsWith('kana-'));
const { pages, doc, abs, site, siteData, poster, company, cardPage, rating } = make({ langs, S, fill, money, media, handouts, sheets, phrase });
fs.rmSync(OUT, { recursive: true, force: true });
/* Rules for the browser at the top of every page. It runs only scripts that come from this site or that the build has written into the page. A foreign script cannot run here, so it cannot read the key of the editing page or change what a student pays.
   GitHub Pages cannot send such rules with a page. A new outside service, such as a form service, needs its address in "to". */
const sum = s => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;
const FORM = S.contact.formEndpoint ? new URL(S.contact.formEndpoint).origin : '';
const to = ["'self'", 'https://api.github.com', S.booking.cal && 'https://api.cal.com', FORM, FORM === 'https://script.google.com' && 'https://script.googleusercontent.com'].filter(Boolean).join(' ');
const guard = html => {
  const inside = [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)].filter(m => !/type="application\//.test(m[1])).map(m => sum(m[2]));
  const handlers = [...html.replace(/<script[\s\S]*?<\/script>/g, m => m.slice(0, m.indexOf('>') + 1)).matchAll(/<[a-z][^>]*?\son[a-z]+="([^"]*)"/g)].map(m => sum(m[1]));
  const rules = `default-src 'self'; script-src ${["'self'", ...new Set(inside), ...(handlers.length ? ["'unsafe-hashes'", ...new Set(handlers)] : [])].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src ${to}; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'`;
  if (html.split('<meta charset="utf-8">').length !== 2) throw new Error('A page needs exactly one <meta charset="utf-8"> for the rules');
  return html.replace('<meta charset="utf-8">', m => `${m}<meta http-equiv="Content-Security-Policy" content="${rules}">`);
};
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), f.endsWith('.html') ? guard(s) : s); };
/* The Japanese pages: headings, buttons, questions, labels and the line at the top end a line only between two phrases. */
const phrased = (L, h) => L.code !== 'ja' ? h : h.replace(/<(h1|h2|h3|summary|legend|label)\b[^>]*>[\s\S]*?<\/\1>|<(a|button)\b[^>]*class="btn[^"]*"[^>]*>[\s\S]*?<\/\2>|<div class="wrap bar-in"><p>[\s\S]*?<\/p>/g, m => m.includes('<option') ? m : m.split(/(<[^>]+>)/).map(x => x[0] === '<' ? x : phrase(x)).join(''));
const fixFr = (L, h) => L.code === 'fr' ? h.replace(/(\S) ([:;?!»])(?=[\s<"&]|$)/g, '$1\u00A0$2').replace(/« /g, '«\u00A0') : h;

/* The day on which the text of a page changed for the last time. before.json is the list of the site that is online. */
const online = (() => { try { return JSON.parse(fs.readFileSync('before.json', 'utf8')); } catch { return {}; } })(), today = new Date().toISOString().slice(0, 10);
const words = html => createHash('sha1').update(html.replace(/<script[\s\S]*?<\/script>|<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>/g, '').replace(/^[\s\S]*?<title>/, '').replace(/<(?!meta name="description")[^>]*>/g, ' ').replace(/\s+/g, ' ')).digest('hex').slice(0, 10);
const mark = (u, html) => { const m = words(html), [was, day] = String(online[u] || '').split(' '); return `${m} ${was === m && day || today}`; };
const all = { ja: '', rest: '' }, list = [], marks = {};
for (const L of langs) for (const key of Object.keys(L.slugs)) {
  const slug = L.slugs[key], from = { up: slug ? '../../' : '../' };
  const html = phrased(L, fixFr(L, doc(L, key, from, pages[key](from, L), L[key])));
  write(`${L.code}/${slug ? slug + '/' : ''}index.html`, html);
  list.push([L, key]);
  if (S.searchLanguages.includes(L.code) && !UNLISTED.includes(key)) marks[abs(L, key)] = mark(abs(L, key), html);
  const text = html.replace(/<script(?! type="application\/json")[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<head>[\s\S]*?<\/head>/g, ' ');
  L.code === 'ja' ? all.ja += text : all.rest += text;
}

all.ja += '年月火水木金土日曜午前後時分';   // the calendar writes dates by itself
if (langs.some(L => L.gift)) { const html = cardPage(); write('card/index.html', html); all.ja += html; }
write('sensei/index.html', sensei({ langs, S, money }));
/* Mariko's editing page. Its lists hold every sentence of the site, so that a pressed sentence can be found. */
write('edit/index.html', editor({ langs, S, media }));
for (const L of langs) write(`edit/texts/${L.code}.json`, JSON.stringify({ values: Object.fromEntries([...Object.keys(values).map(k => [k, ['firstLessonMinutes', 'year'].includes(k) ? String(values[k]) : money(L, values[k])]), ...Object.entries(rules(L)), ...Object.entries(paid[L.code]), ...rating(L)]), texts: texts(L) }));
write('edit/version.json', JSON.stringify({ commit: process.env.GITHUB_SHA || '', time: Date.now() }));
fs.copyFileSync('service/form.gs', `${OUT}/edit/form.txt`);   // Mariko copies it from her editing page
if (fs.existsSync('key.json')) { fs.mkdirSync(`${OUT}/edit`, { recursive: true }); fs.copyFileSync('key.json', `${OUT}/edit/key.json`); }
for (const L of langs) if (L.poster) { const html = poster(L); write(`${L.code}/poster/index.html`, html); all.rest += html; }
const firms = langs.filter(L => L.companies && L.slugs.companies);
for (const L of firms) { const html = company(L); write(`${L.code}/company/index.html`, html); L.code === 'ja' ? all.ja += html : all.rest += html; }

// First page: sends each visitor to the version in the language of the browser. Without scripts it is a list.
const first = { up: '' };
const links = langs.map(L => `<li><a href="${L.code}/" lang="${L.code}" hreflang="${L.code}">${L.name}</a></li>`).join('');
write('index.html', `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mariko Furuya | 古屋まり子</title>
<meta name="description" content="Clases de japonés, Japanese lessons, Japanischunterricht, cours de japonais, Japanse les.">
${S.public ? '' : '<meta name="robots" content="noindex,nofollow">\n'}${S.googleVerification ? `<meta name="google-site-verification" content="${S.googleVerification}">\n` : ''}<link rel="canonical" href="${site}">${langs.filter(L => S.searchLanguages.includes(L.code)).map(L => `<link rel="alternate" hreflang="${L.code}" href="${abs(L, 'home')}">`).join('')}<link rel="alternate" hreflang="x-default" href="${site}">
<meta property="og:title" content="Mariko Furuya | 古屋まり子"><meta property="og:image" content="${site}assets/share-es.jpg"><meta property="og:url" content="${site}">
<link rel="icon" href="favicon.ico" sizes="32x32"><link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/site.css"><meta name="color-scheme" content="light dark">
<script type="application/ld+json">${siteData}</script>
<script>(function(){var h=${JSON.stringify(CODES)},w=navigator.languages||[navigator.language||'es'];try{var k=localStorage.getItem('lang');if(k)w=[k].concat(w)}catch(e){}for(var i=0;i<w.length;i++){var c=String(w[i]).slice(0,2).toLowerCase();if(c==='gl'||c==='eu')c='es';if(c==='no'||c==='nn')c='nb';if(c==='sk')c='cs';if(c==='be')c='ru';if(h.indexOf(c)>-1){location.replace(c+'/');return}}location.replace('en/')})()</script></head>
<body><div class="all"><main class="wrap" style="padding-block:12vh"><a class="brand">${hanamaru('', 11)}<span>Mariko Furuya <span lang="ja">古屋まり子</span></span></a><ul class="plain" style="margin-top:2em">${links}</ul>${S.designer.name ? `<p style="margin-top:2em">${langs[0].ui.designed.replace('{x}', `<a href="${S.designer.url}">${S.designer.name}</a>`)}</p>` : ''}</main></div></body></html>
`);

// Page not found. GitHub shows it at any depth, so its addresses start from the site address.
const base = new URL(site).pathname, L0 = langs[0];
write('404.html', doc(L0, 'missing', { up: base }, pages.missing({ up: base }, L0), { title: L0.notFound.title, desc: '' }));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`.replace('http://www.w3.org/2000/svg', 'http://www.sitemaps.org/schemas/sitemap/0.9') + list.filter(([L, key]) => S.searchLanguages.includes(L.code) && !UNLISTED.includes(key)).map(([L, key]) => `<url><loc>${abs(L, key)}</loc><lastmod>${marks[abs(L, key)].split(' ')[1]}</lastmod>${langs.filter(X => X.slugs[key] !== undefined && S.searchLanguages.includes(X.code)).map(X => `<xhtml:link rel="alternate" hreflang="${X.code}" href="${abs(X, key)}"/>`).join('')}</url>`).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\n${S.public ? `Sitemap: ${site}sitemap.xml\n` : ''}`);
write('.nojekyll', '');
// For notify.mjs: the key that proves the ownership, and for every page a mark that changes with its text and the day of the last change
if (S.public && S.indexNowKey) { write(`${S.indexNowKey}.txt`, S.indexNowKey); write('pages.json', JSON.stringify(marks)); }

// Files
let css = fs.readFileSync('src/assets/site.css', 'utf8');
const js = fs.readFileSync('src/assets/site.js', 'utf8').replace('/*RATES*/{}', JSON.stringify(JSON.parse(fs.readFileSync('rates.json', 'utf8')).rates));
write('assets/site.js', js);
write('assets/github.js', fs.readFileSync('src/assets/github.js', 'utf8').replace('/*REPO*/', process.env.GITHUB_REPOSITORY || 'joel-christoph/mariko-furuya'));
for (const f of ['names.js', 'book.js', 'pay.js', 'sensei.js', 'fix.js', 'edit.js']) fs.copyFileSync(`src/assets/${f}`, `${OUT}/assets/${f}`);
fs.copyFileSync('src/assets/favicon.ico', `${OUT}/favicon.ico`);   // for Safari, and for programs that look only at this address
write('assets/icon.svg', hanamaru('', 13).replaceAll('var(--red)', '#E5492A').replace('<svg class="hana "', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', ''));
for (const f of [S.photo, S.hero.file, S.hero.small]) if (f) fs.copyFileSync(path.join('photo', f), path.join(OUT, 'assets', f));
for (const [from, list] of [['pictures', fs.readdirSync('pictures').filter(f => /\.(avif|webp)$/.test(f))], ['media', media]]) {
  fs.mkdirSync(`${OUT}/assets/${from}`, { recursive: true });
  for (const f of list) fs.copyFileSync(`${from}/${f}`, `${OUT}/assets/${from}/${f}`);
}

// Finished PDFs: "es-trip.pdf" gets the address of the travel page in Spanish, "es-poster.pdf" becomes es/poster.pdf
for (const f of handouts) { const [, code, key] = f.match(/^(\w+)-(\w+)\./), L = langs.find(x => x.code === code); if (L) fs.copyFileSync(`handouts/${f}`, `${OUT}/${code}/${L.slugs[key] || key}.pdf`); }

// The dark version is written once in the style sheet. It applies by choice, or when the device asks for it.
const DARK = ':root[data-theme=dark]', AUTO = ':root:not([data-theme=light])';
css = css.replace(/\/\*DARK\{([\s\S]*?)\}DARK\*\//g, (m, b) => `${DARK}{${b}}\n@media (prefers-color-scheme:dark){${AUTO}{${b}}}`)
  .replace(/\/\*DARK ([\s\S]*?) DARK\*\//g, (m, b) => { const on = r => b.replace(/(^|\})\s*(\.[^{]+)\{/g, (x, c, sel) => `${c}${r} ${sel}{`); return `${on(DARK)}\n@media (prefers-color-scheme:dark){${on(AUTO)}}`; });

// The email address for visitors without scripts, in two pieces
const mail = S.contact.email && (S.contact.email.includes('@') ? S.contact.email : Buffer.from(S.contact.email, 'base64').toString());
if (mail) css += `\n.at::after{content:"${mail.replace('@', '\\40 ')}"}\n`;

// A touch screen keeps the hover colour after a tap, so these rules apply only where a pointer can hover.
css = css.replace(/([^{}@\n]*:hover[^{}]*)\{([^{}]*)\}/g, (m, sel, body) => {
  const on = sel.split(',').filter(x => x.includes(':hover')), rest = sel.split(',').filter(x => !x.includes(':hover'));
  return `${rest.length ? `${rest.join(',')}{${body}}` : ''}@media (hover:hover){${on.join(',')}{${body}}}`;
});

// Fonts: only the characters that the pages use
const cjk = s => [...new Set([...s].filter(c => c.codePointAt(0) > 0x2E7F || /[\u3000-\u30FF]/.test(c)))].sort();
const quiz = js.match(/const bands = [\s\S]*?;\n/)[0];
const katakana = String.fromCodePoint(...Array.from({ length: 90 }, (_, i) => 0x30A1 + i)) + '・ー';   // the name page and the gift card can need any of them
const A = cjk(all.rest + quiz + '古屋まり子日本語' + katakana);
const B = cjk(all.ja).filter(c => !A.includes(c));
const latin = 'U+0020-007E,U+00A0-00FF,U+0100-0101,U+0112-0113,U+012A-012B,U+014C-014D,U+0152-0153,U+016A-016B,U+2013-2014,U+2018-201E,U+2026,U+2032,U+20AC,U+00D7';
fs.mkdirSync(`${OUT}/assets/fonts`, { recursive: true });
const sub = (src, out, arg, feats = '*') => execFileSync('python3', ['-m', 'fontTools.subset', src, `--output-file=${OUT}/assets/fonts/${out}`, '--flavor=woff2', `--layout-features=${feats}`, '--no-hinting', arg]);
const T = 'fonts';
sub(`${T}/texgyreschola-regular.otf`, 'schola-regular.woff2', `--unicodes=${latin}`, 'kern,liga,onum,lnum,pnum,tnum');
sub(`${T}/texgyreschola-bold.otf`, 'schola-bold.woff2', `--unicodes=${latin}`, 'kern,liga,onum,lnum,pnum,tnum');
sub(`${T}/texgyreschola-italic.otf`, 'schola-italic.woff2', `--unicodes=${latin}`, 'kern,liga,onum,lnum,pnum,tnum');
const ext = 'U+0102-0111,U+0114-0129,U+012C-014B,U+014E-0151,U+0154-0169,U+016C-017E,U+0218-021B,U+2212', greek = 'U+0370-03FF', cyrillic = 'U+0400-045F,U+0490-0491,U+2116';
const more = [];
for (const [w, file, n] of [['regular', 'regular', 400], ['bold', 'bold', 700], ['italic', 'italic', 400]]) {
  sub(`${T}/texgyreschola-${file}.otf`, `schola-${w}-ext.woff2`, `--unicodes=${ext}`, 'kern,liga,lnum,pnum');
  more.push(`@font-face{font-family:Schola;src:url(fonts/schola-${w}-ext.woff2) format("woff2");font-weight:${n};${w === 'italic' ? 'font-style:italic;' : ''}font-display:swap;unicode-range:${ext}}`);
}
for (const [w, file, n] of [['regular', 'Roman', 400], ['bold', 'Bold', 700]]) for (const [script, r] of [['greek', greek], ['cyrillic', cyrillic]]) {
  sub(`${T}/C059-${file}.otf`, `schola-${w}-${script}.woff2`, `--unicodes=${r}`, 'kern,liga,lnum,pnum');
  more.push(`@font-face{font-family:Schola;src:url(fonts/schola-${w}-${script}.woff2) format("woff2");font-weight:${n};font-display:swap;unicode-range:${r}}`);
}
sub(`${T}/klee-one-600.woff2`, 'klee-600.woff2', `--text=${A.join('')}`, 'kern,vert,vrt2');
sub(`${T}/klee-one-600.woff2`, 'klee-600-ja.woff2', `--text=${B.join('')}`, 'kern,vert,vrt2');
const J = cjk(all.ja).join('');
sub(`${T}/zen-kaku-gothic-new-400.woff2`, 'kaku-400.woff2', `--text=${J}`, 'kern,palt');
sub(`${T}/zen-kaku-gothic-new-700.woff2`, 'kaku-700.woff2', `--text=${J}`, 'kern,palt');
sub(`${T}/klee-one-latin-600.woff2`, 'klee-600-latin.woff2', `--unicodes=${latin}`, 'kern');
sub(`${T}/zen-kaku-latin-400.woff2`, 'kaku-400-latin.woff2', `--unicodes=${latin}`, 'kern');
sub(`${T}/zen-kaku-latin-700.woff2`, 'kaku-700-latin.woff2', `--unicodes=${latin}`, 'kern');
const range = a => a.map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase()).join(',');
css = css.replace('@font-face{font-family:Klee;src:url(fonts/klee-600.woff2) format("woff2");font-weight:600;font-display:swap}',
  `@font-face{font-family:Klee;src:url(fonts/klee-600.woff2) format("woff2");font-weight:600;font-display:swap;unicode-range:${range(A)}}\n@font-face{font-family:Klee;src:url(fonts/klee-600-ja.woff2) format("woff2");font-weight:600;font-display:swap;unicode-range:${range(B)}}\n@font-face{font-family:Klee;src:url(fonts/klee-600-latin.woff2) format("woff2");font-weight:600;font-display:swap;unicode-range:${latin}}\n@font-face{font-family:Kaku;src:url(fonts/kaku-400-latin.woff2) format("woff2");font-weight:400;font-display:swap;unicode-range:${latin}}\n@font-face{font-family:Kaku;src:url(fonts/kaku-700-latin.woff2) format("woff2");font-weight:700;font-display:swap;unicode-range:${latin}}`);
css = css.replace(/(src:url\(fonts\/kaku-(?:400|700)\.woff2\) format\("woff2"\);font-weight:(?:400|700);font-display:swap)\}/g, `$1;unicode-range:${range(cjk(all.ja))}}`);
css = css.replace(/(schola-(?:regular|bold|italic)\.woff2\) format\("woff2"\);font-weight:\d+;(?:font-style:italic;)?font-display:swap)\}/g, `$1;unicode-range:${latin}}`).replace('/* Stand-ins', more.join('\n') + '\n\n/* Stand-ins');
write('assets/site.css', css);
fs.copyFileSync(`${T}/AGPL-C059.txt`, `${OUT}/assets/fonts/AGPL-C059.txt`);
fs.copyFileSync(`${T}/OFL-KleeOne.txt`, `${OUT}/assets/fonts/OFL-KleeOne.txt`);
fs.copyFileSync(`${T}/OFL-ZenKakuGothicNew.txt`, `${OUT}/assets/fonts/OFL-ZenKakuGothicNew.txt`);
fs.copyFileSync(`${T}/GUST-FONT-LICENSE.txt`, `${OUT}/assets/fonts/GUST-FONT-LICENSE.txt`);
if (fs.existsSync('share')) for (const f of fs.readdirSync('share')) fs.copyFileSync(`share/${f}`, `${OUT}/assets/${f}`);
// The work list for render.mjs: a file in the repository, its place on the site, and the page from which it is made
const proof = L => rating(L).reduce((s, [k, v]) => s.replace(`{${k}}`, v), L.home.proof[0]);
fs.writeFileSync(`${OUT}/render.json`, JSON.stringify([
  ...langs.flatMap(L => ['trip', 'kana'].filter(k => L.slugs[k] && handouts.includes(`${L.code}-${k}.pdf`)).map(k => ({ type: 'page', page: `${L.code}/${L.slugs[k]}/`, keep: `handouts/${L.code}-${k}.pdf`, file: `${L.code}/${L.slugs[k]}.pdf` }))),
  ...langs.filter(L => L.poster).map(L => ({ type: 'poster', page: `${L.code}/poster/`, keep: `handouts/${L.code}-poster.pdf`, file: `${L.code}/poster.pdf` })),
  ...firms.map(L => ({ type: 'poster', page: `${L.code}/company/`, keep: `handouts/${L.code}-companies.pdf`, file: `${L.code}/${L.slugs.companies}.pdf` })),
  ...langs.map(L => ({ type: 'share', html: share(L, S, proof(L)), keep: `share/share-${L.code}.jpg`, file: `assets/share-${L.code}.jpg` }))
]));
console.log(`${list.length} pages, ${langs.length} languages, Klee ${A.length}+${B.length} characters`);
