/* Correction mode for Mariko. Open any page with ?fix at the end of the address, for example ja/?fix
   A tap on a text opens a small window for the right text. The list stays in this browser until she sends it. */
(() => {
  const KEY = 'fixes', $ = s => document.querySelector(s);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const write = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* private window */ } };
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k in n ? n[k] = v : n.setAttribute(k, v); n.append(...kids); return n; };
  const clean = s => s.replace(/\s+/g, ' ').trim(), here = location.pathname;
  const BLOCK = 'p,h1,h2,h3,li,td,th,dt,dd,summary,figcaption,label,legend,button,a,small,option,pre', SKIP = '.site,.fix-bar,dialog,.sheet,.grip,select,input,textarea,.cal,.times,.quiz,.board';

  document.head.append(el('style', {}, `
.fix-bar{position:fixed;inset:auto 0 0;z-index:40;background:#1B2A72;color:#fff;padding:12px 16px calc(12px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:center;font:400 16px/1.5 "Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif}
.fix-bar p{margin:0;flex:1 1 14rem;max-width:34rem}.fix-bar button,.fix-box button{font:700 16px/1.3 "Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif;padding:.7em 1.1em;border:2px solid #fff;background:none;color:#fff;border-radius:0;cursor:pointer}.fix-bar .go,.fix-box .go{background:#C7361B;border-color:#C7361B;color:#fff}
.fix-box{width:min(38rem,calc(100vw - 24px));max-height:calc(100dvh - 24px);border:2px solid #1B2A72;padding:20px;background:#fff;color:#1B2A72;font:400 17px/1.6 "Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif}.fix-box::backdrop{background:rgba(3,18,30,.55)}
.fix-box button{border-color:#1B2A72;color:#1B2A72}.fix-box textarea{font:400 17px/1.6 "Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif;width:100%;min-height:8.5em;margin:6px 0 14px;background:#fff;color:#1B2A72;border:2px solid #1B2A72}.fix-box p{margin:0 0 12px;overflow-wrap:anywhere}.fix-box .row{display:flex;flex-wrap:wrap;gap:10px}
.fix-bar *,.fix-box *{font-family:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif!important;font-weight:400}.fix-box b,.fix-box button,.fix-bar button{font-weight:700}
.fixed-text{outline:3px dashed #E5492A;outline-offset:3px}body{padding-bottom:8rem}.dock{display:none!important}`));

  const count = () => read().length;
  const send = el('button', { type: 'button', className: 'go' }), bar = el('div', { className: 'fix-bar', lang: 'ja' }, el('p', {}, '直したい文を押してください。上のメニューからほかのページにも行けます。'), send, el('button', { type: 'button', onclick: () => { try { sessionStorage.removeItem('fix'); } catch { /* fine */ } location.href = location.pathname; } }, '終わる'));
  const label = () => { send.textContent = `Joelに送る（${count()}）`; };
  document.body.append(bar); label();

  /* Show earlier corrections again after a change of page */
  const mark = (n, text) => { n.classList.add('fixed-text'); if (!n.children.length) n.textContent = text; };
  for (const x of read().filter(x => x.page === here)) { const n = [...document.querySelectorAll(BLOCK)].find(m => clean(m.textContent) === x.old && !m.closest(SKIP)); if (n) { n.dataset.old = x.old; mark(n, x.now); } }

  const box = (...kids) => { const d = el('dialog', { className: 'fix-box', lang: 'ja' }, ...kids); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d; };
  const edit = n => {
    const old = n.dataset.old || clean(n.textContent), before = read().find(x => x.page === here && x.old === old), a = n.closest('a[href]');
    const area = el('textarea', { value: before ? before.now : old, lang: document.documentElement.lang }), d = box(
      el('p', {}, el('b', {}, '今の文')), el('p', { lang: document.documentElement.lang }, old), el('b', {}, '正しい文、またはメモ'), area,
      el('div', { className: 'row' },
        el('button', { type: 'button', className: 'go', onclick: () => { const now = clean(area.value), rest = read().filter(x => !(x.page === here && x.old === old)); if (now && now !== old) { rest.push({ page: here, old, now }); n.dataset.old = old; mark(n, now); } write(rest); label(); d.close(); } }, '保存する'),
        ...(before ? [el('button', { type: 'button', onclick: () => { write(read().filter(x => !(x.page === here && x.old === old))); location.reload(); } }, '取り消す')] : []),
        ...(a && !a.hash ? [el('button', { type: 'button', onclick: () => { location.href = a.href; } }, 'このページを開く')] : []),
        el('button', { type: 'button', onclick: () => d.close() }, '閉じる')));
  };
  addEventListener('click', e => {
    if (e.target.closest(SKIP)) return;
    const n = e.target.closest(BLOCK); if (!n || !clean(n.textContent)) return;
    e.preventDefault(); e.stopPropagation(); edit(n);
  }, true);

  const list = extra => { const pages = {}; for (const x of read()) (pages[x.page] ||= []).push(x); return `サイトの直し（${count()}か所）\n` + Object.entries(pages).map(([p, a]) => `\n${location.origin}${p}\n` + a.map(x => `今：${x.old}\n→ ${x.now}`).join('\n\n')).join('\n') + (extra ? `\n\nほかに気づいたこと\n${extra}` : ''); };
  send.addEventListener('click', () => {
    const extra = el('textarea', { placeholder: '例　この料金では受けられない、この写真を変えたい' }), done = el('p', { role: 'status' }), d = box(
      el('p', {}, `直した所は${count()}か所です。`), el('b', {}, 'ほかに気づいたこと'), extra, done,
      el('div', { className: 'row' },
        ...(navigator.share ? [el('button', { type: 'button', className: 'go', onclick: () => navigator.share({ text: list(extra.value.trim()) }).catch(() => {}) }, 'Signalなどで送る')] : []),
        el('button', { type: 'button', className: navigator.share ? '' : 'go', onclick: async () => { const t = list(extra.value.trim()); try { await navigator.clipboard.writeText(t); done.textContent = 'コピーしました。Signalに貼り付けて送ってください。'; } catch { extra.value = t; extra.select(); done.textContent = '上の文章をコピーしてください。'; } } }, 'コピー'),
        el('button', { type: 'button', onclick: () => { if (confirm('記録をすべて消しますか。')) { write([]); location.reload(); } } }, '記録を消す'),
        el('button', { type: 'button', onclick: () => d.close() }, '閉じる')));
  });
})();
