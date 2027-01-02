import { hanamaru, pics, arrows, icons } from './art.mjs';
import { qr } from './qr.mjs';
import { NAMES } from './names.mjs';
import fs from 'fs';
/* Browsers know the cities of the time zones in English only. A visitor in Vienna reads "Wien" on the German page. */
export const CITIES = JSON.parse(fs.readFileSync(new URL('./cities.json', import.meta.url), 'utf8'));

export const LINKS = {
  superprof: 'https://www.superprof.es/profesora-nativa-titulada-con-anos-experiencia-preparacion-viaje-japon-noken-nivel-cero-hasta-literatura.html',
  tusclases: 'https://www2.tusclasesparticulares.com/profesores/mariko-furuya.htm',
  marugoto: 'https://md.jpf.go.jp/userfiles/file/2018/Lengua%20Japonesa/Gramatica/B1-2-ES.pdf#page=53',
  jlpt: 'https://www.jlpt.jp/e/',
  jpf: 'https://www.jpf.go.jp/e/project/japanese/test/'
};
/* WhatsApp opens a chat with a number (wa.me/34…) or with a user name (wa.me/name). The name keeps the number private. */
export const chatName = v => /[a-z_]/i.test(v) ? v.trim().replace(/^.*wa\.me\//i, '').replace(/^@/, '').toLowerCase() : v.replace(/\D/g, '');
const BOOK = LINKS.marugoto;

/* Every message also gets these lines in Japanese, so Mariko can read it at once in any language. */
const JA = {
  title: '【日本語】', subject: '日本語レッスンの問い合わせ', subjectCompany: '法人からの問い合わせ', subjectCourse: '法人オンライン講座の問い合わせ', subjectGift: 'ギフト券の申し込み', subjectOther: '外国語レッスンの問い合わせ', subjectWait: '順番待ちの申し込み', subjectWorkshop: 'ワークショップの問い合わせ', wait: '順番待ち', waits: { group: 'グループ', club: '読書会' }, what: '内容', workshop: 'バレンシアでのワークショップ', course: 'オンライン講座', language: '習いたい言葉', site: '相手の言語', goal: 'ご用件', level: 'レベル', people: '人数', explain: '説明の言語', tz: 'タイムゾーン', when: '希望の日時', name: '名前', parent: '保護者のお名前', email: 'メール', answer: '返事を書く',
  gift: '贈るもの', giftTo: '受け取る方', giftBy: '贈る方', company: 'お名前と会社名', date: 'いつまでに', gifts: ['1回のレッスン', '1か月（4回）', '旅行の6回コース', '旅行の6回コース、2名'],
  goals: ['ゼロから始めたい', '旅行のため', 'JLPT（Noken）対策', '会話・学び直し', '文学を読みたい', '子どものため', '会社・学校のため', 'その他', '日本で暮らすため', 'ギフトとして贈りたい', 'ほかの言葉を習いたい'],
  levels: ['なし', 'かなが読める', 'N5', 'N4', 'N3', 'N2以上', 'わからない'], steps: ['なし', 'A1', 'A2', 'B1', 'B2', 'わからない'], peoples: ['1名', '2名', 'グループ'],
  same: 'スペインと同じ時刻', later: 'スペインより{n}時間進んでいる', earlier: 'スペインより{n}時間遅れている', spain: 'スペイン時間', japan: '日本時間',
  langs: { es: 'スペイン語', ca: 'バレンシア語・カタルーニャ語', en: '英語', de: 'ドイツ語', fr: 'フランス語', nl: 'オランダ語', it: 'イタリア語', pt: 'ポルトガル語', pl: 'ポーランド語', ro: 'ルーマニア語', cs: 'チェコ語', hu: 'ハンガリー語', sv: 'スウェーデン語', da: 'デンマーク語', nb: 'ノルウェー語', fi: 'フィンランド語', el: 'ギリシャ語', uk: 'ウクライナ語', ru: 'ロシア語' }
};
/* Places of the goals in every list of the form. New goals go to the end, so that old links keep their number. ORDER is what the visitor sees. */
/* What can be given: the places of the prices in settings.json */
export const GIFTS = ['one', 'oneMonth', 'oneTrip', 'twoTrip'];
export const GOAL = { trip: 1, exam: 2, kids: 5, companies: 6, live: 8, gift: 9, languages: 10 };
const ORDER = [0, 1, 8, 2, 3, 4, 5, 6, 9, 10, 7];
/* What does not go with a waiting list, as places in the lists of goals and levels. Children have lessons of their own, and the reading club begins at N2.
   LISTED is the list in an address q, or nothing when the goal or the level there does not go with it. It works in the page before assets/book.js, which follows the same rule. */
const APART = { group: { goal: [GOAL.kids], level: [] }, club: { goal: [0, GOAL.kids], level: [0, 1, 2, 3, 4] } };
const LISTED = `(/[?&]wait=(\\w+)/.exec(q)||[])[1];if(${Object.entries(APART).map(([id, a]) => `w==='${id}'&&/[?&](?:${Object.entries(a).filter(([, v]) => v.length).map(([k, v]) => `${k}=(?:${v.join('|')})`).join('|')})(?:&|$)/.test(q)`).join('||')})w=''`;
/* Pages for people who already have the link. Search engines do not list them. */
export const UNLISTED = ['pay'];
/* The other languages that Mariko teaches, without the one in which she explains them */
const OTHERS = c => c === 'ja' ? ['es', 'en', 'fr', 'de', 'nl'] : ['es', 'fr', 'de'].filter(x => x !== c && !(c === 'ca' && x === 'es'));
const TEACHES = [['es', 'Español'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['nl', 'Nederlands'], ['ja', '日本語']];

const plain = s => s.replace(/<[^>]+>/g, '').replace(/\u00AD/g, '');
const attr = s => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function make({ langs, S, fill, money, media, handouts, sheets, phrase }) {
  const M = (L, s) => fill(L, s);
  /* Offers that Mariko has switched off, see edits.mjs */
  const off = k => S.hide.includes(k), GONE = Object.keys(GOAL).filter(off).map(k => GOAL[k]);
  // Relative addresses, so the site works at any web address or folder.
  const url = (from, L, key, hash = '') => {
    const slug = L.slugs[key];
    if (slug === undefined) return url(from, L, 'home');
    return `${from.up}${L.code}/${slug ? slug + '/' : ''}${hash ? '#' + hash : ''}`;
  };
  const go = (from, L, to) => { const [, k, q, h] = to.match(/^([^?#]*)(\?[^#]*)?(?:#(.*))?$/); return url(from, L, k || 'home') + (q || '') + (h ? '#' + h : ''); };
  /* Mariko's phone number is private. Until she has a user name in WhatsApp, CHAT is empty, and an email button stands in the place of each WhatsApp button. */
  const CHAT = chatName(S.contact.whatsapp), wa = (L, text) => `https://wa.me/${CHAT}?text=${encodeURIComponent(text || L.contact.hello)}`;
  /* On the page about other languages, the finished message asks for one of them. */
  const hello = (L, key) => key === 'languages' ? L.languages.hello : L.contact.hellos[key] || '';
  const waLink = (L, cls = 'btn btn-line', text = 'WhatsApp', say = '') => CHAT ? `<a class="${cls}" href="${wa(L, say)}" target="_blank" rel="noopener">${icons.chat}<span>${text}</span><span class="vh"> (${L.ui.newTab})</span></a>` : '';
  const found = L => S.public && S.searchLanguages.includes(L.code);
  const ext = (href, text, L, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}>${text}<span class="vh"> (${L.ui.newTab})</span></a>`;
  const book = (from, L, q = '') => S.contact.bookingUrl || `${url(from, L, 'contact')}${q}`;
  const num = (L, n) => n.toFixed(1).replace('.', ['en', 'ja'].includes(L.code) ? '.' : ',');

  const all = [S.reviews.superprof, S.reviews.tusclases], count = all.reduce((n, r) => n + r.count, 0), rating = all.reduce((n, r) => n + r.count * r.rating, 0) / count;
  const rated = (L, s) => s.replace('{rating}', num(L, rating)).replace('{count}', count), ratings = L => [['rating', num(L, rating)], ['count', String(count)]];

  const photo = (from, size, cls = '', lazy = true) => S.photo ? `<img class="face ${cls}" src="${from.up}assets/${S.photo}" alt="Mariko Furuya" width="${size}" height="${size}"${lazy ? ' loading="lazy"' : ''}>` : '';
  // Every picture has a small modern copy and a copy for older browsers.
  const pic = (from, name, w, h, sizes = '') => {
    const p = `${from.up}assets/pictures/`;
    const set = e => sizes ? `${p}${name}-900.${e} 900w, ${p}${name}-1536.${e} 1536w` : `${p}${name}.${e}`;
    return { avif: set('avif'), webp: sizes ? `${p}${name}-1536.webp` : `${p}${name}.webp`, w, h };
  };
  const scene = (from, day, night, w, h, sizes, eager) => {
    const d = pic(from, day, w, h, sizes), n = pic(from, night, w, h, sizes), s = sizes ? ` sizes="${sizes}"` : '';
    return `<picture><source data-night media="(prefers-color-scheme:dark)" type="image/avif" srcset="${n.avif}"${s}><source data-night media="(prefers-color-scheme:dark)" type="image/webp" srcset="${n.webp}"><source data-day type="image/avif" srcset="${d.avif}"${s}><img src="${d.webp}" alt="" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
  };
  const vignette = (from, name, w, h) => { const p = pic(from, name, w, h); return `<span class="vig"><picture><source type="image/avif" srcset="${p.avif}"><img src="${p.webp}" alt="" width="${w}" height="${h}" loading="lazy"></picture></span>`; };

  /* Not every language has every page. Then the menu leads to the same subject: on a short homepage to its section, in the Japanese version and for lessons in Valencia to the page with all lessons.
     Without such a place it leads to the homepage. */
  const PART = { lessons: 'prices', trip: 'trip', exam: 'exam', live: 'live', kids: 'kids', companies: 'company', languages: 'languages', gift: 'gift', about: 'me' };
  const same = (from, X, key) => X.slugs[key] !== undefined ? url(from, X, key) : X.compact ? url(from, X, 'home', PART[key]) : url(from, X, ['trip', 'exam', 'live', 'local'].includes(key) ? 'lessons' : 'home');
  const langLinks = (from, L, key, here) => langs.map(X => `<a href="${same(from, X, key)}" lang="${X.code}" hreflang="${X.code}"${X === L ? ' aria-current="true"' : here ? ` data-here="${X.ui.here}"` : ''}>${X.name}</a>`);
  /* A search engine can lead a visitor to a page in another language than the one of the browser. Then the first line offers the website in that language.
     Nobody is sent there by force: Google advises against it, and an address (IP) says where somebody is, which is another thing than the language. A language chosen in the menu counts from then on. */
  const HERE = `<script>(function(d){var l=d.documentElement.lang.slice(0,2),w=navigator.languages||[navigator.language||''],m={gl:'es',eu:'es',no:'nb',nn:'nb',sk:'cs',be:'ru'},k,i,c,a,p;try{k=localStorage.getItem('lang')}catch(e){}if(k)w=[k];for(i=0;i<w.length;i++){c=w[i].slice(0,2).toLowerCase();c=m[c]||c;if(c===l)return;a=d.querySelector('.lang a[hreflang="'+c+'"]');if(!a)continue;p=d.createElement('p');p.className='here';p.lang=c;a=a.cloneNode();a.textContent=a.dataset.here;p.append(a);d.querySelector('.bar-in').prepend(p);return}})(document)</script>`;
  const bar = (from, L, key) => `<div class="bar"><div class="wrap bar-in"><p>${L.ui.place}</p>
<div class="tools"><div class="sizes" role="group" aria-label="${L.ui.size}"><button type="button" data-size="-1">A−<span class="vh"> ${L.ui.smaller}</span></button><button type="button" data-size="1">A+<span class="vh"> ${L.ui.larger}</span></button></div>
<button type="button" class="theme" data-dark="${L.ui.dark}" data-light="${L.ui.light}">${icons.moon}${icons.sun}<span class="t">${L.ui.dark}</span></button>
<details class="lang"><summary>${icons.globe}<span class="vh">${L.ui.language} </span>${L.name}</summary><ul>${langLinks(from, L, key, true).map(a => `<li>${a}</li>`).join('')}<li class="speaks">${L.ui.speaks}</li></ul></details></div></div></div>${HERE}`;
  const nav = (from, L, key) => {
    const items = Object.entries(L.ui.nav).map(([k, t]) => `<li><a href="${go(from, L, k)}"${k === key ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
    const cta = key === 'contact' ? '' : `<a class="btn" href="${book(from, L)}">${L.ui.cta}</a>`;
    return `<header class="site">${bar(from, L, key)}<div class="wrap top"><a class="brand" href="${url(from, L, 'home')}">${hanamaru('', 11)}<span>${L.code === 'ja' ? '古屋まり子' : `Mariko Furuya <span lang="ja">古屋まり子</span>`}</span></a>
<nav class="nav nav-d" aria-label="${L.ui.menu}"><ul>${items}</ul>${cta}</nav>
<details class="menu nav-m"><summary>${L.ui.menu}</summary><nav class="menu-panel" aria-label="${L.ui.menu}"><ul>${items}</ul>${cta}</nav></details></div></header>`;
  };

  /* The word e-mail stays on one line. Tags, scripts and lists of options are left as they are. */
  const together = html => html.replace(/<(script|template|select)\b[\s\S]*?<\/\1>|<[^>]+>|(?<![\p{L}-])e-(?:mail|post)\p{L}*/giu, m => m[0] === '<' ? m : `<span class="nb">${m}</span>`);
  /* Browsers know no syllables for katakana and write Kat-akana. */
  const syllables = s => s.replace(/([Kk]ata)(kana)(?=(\p{Ll}?))/gu, (m, a, b, more) => `${a}&shy;${b}${more && '&shy;'}`);
  const footer = (from, L, key) => {
    const more = ['lessons', 'kids', 'trip', 'live', 'exam', 'companies', 'languages', 'gift', 'local', 'names', 'kana', 'mini', 'test', 'about', 'contact', 'pay', 'privacy'].filter(k => L.slugs[k] !== undefined).map(k => `<li><a href="${url(from, L, k)}"${k === key ? ' aria-current="page"' : ''}>${syllables(L.foot[k])}</a></li>`).join('');
    return `<footer class="deep"><div class="wrap foot"><div class="who" data-site="${S.siteUrl.replace(/^https?:\/\/|\/$/g, '')}"><b>${L.code === 'ja' ? '古屋まり子' : 'Mariko Furuya'}</b><p>${L.ui.place}</p>${CHAT ? `<p class="foot-wa"><a href="${wa(L, hello(L, key))}" target="_blank" rel="noopener">WhatsApp<span class="vh"> (${L.ui.newTab})</span></a></p>` : MAIL ? `<p class="foot-wa"><a href="${mailTo(L, hello(L, key) || L.contact.hello, key)}">${L.contact.mail}</a></p>` : ''}</div><nav aria-label="${L.ui.more}"><ul>${more}</ul></nav><nav aria-label="${L.ui.language}"><ul>${langLinks(from, L, key).map(a => `<li>${a}</li>`).join('')}</ul><p class="speaks">${L.ui.speaks}</p></nav></div></footer>`;
  };
  const end = (from, L, key, q = '', own) => `<section class="wrap end" aria-labelledby="end"><h2 id="end">${own ? own.end : L.talk.h2}</h2><div><p class="lead">${own ? own.endP : L.talk.p}</p><div class="btns"><a class="btn" href="${own ? url(from, L, 'contact') + q : book(from, L, q)}">${own ? own.cta : L.ui.cta}</a></div></div></section>`;
  const DOCK = { home: '', lessons: '', trip: GOAL.trip, exam: GOAL.exam, kids: GOAL.kids, live: GOAL.live, languages: GOAL.languages, local: '', about: '', companies: GOAL.companies, gift: GOAL.gift };
  const dock = (from, L, key) => {
    if (DOCK[key] === undefined) return '';
    const q = DOCK[key] === '' ? '' : `?goal=${DOCK[key]}`, own = ['companies', 'gift'].includes(key);
    /* Companies have two requests. On a phone, the button at the bottom leads to both, at the end of the page. */
    return `<aside class="dock" hidden aria-label="${L.ui.cta}"><a class="btn" href="${key === 'home' ? '#talk' : key === 'companies' && !off('workshop') ? '#end' : own ? url(from, L, 'contact') + q : book(from, L, q)}">${own ? L[key].cta : L.ui.cta}</a>${waLink(L, undefined, undefined, hello(L, key))}</aside>\n`;
  };

  /* The study page with the red sheet */
  const sheet = (L, mode, inner, tall) => `<div class="page${tall ? ' page-tall' : ''}" data-sheet="${mode}">${inner}<div class="sheet"></div>${mode === 'word' ? `<span class="grip-label" aria-hidden="true">${L.ui.sheetGrip}</span>` : ''}<button type="button" class="grip" role="slider" aria-label="${L.ui.sheetName}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" aria-valuetext="${L.ui.sheetOff}" data-on="${L.ui.sheetOn}" data-off="${L.ui.sheetOff}">${arrows}</button></div>`;
  const toggle = L => `<button type="button" class="btn btn-line" data-toggle data-cover="${L.ui.sheetCover}" data-uncover="${L.ui.sheetUncover}">${L.ui.sheetCover}</button>`;
  const phraseRows = (L, rows, file) => `<table class="rows"><tbody>${rows.map(([a, b, c], i) => `<tr><th scope="row" class="jp"><span lang="ja">${a}</span><button type="button" class="say say-i" data-say="${a}"${sound(`${file}-${i + 1}`) ? ` data-audio="${sound(`${file}-${i + 1}`)}"` : ''} aria-label="${L.ui.listen}: ${a}" hidden>${icons.play}</button></th><td class="ro" lang="ja-Latn">${b}</td><td class="me">${c}</td></tr>`).join('')}</tbody></table>`;
  const wordRows = (L, rows) => `<table class="rows"><tbody>${rows.map(([a, b, c]) => L.code === 'ja'
    ? `<tr><th scope="row" class="jp${/^[\x00-\x7F]/.test(a) ? ' latin' : ''}">${a}</th><td class="by">${b}</td><td class="me"${/^[\x00-\xFF]/.test(c) ? ' style="font-family:Schola,serif;font-size:1.7rem"' : ' lang="ja" '}>${c}</td></tr>`
    : `<tr><th scope="row" class="jp" lang="ja">${a}</th><td class="ro" lang="ja-Latn">${b}</td><td class="me">${c}</td></tr>`).join('')}</tbody></table>`;
  const strip = (from, L, s, more) => {
    const latin = s.latin;
    const cells = s.cells.map(([k, r]) => `<div class="cell"><span class="kana${latin ? ' latin' : ''}" lang="${latin ? 'es' : 'ja'}">${k}</span><span class="ans" lang="${latin ? 'ja' : 'ja-Latn'}">${r}</span></div>`).join('');
    const word = s.pic ? `<div class="cell cell-pic">${pics[s.pic]}<span class="ans"${latin ? ' lang="ja"' : ''}>${s.word}</span>${hanamaru('hana-wait', 8)}</div>` : `<div class="cell cell-pic cell-word"><span class="ans">${s.word}</span>${hanamaru('hana-wait', 8)}</div>`;
    return `${sheet(L, 'word', `<div class="cells" style="--n:${s.cells.length + 1}">${cells}${word}</div>`)}
<div class="wrap under"><p class="note">${s.note}</p><p class="done" role="status">${s.done}${more ? ` <a href="${more}">${s.doneCta}</a>` : ''}</p></div>`;
  };
  const study = (L, p, body) => `<section class="section" data-study><div class="wrap study-tools"><div><h2>${p.h2}</h2><p>${p.p}</p></div>${toggle(L)}</div>${sheet(L, 'list', body, true)}</section>`;

  const KANJI = [['一', 'ichi'], ['二', 'ni'], ['三', 'san'], ['四', 'yon'], ['五', 'go'], ['六', 'roku'], ['七', 'nana'], ['八', 'hachi'], ['九', 'kyū'], ['十', 'jū'], ['十一', 'jūichi'], ['十二', 'jūni']];
  const plan = (items, cls = '') => `<ol class="plan${cls}">${items.map((t, i) => `<li><span class="sq${KANJI[i][0].length > 1 ? ' two' : ''}" aria-hidden="true"><span lang="ja">${KANJI[i][0]}</span></span><span class="ro" lang="ja-Latn" aria-hidden="true">${KANJI[i][1]}</span><span>${t}</span></li>`).join('')}</ol>`;
  const list = (L, items) => `<ul class="list">${items.map(([t, d]) => `<li><h3>${t}</h3><p>${M(L, d)}</p></li>`).join('')}</ul>`;
  /* An amount in euros that the script can also show in the visitor's currency */
  const priced = (L, s) => M(L, s.replace(/\{(\w+)\}/g, (m, k) => k !== 'firstLessonMinutes' && S.prices[k] ? `<span data-eur="${S.prices[k]}">${m}</span>` : m));
  /* On the pages about a course for one or two people, two people have a button of their own next to the price. */
  const priceLine = (L, p, two = '') => `<div class="wrap">${two ? `<div class="price-line price-two"><p>${priced(L, p.price)}</p><a class="btn btn-line" href="${two}">${L.ui.together}</a></div>` : `<p class="price-line">${priced(L, p.price)}</p>`}${p.alt ? `<p class="alt">${M(L, p.alt)}</p>` : ''}<p class="small fx-note" hidden>${L.prices.fx}</p></div>`;
  const ps = (L, a) => a.map(p => `<p>${M(L, p)}</p>`).join('');
  const split = (h2, body, id = '', cls = '') => `<section class="wrap section${cls}"${id ? ` id="${id}"` : ''}><div class="split"><h2>${h2}</h2><div>${body}</div></div></section>`;
  const head = (L, p, extra = '') => `<div class="wrap head"><h1>${p.h1}</h1><div><p class="lead">${M(L, p.lead || '')}</p>${extra}</div></div>`;
  /* What students say, on the first page and on the page about Mariko */
  const opinions = (L, id = '') => {
    const r = L.home.reviews, site = (name, x, link) => `<li>${S.reviews.linkPlatforms ? ext(link, name, L) : `<b>${name}</b>`} <span>${r.line.replace('{rating}', num(L, x.rating)).replace('{count}', x.count)}</span></li>`;
    return split(r.h2, `<figure class="quote"><blockquote><p>${r.quote}</p></blockquote><figcaption>${r.by}</figcaption></figure>${S.testimonials.map(t => { const c = t.text[L.code] ? L.code : Object.keys(t.text)[0]; return `<figure class="quote more-q"><blockquote><p${c === L.code ? '' : ` lang="${c}"`}>${esc(t.text[c])}</p></blockquote><figcaption>${esc(t.name)}</figcaption></figure>`; }).join('')}<p>${r.p}</p><ul class="rev">${site('Superprof', S.reviews.superprof, LINKS.superprof)}${site('Tusclasesparticulares', S.reviews.tusclases, LINKS.tusclases)}</ul>`, id);
  };
  const faq = (L, items) => `<div class="faq">${items.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${M(L, a)}</p></details>`).join('')}</div>`;

  /* One price table for the whole site, with the price per lesson and per person */
  const prices = (from, L, full) => {
    const p = L.prices, P = S.prices, each = n => p.each.replace('{x}', money(L, n)), pp = n => p.pp.replace('{x}', money(L, n));
    const small = [[[each(P.oneMonth / 4)], [pp(P.twoMonth / 2), p.both.replace('{x}', money(L, P.twoMonth / 8))]], [[], [pp(P.two / 2)]], [[each(P.oneTrip / 6)], [pp(P.twoTrip / 2)]], [[each(P.oneLive / 12)], [pp(P.twoLive / 2)]]];
    const cell = (v, t, h) => `<td data-h="${attr(h)}">${priced(L, v)}${t.map(x => `<small>${x}</small>`).join('')}</td>`;
    const dates = S.groups.map(g => p.next.replace('{level}', g.level === 'zero' ? p.zero || L.contact.goals[0] : g.level).replace('{date}', new Intl.DateTimeFormat(L.tag || L.code, { day: 'numeric', month: 'long' }).format(new Date(g.start + 'T12:00:00'))).replace('{time}', g.time).replace('{places}', g.places)).join(' ');
    return `<table class="prices"><thead><tr><th scope="col"><span class="vh">${p.head[0]}</span></th><th scope="col">${p.head[1]}</th><th scope="col">${p.head[2]}</th></tr></thead><tbody>${p.rows.slice(0, full && !off('live') ? 4 : 3).map(([t, d, a, b], i) => `<tr${i === 3 ? ' id="live"' : ''}><th scope="row"><b>${t}</b><span>${M(L, d)}</span></th>${cell(a, small[i][0], p.head[1])}${cell(b, small[i][1], p.head[2])}</tr>`).join('')}</tbody></table>
${full ? `<ul class="also">${p.more.filter(([id]) => !off(id === 'company' ? 'companies' : id) && !(id === 'workshop' && off('companies'))).map(([id, t, d, c, a, to]) => `<li id="${id}"><span><b>${t}</b> ${M(L, d)}${id === 'group' && dates ? ` ${dates} <a href="${go(from, L, 'contact?people=0')}">${L.ui.cta}</a>` : a ? ` <a href="${go(from, L, to)}${id === 'workshop' ? '&amp;what=workshop' : ''}">${a}</a>` : ''}</span><strong>${priced(L, c)}</strong></li>`).join('')}</ul>` : ''}
<p class="small note-p">${M(L, p.note)}</p><p class="small fx-note" hidden>${p.fx}</p>`;
  };

  /* Booking calendar and contact form, see assets/book.js. Lists begin empty, so nobody sends a level or a goal by accident. */
  const HOME = S.siteUrl.replace(/\/?$/, '/');
  const chips = (name, items, on = -1, cls = '') => `<div class="chips${cls}">${items.map((t, i) => `<label><input type="radio" name="${name}" value="${i}"${i === on ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
  /* The form needs its script. Until that is ready, its buttons do nothing. If it never comes, or without scripts, two plain links take its place.
     The style sheet writes the email address (class "at"), so it is readable without scripts. In the link it is written as character codes:
     a browser understands them, simple address collectors do not. */
  const MAIL = !S.contact.email || S.contact.email.includes('@') ? S.contact.email : Buffer.from(S.contact.email, 'base64').toString();
  const coded = s => [...s].map((c, i) => i % 2 ? `&#${c.codePointAt(0)};` : `&#x${c.codePointAt(0).toString(16)};`).join('');
  /* The subject of an email says what it is about, for Mariko also in Japanese. */
  const about = (L, key) => { const row = id => (L.prices.more.find(r => r[0] === id) || [])[1]?.replace(/[.。]$/, ''), own = { gift: [row('gift'), JA.subjectGift], companies: [L.contact.subjectCompany, JA.subjectCompany], languages: [row('languages'), JA.subjectOther] }[key], [t, ja] = own?.[0] ? own : [L.contact.subject, JA.subject]; return L.code === 'ja' ? t : `${t}（${ja}）`; };
  const mailTo = (L, text, key) => `${coded(`mailto:${MAIL}`)}?subject=${encodeURIComponent(about(L, key))}&amp;body=${encodeURIComponent(text)}`;
  const mailLink = (L, cls) => MAIL ? `<a class="${cls}" href="${mailTo(L, L.contact.hello)}">${L.contact.mail}</a>` : '';
  const fallback = (L, text) => `<div class="fallback"><p>${text}</p><div class="btns">${CHAT ? waLink(L, 'btn') : ''}${mailLink(L, CHAT ? 'btn btn-line' : 'btn')}</div>${MAIL ? '<p><b class="at"></b></p>' : ''}</div>`;
  const script = (from, file) => `<script>setTimeout(function(){if(!window.ready)document.documentElement.classList.add('no-form')},9000)</script><script src="${from.up}assets/${file}" defer onerror="document.documentElement.classList.add('no-form')"></script>`;
  const form = (from, L) => {
    const p = L.contact, b = L.book, c = S.contact, B = S.booking, own = TEACHES.some(([k]) => k === L.code) || L.code === 'ca', mail = B.cal || c.formEndpoint;
    const sel = (n, label, opts, order = opts.map((o, i) => i)) => `<div class="field"><label for="${n}">${label}</label><select id="${n}" name="${n}"><option value="">${p.choose}</option>${order.map(i => `<option value="${i}">${opts[i]}</option>`).join('')}</select></div>`, called = new Intl.DisplayNames([L.tag || L.code], { type: 'language' });
    /* Here the form says why a waiting list has gone, next to the answer that does not go with it. */
    const instead = at => `<p class="instead" data-at="${at}" role="status"></p>`;
    /* A waiting list or a workshop is a line of its own in the message, with the words of the price list. So it stays, whatever the visitor writes. */
    const row = id => L.prices.more.find(r => r[0] === id), title = id => row(id)[1].replace(/[.。]$/, ''), lines = ['group', 'club', ...(off('companies') ? [] : ['company', 'workshop'])].filter(id => !off(id)), queues = lines.filter(id => ['group', 'club'].includes(id));
    /* Next to it stands the other way: a private lesson in the place of a waiting list, the workshop in the place of the online course. The links are real addresses, so they also open in another tab. */
    const to = url(from, L, 'contact'), firms = `${to}?goal=${GOAL.companies}`, way = { group: [to, p.alone], club: [to, p.alone], company: lines.includes('workshop') && [`${firms}&amp;what=workshop`, p.ask[1]], workshop: [firms, p.ask[0]] };
    const chosen = id => `<p class="for for-${id}"><span><b>${row(id)[1]}</b> ${M(L, row(id)[2])}${way[id] ? ` <a class="${queues.includes(id) ? 'alone' : 'swap'}" href="${way[id][0]}">${way[id][1]}</a>` : ''}</span><strong>${M(L, row(id)[3])}</strong></p>`;
    const text = { goal: p.goal, language: L.ui.language, otherIndex: GOAL.languages, subjectOther: title('languages'), hello: { '': p.hello, ...(L.languages ? { [GOAL.languages]: L.languages.hello } : {}), ...Object.fromEntries(Object.entries(p.hellos).map(([k, t]) => [GOAL[k], t])) }, level: p.level, people: p.people, explain: p.explain, tz: p.tz, when: p.when, name: p.name, email: p.email, required: p.required, badEmail: p.badEmail, copy: p.copy, copied: p.copied, failed: p.failed, subject: p.subject, subjectCourse: p.subjectCourse, wait: p.wait, waitHint: p.waitHint, lists: Object.fromEntries(queues.map(id => [id, title(id)])), waits: p.waits, apart: Object.fromEntries(queues.map(id => [id, Object.fromEntries(Object.entries(APART[id]).map(([k, v]) => [k, v.map(String)]))])), instead: p.instead, kidsIndex: GOAL.kids, parent: p.parent, endpoint: c.formEndpoint, mail: c.email, wa: CHAT, readyP: p.readyP, companyIndex: GOAL.companies, giftIndex: GOAL.gift, gift: p.giftFields[0], giftTo: p.giftFields[1], giftDate: p.giftFields[2], giftBy: p.giftFields[3], size: p.companyFields[0], companyHint: p.companyFields[2], companyDate: p.companyFields[3], companyBy: p.companyFields[4], badDate: p.badDate, workshop: lines.includes('workshop') ? title('workshop') : '', hintGoal: String(L.code === 'ja' ? GOAL.kids : GOAL.trip), subjectGift: title('gift'), code: L.code, site: HOME, cities: CITIES[L.code] || {}, ja: L.code === 'ja' ? null : { ...JA, cities: CITIES.ja }, forTeacher: '先生用',
      book: { need: L.code === 'ja' ? '日時をお選びください。' : `${b.pick}.`, pick: b.pick, hint: b.hint, zone: b.zone, remove: b.remove, minutes: S.prices.firstLessonMinutes, hours: B.hours, closed: B.closed, yearly: B.yearly || [], periods: (B.periods || []).filter(x => x.to >= new Date().toISOString().slice(0, 10)), notice: B.noticeHours, days: B.days, cal: B.cal, ...(B.cal ? { live: b.live, loading: b.loading, done: b.done, doneP: b.doneP, taken: b.taken } : {}) } };
    const buttons = `${B.cal ? `<button class="btn only-live" type="submit" name="by" value="go" hidden disabled>${b.go}</button>` : ''}${c.formEndpoint ? `<button class="btn" type="submit" name="by" value="send" disabled>${p.submit}</button>` : `${CHAT ? `<button class="btn" type="submit" name="by" value="wa" disabled>${p.byWa}</button>` : ''}<button class="btn${CHAT ? ' btn-line' : ''}" type="submit" name="by" value="mail" disabled>${p.byMail}</button>`}`;
    return `<div class="talk-box">${fallback(L, p.nojs)}<script>(function(q,c,o){var g=(/[?&]goal=(\\d+)/.exec(q)||[])[1],w=${LISTED};if(g==='${GOAL.gift}')c.add('is-gift',o?'is-gift':'from-gift');else if(g==='${GOAL.companies}'){c.add('is-company','no-time');${lines.includes('workshop') ? `if(/[?&]what=workshop\\b/.test(q))c.add('on-workshop')` : ''}}else if(g==='${GOAL.languages}')c.add('is-other',o?'is-other':'from-other');else{if(g==='${GOAL.kids}')c.add('is-kids');${queues.length ? `if(${queues.map(id => `w==='${id}'`).join('||')})c.add('is-wait','no-time','on-'+w)` : ''}}})(location.search,document.documentElement.classList,(history.state||{}).chosen)</script><form class="form" id="form" novalidate>${lines.map(chosen).join('')}
<div class="goal">${sel('goal', p.goal, p.goals, (p.order || ORDER).filter(i => !GONE.includes(i)))}${instead('goal')}</div>
<fieldset class="field when js-only" id="when"><legend>${b.pick}</legend><p class="small" id="when-hint">${b.hint}</p>
<p class="small zone"><span id="zone-name">${b.zone.replace('{x}', (CITIES[L.code] || {}).Madrid || 'Madrid')}</span> <button type="button" class="quiet" id="zone-edit" aria-expanded="false" aria-controls="zone-box">${b.change}</button></p>
<div id="zone-box" hidden><label for="tz">${p.tz}</label><input type="text" id="tz" name="tz" list="zones" autocomplete="off" spellcheck="false"><datalist id="zones"></datalist></div>
<div class="cal" id="cal"></div><p class="day-name" id="day-name"> </p><div class="times" id="times" role="group" aria-labelledby="day-name"></div>
<ul class="picked" id="picked" aria-live="polite" hidden></ul><p class="err" id="e-when" role="alert"></p><p class="small">${b.none}</p></fieldset>
<div class="gift-fields"><fieldset class="field"><legend>${p.giftFields[0]}</legend><div class="options">${(L.gift ? L.gift.rows.map((r, i) => i === 1 ? r.slice(0, 2).join(L.code === 'ja' ? '、' : ', ') : r[0]) : p.gifts).map((t, i) => `<label><input type="radio" name="gift" value="${i}"><span>${t}</span><strong>${money(L, S.prices[GIFTS[i]])}</strong></label>`).join('')}</div></fieldset>
<div class="field"><label for="giftTo">${p.giftFields[1]}</label><input type="text" id="giftTo" name="giftTo" autocomplete="off" data-need aria-describedby="e-giftTo"><p class="err" id="e-giftTo" role="alert"></p></div></div>
<div class="company-fields"><div class="field"><label for="size">${p.companyFields[0]}</label><input type="text" id="size" name="size" inputmode="numeric" maxlength="20" autocomplete="off" data-need aria-describedby="e-size"><p class="err" id="e-size" role="alert"></p></div></div>
<div class="other-fields"><div class="field"><label for="language">${L.ui.language}</label><select id="language" name="language" data-need aria-describedby="e-language"><option value="">${p.choose}</option>${OTHERS(L.code).map(x => `<option value="${x}">${called.of(x)}</option>`).join('')}</select><p class="err" id="e-language" role="alert"></p></div>
${sel('step', p.level, [p.levels[0], 'A1', 'A2', 'B1', 'B2', p.levels[6]])}</div>
<div class="learn"><div class="own-level">${sel('level', p.level, p.levels)}${instead('level')}</div>
<fieldset class="field"><legend>${p.people}</legend>${chips('people', p.peoples)}</fieldset></div>
${own ? '' : `<div class="field explain"><label for="explain">${p.explain}</label><select id="explain" name="explain">${TEACHES.map(([k, n]) => `<option value="${k}" lang="${k}"${k === 'en' ? ' selected' : ''}>${n}</option>`).join('')}</select></div>`}
<div class="field"><label for="name"><span class="own-name">${p.name}</span><span class="kids-name">${p.parent}</span><span class="gift-name">${p.giftFields[3]}</span><span class="company-name">${p.companyFields[4]}</span></label><input type="text" id="name" name="name" autocomplete="name" required data-need aria-describedby="e-name"><p class="err" id="e-name" role="alert"></p></div>
<div class="field date-field"><label for="date"><span class="gift-name">${p.giftFields[2]}</span><span class="company-name">${p.companyFields[3]}</span> <small>(${p.optional})</small></label><input type="date" id="date" name="date" max="9999-12-31" data-need aria-describedby="e-date"><p class="err" id="e-date" role="alert"></p></div>
${mail ? `<div class="field${c.formEndpoint ? '' : ' only-live'}"${c.formEndpoint ? '' : ' hidden'}><label for="email">${p.email}</label><input type="email" id="email" name="email" autocomplete="email" required data-need aria-describedby="e-email"><p class="err" id="e-email" role="alert"></p></div>` : ''}
<div class="field"><label for="message"><span class="own-name gift-too">${p.message} <small>(${p.optional})</small></span><span class="company-name">${p.companyFields[1]}</span></label><textarea id="message" name="text" placeholder="${attr(p.hint)}" data-need aria-describedby="e-text any"></textarea><p class="err" id="e-text" role="alert"></p><p class="small any" id="any">${p.any}</p></div>
<div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
<div><div class="btns">${buttons}</div>${c.formEndpoint ? '' : `<p class="small after-send"><span>${p.mailNote[0]}</span> <span class="timed">${p.mailNote[1]}</span></p>`}</div>
<p class="small">${p.consent} <a href="${url(from, L, 'privacy')}">${p.privacy}</a></p></form>
<div class="out" id="copybox" hidden>${hanamaru('hana-wait', 8)}<h3 tabindex="-1">${p.ready}</h3><p id="copy-lead">${p.readyP}</p><div class="btns">${CHAT ? '<a class="btn" id="by-wa" target="_blank" rel="noopener">WhatsApp</a>' : ''}<a class="btn${CHAT ? ' btn-line' : ''}" id="by-mail" hidden>${p.mail}</a><a class="btn btn-line" id="by-gmail" target="_blank" rel="noopener" hidden>Gmail</a><button type="button" class="btn btn-line" id="copy">${p.copy}</button></div><pre id="text"></pre>${c.email ? '<p class="small"><span id="address"></span></p>' : ''}<button type="button" class="quiet" id="edit">${p.edit}</button></div>
<div class="out" id="sent" hidden>${hanamaru('hana-wait', 8)}<h3 tabindex="-1">${p.sent}</h3><p class="lead" id="sent-when"></p><p id="sent-text">${p.sentP}</p></div>
<script type="application/json" id="form-text">${json(text)}</script>${script(from, 'book.js')}</div>`;
  };
  /* What happens next depends on the request: a lesson, a gift, a company or a waiting list. The style sheet shows one of the four lists. */
  const steps = (L, h) => {
    const three = (items, cls) => `<ol class="next ${cls}">${items.map(([t, d], i) => `<li><span class="sq" aria-hidden="true"><span lang="ja">${KANJI[i][0]}</span></span><${h}>${t}</${h}><p>${M(L, d)}</p></li>`).join('')}</ol>`, n = L.contact.next;
    return [[L.steps.map(r => r.slice(2)), 'goal-steps'], [L.gift ? L.gift.steps : n.gift, 'case case-gift'], [n.company, 'case case-company'], [n.wait, 'case case-wait']].map(x => three(...x)).join('');
  };
  /* On a phone, the form comes right after the heading, with the goal and the calendar. The steps and the direct way follow it. */
  const talk = (from, L, h1) => {
    /* The address says what the visitor came for: a quote, a gift, a waiting list or another language. The heading and the browser title follow it before the form is ready.
       Another language than Japanese has an empty entry. It keeps the heading, and the browser title takes over its words, because the usual title speaks of Japanese. */
    const own = L.contact.heads, soft = t => L.code === 'ja' ? phrase(t, '\u200B') : t, heads = Object.fromEntries([['companies', GOAL.companies, own.company || (L.prices.more.find(r => r[0] === 'company') || [])[4]], ['gift', GOAL.gift, own.gift], ['languages', GOAL.languages, ''], ['group', 'group', own.wait], ['club', 'club', own.wait]].filter(([id]) => !off(id)).map(([, k, t]) => [k, soft(t)]));
    const follow = `<script>(function(h){var H=JSON.parse(h.getAttribute('data-heads')),html=h.innerHTML,words=h.textContent,title=document.title,q=location.search;window.headFor=function(goal,wait){var k=goal in H?goal:wait in H?wait:goal,t=H[k];if(t)h.textContent=t;else h.innerHTML=html;document.title=t===undefined?title:title.replace(/^.*?(?=\\s*[|｜])/,function(){return(t||words).replace(/[\\u00AD\\u200B]/g,'')})};var w=${LISTED};headFor((/[?&]goal=(\\d+)/.exec(q)||[])[1],w)})(document.getElementById('talk-h'))</script>`;
    return `<section class="tint talk" id="talk" aria-labelledby="talk-h"><div class="wrap talk-in"><div class="talk-a">${h1 ? `<h1 id="talk-h" data-heads="${attr(JSON.stringify(heads))}">${L.book.h1}</h1>${follow}` : `<h2 id="talk-h">${L.talk.h2}</h2>`}<p class="lead goal-lead">${L.talk.p}</p><p class="lead gift-lead">${L.gift ? L.gift.endP : L.contact.giftLead}</p><p class="lead company-lead">${L.contact.companyLead}</p>${S.availability[L.code] ? `<p class="free">${S.availability[L.code]}</p>` : ''}</div>${form(from, L)}<div class="talk-b">${steps(L, h1 ? 'h2' : 'h3')}${CHAT || MAIL ? `<div class="direct"><p>${L.contact.direct}</p>${CHAT ? waLink(L) : mailLink(L, 'btn btn-line')}</div>` : ''}</div></div></section>`;
  };

  const sound = key => media.find(f => f.replace(/\.\w+$/, '') === key) || '';

  /* Gift card. The page about gifts shows a sample. The page "card" lets Mariko write a real one and save it as a PDF. */
  const dateOf = (L, d) => new Intl.DateTimeFormat(L.tag || L.code, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  const cardBody = (up, c, v, print) => `<div class="card">${print ? '' : `<picture><source type="image/avif" srcset="${up}assets/pictures/coast-900.avif 900w, ${up}assets/pictures/coast-1536.avif 1536w" sizes="(min-width:56rem) 38vw, 60vw">`}<img src="${up}assets/pictures/coast-1536.webp" alt="" width="1536" height="1024"${print ? '>' : ' fetchpriority="high"></picture>'}${hanamaru('', 12)}<div class="card-in"><p class="card-top">${c.top}</p><p class="card-kana" lang="ja" style="--n:${v.kana.length}">${v.kana}</p><p class="card-to">${v.to}</p><p class="card-what">${v.what}</p><p class="card-by">${v.by}</p><p class="card-foot"><span class="card-no">${v.no || ''}</span><span class="card-until">${v.until}</span></p></div><p class="card-sign"><span lang="ja">古屋まり子</span><span>${S.siteUrl.replace(/^https?:\/\/|\/$/g, '')}</span></p></div>`;
  const sampleCard = L => { const c = L.gift.card, [to, kana, by] = c.sample; return { kana: kana || '日本語', to: c.to.replace('{x}', to), what: c.whats[1], by: c.by.replace('{x}', by), until: c.until.replace('{x}', dateOf(L, new Date(S.pricesYear + 3, 0, 31, 12))) }; };
  const card = (from, L) => `<figure class="sample">${cardBody(from.up, L.gift.card, sampleCard(L))}<figcaption>${L.gift.card.example}</figcaption></figure>`;
  const cardPage = () => {
    const own = langs.filter(L => L.gift), text = Object.fromEntries(own.map(L => [L.code, { tag: L.tag || L.code, ...L.gift.card }]));
    return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>ギフト券を作る</title>
<link rel="icon" href="../assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../assets/site.css"><style>
@page{size:A5 landscape;margin:0}
.make{display:grid;gap:36px;padding-block:32px 72px}.make h1{font-size:2.2rem}.make ol{list-style:decimal;padding-left:1.4em}.make form{display:grid;gap:18px}.make .card{width:100%;max-width:52rem}input[type=date]{width:100%;font:400 1.125rem/1.4 var(--serif);color:var(--ink);background:var(--field);border:2px solid var(--ink);padding:.6em .8em}
@container page (min-width:60rem){.make{grid-template-columns:24rem 1fr}.make header{grid-column:1/-1}}
@media print{html{font-size:16px!important}.make{display:block!important;padding:0!important;max-width:none}.make header,.make form{display:none}.make .card{position:absolute;left:0;top:0;width:210mm;max-width:none;height:147.6mm;border:0}}
</style></head><body><div class="all"><main class="wrap make"><header><h1>ギフト券を作る</h1><ol><li>お支払いを確認してから、下の欄に書いてください。</li><li>「印刷・PDF保存」を押し、送信先で「PDFに保存」を選びます。用紙はA5の横向きです。</li><li>できたPDFを、WhatsAppかメールで送ります。</li><li>番号、お名前、贈るもの、有効期限を、ノートに控えておいてください。</li></ol></header>
<form id="make" autocomplete="off"><div class="field"><label for="code">ギフト券の言語</label><select id="code">${own.map(L => `<option value="${L.code}">${L.name}</option>`).join('')}</select></div>
<div class="field"><label for="what">贈るもの</label><select id="what"></select></div>
<div class="field"><label for="to">受け取る方のお名前</label><input type="text" id="to"></div>
<div class="field"><label for="kana">お名前のカタカナ</label><input type="text" id="kana"></div>
<div class="field"><label for="by">贈り主のお名前</label><input type="text" id="by"></div>
<div class="field"><label for="until">有効期限（今日から3年）</label><input type="date" id="until"></div>
<div class="field"><label for="no">番号</label><input type="text" id="no"></div>
<div class="btns"><button type="submit" class="btn">印刷・PDF保存</button></div></form>
${cardBody('../', own[0].gift.card, sampleCard(own[0]), true)}</main></div>
<script>(() => {
  const T = ${json(text)}, $ = s => document.querySelector(s), f = $('#make').elements, d = new Date(), two = n => String(n).padStart(2, '0'), day = x => x.getFullYear() + '-' + two(x.getMonth() + 1) + '-' + two(x.getDate());
  f.no.value = day(d).slice(2).replace(/-/g, '') + '-1'; d.setFullYear(d.getFullYear() + 3); f.until.value = day(d);
  const kinds = () => { const n = Math.max(0, f.what.selectedIndex); f.what.replaceChildren(...T[f.code.value].whats.map(w => new Option(w, w))); f.what.selectedIndex = n < 1 ? 1 : n; };
  const draw = () => {
    const t = T[f.code.value], put = (k, v) => { $('.card-' + k).textContent = v; }, x = f.until.value ? new Date(f.until.value + 'T12:00:00') : null; $('.card').lang = f.code.value;
    put('top', t.top); put('what', f.what.value); const kana = f.kana.value.trim() || (f.to.value ? '日本語' : t.sample[1] || '日本語'); put('kana', kana); $('.card-kana').style.setProperty('--n', kana.length); put('to', t.to.replace('{x}', f.to.value || t.sample[0])); put('by', t.by.replace('{x}', f.by.value || t.sample[2]));
    put('until', x ? t.until.replace('{x}', new Intl.DateTimeFormat(t.tag, { day: 'numeric', month: 'long', year: 'numeric' }).format(x)) : ''); put('no', f.no.value);
  };
  f.code.addEventListener('change', kinds); $('#make').addEventListener('input', draw); $('#make').addEventListener('change', draw);
  $('#make').addEventListener('submit', e => { e.preventDefault(); for (const k of ['to', 'by']) if (!f[k].value.trim()) return f[k].focus(); draw(); print(); });
  /* Mariko's page passes on what the customer wrote: card/#l=es&w=1&to=Ana&by=Luis */
  const h = new URLSearchParams(location.hash.slice(1)); if (T[h.get('l')]) f.code.value = h.get('l'); kinds();
  if (h.has('w')) f.what.selectedIndex = Math.min(Math.max(+h.get('w') || 0, 0), f.what.options.length - 1); for (const k of ['to', 'by']) if (h.get(k)) f[k].value = h.get(k).slice(0, 60); draw();
})()</script></body></html>
`;
  };

  /* Printed pages end with the free lesson and a QR code. A finished PDF is offered when the folder "handouts" has one. */
  const paper = L => `<div class="wrap paper"><div><p class="paper-cta">${M(L, L.ui.ctaLong)}</p><p><b>Mariko Furuya</b></p><p>${S.siteUrl.replace(/^https?:\/\/|\/$/g, '')}</p></div>${qr(abs(L, 'home'))}</div>`;
  /* A4 poster for notice boards. Its page is not linked anywhere. Print it again after a change of the web address. */
  const poster = L => { const t = L.poster, up = '../../assets/'; return `<!doctype html>
<html lang="${L.code}"><head><meta charset="utf-8"><meta name="viewport" content="width=794"><meta name="robots" content="noindex"><title>${t.h.join(' ')}</title>
<link rel="icon" href="${up}icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}site.css"><style>
@page{size:A4;margin:0}
html{background:#DDE3F1}body{position:relative;width:210mm;height:296.8mm;margin:0 auto;overflow:hidden;background:#fff;color:#1B2A72;font-family:Schola,serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}body *{margin:0;max-width:none}
.sea{position:absolute;left:0;top:-7mm;width:210mm;height:140mm}
h1{position:absolute;left:16mm;top:131mm;font-weight:400;font-size:60pt;line-height:1.02;letter-spacing:-.012em;white-space:nowrap}h1 span{display:block;font-size:38pt;line-height:1.2;margin-top:1.5mm}
.who-am-i{position:absolute;left:16mm;top:182mm;display:flex;gap:9mm}.who-am-i img{display:block;width:33mm;height:33mm}.who-am-i p{font-size:18pt;line-height:1.3;white-space:nowrap}.who-am-i p+p{margin-top:4mm}.who-am-i .sign{font-family:Klee,serif;font-size:15.5pt;margin-top:2.5mm;letter-spacing:.06em}
.call{position:absolute;left:0;right:0;bottom:0;height:62mm;padding:0 16mm;display:flex;align-items:center;justify-content:space-between;background:#C7361B;color:#fff}.call b{display:block;font-size:${t.size}pt;line-height:1.1;white-space:nowrap}.call p{font-size:21pt;line-height:1.3;margin-top:2.5mm}.call p+p{font-size:15.5pt;margin-top:4mm}
.code{background:#fff;padding:4.2mm;line-height:0}.code .qr{width:38mm;height:38mm;fill:#111}
</style></head><body><main><img class="sea" src="${up}pictures/coast-1536.webp" alt=""><h1>${t.h[0]}<span>${t.h[1]}</span></h1>
<div class="who-am-i"><div>${S.photo ? `<img src="${up}${S.photo}" alt="">` : ''}<p class="sign" lang="ja">古屋まり子</p></div><div>${t.p.map(x => `<p>${x}</p>`).join('')}</div></div>
<div class="call"><div><b>${t.c}</b><p>${t.d}</p><p>${S.siteUrl.replace(/^https?:\/\/|\/$/g, '')}</p></div><div class="code">${qr(abs(L, 'home'))}</div></div></main></body></html>
`; };
  /* One A4 page for companies and schools, for somebody who has to show the offer to a colleague. It uses the texts of the page for companies.
     The email address is printed only when it belongs to the domain of the site. */
  const company = L => {
    const p = L.companies, up = '../../assets/', row = id => L.prices.more.find(r => r[0] === id), host = S.siteUrl.replace(/^https?:\/\/|\/$/g, ''), page = abs(L, 'companies'), ja = L.code === 'ja', items = a => a.map(([t, d]) => `<li><b>${t}${p.phrases ? '.' : ''}</b> ${M(L, d)}</li>`).join(''), stop = ja ? '。' : '. ';
    const own = MAIL && MAIL.endsWith(`@${host}`) ? `<p><a href="${coded(`mailto:${MAIL}`)}">${coded(MAIL)}</a></p>` : '';
    return `<!doctype html>
<html lang="${L.code}"><head><meta charset="utf-8"><meta name="viewport" content="width=794"><meta name="robots" content="noindex"><title>${plain(p.h1)} | Mariko Furuya</title>
<link rel="icon" href="${up}icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}site.css"><style>
@page{size:A4;margin:0}
html{background:#DDE3F1}html body{width:210mm;height:296.6mm;margin:0 auto;overflow:hidden;background:#fff;color:#1B2A72;font:11pt/1.4 ${ja ? 'Kaku' : 'Schola'},serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}body *,body p+p{margin:0;max-width:none}main{height:100%;padding:0!important;display:flex;flex-direction:column}
.pad{padding-inline:16mm}a{color:inherit;text-decoration:none}main :is(p,li){line-height:${ja ? 1.55 : 1.4}}
.top-c{display:flex;align-items:center;gap:3mm;padding-top:9.5mm;font-size:12.5pt}.top-c .hana{width:9mm;height:9mm}.top-c b+span{font-size:10.5pt;letter-spacing:.06em}.top-c a{margin-left:auto}
html h1,html[lang=ja] h1{font-size:${ja ? 31 : 38}pt;line-height:1.08;letter-spacing:-.015em;margin-top:5.5mm}main .lead{font-size:13pt;margin-top:3mm}
html h2,html[lang=ja] h2{font-size:15.5pt;line-height:1.2;letter-spacing:0;margin-bottom:2.4mm}
.band{background:#EEF3FC;padding-block:5mm 4.6mm;margin-top:5.5mm}.band dl{display:grid;grid-template-columns:69mm 1fr}.band dt{white-space:nowrap}.band dt span{display:block;font-size:16.5pt;line-height:1.2}.band i{font-size:10.5pt;line-height:1.15;color:#C2370F}.band dd{color:#C2370F;line-height:1.35}.band :is(dt,dd){border-top:.3mm solid #B9C7E8;min-height:12.6mm;display:flex;flex-direction:column;justify-content:center;padding-block:.8mm}
.two,.cost{display:grid;grid-template-columns:1fr 1.1fr;gap:9mm}.two{margin-top:6.5mm}:is(.two,.band) li+li{margin-top:1.9mm}.band ul{display:grid;grid-template-columns:1fr 1fr;gap:4mm 10mm}.band li+li{margin:0}.band li b{display:block}
.two img{float:left;width:26mm;height:26mm;margin:.8mm 4.5mm 1.5mm 0}.two p+p{margin-top:2mm}
.way{display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;margin-top:6mm}.way li{padding-left:11mm;position:relative}.way span{position:absolute;left:0;top:-1.6mm;font-size:21pt;line-height:1.3;color:#C2370F}.way b{display:block}.cost{margin-block:auto 6.5mm}.cost p{border-top:.6mm solid #1B2A72;padding-top:2mm}.cost b{display:block;font-size:20pt;line-height:1.25;font-weight:400}
.call{background:#C7361B;color:#fff;min-height:46mm;flex:none;padding:4.5mm 16mm;display:flex;align-items:center;justify-content:space-between;gap:9mm}.call b{display:block;font-size:16pt;line-height:1.25;text-wrap:balance}.call p{font-size:12.5pt}.call b+p{margin-top:2mm}.call p+p{margin-top:1mm}
.code{background:#fff;padding:3.2mm;line-height:0;flex:none}.code .qr{width:28.5mm;height:28.5mm;fill:#111}@media print{html{background:#C7361B}}
</style></head><body><main><div class="pad"><p class="top-c">${hanamaru('', 12)}<b>Mariko Furuya</b><span lang="ja">古屋まり子</span><a href="${S.siteUrl}">${host}</a></p><h1>${p.h1}</h1><p class="lead">${p.lead}</p></div>
<div class="band pad">${p.phrases ? `<h2>${p.phrases.h2}</h2><dl>${p.phrases.rows.map(([a, b, c]) => `<dt><span lang="ja">${a}</span><i lang="ja-Latn">${b}</i></dt><dd><span>${c}</span></dd>`).join('')}</dl>` : `<h2>${p.use.h2}</h2><ul>${items(p.use.items)}</ul>`}</div>
<div class="two pad"><div>${p.phrases ? `<h2>${p.use.h2}</h2><ul>${items(p.use.items)}</ul>` : `<h2>${p.schools.h2}</h2>${ps(L, p.schools.p)}`}</div><div><h2>${p.proof.h2}</h2>${S.photo ? `<img src="${up}${S.photo}" alt="">` : ''}<p>${L.about.p[1].match(/^.*?[.。]/)[0]}</p>${ps(L, p.proof.p)}<p>${rated(L, L.home.proof[0])}${stop}${L.home.proof[1]}${stop.trim()}</p></div></div>${p.phrases ? '' : `
<ol class="way pad">${L.contact.next.company.map(([t, d], i) => `<li><span lang="ja">${KANJI[i][0]}</span><b>${t}</b>${i ? d : L.contact.companyLead.match(/^.*?[.。]/)[0]}</li>`).join('')}</ol>`}
<div class="cost pad">${[row('company'), off('workshop') ? null : row('workshop')].filter(Boolean).map(r => `<p><b>${M(L, r[3])}</b>${r[0] === 'company' ? '' : `${r[1]}${ja ? '。' : ' '}`}${M(L, r[2])}</p>`).join('')}</div>
<div class="call"><div><b>${p.end}</b><p>${p.endP}</p><p><a href="${page}">${page.replace(/^https?:\/\/|\/$/g, '')}</a></p>${own}</div><div class="code">${qr(page)}</div></div></main></body></html>
`.replace(/\b(e-mails?|Co-author)\b/gi, '<span class="nb">$1</span>'); };
  const pdf = (from, L, key, name = 'PDF', cls = 'btn btn-line') => handouts.includes(`${L.code}-${key}.pdf`) ? `<a class="${cls}" href="${from.up}${L.code}/${L.slugs[key]}.pdf">${name}</a>` : '';
  const say = (L, key, text) => `<button type="button" class="say" data-say="${text}"${sound(key) ? ` data-audio="${sound(key)}"` : ''} hidden>${icons.play}<span>${L.ui.listen}</span></button>`;

  const pages = {
    home(from, L) {
      const h = L.home, next = L.slugs.mini === undefined ? 'lessons' : 'mini', all = L.compact, CARD = { [`contact?goal=${GOAL.trip}`]: 'trip', [`contact?goal=${GOAL.exam}`]: 'exam' };
      return `<main id="main">
${S.hero.file ? `<section class="hero own"><div class="art"><img src="${from.up}assets/${S.hero.file}"${S.hero.small ? ` srcset="${from.up}assets/${S.hero.small} 900w, ${from.up}assets/${S.hero.file} 1600w" sizes="(min-width: 62rem) 48vw, 100vw"` : ''} alt="${attr(S.hero.alt || '')}" width="1600" height="1200" fetchpriority="high"></div>` : `<section class="hero"><div class="art" aria-hidden="true">${scene(from, 'coast', 'night', 1536, 1024, '(min-width: 62rem) 73vw, 100vw', true)}</div>`}
<div class="wrap hero-in"><div class="hero-text"><h1>${h.h1}</h1><p class="lead">${h.lead}</p><div class="btns"><a class="btn" href="${book(from, L)}" data-first>${M(L, L.ui.ctaLong)}</a><a class="btn btn-line" href="${url(from, L, next)}">${L.ui.tryMini}</a></div><p class="after">${M(L, h.after)} <a href="${all ? '#prices' : url(from, L, 'lessons')}">${h.afterLink}</a></p>
<div class="proof">${photo(from, 84, 'round', false)}<p><a href="#reviews"><b>${rated(L, h.proof[0])}</b></a><br>${ext(BOOK, h.proof[1], L)}</p></div></div></div></section>
<section data-study aria-labelledby="q"><h2 class="wrap q" id="q">${h.study.q}</h2>${strip(from, L, h.study, url(from, L, next))}</section>
<section class="wrap section"><h2 class="mid">${h.goals.h2}</h2><ul class="goals">${h.goals.items.map(([v, w, ht, t, p, a, to]) => `<li${all && CARD[to] ? ` id="${CARD[to]}"` : ''}>${vignette(from, v, w, ht)}<h3>${t}</h3><p>${p}</p>${a ? `<a class="more" href="${go(from, L, to)}">${a}</a>` : ''}</li>`).join('')}</ul>
${h.goals.also ? `<p class="lead goals-also">${h.goals.also.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, to) => `<a href="${go(from, L, to)}">${t}</a>`)}</p>` : ''}</section>
<section class="tint" id="me" style="margin-top:var(--gap)"><div class="wrap split me"><div class="side">${photo(from, 300)}<p class="sign" lang="ja">古屋まり子</p></div><div><h2>${h.me.h2}</h2><div class="lead">${ps(L, h.me.p)}</div>${S.video ? `<video controls preload="none" playsinline src="${from.up}assets/media/${S.video}"></video>` : ''}<ul class="facts">${h.me.list.map(([t, k]) => `<li><span>${t}</span>${k ? ext(LINKS[k], L.ui.source, L) : ''}</li>`).join('')}</ul>${L.slugs.about !== undefined ? `<a class="more" href="${url(from, L, 'about')}">${h.me.link}</a>` : ''}</div></div></section>
${opinions(L, 'reviews')}
${split(L.prices.h2, `${prices(from, L, all)}${all ? '' : `<a class="more" href="${url(from, L, 'lessons')}">${L.ui.prices}</a>`}`, 'prices')}
${split(L.faqs.h2, faq(L, all ? L.faqs.items : L.faqs.items.slice(0, 5)))}
</main>${talk(from, L)}${footer(from, L, 'home')}`;
    },
    lessons(from, L) {
      const p = L.lessons;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" data-first href="${book(from, L)}">${L.ui.cta}</a></div>`)}
<div class="wrap">${prices(from, L, true)}</div>
${split(p.paths.h2, `<ul class="list">${p.paths.items.map(([t, d, a, to]) => `<li><h3>${t}</h3><p>${d}</p>${a ? `<a class="more" href="${go(from, L, to)}">${a}</a>` : ''}</li>`).join('')}</ul>`)}
${split(p.method.h2, `<div class="lead">${ps(L, p.method.p)}</div>`)}
${split(p.rules.h2, `<div class="lead">${ps(L, p.rules.p)}</div>`)}
${split(L.faqs.h2, faq(L, L.faqs.items))}
${end(from, L, 'lessons')}</main>${footer(from, L, 'lessons')}`;
    },
    trip(from, L) {
      const p = L.trip, q = `?goal=${GOAL.trip}`;
      return `<main id="main"><div class="wrap head head-pic"><div><h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="btns"><a class="btn" data-first href="${book(from, L, q)}">${L.ui.cta}</a></div></div>${vignette(from, 'torii', 610, 450)}</div>
${priceLine(L, p, book(from, L, `${q}&amp;people=1`))}
${study(L, p.phrases, phraseRows(L, p.phrases.rows, 'phrase'))}
<div class="wrap print-row"><button type="button" class="btn btn-line js-only" data-print>${p.print}</button>${pdf(from, L, 'trip')}</div>${paper(L)}
${split(p.plan.h2, plan(p.plan.items))}
${end(from, L, 'trip', q)}</main>${footer(from, L, 'trip')}`;
    },
    exam(from, L) {
      const p = L.exam, q = `?goal=${GOAL.exam}`;
      return `<main id="main"><div class="wrap head head-pic"><div><h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="btns"><a class="btn" data-first href="${book(from, L, q)}">${L.ui.cta}</a></div></div>${vignette(from, 'brush', 570, 452)}</div>
${priceLine(L, p)}
${split(p.levels.h2, `<table class="levels"><thead><tr><th scope="col">${p.levels.head[0]}</th><th scope="col">${p.levels.head[1]}</th></tr></thead><tbody>${p.levels.rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td class="lead">${b}</td></tr>`).join('')}</tbody></table><p style="margin-top:1.6em">${p.levels.after} <a href="${url(from, L, 'test')}">${p.levels.link}</a></p>`)}
${split(p.work.h2, `<div class="lead">${ps(L, p.work.p)}</div>${ext(LINKS.jlpt, p.work.link, L, 'more')}<br>${ext(LINKS.jpf, p.work.jpf, L, 'more next-to')}`)}
${end(from, L, 'exam', q)}</main>${footer(from, L, 'exam')}`;
    },
    mini(from, L) {
      const p = L.mini, no = (i, t) => `<div class="step-h"><span class="sq" aria-hidden="true"><span lang="ja">${KANJI[i][0]}</span></span><h2>${t}</h2></div>`;
      const text = { say: p.say, right: p.train.right, wrong: p.train.wrong, check: p.check, ok: p.ok, no: p.no, back: p.back, done: p.done, doneP: M(L, p.doneP), cta: L.ui.cta, contact: book(from, L), again: p.again, next: p.next, sounds: ['ramen', 'ramen1', 'ramen2', 'ramen3'].map(sound) };
      return `<main id="main">${head(L, p)}
<section id="s1" data-study class="mini"><div class="wrap">${no(0, p.read.h2)}<p class="lead">${p.read.p}</p></div>${strip(from, L, { cells: [['ラ', 'ra'], ['ー', p.read.long], ['メ', 'me'], ['ン', 'n']], word: 'rāmen', note: p.read.note, done: p.read.done }, '')}</section>
<section id="s2" class="mini"><div class="wrap">${no(1, p.taste.h2)}<p class="lead">${p.taste.p}</p>
<div class="taste">${vignette(from, 'ramen', 548, 504)}<div><div class="picks" role="group" aria-label="${attr(p.taste.h2)}">${p.say.map((s, i) => `<button type="button" data-pick="${i}" aria-pressed="${i ? 'false' : 'true'}">${s[0]}</button>`).join('')}</div>
<div aria-live="polite"><p class="line" lang="ja">ラーメンは <span id="stem">${p.say[0][1]}</span><span class="gap-in" id="tail">${p.say[0][2]}</span>です。</p><p class="ro" lang="ja-Latn" id="roma">${p.say[0][3]}</p><p class="tip" id="tip">${p.say[0][4]}</p></div>${say(L, 'ramen', `ラーメンは${p.say[0][1]}${p.say[0][2]}です。`)}</div></div></div></section>
<section id="s3" class="mini"><div class="wrap">${no(2, p.train.h2)}<p class="lead">${p.train.p}</p>
<div class="train"><div class="art-train" aria-hidden="true">${scene(from, 'train', 'train-night', 836, 470, '', false)}</div><div><dl class="talkline"><dt>${p.train.you}</dt><dd><span lang="ja">この電車は京都に行きますか。</span><i lang="ja-Latn">Kono densha wa Kyōto ni ikimasu ka.</i>${say(L, 'kyoto-1', 'この電車は京都に行きますか。')}</dd><dt>${p.train.staff}</dt><dd><span lang="ja">いいえ、次の電車です。</span><i lang="ja-Latn">Iie, tsugi no densha desu.</i>${say(L, 'kyoto-2', 'いいえ、次の電車です。')}</dd></dl>
<p class="ask-s">${p.train.q}</p><div class="btns" id="board"><button type="button" class="btn btn-line" data-board="0">${p.train.opts[0]}</button><button type="button" class="btn btn-line" data-board="1">${p.train.opts[1]}</button></div><p class="tip" id="board-tip" role="status"></p></div></div></div></section>
<section id="s4" class="mini"><div class="wrap">${no(3, p.test.h2)}<p class="lead">${p.test.p}</p><div class="quiz quiz-s" id="check" aria-live="polite"><button type="button" class="btn" id="check-start">${p.start}</button><noscript><p>${L.test.nojs}</p></noscript></div><p class="small" id="voice-note" hidden>${L.ui.voice}</p><p class="small" id="no-voice" hidden>${L.ui.noVoice}</p></div></section>
${!L.words ? '' : study(L, L.words, `<div class="duo"><div><h3>${L.words.a}</h3>${wordRows(L, L.words.rowsA)}</div><div><h3>${L.words.b}</h3>${wordRows(L, L.words.rowsB)}</div></div>`)}
<script type="application/json" id="mini-text">${json(text)}</script><template id="flower">${hanamaru('hana-wait', 8)}</template>
${end(from, L, 'mini')}</main>${footer(from, L, 'mini')}`;
    },
    companies(from, L) {
      const p = L.companies, to = `${url(from, L, 'contact')}?goal=${GOAL.companies}`, [course, shop] = L.contact.ask;
      /* Two requests, two buttons. The form and the subject of the email say which one it is. */
      const both = first => `<a class="btn"${first} href="${to}">${course}</a>${off('workshop') ? '' : `<a class="btn btn-line" href="${to}&amp;what=workshop">${shop}</a>`}`;
      return `<main id="main">${head(L, p, `<div class="btns">${both(' data-first')}</div>${pdf(from, L, 'companies', p.sheet, 'more')}`)}
${priceLine(L, p)}
${p.phrases ? study(L, p.phrases, phraseRows(L, p.phrases.rows, 'work')) : ''}
${split(p.use.h2, list(L, p.use.items))}
${split(p.proof.h2, `<div class="lead">${ps(L, p.proof.p)}</div>`)}
${split(p.schools.h2, `<div class="lead">${ps(L, p.schools.p)}</div>`, 'schools')}
<section class="wrap end" aria-labelledby="end"><h2 id="end">${p.end}</h2><div><p class="lead">${p.endP}</p><div class="btns">${both('')}</div></div></section></main>${footer(from, L, 'companies')}`;
    },
    about(from, L) {
      const p = L.about;
      return `<main id="main"><div class="wrap split me head"><div class="side">${photo(from, 300, '', false)}<p class="sign" lang="ja">古屋まり子</p></div><div><h1>${p.h1}</h1><div class="lead">${ps(L, p.p)}</div></div></div>
${split(p.works.h2, `<div class="lead">${ps(L, p.works.p)}</div>${ext(LINKS.marugoto, p.works.link, L, 'more')}`)}
${opinions(L)}
${end(from, L, 'about')}</main>${footer(from, L, 'about')}`;
    },
    test(from, L) {
      const p = L.test;
      const text = { q: p.q, read: p.read, gap: p.gap, dunno: p.dunno, again: p.again, send: p.send, see: p.see, contact: url(from, L, 'contact'), results: p.results.map(([a, b, to]) => [a, b, go(from, L, to)]) };
      return `<main id="main">${head(L, p)}
<div class="wrap"><div class="quiz" id="quiz" aria-live="polite"><div class="quiz-q"><p class="ask big" lang="ja">日本語</p><div><noscript><p>${p.nojs}</p></noscript><button type="button" class="btn" id="start">${p.start}</button></div></div></div><p style="margin-top:18px">${p.note}</p></div>
<script type="application/json" id="quiz-text">${json(text)}</script><template id="flower">${hanamaru('hana-wait', 8)}</template>
</main>${footer(from, L, 'test')}`;
    },
    contact(from, L) {
      return `<main id="main">${talk(from, L, true)}</main>${footer(from, L, 'contact')}`;
    },
    privacy(from, L) {
      const p = L.privacy;
      /* Tax number and address follow the name when they are set. The script turns the encoded address into a link. The sixth point is about the host of the site. */
      const mail = S.contact.email ? `<dt>${L.contact.email}</dt><dd><a data-mail="${S.contact.email}"${CHAT ? ` href="https://wa.me/${CHAT}">WhatsApp` : '>'}</a><span class="no-js at"></span></dd>` : '';
      const legal = (S.legal.taxNumber ? `<dt>NIF</dt><dd>${esc(S.legal.taxNumber)}${S.legal.address ? `, ${esc(S.legal.address)}` : ''}</dd>` : '') + mail;
      return `<main id="main"><div class="wrap head" style="display:block"><h1>${p.h1}</h1></div><div class="wrap"><dl class="qa">${p.items.map(([t, d], i) => `<dt>${t}</dt><dd>${i === 5 && S.host === 'firebase' ? p.firebase : d}${i === 1 ? [S.contact.formEndpoint && p.service, S.booking.cal && p.cal, (S.byCard || S.payments.paypal) && p.pay].filter(Boolean).map(t => ' ' + t).join('') : ''}</dd>${i === 0 ? legal : ''}`).join('')}</dl></div></main>${footer(from, L, 'privacy')}`;
    },
    local(from, L) {
      const p = L.local;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" data-first href="${book(from, L)}">${L.ui.cta}</a></div>`)}
${priceLine(L, p)}
${split(p.h2, `<div class="lead">${ps(L, p.p)}</div><a class="more" href="${url(from, L, 'lessons')}">${L.ui.prices}</a>`)}
${end(from, L, 'local')}</main>${footer(from, L, 'local')}`;
    },
    kana(from, L) {
      const p = L.kana, rows = 'あa いi うu えe おo|かka きki くku けke こko|さsa しshi すsu せse そso|たta ちchi つtsu てte とto|なna にni ぬnu ねne のno|はha ひhi ふfu へhe ほho|まma みmi むmu めme もmo|やya - ゆyu - よyo|らra りri るru れre ろro|わwa - - - をo|んn - - - -'.split('|').map(r => r.split(' '));
      const kata = c => String.fromCodePoint(c.codePointAt(0) + 0x60);
      const table = (t, f) => `<div class="kana-t"><h2>${t}</h2><table><tbody>${rows.map(r => `<tr>${r.map(x => x === '-' ? '<td></td>' : `<td><span class="k" lang="ja">${f(x[0])}</span><span class="ro" lang="ja-Latn">${x.slice(1)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      return `<main id="main">${head(L, p, `<div class="btns"><button type="button" class="btn js-only" data-print>${p.print}</button>${pdf(from, L, 'kana')}<a class="btn btn-line" href="${url(from, L, 'mini')}">${p.link}</a></div>`)}
<section data-study class="kana-s"><div class="wrap study-tools"><p>${p.how}</p>${toggle(L)}</div>${sheet(L, 'list', `<div class="kana-2">${table(p.hira, c => c)}${table(p.kata, kata)}</div>`, true)}</section>${paper(L)}
<section class="wrap section"><div class="split"><div class="side"><h2>${p.h2}</h2>${sheets.includes(`kana-${L.code}.webp`) ? `<a class="sheet-pic" href="${from.up}${L.code}/${L.slugs.kana}.pdf"><img src="${from.up}assets/pictures/kana-${L.code}.webp" alt="${attr(`${p.h1} (PDF)`)}" width="1000" height="1414" loading="lazy"></a>` : ''}</div><div><div class="lead">${ps(L, p.p)}</div></div></div></section>
${end(from, L, 'kana')}</main>${footer(from, L, 'kana')}`;
    },
    kids(from, L) {
      const p = L.kids, q = `?goal=${GOAL.kids}`;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" data-first href="${book(from, L, q)}">${L.ui.cta}</a></div>`)}
${priceLine(L, p)}
${p.study ? `<section data-study aria-labelledby="q" class="section"><h2 class="wrap q" id="q">${p.study.q}</h2>${strip(from, L, p.study, '')}</section>` : ''}
${split(p.who.h2, list(L, p.who.items))}
${split(p.how.h2, `<div class="lead">${ps(L, p.how.p)}</div>`)}
${split(p.faqH2, faq(L, p.items))}
${end(from, L, 'kids', q)}</main>${footer(from, L, 'kids')}`;
    },
    languages(from, L) {
      const p = L.languages, q = `?goal=${GOAL.languages}`;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" data-first href="${book(from, L, q)}">${L.ui.cta}</a></div>`)}
${priceLine(L, p)}
${split(p.who.h2, list(L, p.who.items))}
${split(p.how.h2, `<div class="lead">${ps(L, p.how.p)}</div>`)}
${split(p.faqH2, faq(L, p.items))}
${end(from, L, 'languages', q, p.end && { ...p, cta: L.ui.cta })}</main>${footer(from, L, 'languages')}`;
    },
    live(from, L) {
      const p = L.live, q = `?goal=${GOAL.live}`;
      return `<main id="main"><div class="wrap head head-pic"><div><h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="btns"><a class="btn" data-first href="${book(from, L, q)}">${L.ui.cta}</a></div></div><div class="art-train" aria-hidden="true">${scene(from, 'train', 'train-night', 836, 470, '', true)}</div></div>
${priceLine(L, p, book(from, L, `${q}&amp;people=1`))}
${study(L, p.phrases, phraseRows(L, p.phrases.rows, 'live'))}
<section class="wrap section"><h2 class="mid">${p.plan.h2}</h2>${plan(p.plan.items, ' plan-2')}${off('companies') ? '' : `<p class="lead after-plan">${p.after} <a href="${url(from, L, 'companies')}">${p.link}</a></p>`}</section>
${end(from, L, 'live', q)}</main>${footer(from, L, 'live')}`;
    },
    gift(from, L) {
      const p = L.gift, q = `?goal=${GOAL.gift}`, to = url(from, L, 'contact');
      return `<main id="main"><div class="wrap head head-card"><div><h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="btns"><a class="btn" data-first href="${to}${q}">${p.cta}</a></div></div>${card(from, L)}</div>
${split(p.rowsH2, `<ul class="also gifts">${p.rows.map(([t, d, c], i) => `<li><span><b>${t}</b> ${d}${L.code === 'ja' ? '。' : '. '}<a href="${to}${q}&amp;gift=${i}">${p.cta}<span class="vh">: ${t}</span></a></span><strong>${priced(L, c)}</strong></li>`).join('')}</ul><p class="small fx-note" hidden>${L.prices.fx}</p>`)}
${split(p.stepsH2, `<ol class="next wide">${p.steps.map(([t, d], i) => `<li><span class="sq" aria-hidden="true"><span lang="ja">${KANJI[i][0]}</span></span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`)}
${split(L.faqs.h2, faq(L, p.items))}
${end(from, L, 'gift', q, p)}</main>${footer(from, L, 'gift')}`;
    },
    names(from, L) {
      const p = L.names, all = NAMES[L.code], kana = all.find(([n]) => n === p.sample)[1], line = `わたしは${kana}です。`;
      const latin = { ル: 'ru', シ: 'shi', ア: 'a', ラ: 'ra', イ: 'i', エ: 'e', マ: 'ma', レ: 're', ナ: 'na', ク: 'ku', ロ: 'ro', サ: 'sa', ン: 'n', ネ: 'ne' }, r = [...kana].map(c => latin[c]), roman = r.join('');
      const text = { long: L.mini.read.long, sound: !!p.rule, code: L.code, sample: p.sample, kana, me: p.me, hello: p.hello, site: S.siteUrl.replace(/^https?:\/\/|\/$/g, '') };
      return `<main id="main">${head(L, p)}
<section class="wrap name-tool"><form class="name-form js-only" id="name-form"><label for="who">${p.label}</label><div><input type="text" id="who" autocomplete="given-name" autocapitalize="words" spellcheck="false" maxlength="40"><button class="btn" type="submit">${p.go}</button></div></form>
<div id="name-out" aria-live="polite"><div id="name-yes"><ol class="signs" id="name-signs">${[...kana].map((c, i) => `<li><span class="sq"><span lang="ja">${c}</span></span><span class="ro" lang="ja-Latn">${r[i]}</span></li>`).join('')}</ol>
<p class="name-line" id="name-line" lang="ja">${line}</p><p class="ro" id="name-roman" lang="ja-Latn">Watashi wa ${roman[0].toUpperCase() + roman.slice(1)} desu.</p><p id="name-me">${p.me.replace('{x}', p.sample)}</p>
<p class="small" id="name-rule" hidden>${p.rule}</p><div class="btns js-only">${say(L, 'name', line).replace('class="say"', 'class="say btn btn-line"')}<button type="button" class="btn btn-line" id="name-save">${p.save}</button></div></div>
<p class="lead" id="name-none" hidden>${p.none}</p></div>
<p class="name-next">${M(L, p.next)}</p><div class="btns"><a class="btn" href="${book(from, L)}">${L.ui.cta}</a>${CHAT ? waLink(L, 'btn btn-line', p.ask, p.hello.replace('{x}', p.sample)).replace('<a ', '<a id="name-ask" ') : MAIL ? `<a class="btn btn-line" id="name-ask" href="${mailTo(L, p.hello.replace('{x}', p.sample))}">${p.askMail}</a>` : ''}</div></section>
${split(p.how, `<div class="lead">${ps(L, p.p)}</div>`)}
<section class="wrap section"><details class="names-all"><summary><h2>${p.list}</h2></summary><p class="names-note">${p.note}</p><ul class="names">${all.map(([n, k]) => `<li><span>${n}</span> <span lang="ja">${k}</span></li>`).join('')}</ul></details></section>
<script type="application/json" id="name-text">${json(text)}</script><script src="${from.up}assets/names.js" defer></script>
${end(from, L, 'names')}</main>${footer(from, L, 'names')}`;
    },
    pay(from, L) {
      const p = L.pay, r = L.prices.rows, W = S.payments, name = id => L.prices.more.find(x => x[0] === id)[1].replace(/[.。]$/, ''), two = L.prices.head.slice(1);
      /* Text, price for one, price for two, paid every month, the same in Japanese for Mariko.
         The end of this page has two versions. What is paid every month can be stopped. For everything else only the withdrawal in the first 14 days is left. pay.js shows the one that goes with the choice. */
      const items = [[p.plan, 'oneMonth', 'twoMonth', 1, '毎週のプラン'], [r[1][0], 'one', 'two', 0, '1回だけのレッスン'], [r[2][0], 'oneTrip', 'twoTrip', 0, '旅行の6回コース'], [r[3][0], 'oneLive', 'twoLive', 0, '日本で暮らすための12回'], [name('kids'), 'kidsMonth', 'kidsTwo', 1, '子ども・中高生'], [name('group'), 'groupMonth', '', 1, 'グループ'], [name('club'), 'readingClub', '', 0, '読書会'], [p.other, '', '', 0, 'その他']], none = ['live', 'kids', 'group', 'club'].map((k, i) => off(k) ? i + 3 : -1);
      const amount = (k, month) => { const x = money(L, S.prices[k]); return month ? p.month.replace('{x}', x) : x; };
      const text = { code: L.code, site: HOME, answer: JA.answer, forTeacher: '先生用', items: items.map(([t, a, b, m, j]) => [t, a, b, m, j]), prices: S.prices, links: S.links, card: W.card || '', paypal: W.paypal, wa: CHAT, mail: S.contact.email, month: p.month, badAmount: p.badAmount, badLink: L.code === 'ja' ? phrase(p.badLink, '\u200B') : p.badLink, hello: p.hello, subject: p.h1, people: two.map(plain), stops: p.stops, stopEx: p.stopEx, stopHello: p.stopHello, stopSubject: p.stopH2, withdrawSubject: p.withdrawH2, required: L.contact.required, ja: ['1名', '2名'], jaStops: ['月末でプランを終了したい', '契約を解除したい（最初の14日間）'], money: money(L, 7).replace('7', '{x}'), comma: !['en', 'ja'].includes(L.code) };
      return `<main id="main"><div class="wrap head"><h1>${p.h1}</h1><div><p class="lead">${p.lead}</p><p class="first">${p.first[0]} <a href="${book(from, L)}">${L.code === 'ja' ? phrase(p.first[1]) : p.first[1]}</a></p></div></div>
<script>if(location.hash.length>1)document.documentElement.classList.add('coded')</script><div class="wrap pay-in"><form class="talk-box form" id="pay" novalidate autocomplete="off"><fieldset class="field" aria-describedby="e-what"><legend>${p.what}</legend><p class="err" id="e-what" role="alert"></p><div class="options">${items.map(([t, a, b, m], i) => none.includes(i) ? '' : `<label><input type="radio" name="what" value="${i}"${i ? '' : ' checked'}><span>${t}</span>${a ? `<strong data-item="${i}">${amount(a, m)}</strong>` : ''}</label>`).join('')}</div></fieldset>
<fieldset class="field" id="pay-people"><legend class="vh">${L.contact.people}</legend>${chips('people', two, 0, ' two')}</fieldset>
<div class="field" id="pay-amount" hidden><label for="amount">${p.amount}</label><input type="text" inputmode="decimal" id="amount" name="amount" autocomplete="off" aria-describedby="e-amount"><p class="err" id="e-amount" role="alert"></p></div>
<p class="total" aria-live="polite"><span>${p.total}</span><strong id="total">${amount('oneMonth', 1)}</strong></p>
${S.byCard ? `<div id="card" hidden><a class="btn wide" id="by-card" href="#">${p.card}</a><p class="small">${p.cardP} <span id="renew" hidden>${p.renew}</span><span id="once" hidden>${p.once}</span></p></div>` : ''}${W.paypal ? `<a class="btn${S.byCard ? ' btn-line' : ''} wide" id="by-paypal" href="#" hidden>${p.paypal}</a>` : ''}${W.bizum ? `<p class="bizum">${p.bizum.replace('{x}', esc(W.bizum))}</p>` : ''}
<div class="ask-bank"><p>${M(L, p.askP)}</p><div class="btns">${CHAT ? `<a class="btn${S.byCard || W.paypal ? ' btn-line' : ''}" id="ask-wa" href="${wa(L)}" target="_blank" rel="noopener">${p.askWa}</a>` : ''}<a class="btn${CHAT || S.byCard || W.paypal ? ' btn-line' : ''}" id="ask-mail" hidden>${p.askMail}</a>${mailLink(L, `btn${CHAT ? ' btn-line' : ''} no-js`)}</div>${MAIL ? '<p class="no-js"><b class="at"></b></p>' : ''}</div></form></div>
${split(`<span data-for="plan">${p.stopH2}</span><span data-for="rest" hidden>${p.withdrawH2}</span>`, `<p data-for="plan">${M(L, p.stopP)} <span id="stop-ex">${M(L, p.stopEx)}</span></p><p data-for="rest" hidden>${M(L, p.withdrawP)}</p>${W.portal ? `<p data-for="plan"><a class="more" href="${W.portal}" target="_blank" rel="noopener">${p.portal}<span class="vh"> (${L.ui.newTab})</span></a></p>` : ''}${fallback(L, L.contact.nojs)}<form class="form stop" id="stop" novalidate><fieldset class="field"><legend>${p.stopWhat}</legend><div class="options">${p.stops.map((t, i) => `<label${i ? '' : ' data-for="plan"'}><input type="radio" name="stop-what" value="${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset><div class="field"><label for="stop-name">${L.contact.name}</label><input type="text" id="stop-name" name="name" autocomplete="name" aria-describedby="e-stop"><p class="err" id="e-stop" role="alert"></p></div><div class="btns">${CHAT ? `<button class="btn btn-line" type="submit" value="wa" disabled>${p.stopWa}</button>` : ''}<button class="btn btn-line" type="submit" value="mail" disabled>${p.stopMail}</button></div></form>`, 'stop-plan')}
<script type="application/json" id="pay-text">${json(text)}</script>${script(from, 'pay.js')}</main>${footer(from, L, 'pay')}`;
    },
    missing(from, L) {
      const p = L.notFound;
      return `<main id="main"><div class="wrap head" style="display:block"><h1>${p.h1}</h1><p lang="ja" style="font-size:clamp(3rem,11vw,8rem);line-height:1.2;margin-top:.4em">${p.kana}</p><p class="lead">${[p.romaji, p.meaning].filter(Boolean).join(', ')}</p><div class="btns"><a class="btn" href="${url(from, L, 'home')}">${p.link}</a></div></div></main>${footer(from, L, 'missing')}`;
    }
  };

  const site = S.siteUrl.replace(/\/?$/, '/');
  const abs = (L, key) => `${site}${L.code}/${L.slugs[key] ? L.slugs[key] + '/' : ''}`;
  const person = { '@type': 'Person', '@id': site + '#mariko', name: 'Mariko Furuya', alternateName: '古屋まり子', jobTitle: 'Japanese teacher', url: site, knowsLanguage: ['ja', 'es', 'en', 'fr', 'de', 'nl', 'zh'], alumniOf: { '@type': 'CollegeOrUniversity', name: 'Meiji University' }, ...(S.reviews.linkPlatforms ? { sameAs: [LINKS.superprof, LINKS.tusclases] } : {}), ...(S.photo ? { image: site + 'assets/' + S.photo } : {}) };
  /* Google shows this title above the address in its results. It reads it from the first page of the domain, which leads to the page in the visitor's language. */
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': site + '#site', name: 'Mariko Furuya', alternateName: ['古屋まり子', new URL(site).host], url: site, publisher: { '@id': site + '#mariko' } };
  const ld = (L, key) => {
    const P = S.prices, offer = (name, price) => ({ '@type': 'Offer', name: plain(name), price, priceCurrency: 'EUR' });
    const she = { ...person, workLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressCountry: 'ES' } } };
    if (key === 'home') return { '@context': 'https://schema.org', ...she };
    if (key === 'about') return { '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs(L, 'about'), mainEntity: she };
    const service = (name, description, offers) => ({ '@context': 'https://schema.org', '@type': 'Service', name: plain(name), description: plain(fill(L, description)), serviceType: 'Japanese lessons', areaServed: { '@type': 'Place', name: 'Worldwide' }, availableChannel: { '@type': 'ServiceChannel', serviceUrl: abs(L, 'contact') }, provider: person, offers });
    const r = L.prices.rows;
    if (key === 'lessons') return service(L.lessons.h1, L.lessons.lead, [offer(r[0][0], P.oneMonth), offer(r[1][0], P.one), offer(r[2][0], P.oneTrip)]);
    if (key === 'trip') return service(L.trip.h1, L.trip.lead, [offer(L.trip.h1, P.oneTrip)]);
    if (key === 'exam') return service(L.exam.h1, L.exam.lead, [offer(L.exam.h1, P.oneMonth)]);
    if (key === 'kids') return service(L.kids.h1, L.kids.lead, [offer(L.kids.h1, P.kidsMonth)]);
    if (key === 'live') return service(L.live.h1, L.live.lead, [offer(L.live.h1, P.oneLive)]);
    if (key === 'languages') return { ...service(L.languages.h1, L.languages.lead, [offer(L.languages.h1, P.oneMonth)]), serviceType: 'Language lessons' };
    if (key === 'gift') return service(L.gift.h1, L.gift.lead, L.gift.rows.map(([t, , c]) => offer(t, P[c.slice(1, -1)])));
    return null;
  };
  /* The path "Home, page" that search engines show in place of the bare address */
  const crumbs = (L, key) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Mariko Furuya', 'home'], [L.foot[key] || plain(L[key].h1 || L.talk.h2), key]].map(([name, k], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(name), item: abs(L, k) })) });

  const doc = (L, key, from, body, meta) => {
    const alts = key === 'missing' || UNLISTED.includes(key) || !S.searchLanguages.includes(L.code) ? '' : langs.filter(X => X.slugs[key] !== undefined && S.searchLanguages.includes(X.code)).map(X => `<link rel="alternate" hreflang="${X.code}" href="${abs(X, key)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${key === 'home' ? site : abs(langs[0], key)}">`;
    const data = key === 'missing' || UNLISTED.includes(key) ? [] : [key === 'home' ? website : null, ld(L, key), key === 'home' ? null : crumbs(L, key)].filter(Boolean);
    return `<!doctype html>
<html lang="${L.tag || L.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${attr(fill(L, meta.title))}</title>
<meta name="description" content="${attr(fill(L, meta.desc || ''))}">
${UNLISTED.includes(key) ? '<meta name="robots" content="noindex">\n' : found(L) && key !== 'missing' ? '' : '<meta name="robots" content="noindex,nofollow">\n'}${key === 'missing' ? '' : `<link rel="canonical" href="${abs(L, key)}">${alts}
<meta property="og:type" content="website"><meta property="og:locale" content="${L.og}"><meta property="og:site_name" content="Mariko Furuya"><meta property="og:title" content="${attr(fill(L, meta.title))}"><meta property="og:description" content="${attr(fill(L, meta.desc))}"><meta property="og:url" content="${abs(L, key)}"><meta property="og:image" content="${site}assets/share-${L.code}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
`}${S.googleVerification ? `<meta name="google-site-verification" content="${S.googleVerification}">` : ''}<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#051B2C" media="(prefers-color-scheme:dark)">
<script>(function(d){try{var l=localStorage,t=l.getItem('theme'),z=l.getItem('size');if(t)d.dataset.theme=t;if(z)d.style.setProperty('--z',z)}catch(e){}d.classList.add('js')})(document.documentElement)</script>
<link rel="icon" href="${from.up}favicon.ico" sizes="32x32"><link rel="icon" href="${from.up}assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${from.up}assets/icon-180.png">
${(L.code === 'ja' ? ['klee-600', 'klee-600-ja', 'kaku-400'] : ['schola-regular', 'schola-bold', 'klee-600']).map(f => `<link rel="preload" href="${from.up}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="${from.up}assets/site.css">
<script src="${from.up}assets/site.js" defer></script>
${data.map(x => `<script type="application/ld+json">${json(x)}</script>\n`).join('')}</head>
<body data-up="${from.up}">
<a class="skip" href="#main">${L.ui.skip}</a>
<div class="all">
${nav(from, L, key)}
${together(body.replace(/(Marugoto Gramática )B1-2(?=<\/cite>|』)/g, '$1<span class="nb">B1-2</span>'))}
</div>
${dock(from, L, key)}</body>
</html>
`;
  };
  return { pages, doc, abs, site, siteData: json(website), poster, company, cardPage, rating: ratings };
}
