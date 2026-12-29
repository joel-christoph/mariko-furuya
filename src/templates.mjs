import { hanamaru, pics, arrows } from './art.mjs';

export const LINKS = {
  superprof: { es: 'https://www.superprof.es/profesora-nativa-titulada-con-anos-experiencia-preparacion-viaje-japon-noken-nivel-cero-hasta-literatura.html', fr: 'https://www.superprof.fr/langue-culture-japonaise-professeur-autochtone-intitulee-niveaux-universite-meiji.html' },
  voscours: 'https://www.voscours.fr/online/japonais/proffeseure-native-japonais-tous-niveaux-3322972',
  marugoto: 'https://md.jpf.go.jp/userfiles/file/2018/Lengua%20Japonesa/Gramatica/B1-2-ES.pdf#page=53',
  uab: 'https://portalrecerca.uab.cat/es/publications/uso-de-proverbios-japoneses-%E8%AB%BA-en-las-clases-de-nivel-b%C3%A1sico-selec',
  apje: 'https://www.apje.es/wordpress/ja/author/mariko-furuya/',
  koeln: 'https://co.jpf.go.jp/jp/japanische-sprache/fuer-japanischlehrkraefte/fortbildungskurse-fuer-lehrer/',
  jlpt: 'https://www.jlpt.jp/e/'
};
export const superprof = L => LINKS.superprof[L.code] || LINKS.superprof.es;

const plain = s => s.replace(/<[^>]+>/g, '').replace(/\u00AD/g, '');
const attr = s => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

export function make({ langs, S, fill }) {
  const M = (L, s) => fill(L, s);
  // Relative addresses, so the site works at any web address or folder.
  const url = (from, L, key, hash = '') => {
    const slug = L.slugs[key];
    if (slug === undefined) return url(from, L, 'home');
    return `${from.up}${L.code}/${slug ? slug + '/' : ''}${hash ? '#' + hash : ''}`;
  };
  const go = (from, L, to) => { const [k, h] = to.split('#'); return url(from, L, k, h); };
  const ext = (href, text, L, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}>${text}<span class="vh"> (${L.ui.newTab})</span></a>`;

  const nav = (from, L, key) => {
    const items = Object.entries(L.ui.nav).map(([k, t]) => `<li><a href="${url(from, L, k)}"${k === key ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
    const langLinks = langs.map(X => [X, `<a href="${url(from, X, X.slugs[key] === undefined ? 'home' : key)}" lang="${X.code}" hreflang="${X.code}"${X === L ? ' aria-current="true"' : ''}>${X.name}</a>`]);
    const cta = key === 'contact' ? '' : `<a class="btn" href="${url(from, L, 'contact')}">${L.ui.cta}</a>`;
    return `<header class="wrap top"><a class="brand" href="${url(from, L, 'home')}">${hanamaru('', 11)}<span>${L.code === 'ja' ? '古屋まり子' : `Mariko Furuya <span lang="ja">古屋まり子</span>`}</span></a>
<nav class="nav nav-d" aria-label="${L.ui.menu}"><ul>${items}</ul><details class="lang"><summary><span class="vh">${L.ui.language} </span>${L.name}</summary><ul>${langLinks.map(l => `<li>${l[1]}</li>`).join('')}</ul></details>${cta}</nav>
<details class="menu nav-m"><summary>${L.ui.menu}</summary><nav class="menu-panel" aria-label="${L.ui.menu}"><ul>${items}</ul>${cta}<div class="menu-langs" role="group" aria-label="${L.ui.language}">${langLinks.map(l => l[1]).join('')}</div></nav></details></header>`;
  };

  const footer = (from, L, key) => {
    const more = ['trip', 'exam', 'local', 'contact', 'privacy'].filter(k => L.slugs[k] !== undefined).map(k => `<li><a href="${url(from, L, k)}"${k === key ? ' aria-current="page"' : ''}>${plain(L[k].h1)}</a></li>`).join('');
    const ls = langs.map(X => `<li><a href="${url(from, X, X.slugs[key] === undefined ? 'home' : key)}" lang="${X.code}" hreflang="${X.code}"${X === L ? ' aria-current="true"' : ''}>${X.name}</a></li>`).join('');
    return `<footer class="wrap foot"><div class="who"><b>${L.code === 'ja' ? '古屋まり子' : 'Mariko Furuya'}</b>${L.ui.footerPlace}</div><nav aria-label="${L.ui.footerMore}"><ul style="columns:1">${more}</ul></nav><nav aria-label="${L.ui.language}"><ul>${ls}</ul></nav></footer>`;
  };
  const end = (from, L, key, goal = '') => {
    const slim = key === 'contact' || key === 'privacy' || key === 'missing';
    const cta = slim ? '' : `<section class="wrap end-cta" aria-labelledby="end"><h2 id="end">${L.home.end.h2}</h2><p class="lead">${L.home.end.p}</p><a class="btn" href="${url(from, L, 'contact')}${goal}">${L.ui.cta}</a></section>`;
    return `<div class="end">${cta}${footer(from, L, key)}</div>`;
  };

  const sheet = (L, mode, inner, tall) => `<div class="page${tall ? ' page-tall' : ''}" data-sheet="${mode}">${inner}<div class="sheet"></div>${mode === 'word' ? `<span class="grip-label" aria-hidden="true">${L.ui.sheetGrip}</span>` : ''}<button type="button" class="grip" role="slider" aria-label="${L.ui.sheetName}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" aria-valuetext="${L.ui.sheetOff}" data-on="${L.ui.sheetOn}" data-off="${L.ui.sheetOff}">${arrows}</button></div>`;
  const toggle = L => `<button type="button" class="btn btn-line" data-toggle data-cover="${L.ui.sheetCover}" data-uncover="${L.ui.sheetUncover}">${L.ui.sheetCover}</button>`;
  const phraseRows = rows => `<table class="rows"><tbody>${rows.map(([a, b, c]) => `<tr><th scope="row" class="jp" lang="ja">${a}</th><td class="ro" lang="ja-Latn">${b}</td><td class="me">${c}</td></tr>`).join('')}</tbody></table>`;
  const wordRows = (L, rows) => `<table class="rows"><tbody>${rows.map(([a, b, c]) => L.code === 'ja'
    ? `<tr><th scope="row" class="jp${/^[\x00-\x7F]/.test(a) ? ' latin' : ''}">${a}</th><td class="by">${b}</td><td class="me"${/^[\x00-\xFF]/.test(c) ? ' style="font-family:Schola,serif;font-size:1.7rem"' : ' lang="ja" '}>${c}</td></tr>`
    : `<tr><th scope="row" class="jp" lang="ja">${a}</th><td class="ro" lang="ja-Latn">${b}</td><td class="me">${c}</td></tr>`).join('')}</tbody></table>`;

  const KANJI = [['一', 'ichi'], ['二', 'ni'], ['三', 'san'], ['四', 'yon'], ['五', 'go'], ['六', 'roku']];
  const ps = (L, a) => a.map(p => `<p>${M(L, p)}</p>`).join('');
  const split = (h2, body, id = '') => `<section class="wrap section"${id ? ` id="${id}"` : ''}><div class="split"><h2>${h2}</h2><div>${body}</div></div></section>`;
  const head = (L, p, extra = '') => `<div class="wrap hero"><h1>${p.h1}</h1><div><p class="lead">${M(L, p.lead || '')}</p>${extra}</div></div>`;

  const pages = {
    home(from, L) {
      const h = L.home, s = h.study, latin = L.code === 'ja';
      const cells = s.cells.map(([k, r]) => `<div class="cell"><span class="kana${latin ? ' latin' : ''}" lang="${latin ? 'es' : 'ja'}">${k}</span><span class="ans" lang="${latin ? 'ja' : 'ja-Latn'}">${r}</span></div>`).join('');
      const word = `<div class="cell cell-pic">${pics[s.pic]}<span class="ans"${latin ? ' lang="ja"' : ''}>${s.word}</span>${hanamaru('hana-wait', 8)}</div>`;
      const who = S.photo ? `<img class="portrait side" src="${from.up}assets/${S.photo}" alt="Mariko Furuya" width="420" height="525" loading="lazy">` : `<p class="tate side" lang="ja">古屋まり子</p>`;
      return `<main id="main">
<div class="wrap hero"><h1>${h.h1}</h1><div><p class="lead">${h.lead}</p><div class="btns"><a class="btn" href="${url(from, L, 'contact')}">${L.ui.cta}</a><a class="btn btn-line" href="${url(from, L, 'lessons')}">${L.ui.prices}</a></div></div></div>
<section data-study aria-labelledby="q"><h2 class="wrap q" id="q">${s.q}</h2>${sheet(L, 'word', `<div class="cells" style="--n:${s.cells.length + 1}">${cells}${word}</div>`)}
<div class="wrap under"><p class="note">${s.note}</p><p class="done" role="status">${s.done} <a href="${url(from, L, s.doneTo || 'contact')}">${s.doneCta}</a></p></div></section>
${split(h.goals.h2, `<ul class="toc">${h.goals.items.map(([t, d, p, to]) => `<li><a href="${go(from, L, to)}"><span class="t">${t}</span><span class="dots" aria-hidden="true"></span><span class="p">${M(L, p)}</span><span class="d">${M(L, d)}</span></a></li>`).join('')}</ul>`)}
<section class="tint"><div class="wrap split">${who}<div><h2 style="margin-bottom:.7em">${h.who.h2}</h2><div class="lead">${ps(L, h.who.p)}</div><a class="more" href="${url(from, L, 'about')}">${h.who.link}</a></div></div></section>
<section class="section" data-study><div class="wrap study-tools"><div><h2 style="margin-bottom:.45em">${h.words.h2}</h2><p>${h.words.p}</p></div>${toggle(L)}</div>
${sheet(L, 'list', `<div class="duo"><div><h3>${h.words.a}</h3>${wordRows(L, h.words.rowsA)}</div><div><h3>${h.words.b}</h3>${wordRows(L, h.words.rowsB)}</div></div>`, true)}</section>
<section class="wrap section"><h2 style="margin-bottom:1.1em">${h.start.h2}</h2><ol class="steps">${h.start.steps.map(([k, r, t, p]) => `<li class="step"><span class="sq" aria-hidden="true"><span lang="ja">${k}</span></span>${r ? `<span class="ro" lang="ja-Latn" aria-hidden="true">${r}</span>` : ''}<h3>${t}</h3><p>${M(L, p)}</p></li>`).join('')}</ol></section>
${split(h.reviews.h2, `<p>${h.reviews.p}</p><ul class="rev" style="margin-top:1.4em">${[['Superprof', S.reviews.superprof, superprof(L)], ['Vos Cours', S.reviews.voscours, LINKS.voscours]].map(([n, r, u]) => `<li><span><b>${n}</b> ${M(L, h.reviews.line).replace('{rating}', r.rating.toFixed(1).replace('.', ['en', 'ja'].includes(L.code) ? '.' : ',')).replace('{count}', r.count)}</span>${ext(u, h.reviews.link.replace('{site}', n), L)}</li>`).join('')}</ul>`)}
</main>${end(from, L, 'home')}`;
    },
    lessons(from, L) {
      const p = L.lessons;
      return `<main id="main">${head(L, p)}
<div class="wrap"><table class="prices"><thead><tr>${p.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${p.rows.map(([id, n, w, c, note, to]) => `<tr id="${id}"><th scope="row" class="n">${to ? `<a href="${go(from, L, to)}">${n}</a>` : n}</th><td class="w">${M(L, w)}</td><td class="c"><b>${M(L, c)}</b>${M(L, note)}</td></tr>`).join('')}</tbody></table><div class="btns"><a class="btn" href="${url(from, L, 'contact')}">${L.ui.cta}</a></div></div>
${split(p.method.h2, `<div class="lead">${ps(L, p.method.p)}</div>`)}
${split(p.rules.h2, ps(L, p.rules.p))}
${split(p.faq.h2, `<dl class="faq">${p.faq.items.map(([q, a]) => `<dt>${q}</dt><dd>${M(L, a)}</dd>`).join('')}</dl>`)}
</main>${end(from, L, 'lessons')}`;
    },
    trip(from, L) {
      const p = L.trip;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" href="${url(from, L, 'contact')}?goal=0">${L.ui.cta}</a></div>`)}
<div class="wrap"><p class="price-line">${M(L, p.price)}</p><p style="margin-top:16px">${p.alt}</p></div>
<section class="section" data-study><div class="wrap study-tools"><div><h2 style="margin-bottom:.45em">${p.phrases.h2}</h2><p>${p.phrases.p}</p></div>${toggle(L)}</div>${sheet(L, 'list', phraseRows(p.phrases.rows), true)}</section>
${split(p.plan.h2, `<ol class="plan">${p.plan.items.map((t, i) => `<li><span class="sq" aria-hidden="true"><span lang="ja">${KANJI[i][0]}</span></span><span class="ro" lang="ja-Latn" aria-hidden="true">${KANJI[i][1]}</span><span>${t}</span></li>`).join('')}</ol>`)}
</main>${end(from, L, 'trip', '?goal=0')}`;
    },
    exam(from, L) {
      const p = L.exam;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" href="${url(from, L, 'contact')}?goal=2">${L.ui.cta}</a></div>`)}
<div class="wrap"><p class="price-line">${M(L, p.price)}</p><p style="margin-top:16px">${p.alt}</p></div>
${split(p.levels.h2, `<table class="levels"><thead><tr><th scope="col">${p.levels.head[0]}</th><th scope="col">${p.levels.head[1]}</th></tr></thead><tbody>${p.levels.rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td class="lead">${b}</td></tr>`).join('')}</tbody></table><p style="margin-top:1.6em">${p.levels.after} <a href="${url(from, L, 'test')}">${p.levels.link}</a></p>`)}
${split(p.work.h2, `<div class="lead">${ps(L, p.work.p)}</div>${ext(LINKS.jlpt, p.work.link, L, 'more')}`)}
</main>${end(from, L, 'exam', '?goal=2')}`;
    },
    companies(from, L) {
      const p = L.companies, goal = `?goal=${L.code === 'ja' ? 4 : 5}`;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" href="${url(from, L, 'contact')}${goal}">${p.cta}</a></div>`)}
<div class="wrap"><p class="price-line">${M(L, p.price)}</p></div>
${p.phrases ? `<section class="section" data-study><div class="wrap study-tools"><div><h2 style="margin-bottom:.45em">${p.phrases.h2}</h2><p>${p.phrases.p}</p></div>${toggle(L)}</div>${sheet(L, 'list', phraseRows(p.phrases.rows), true)}</section>` : ''}
${split(p.use.h2, `<ul class="list">${p.use.items.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>`)}
${split(p.proof.h2, `<div class="lead">${ps(L, p.proof.p)}</div>`)}
${split(p.schools.h2, ps(L, p.schools.p), 'schools')}
</main>${end(from, L, 'companies', goal)}`;
    },
    about(from, L) {
      const p = L.about;
      const face = S.photo ? `<img class="portrait side" src="${from.up}assets/${S.photo}" alt="Mariko Furuya" width="420" height="525">` : L.code === 'ja' ? `<p class="lead side" lang="en" style="font-family:var(--serif)">Mariko Furuya</p>` : `<p class="tate side" lang="ja">古屋まり子</p>`;
      return `<main id="main"><div class="wrap hero" style="display:block"><h1>${p.h1}</h1></div>
<div class="wrap split">${face}<div class="lead">${ps(L, p.p)}</div></div>
${split(p.works.h2, `<table class="works"><tbody>${p.works.rows.map(([y, t, k]) => `<tr><th scope="row" class="y">${y}</th><td>${t}</td><td class="s">${ext(LINKS[k], L.ui.source, L)}</td></tr>`).join('')}</tbody></table>`)}
${split(p.taught.h2, `<ul class="plain">${p.taught.items.map(t => `<li>${t}</li>`).join('')}</ul>`)}
</main>${end(from, L, 'about')}`;
    },
    test(from, L) {
      const p = L.test;
      const text = { q: p.q, read: p.read, gap: p.gap, dunno: p.dunno, again: p.again, send: p.send, see: p.see, note: p.note, contact: url(from, L, 'contact'), results: p.results.map(([a, b, to]) => [a, b, go(from, L, to)]) };
      return `<main id="main">${head(L, p)}
<div class="wrap"><div class="quiz" id="quiz" aria-live="polite"><div class="quiz-q"><p class="ask big" lang="ja">日本語</p><div><noscript><p>${p.nojs}</p></noscript><button type="button" class="btn" id="start">${p.start}</button></div></div></div><p style="margin-top:18px">${p.note}</p></div>
<script type="application/json" id="quiz-text">${json(text)}</script><template id="flower">${hanamaru('hana-wait', 8)}</template>
</main>${end(from, L, 'test')}`;
    },
    contact(from, L) {
      const p = L.contact, c = S.contact;
      const sel = (n, label, opts) => `<div class="field"><label for="${n}">${label}</label><select id="${n}" name="${n}">${opts.map(o => `<option>${o}</option>`).join('')}</select></div>`;
      const direct = [c.whatsapp && `<a class="btn btn-line" href="https://wa.me/${c.whatsapp.replace(/\D/g, '')}">${p.whatsapp}</a>`, c.email && `<a class="btn btn-line" href="mailto:${c.email}">${p.mail}</a>`].filter(Boolean).join('');
      const text = { goal: p.goal, level: p.level, when: p.when, name: p.name, email: p.email, required: p.required, badEmail: p.badEmail, copy: p.copy, copied: p.copied, failed: p.failed, subject: p.subject, subjectCompany: p.subjectCompany, companyIndex: L.code === 'ja' ? 4 : 5, endpoint: c.formEndpoint, mail: c.email };
      return `<main id="main">${head(L, p, direct ? `<div class="btns">${direct}</div>` : '')}
<div class="wrap talk"><div><form class="form" id="form" novalidate method="post" action="${c.formEndpoint || (c.email ? `mailto:${c.email}` : superprof(L))}">
${sel('goal', p.goal, p.goals)}${sel('level', p.level, p.levels)}
<fieldset class="field"><legend>${p.when} <small>(${p.optional})</small></legend><div class="checks">${p.whens.map(w => `<label><input type="checkbox" name="when" value="${w}">${w}</label>`).join('')}</div></fieldset>
<div class="field"><label for="name">${p.name}</label><input type="text" id="name" name="name" autocomplete="name" required data-need aria-describedby="e-name"><p class="err" id="e-name" role="alert"></p></div>
<div class="field"><label for="email">${p.email}</label><input type="email" id="email" name="email" autocomplete="email" required data-need aria-describedby="e-email"><p class="err" id="e-email" role="alert"></p></div>
<div class="field"><label for="message">${p.message} <small>(${p.optional})</small></label><textarea id="message" name="message"></textarea></div>
<div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
<p>${p.consent} <a href="${url(from, L, 'privacy')}">${p.privacy}</a></p>
<div><button class="btn" type="submit">${c.formEndpoint ? p.submit : p.prepare}</button></div></form>
<div class="out" id="copybox" hidden>${hanamaru('hana-wait', 8)}<h2 tabindex="-1">${p.ready}</h2><p id="copy-lead">${p.readyP}</p><pre id="text"></pre><div class="btns" style="margin:0"><button type="button" class="btn" id="copy">${p.copy}</button>${c.email ? '' : ext(superprof(L), p.open, L, 'btn btn-line')}</div></div>
<div class="out" id="sent" hidden>${hanamaru('hana-wait', 8)}<h2 tabindex="-1">${p.sent}</h2><p>${p.sentP}</p></div>
<noscript><p style="margin-top:20px">${ext(superprof(L), p.open, L)}</p></noscript></div>
<aside><h2 class="vh">${L.home.start.h2}</h2><ol class="next">${L.home.start.steps.map(([k, , t, d]) => `<li><span class="sq" aria-hidden="true"><span lang="ja">${k}</span></span><h3>${t}</h3><p>${M(L, d)}</p></li>`).join('')}</ol></aside></div>
<script type="application/json" id="form-text">${json(text)}</script>
</main>${end(from, L, 'contact')}`;
    },
    privacy(from, L) {
      const p = L.privacy;
      const legal = S.legal.taxNumber ? `<dt>NIF</dt><dd>${S.legal.taxNumber}${S.legal.address ? `, ${S.legal.address}` : ''}</dd>` : '';
      return `<main id="main"><div class="wrap hero" style="display:block"><h1>${p.h1}</h1></div><div class="wrap"><dl class="faq">${p.items.map(([t, d], i) => `<dt>${t}</dt><dd>${d}</dd>${i === 0 ? legal : ''}`).join('')}</dl></div></main>${end(from, L, 'privacy')}`;
    },
    local(from, L) {
      const p = L.local;
      return `<main id="main">${head(L, p, `<div class="btns"><a class="btn" href="${url(from, L, 'contact')}">${L.ui.cta}</a></div>`)}
<div class="wrap"><p class="price-line">${M(L, p.price)}</p></div>
${split(p.h2, `<div class="lead">${ps(L, p.p)}</div><a class="more" href="${url(from, L, 'lessons')}">${L.ui.prices}</a>`)}
</main>${end(from, L, 'local')}`;
    },
    missing(from, L) {
      const p = L.notFound;
      return `<main id="main"><div class="wrap hero" style="display:block"><h1>${p.h1}</h1><p lang="ja" style="font-size:clamp(3rem,11vw,8rem);line-height:1.2;margin-top:.4em">${p.kana}</p><p class="lead">${[p.romaji, p.meaning].filter(Boolean).join(', ')}</p><div class="btns"><a class="btn" href="${url(from, L, 'home')}">${p.link}</a></div></div></main>${end(from, L, 'missing')}`;
    }
  };

  const site = S.siteUrl.replace(/\/?$/, '/');
  const abs = (L, key) => `${site}${L.code}/${L.slugs[key] ? L.slugs[key] + '/' : ''}`;
  const person = { '@type': 'Person', '@id': site + '#mariko', name: 'Mariko Furuya', alternateName: '古屋まり子', jobTitle: 'Japanese teacher', url: site, knowsLanguage: ['ja', 'es', 'en', 'fr', 'de', 'nl'], alumniOf: { '@type': 'CollegeOrUniversity', name: 'Meiji University' }, sameAs: [LINKS.superprof.es, LINKS.voscours, LINKS.apje] };
  const ld = (L, key) => {
    if (key === 'home' || key === 'about') return { '@context': 'https://schema.org', ...person, ...(S.photo ? { image: site + 'assets/' + S.photo } : {}), workLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Alcossebre', addressRegion: 'Castellón', addressCountry: 'ES' } } };
    const offer = (p, c = 'EUR') => ({ '@type': 'Offer', price: p, priceCurrency: c, category: 'Paid' });
    const course = (name, description, price, load) => ({ '@type': 'Course', name: plain(name), description: plain(fill(L, description)), inLanguage: L.code, provider: { '@id': site + '#mariko', '@type': 'Person', name: 'Mariko Furuya' }, offers: offer(price), hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: load } });
    const P = S.prices, row = id => L.lessons.rows.find(r => r[0] === id);
    if (key === 'trip') return { '@context': 'https://schema.org', ...course(L.trip.h1, L.trip.lead, P.trip6, 'PT6H') };
    if (key === 'exam') return { '@context': 'https://schema.org', ...course(L.exam.h1, L.exam.lead, P.exam12, 'PT12H') };
    if (key === 'lessons') return { '@context': 'https://schema.org', '@graph': [person, course(row('group')[1], row('group')[2], P.group10, 'PT10H'), course(row('trip')[1], row('trip')[2], P.trip6, 'PT6H'), course(row('exam')[1], row('exam')[2], P.exam12, 'PT12H'), { '@type': 'Service', name: plain(row('private')[1]), provider: { '@id': site + '#mariko' }, areaServed: 'Europe', offers: offer(P.private) }] };
    return null;
  };

  const doc = (L, key, from, body, meta) => {
    const alts = key === 'missing' ? '' : langs.filter(X => X.slugs[key] !== undefined).map(X => `<link rel="alternate" hreflang="${X.code}" href="${abs(X, key)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${key === 'home' ? site : abs(langs[0], key)}">`;
    const data = key === 'missing' ? null : ld(L, key);
    return `<!doctype html>
<html lang="${L.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${attr(meta.title)}</title>
<meta name="description" content="${attr(fill(L, meta.desc || ''))}">
${S.public && key !== 'missing' ? '' : '<meta name="robots" content="noindex,nofollow">\n'}${key === 'missing' ? '' : `<link rel="canonical" href="${abs(L, key)}">${alts}
<meta property="og:type" content="website"><meta property="og:locale" content="${L.og}"><meta property="og:site_name" content="Mariko Furuya"><meta property="og:title" content="${attr(meta.title)}"><meta property="og:description" content="${attr(fill(L, meta.desc))}"><meta property="og:url" content="${abs(L, key)}"><meta property="og:image" content="${site}assets/share-${L.code}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
`}<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${from.up}assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${from.up}assets/icon-180.png">
${(L.code === 'ja' ? ['klee-600', 'klee-600-ja', 'kaku-400'] : ['schola-regular', 'schola-bold', 'klee-600']).map(f => `<link rel="preload" href="${from.up}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="${from.up}assets/site.css">
<script>document.documentElement.classList.add('js')</script>
<script src="${from.up}assets/site.js" defer></script>
${data ? `<script type="application/ld+json">${json(data)}</script>\n` : ''}</head>
<body>
<a class="skip" href="#main">${L.ui.skip}</a>
${nav(from, L, key)}
${body}
</body>
</html>
`;
  };
  return { pages, doc, abs, site };
}
