/* Correction mode for Mariko. Any page opens in it with ?fix at the end of the address, for example ja/?fix
   A tap on a sentence opens a small window with that sentence. The corrections stay in this browser until she publishes them.
   With the key of her editing page (edit/), the button at the bottom publishes them. Without it, she sends the list to Joel. */
(async () => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k in n && k !== 'lang' ? n[k] = v : n.setAttribute(k, v); n.append(...kids); return n; };
  const up = document.body.dataset.up || '../', code = document.documentElement.lang.slice(0, 2), here = location.pathname;
  await new Promise((ok, no) => { const s = el('script', { src: `${up}assets/github.js`, 'data-up': up }); s.onload = ok; s.onerror = no; document.head.append(s); });
  const S = window.Site, NAMES = { ja: '日本語', es: 'スペイン語', ca: 'バレンシア語', en: '英語', de: 'ドイツ語', fr: 'フランス語', nl: 'オランダ語' };

  /* ---------- From the text of the source to the text on the page, and back ---------- */
  const lists = {}, load = async c => lists[c] ||= await (await fetch(`${up}edit/texts/${c}.json`, { cache: 'no-cache' })).json();
  const norm = s => s.replace(/[\u00AD\u200B]/g, '').replace(/\s+/g, ' ').trim();
  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const box = document.createElement('template');
  const html = (raw, values) => raw.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1').replace(/\{(\w+)\}/g, (m, k) => values[k] ?? m);
  const plain = (raw, values) => { box.innerHTML = html(raw, values); return norm(box.content.textContent); };
  /* The typed text gets back what she did not see: places for prices, links, book titles and marks around Japanese words. */
  const PIECE = /\{(\w+)\}|\[([^\]]+)\]\(([^)]+)\)|<(\w+)([^>]*)>(.*?)<\/\4>/g;
  const rebuild = (raw, typed, values, c) => {
    let out = escape(typed.replace(/\s*\n\s*/g, c === 'ja' ? '' : ' ').trim()), at = 0, silent = '';
    for (const [piece] of raw.matchAll(PIECE)) {
      const shown = escape(plain(piece, values));
      if (!shown) {   // a rule that is not decided yet: it goes back behind the sentence with the amount before it, or to the end
        if (piece[0] !== '{') continue;
        const end = at ? out.slice(at).search(/[.。]/) : -1; if (end < 0) { silent += piece; continue; }
        at += end + 1; out = out.slice(0, at) + piece + out.slice(at); at += piece.length; continue;
      }
      let i = out.indexOf(shown, at); if (i < 0) i = out.search(new RegExp(shown.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s')));
      /* A rule brings its own space, so the one before it goes. */
      const from = i > 0 && /^\s/.test(values[piece.slice(1, -1)] || '') && /\s/.test(out[i - 1]) ? i - 1 : i;
      if (i > -1) { out = out.slice(0, from) + piece + out.slice(i + shown.length); at = from + piece.length; }
    }
    if (c !== 'ja') {
      let inside = 0;
      out = out.split(/(<[^>]+>)/).map(x => { if (x[0] === '<') { inside += x[1] === '/' ? -1 : 1; return x; } return inside ? x : x.replace(/[\u3040-\u30FF\u4E00-\u9FFF々〜]+/g, '<span lang="ja">$&</span>'); }).join('');
    } else if (raw.includes('<wbr>')) out = out.replace(/([、。・])(?=.)|([\u3041-\u3096])(?=[\u4E00-\u9FFF\u30A1-\u30FA])/g, '$&<wbr>');
    return out + silent;
  };

  /* ---------- Style ---------- */
  const FONT = '"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",Meiryo,sans-serif';
  document.head.append(el('style', {}, `
.fix-bar{position:fixed;inset:auto 0 0;z-index:40;background:#1B2A72;color:#fff;padding:12px 16px calc(12px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:center;font:400 16px/1.5 ${FONT}}
.fix-bar p{margin:0;flex:1 1 9rem;max-width:34rem}.fix-bar :is(button,a),.fix-box :is(button,.b){font:700 16px/1.3 ${FONT};padding:.7em 1.1em;border:2px solid #fff;background:none;color:#fff;border-radius:0;cursor:pointer;text-decoration:none;display:inline-block}
.fix-box{width:min(40rem,calc(100vw - 24px));max-height:calc(100dvh - 24px);border:2px solid #1B2A72;padding:20px;background:#fff;color:#1B2A72;font:400 17px/1.6 ${FONT};overflow:auto;overscroll-behavior:contain}.fix-box::backdrop{background:rgba(3,18,30,.55)}
.fix-box :is(button,.b){border-color:#1B2A72;color:#1B2A72}:is(.fix-bar,.fix-box) :is(button,.b).go{background:#C7361B;border-color:#C7361B;color:#fff}.fix-bar .go:disabled{opacity:.5;cursor:default}.fix-box label{display:block;font-weight:700;margin-top:12px}.fix-box textarea{font:400 17px/1.6 ${FONT};width:100%;min-height:3.4em;margin:4px 0 0;background:#fff;color:#1B2A72;border:2px solid #1B2A72;border-radius:0;padding:.5em .7em;resize:vertical;field-sizing:content;max-height:60vh}.fix-box p{margin:0 0 10px;overflow-wrap:anywhere;max-width:none}.fix-box .small{font-size:15px;line-height:1.5}.fix-box .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.fix-box details{margin-top:16px;border-top:1px solid #B9C7E8;padding-top:12px}.fix-box summary{cursor:pointer;font-weight:700}
:is(.fix-bar,.fix-box)[lang]{font-weight:400}.fix-bar *,.fix-box *{font-family:${FONT}!important}
.fixed-text{outline:3px dashed #E5492A;outline-offset:3px}body{padding-bottom:9rem}.dock{display:none!important}
:is(p,h1,h2,h3,li,td,th,dt,dd,summary,label,legend,figcaption):not(.fix-bar *,.fix-box *,.site *):hover{cursor:pointer}`));

  /* ---------- The list of sentences on this site, with everything that is already corrected ---------- */
  const T = await load(code), V = T.values, newest = (c, raw) => { for (const l of [S.recent()[c], S.drafts()[c]]) { const e = (l || []).find(e => e[0] === raw); if (e) raw = e[1]; } return raw; };
  let all = [];
  const refresh = () => { all = T.texts.map(([path, raw]) => { const now = newest(code, raw); return { path, raw: now, shown: plain(now, V) }; }).filter(x => x.shown); };
  refresh();
  const HIDDEN = '.vh,.fx,svg,script,style,template', bare = n => { if (!n.querySelector(HIDDEN)) return norm(n.textContent); const c = n.cloneNode(true); $$(HIDDEN, c).forEach(x => x.remove()); return norm(c.textContent); };

  /* Puts a new text into the page that is open */
  const swap = (was, now) => {
    const a = plain(was, V); if (!a) return;
    const exact = $$('.all *').filter(n => n.textContent.length < a.length * 3 + 200 && !n.matches('script,style,template') && bare(n) === a && ![...n.children].some(k => bare(k) === a));
    for (const n of exact) { const keep = [...n.children].filter(k => k.matches(HIDDEN)); n.innerHTML = html(now, V); keep.forEach(k => k.matches('svg') ? n.prepend(k) : n.append(k)); n.classList.add('fixed-text'); }
    if (exact.length) return;
    const w = document.createTreeWalker($('.all'), NodeFilter.SHOW_TEXT), found = [];
    while (w.nextNode()) if (norm(w.currentNode.data).includes(a) && !w.currentNode.parentElement.closest('script,style,template')) found.push(w.currentNode);
    for (const t of found) { const l = /^\s/.test(t.data) ? ' ' : '', r = /\s$/.test(t.data) ? ' ' : ''; t.data = l + norm(t.data).replace(a, () => plain(now, V)) + r; t.parentElement.classList.add('fixed-text'); }
  };
  for (const list of [S.recent()[code], S.drafts()[code]]) for (const [was, now] of list || []) swap(was, now);
  if (!S.drafts()[code]) $$('.fixed-text').forEach(n => n.classList.remove('fixed-text'));

  /* Closed answers would hide their text. */
  $$('main details, .talk details').forEach(d => { d.open = true; });

  /* ---------- The bar at the bottom ---------- */
  const notes = v => v === undefined ? S.store('site-notes') || [] : S.store('site-notes', v.length ? v : null);
  const count = () => Object.values(S.drafts()).flat().length + (S.key() ? 0 : notes().length);
  const say = el('p', { role: 'status' }), go = el('button', { type: 'button', className: 'go' }), HOW = '直したい文を押してください。';
  const bar = el('div', { className: 'fix-bar', lang: 'ja' }, say, go, ...(S.key() ? [el('a', { href: `${up}edit/` }, '編集メニュー')] : []), el('button', { type: 'button', onclick: () => { try { sessionStorage.removeItem('fix'); } catch { /* fine */ } location.href = here; } }, '終わる'));
  const label = () => { const n = count(); go.textContent = S.key() ? `公開する（${n}）` : `Joelに送る（${n}）`; go.disabled = !n; go.hidden = !n; };
  say.textContent = HOW; document.body.append(bar); label();
  const STATE = { wait: '公開しています。あと1分ほどで、サイトに出ます。', done: '公開できました。', late: 'まだ公開中です。あとでもう一度見てください。', failed: '公開できませんでした。サイトは前のままです。Joelに知らせてください。' };
  const follow = () => S.watch(s => { say.textContent = STATE[s]; if (s === 'done') setTimeout(() => { say.textContent = HOW; }, 6000); });
  if (S.store('site-wait')) follow();

  const open = (...kids) => { const d = el('dialog', { className: 'fix-box', lang: 'ja' }, ...kids); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d; };
  const share = async (text, done) => { if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(text); done.textContent = 'コピーしました。Signalに貼り付けて、Joelに送ってください。'; } catch { done.textContent = text; } };

  go.addEventListener('click', async () => {
    if (S.key()) {
      go.disabled = true; say.textContent = '送っています。';
      try { await S.publishTexts(); $$('.fixed-text').forEach(n => n.classList.remove('fixed-text')); say.textContent = STATE.wait; follow(); } catch (e) { say.textContent = S.why(e); }
      label(); return;
    }
    const lines = []; for (const [c, list] of Object.entries(S.drafts())) { const v = (await load(c)).values; for (const [was, now] of list) lines.push(`${NAMES[c] || c}\n今：${plain(was, v)}\n→ ${plain(now, v)}`); }
    for (const x of notes()) lines.push(`${x.page}\n今：${x.old}\n→ ${x.now}`);
    const text = `サイトの直し（${lines.length}か所）\n\n${lines.join('\n\n')}`, done = el('p', { role: 'status' });
    const d = open(el('p', {}, `直した所は${lines.length}か所です。`), done, el('div', { className: 'row' }, el('button', { type: 'button', className: 'go', onclick: () => share(text, done) }, 'Joelに送る'), el('button', { type: 'button', onclick: () => { if (confirm('記録をすべて消しますか。')) { S.drafts({}); notes([]); location.reload(); } } }, '記録を消す'), el('button', { type: 'button', onclick: () => d.close() }, '閉じる')));
  });

  /* ---------- A tap on the page ---------- */
  const STOP = 'main,section,header,footer,form,nav,table,tbody,ul,ol,dl,.wrap,.split,.all,.page,.talk-box,.hero-text,.hero-in,.goals,.faq,.btns';
  const SKIP = '.site,.fix-bar,dialog,.sheet,.grip,select,input,textarea,.quiz button,.board,.picks,.sizes';
  /* Things that are no text have their own place on the editing page. */
  const PLACES = [['.cal,.times,.zone,.picked,.day-name', 'hours', '教える時間と休みの日'], ['.face,.art,.own', 'photos', '写真'], ['.say', 'voice', '声の録音'], ['.prices td,.also strong,.options strong', 'prices', '料金']];
  const find = target => {
    for (let n = target; n && !n.matches(STOP); n = n.parentElement) {
      const t = bare(n); if (!t) continue;
      const exact = all.find(x => x.shown === t); if (exact) return [exact];
      const parts = []; let rest = t;
      for (const x of all.filter(x => x.shown.length > 1 && t.includes(x.shown)).sort((a, b) => b.shown.length - a.shown.length)) if (rest.includes(x.shown)) { parts.push({ ...x, at: t.indexOf(x.shown) }); rest = rest.replace(x.shown, '\u0000'); }
      if (parts.length && rest.replace(/[\u0000\s.,:;、。()（）≈]/g, '').length < t.length * 0.4) return parts.sort((a, b) => a.at - b.at);
    }
    return null;
  };
  const area = (text, lang) => { const a = el('textarea', { value: text, lang, rows: Math.min(12, Math.ceil(text.length / (lang === 'ja' ? 17 : 30)) + 1) }); return a; };
  const edit = (target, parts, place) => {
    const link = target.closest('a[href]'), all2 = [], done = el('p', { role: 'status' }), mine = S.drafts()[code] || [];
    const field = (c, values, x, title) => { const a = area(plain(x.raw, values), c); all2.push({ c, values, x, a, was: a.value }); return el('label', {}, title, a); };
    const others = el('details', {}, el('summary', {}, 'ほかの言葉の同じ文も直す'), el('p', { className: 'small' }, '読み込んでいます。'));
    others.addEventListener('toggle', async () => {
      if (!others.open || others.dataset.ready) return; others.dataset.ready = 1;
      const kids = []; for (const c of Object.keys(NAMES)) { if (c === code) continue; const t = await load(c).catch(() => null); if (!t) continue; for (const p of parts) { const e = t.texts.find(e => e[0] === p.path); if (e) kids.push(field(c, t.values, { path: p.path, raw: newest(c, e[1]) }, NAMES[c])); } }
      others.lastChild.replaceWith(kids.length ? el('div', {}, ...kids, el('p', { className: 'small' }, 'ほかの13の言葉は、下の「Joelに頼む」から知らせてください。')) : el('p', {}, 'ほかの言葉に同じ文はありません。'));
    });
    const keep = () => {
      const d2 = S.drafts(); let n = 0;
      for (const { c, values, x, a, was } of all2) {
        if (norm(a.value) === norm(was) || !norm(a.value)) continue; n++;
        /* The same words can stand at several places. All of them change. */
        const raws = c === code ? [...new Set(all.filter(y => y.shown === x.shown).map(y => y.raw))] : [x.raw];
        for (const raw of raws) { const now = rebuild(raw, a.value, values, c); if (now === raw) continue; S.add(d2, c, [raw, now]); if (c === code) swap(raw, now); }
      }
      S.drafts(d2); refresh(); label(); d.close(); if (n) say.textContent = S.key() ? '直しました。終わったら「公開する」を押してください。' : '直しました。終わったら「Joelに送る」を押してください。';
    };
    const undo = parts.some(p => mine.some(e => e[1] === p.raw));
    const d = open(el('p', { className: 'small' }, parts.length > 1 ? 'この部分には、いくつかの文があります。直したい文を書きかえてください。' : '文を書きかえて「保存する」を押してください。同じ文は、サイトのどのページでも変わります。'),
      ...parts.map((p, i) => field(code, V, p, parts.length > 1 ? `${i + 1}` : '文')),
      ...(parts.some(p => /\{(?!year|rating|count|firstLessonMinutes)\w+\}/.test(p.raw)) ? [el('p', { className: 'small', style: 'margin-top:8px' }, '金額は、メニューの「料金」で変えます。サイト全体の金額が一度に変わります。')] : []),
      ...(NAMES[code] ? [others] : []), done,
      el('div', { className: 'row' }, el('button', { type: 'button', className: 'go', onclick: keep }, '保存する'),
        ...(undo ? [el('button', { type: 'button', onclick: () => { const v = S.drafts(); v[code] = mine.filter(e => !parts.some(p => p.raw === e[1])); if (!v[code].length) delete v[code]; S.drafts(v); location.reload(); } }, 'この直しを取り消す')] : []),
        ...(place && S.key() ? [el('a', { className: 'b', href: `${up}edit/#${place[1]}` }, `「${place[2]}」を開く`)] : []),
        ...(link && !link.hash ? [el('button', { type: 'button', onclick: () => { location.href = link.href; } }, 'このリンクを開く')] : []),
        el('button', { type: 'button', onclick: () => share(`${location.href.replace(/\?fix/, '')}\n今：${parts.map(p => p.shown).join(' / ')}\nお願い：${all2.filter(f => norm(f.a.value) !== norm(f.was)).map(f => f.a.value).join('\n')}`, done) }, 'Joelに頼む'),
        el('button', { type: 'button', onclick: () => d.close() }, '閉じる')));
    d.scrollTop = 0;
  };
  /* No sentence of the list: she writes a note to Joel. */
  const note = (target, place) => {
    const old = bare(target).slice(0, 300), a = area('', 'ja'), done = el('p', { role: 'status' });
    const d = open(el('p', {}, place && S.key() ? `ここは「${place[2]}」のページで変えます。` : 'ここは、このページでは直せません。どう変えたいかを書いて、Joelに頼むことができます。'), ...(place && S.key() ? [] : [el('p', { className: 'small', lang: code }, old), el('label', {}, 'どう変えたいですか', a)]), done,
      el('div', { className: 'row' }, ...(place && S.key() ? [el('a', { className: 'b go', href: `${up}edit/#${place[1]}` }, `「${place[2]}」を開く`)] : [el('button', { type: 'button', className: 'go', onclick: () => { if (!a.value.trim()) { a.focus(); return; } if (S.key()) share(`${location.href.replace(/\?fix/, '')}\n今：${old}\nお願い：${a.value}`, done); else { notes([...notes(), { page: location.origin + here, old, now: a.value.trim() }]); label(); d.close(); } } }, S.key() ? 'Joelに送る' : '保存する')]), el('button', { type: 'button', onclick: () => d.close() }, '閉じる')));
  };
  addEventListener('click', e => {
    const t = e.target; if (!t.closest || t.closest(SKIP)) return;
    const place = PLACES.find(([s]) => t.closest(s)); let parts = place && place[1] !== 'prices' ? null : find(t);
    if (parts?.every(p => /^\{\w+\}$/.test(p.raw))) parts = null;   // a bare amount is changed with the prices
    if (!parts && !place && !bare(t)) return;
    e.preventDefault(); e.stopPropagation(); parts ? edit(t, parts, place) : note(place ? t.closest(place[0]) : t, place);
  }, true);
})();
