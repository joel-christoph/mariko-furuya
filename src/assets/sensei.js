/* Mariko's page: fills in the messages of src/replies.mjs. Times are Spanish times. */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const T = JSON.parse($('#data').textContent), f = $('#write').elements, h = new URLSearchParams(location.hash.slice(1));
  const SPAIN = 'Europe/Madrid', MIN = 60000, DAY = { weekday: 'long', day: 'numeric', month: 'long' }, HOUR = { hour: 'numeric', minute: '2-digit', hourCycle: 'h23' };
  const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) || '' : localStorage.setItem(k, v); } catch { return ''; } };

  /* ---------- Time ---------- */
  const wall = (ms, zone) => { const v = {}; for (const p of new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(ms)) v[p.type] = +p.value; return v; };
  const ahead = (ms, zone) => { const v = wall(ms, zone); return (Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute) - Math.floor(ms / MIN) * MIN) / MIN; };
  const fromField = s => { if (!s) return 0; const guess = Date.parse(s.slice(0, 16) + 'Z'), t = guess - ahead(guess, SPAIN) * MIN; return guess - ahead(t, SPAIN) * MIN; };
  const two = n => String(n).padStart(2, '0');
  const toField = ms => { const v = wall(ms, SPAIN); return `${v.year}-${two(v.month)}-${two(v.day)}T${two(v.hour)}:${two(v.minute)}`; };
  const first = (s, code) => code === 'fr' ? s.replace(/\b1 (?=janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/, '1er ') : s;
  const say = (ms, code, zone = SPAIN) => first(new Intl.DateTimeFormat(T.langs[code].tag, { ...DAY, ...HOUR, timeZone: zone }).format(ms), code);
  /* When Mariko is not in Spain, she also sees each time on her own clock. */
  const HERE = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || SPAIN; } catch { return SPAIN; } })();
  const dayIn = (ms, zone) => { const v = wall(ms, zone); return `${v.month}-${v.day}`; };
  const mine = ms => ms && ahead(ms, HERE) !== ahead(ms, SPAIN) ? `${HERE === 'Asia/Tokyo' ? '日本時間' : 'ここの時刻'} ${dayIn(ms, HERE) === dayIn(ms, SPAIN) ? new Intl.DateTimeFormat('ja', { ...HOUR, timeZone: HERE }).format(ms) : say(ms, 'ja', HERE)}` : '';
  /* Days with other hours: in Spanish time, and on the clock of this device if that is a different one */
  $$('[data-own]').forEach(n => {
    const [day, ...m] = n.dataset.own.split(' '), at = m.map(x => Date.parse(`${day}T00:00Z`) + x * MIN), span = zone => at.map(ms => new Intl.DateTimeFormat('ja', { ...HOUR, timeZone: zone }).format(ms)).join('〜');
    n.append(span(SPAIN) + (ahead(at[0], HERE) === ahead(at[0], SPAIN) ? '' : `（${HERE === 'Asia/Tokyo' ? '日本時間' : 'ここの時刻'} ${span(HERE)}）`));
  });
  const date = (s, code, minus = 0) => s ? first(new Intl.DateTimeFormat(T.langs[code].tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.parse(s + 'T12:00Z') - minus * 86400000), code) : '';

  /* ---------- Money ---------- */
  /* 85, 85,50 or 85.50, also 1.200 and 1,200.00. The same rule as on the payment page. */
  const number = s => { const m = String(s).normalize('NFKC').trim().replace(/^€\s*|\s*(?:€|ユーロ)$/, '').match(/^(\d{1,3}(?:([.,'’\s])\d{3})(?:\2\d{3})*|\d+)(?:([.,])(\d{1,2}))?$/); return !m || (m[3] && m[3] === m[2]) ? 0 : +`${m[1].replace(/\D/g, '')}.${m[4] || 0}`; };
  const money = (n, code) => n ? T.langs[code].money.replace('{x}', Number.isInteger(n) ? n : n.toFixed(2).replace('.', T.langs[code].comma ? ',' : '.')) : '';

  /* ---------- How to pay Mariko: only on this device, never on the site ---------- */
  const MINE = ['my-bizum', 'my-paypal', 'my-iban'], mineNow = k => f[k].value.trim();
  /* The last two steps of the check of an account number (ISO 7064): one wrong digit is found at once. */
  const iban = s => { const v = s.replace(/[^A-Za-z0-9]/g, '').toUpperCase(); if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(v) || (v.startsWith('ES') && v.length !== 24)) return ''; let r = 0; for (const c of (v.slice(4) + v.slice(0, 4)).replace(/[A-Z]/g, x => x.charCodeAt(0) - 55)) r = (r * 10 + +c) % 97; return r === 1 ? v.replace(/(.{4})(?=.)/g, '$1 ') : ''; };
  const payTo = code => {
    const L = T.langs[code], colon = { fr: ' : ', ja: '：' }[code] || ': ', p = mineNow('my-paypal'), rows = [['Bizum', mineNow('my-bizum')], ['PayPal', /^(?:https?:\/\/)?(?:www\.)?paypal\.(?:me|com)\//i.test(p) ? `https://${p.replace(/^https?:\/\//i, '')}` : p], [L.bank, iban(mineNow('my-iban')) && `${iban(mineNow('my-iban'))} (Mariko Furuya)`]];
    return rows.filter(([, v]) => v).map(([k, v]) => k + colon + v);
  };

  /* ---------- One message in one language ---------- */
  const type = () => f.type.value;
  const values = code => {
    const L = T.langs[code], v = { n: f.name.value.trim(), min: f.min.value }, t = type(), ms = fromField(f.when.value);
    if (['confirm', 'plan', 'remind', 'group'].includes(t)) v.when = ms ? say(ms, code) : '';
    if (ms && f.zone.value !== SPAIN && ahead(ms, f.zone.value) !== ahead(ms, SPAIN)) v.x = say(ms, code, f.zone.value);
    v.link = f.link.value.trim();
    if (t === 'other') v.list = ['when-1', 'when-2', 'when-3'].map(k => fromField(f[k].value)).filter(Boolean).sort((a, b) => a - b).map(m => `${code === 'ja' ? '・' : '- '}${say(m, code)}`).join('\n');
    if (t === 'plan') v.price = money(T.prices[f.plan.value], code);
    if (t === 'group') v.price = money(T.prices.groupMonth, code);
    if (t === 'quote') { const n = Math.round(number(f.count.value)), each = number(f.each.value); Object.assign(v, { sheet: L.sheetUrl && T.site + L.sheetUrl, count: n ? String(n) : '', each: money(each, code), price: money(n * each, code) }); }
    if (t === 'pay') {
      const i = f.what.value, it = T.items[i], sum = it ? T.prices[it[0]] : number(f.sum.value);
      v.what = it ? (code === 'ja' ? it[1] : L.what[i]) : ''; v.price = it && it[2] ? L.month.replace('{x}', money(sum, code)) : money(sum, code);
      v.url = `${T.site}${L.payUrl}#${it && !it[3] ? it[0] : sum || ''}`;
      const own = payTo(code); v.ways = own.length ? [...own, ...(T.card ? [`${L.cardName}: ${v.url}`] : [])].join('\n') : '';
    }
    if (t === 'price') {
      const a = f.from.value;
      Object.assign(v, { old: money(number(f.old.value), code), p1: money(number(f.p1.value), code), d0: date(a, code, 1), d1: date(a, code) });
    }
    if (t === 'same') v.old = money(number(f.old.value), code);
    if (t === 'review') { const r = T.reviews[f.site.value]; v.url = r ? r[code] || r.es : ''; }
    if (t === 'gift') Object.assign(v, { one: money(T.prices.one, code), oneMonth: money(T.prices.oneMonth, code), url: T.site + L.giftUrl });
    return v;
  };
  const compose = code => {
    const L = T.langs[code], v = values(code), polite = f.form.value === '1';
    const you = s => s.replace(/\{([^{}|]*)\|([^{}]*)\}/g, (m, a, b) => polite ? b : a);
    const put = s => s.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
    /* A line with an empty place is left out. */
    const full = s => s.split('\n').filter(l => ![...l.matchAll(/\{(\w+)\}/g)].some(([, k]) => v[k] === '' || v[k] === undefined && !['at', 'go'].includes(k))).join('\n');
    const at = v.when ? put(you(L.at)) + (v.x ? `\n${put(you(L.local))}` : '') : '', go = v.link ? put(L.link) : you(L.nolink);
    /* The link to the payment page helps only when somebody can pay there. */
    let body = you(L[type() === 'pay' && (v.ways || !T.online) ? 'payTo' : type()]);
    if (!v.what) body = body.replace(/\{what\}[,、]\s*/, '');
    body = full(body.replace('{at}', at || '{when}').replace('{go}', go));
    const hi = v.n ? put(you(L.hi)) : you(L.hi).replace(/,?\s*\{n\}/, '').replace(/^様$/, '');
    return `${hi ? hi + '\n\n' : ''}${put(body)}\n\n${L.bye || 'Mariko'}`.replace(/\n{3,}/g, '\n\n');
  };

  /* ---------- The page ---------- */
  const out = $('#out'), links = () => {
    const text = encodeURIComponent(out.value), L = T.langs[f.lang.value], subject = { pay: L.paySubject, gift: L.giftSubject }[type()] || (['price', 'same', 'review'].includes(type()) || h.get('x') ? 'Mariko Furuya' : L.subject);
    $('#wa').href = `https://wa.me/?text=${text}`;
    $('#mail').href = `mailto:?subject=${encodeURIComponent(subject)}&body=${text}`;
  };
  const update = () => {
    const t = type(), code = f.lang.value, L = T.langs[code], forms = T.forms[code];
    if (!L[t]) { f.type.value = 'confirm'; return update(); }
    $$('#write [data-on]').forEach(n => { const on = n.dataset.on; n.hidden = !!on && !on.split(' ').includes(t === 'pay' && f.what.value === 'x' && on === 'sum' ? 'sum' : t); });
    $$('[name=type]').forEach(r => { r.closest('label').hidden = !L[r.value]; });
    $('#form-box').hidden = !forms;
    if (forms) { $('#form-0').textContent = `親しい（${forms[0]}）`; $('#form-1').textContent = `ていねい（${forms[1]}）`; }
    out.value = compose(code); out.style.height = 'auto'; out.style.height = `${out.scrollHeight + 6}px`; out.lang = code;
    $('#mean-box').hidden = code === 'ja'; $('#mean').textContent = code === 'ja' ? '' : compose('ja');
    const ms = fromField(f.when.value), g = $('#gcal'), min = t === 'confirm' ? +f.min.value : 60, utc = x => new Date(x).toISOString().replace(/[-:]|\.\d+/g, '');
    $('#mine').textContent = mine(ms); $('#mine').hidden = !mine(ms);
    $('#no-ways').textContent = t === 'pay' && !T.online && !payTo(code).length ? '支払い先がまだ入っていません。上の「自分の支払い先」に入れると、文章に入ります。' : '';
    $('#e-iban').textContent = mineNow('my-iban') && !iban(mineNow('my-iban')) ? '番号が合いません。もう一度ご確認ください。合うまで、文章には入りません。' : '';
    g.hidden = !ms || !['confirm', 'plan'].includes(t);
    if (ms) g.href = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: `${T.names[h.get('x')] || '日本語'}レッスン ${f.name.value.trim()}`.trim(), dates: `${utc(ms)}/${utc(ms + min * MIN)}`, ctz: SPAIN, details: [T.names[code], f.link.value.trim()].filter(Boolean).join('\n'), ...(t === 'plan' ? { recur: 'RRULE:FREQ=WEEKLY' } : {}) })}`;
    $$('#asked-times button').forEach(b => b.setAttribute('aria-pressed', t !== 'other' && +b.dataset.at === ms));
    links();
  };

  /* First values: a notice about prices leaves at least 45 days. */
  const soon = new Date(Date.now() + 45 * 86400000), start = new Date(Date.UTC(soon.getFullYear(), soon.getMonth() + 1, 1)), iso = d => d.toISOString().slice(0, 10);
  /* sensei/#price opens the page with that kind of message. */
  const kind = $(`[name=type][value="${CSS.escape(location.hash.slice(1))}"]`); if (kind) kind.checked = true;
  f.from.value = iso(start); f.link.value = keep('sensei-link');
  MINE.forEach(k => { f[k].value = keep(`sensei-${k}`); }); $('#pay-to').open = !MINE.some(k => f[k].value);
  /* The page stores every letter at once. The button is there to confirm it: it reads the stored text again, so "saved" is always true. */
  const state = () => { $('#my-state').textContent = MINE.some(k => keep(`sensei-${k}`)) ? '（保存済み）' : ''; };
  state();
  $('#my-save').addEventListener('click', () => {
    MINE.forEach(k => keep(`sensei-${k}`, mineNow(k)));
    const same = MINE.every(k => (keep(`sensei-${k}`) || '') === mineNow(k)), some = MINE.some(mineNow), wrong = mineNow('my-iban') && !iban(mineNow('my-iban'));
    $('#my-saved').textContent = !same ? 'このブラウザでは保存できません。プライベートモードを閉じて、もう一度お試しください。' : !some ? 'まだ入っていません。' : wrong ? '保存しました。でも、口座番号が合いません。もう一度ご確認ください。' : '保存しました。';
    state(); if (same && some) navigator.storage?.persist?.().catch(() => {});
  });
  let ownStep = false;
  f.p1.addEventListener('input', () => { ownStep = true; });
  f.old.addEventListener('input', () => { const o = number(f.old.value); if (!ownStep) f.p1.value = o ? String(o + 1).replace('.', ',') : ''; });

  /* From the link in a request */
  if (h.has('l') || h.has('n')) {
    document.documentElement.classList.add('one'); $('#title').textContent = '返事を書く'; $('#for-others').hidden = false;
    const code = T.langs[h.get('l')] ? h.get('l') : 'es', z = h.get('z'), at = (h.get('t') || '').split('-').map(x => parseInt(x, 36) * MIN).filter(x => x > 1.7e12 && x < 4e12);
    /* "Ana Pérez, ACME": the greeting needs only the first part. */
    f.lang.value = code; f.name.value = (h.has('c') ? (h.get('n') || '').split(/\s*[,;(/|–—、（]/)[0] : h.get('n') || '').slice(0, 80); if (code === 'de' || code === 'fr') f.form.value = '1';
    if (z) { try { wall(Date.now(), z); if (![...f.zone.options].some(o => o.value === z)) { const s = z.split('/').pop().replace(/_/g, ' '); f.zone.add(new Option(T.cities[s] || s, z)); } f.zone.value = z; } catch { /* unknown zone */ } }
    $('#asked-who').textContent = `${f.name.value ? f.name.value + 'さん' : 'お客さま'}（${T.names[code]}）${at.length ? 'の希望の日時です（スペイン時間）。どれか一つを押してください。' : 'への返事です。'}${T.names[h.get('x')] ? `習いたい言葉は${T.names[h.get('x')]}です。` : ''}`;
    $('#asked-times').append(...at.map(ms => { const b = document.createElement('button'); b.type = 'button'; b.dataset.at = ms; b.textContent = say(ms, 'ja') + (mine(ms) ? `（${mine(ms)}）` : ''); b.addEventListener('click', () => { f.type.value = 'confirm'; f.when.value = toField(ms); update(); }); return b; }));
    /* A gift: ask for the payment first, then make the card with the same names. */
    const g = +h.get('g'), present = h.has('g') && T.items.filter(x => x[3])[g], to = (h.get('to') || '').slice(0, 60), d = h.get('d'), full = (h.get('n') || '').slice(0, 80), who = `${full ? full + 'さん' : 'お客さま'}（${T.names[code]}）`;
    const by = /^\d{4}-\d\d-\d\d$/.test(d) ? `${new Intl.DateTimeFormat('ja', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'UTC' }).format(Date.parse(d + 'T12:00Z'))}までに必要です。` : '';
    /* A company or a waiting list: the kind of message that comes next. Mariko writes offers in the languages that she speaks. */
    const next = h.has('c') ? 'quote' : h.get('w') === 'group' && !h.has('x') ? 'group' : '';
    if (next && T.langs[code][next]) { f.type.value = next; $(`[name=type][value=${next}]`).closest('label').classList.remove('full'); }
    if (h.has('c')) { const n = h.get('c').slice(0, 20); f.form.value = '1'; $('#asked-who').textContent = `${who}から、${h.has('k') ? 'バレンシアでのワークショップ' : '会社や学校のレッスン'}の問い合わせです。${n ? `人数は${/^\d+$/.test(n) ? n + '名' : n}。` : ''}${by}${h.has('k') ? `料金は${T.prices.workshopFrom}ユーロからです。下の文章はオンライン授業の見積もりなので、直してから送ってください。` : ''}`; }
    if (h.has('w')) $('#asked-who').textContent = `${who}から、${h.get('w') === 'club' ? '読書会' : 'グループ'}の順番待ちの申し込みです。${T.names[h.get('x')] ? `習いたい言葉は${T.names[h.get('x')]}です。` : ''}${next ? '下の文章は、グループが始まるときに送ります。' : ''}`;
    if (h.has('g')) {
      f.type.value = 'pay'; if (present && h.get('g') !== '') f.what.value = T.items.indexOf(present);
      $('#asked-who').textContent = `${who}からギフト券の申し込みです。${h.get('g') !== '' && present ? `${present[1].replace('ギフト券、', '')}、${T.prices[present[0]]}ユーロ。` : ''}${to ? `受け取る方は${to}さん。` : ''}${by}`;
      $('#asked-card').hidden = false; $('#asked-card a').href = `../card/#${new URLSearchParams({ l: code, w: h.get('g') || '0', to, by: f.name.value })}`;
    }
    /* Somebody asks how to pay: "p" is the choice on the payment page, a key such as oneMonth or an amount. */
    if (h.has('p')) {
      const k = h.get('p'), i = T.items.findIndex(x => x[0] === k && !x[3]), sum = number(k);
      f.type.value = 'pay'; f.what.value = i > -1 ? i : 'x'; if (i < 0 && sum) f.sum.value = String(sum).replace('.', ',');
      $('#asked-who').textContent = `お客さま（${T.names[code]}）が、支払い先を聞いています。${i > -1 ? `${T.items[i][1]}、${T.items[i][2] ? '月' : ''}${T.prices[k]}ユーロです。` : sum ? `${f.sum.value}ユーロです。` : ''}`;
    }
    /* She reads six languages. For the others, the page offers a translation. */
    $('#asked-read').hidden = ['es', 'ca', 'en', 'de', 'fr', 'nl', 'ja'].includes(code);
    if (at.length) f.when.value = toField(at[0]); else if (!h.has('g') && !h.has('p') && !(h.has('c') && next && T.langs[code].quote)) document.documentElement.classList.add('more');
    $('#more').addEventListener('click', () => { document.documentElement.classList.add('more'); f.name.focus(); });
  }
  $('#write').addEventListener('input', e => { if (e.target === out) return links(); if (e.target === f.link) keep('sensei-link', f.link.value.trim()); if (MINE.includes(e.target.id)) { keep(`sensei-${e.target.id}`, e.target.value.trim()); $('#my-saved').textContent = ''; state(); } update(); });
  $('#copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(out.value); } catch { out.select(); document.execCommand('copy'); }
    b.textContent = 'コピーしました'; setTimeout(() => { b.textContent = 'コピー'; }, 2200);
  });
  if (navigator.share) { $('#share').hidden = false; $('#share').addEventListener('click', () => navigator.share({ text: out.value }).catch(() => {})); }
  const translate = () => { $('#to-ja').href = `https://translate.google.com/?sl=auto&tl=ja&op=translate&text=${encodeURIComponent($('#got').value)}`; };
  $('#got').addEventListener('input', translate);
  if (navigator.clipboard?.readText) { $('#paste').hidden = false; $('#paste').addEventListener('click', async () => { try { $('#got').value = await navigator.clipboard.readText(); translate(); } catch { $('#got').focus(); } }); }
  update();
})();
