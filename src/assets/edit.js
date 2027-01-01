/* The editing page: sign-in, menu and one panel for every part of the site. Saving is in github.js. */
(() => {
  const $ = (s, n = document) => n.querySelector(s), $$ = (s, n = document) => [...n.querySelectorAll(s)];
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k in n && k !== 'lang' && k !== 'list' ? n[k] = v : n.setAttribute(k, v); n.append(...kids.filter(k => k !== null && k !== undefined)); return n; };
  const S = window.Site, D = JSON.parse($('#data').textContent), panel = $('#panel'), NAME = Object.fromEntries(D.langs);
  const button = (text, onclick, cls = 'btn btn-line') => el('button', { type: 'button', className: cls, onclick }, text);
  const link = (href, text) => el('a', { href, target: '_blank', rel: 'noopener' }, text);
  let n = 0;
  const field = (label, input, help) => { input.id ||= `f${++n}`; return el('div', { className: 'field' }, el('label', { htmlFor: input.id }, label), input, help ? el('p', { className: 'small', style: 'margin-top:.4em' }, ...[].concat(help)) : null); };
  const text = (value = '', more = {}) => el('input', { type: 'text', value, autocomplete: 'off', ...more });
  /* The first press selects the whole number, so she types the new one without deleting the old one. A second press sets the cursor as usual. */
  const amount = value => { const i = text(value, { inputMode: 'decimal' }); let first = false; i.addEventListener('focus', () => { first = true; }); i.addEventListener('click', () => { if (first) i.setSelectionRange(0, i.value.length); first = false; }); return i; };
  const select = (options, value) => { const s = el('select', {}, ...options.map(([v, t]) => el('option', { value: v }, t))); s.value = value; return s; };
  /* 85, 85,50 or 85.50, also 1.200 and 1,200.00. The same rule as on the payment page. */
  const number = s => { const m = String(s).normalize('NFKC').trim().replace(/^€\s*|\s*(?:€|ユーロ)$/, '').match(/^(\d{1,3}(?:([.,'’\s])\d{3})(?:\2\d{3})*|\d+)(?:([.,])(\d{1,2}))?$/), x = !m || (m[3] && m[3] === m[2]) ? 0 : +`${m[1].replace(/\D/g, '')}.${m[4] || 0}`; return x < 10000 ? x : 0; };
  const two = x => String(x).padStart(2, '0'), iso = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`, noon = s => new Date(`${s}T12:00:00`);
  const day = s => new Intl.DateTimeFormat('ja', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(noon(s));

  /* ---------- Password: six words. The spelling is free: hiragana, katakana or Latin letters, with or without gaps. ---------- */
  const KANA = { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', ん: 'n', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', で: 'de', ど: 'do', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po' };
  const SMALL = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
  const roman = s => s.normalize('NFKC').toLowerCase().replace(/[\u30A1-\u30F6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/([しちじ])([ゃゅょ])/g, (m, a, b) => ({ し: 'sh', ち: 'ch', じ: 'j' })[a] + SMALL[b]).replace(/(.)([ゃゅょ])/g, (m, a, b) => `${(KANA[a] || a)[0]}y${SMALL[b]}`).replace(/[ぁ-ん]/g, c => KANA[c] || c);
  const letters = s => roman(s).replace(/[^a-z]/g, '').replace(/sy(?=[auo])/g, 'sh').replace(/[tc]y(?=[auo])/g, 'ch').replace(/[zj]y(?=[auo])/g, 'j').replace(/(^|[^cs])hu/g, '$1fu').replace(/([^t]|^)si/g, '$1shi').replace(/ti/g, 'chi').replace(/tu/g, 'tsu').replace(/zi/g, 'ji');
  const WORDS = 'さくら やま うみ そら かわ もり はな つき ほし ゆき かぜ くも あめ にじ いし すな なみ しま みなと まち はやし たに おか いけ みずうみ たき ひかり かげ あさ ひる よる はる なつ あき ふゆ きり しも つゆ うめ もみじ まつ たけ すぎ きく ゆり ばら ふじ あさがお ひまわり すみれ つばき はす いね くさ えだ たね つぼみ ねこ いぬ うさぎ くま さる とり すずめ つばめ かめ かえる さかな くじら いるか たこ えび かに むし ほたる せみ うま うし ひつじ ぶた きつね たぬき りす しか きりん らくだ ぱんだ あひる つる わし たか からす はと にわとり ひよこ こいぬ こねこ めだか きんぎょ ごりら かもめ りんご みかん もも なし かき いちご すいか めろん ばなな くり まめ こめ むぎ そば うどん みそ しお おちゃ みず ぱん たまご おにぎり すし さしみ なべ さらだ だんご わさび のり ねぎ だいこん にんじん きのこ なす とまと かぼちゃ ごま あずき さつまいも ゆず れもん みるく はちみつ ふね くるま かばん かさ くつ めがね とけい つくえ いす まど とびら かぎ はこ ふくろ かみ ほん てがみ しゃしん はさみ いと はり ぬの ゆかた きもの おび すず たいこ ふえ こま かるた つみき ぬいぐるみ えほん じしょ くれよん えのぐ ふで すみ すずり はがき ちず らんたん でんわ でんしゃ じてんしゃ てぶくろ ぼたん りぼん ゆびわ かがみ くし たおる ふとん まくら たたみ ふすま にわ いえ やね かべ はしら かいだん だいどころ かど うた おと こえ ことば なまえ はなし ゆめ こころ ちから みらい むかし ともだち かぞく ひと あし かお ゆび みみ あたま せなか かた ひざ えき みち はし たび おみやげ おんせん おてら じんじゃ おまつり はなび おしろ やたい みせ としょかん まちかど あか あお しろ くろ みどり むらさき ちゃいろ さんかく しかく およぎ おどり からて いけばな おりがみ あやとり しりとり なぞなぞ みこし のれん かんばん たけのこ まつたけ わかめ ひじき さば さんま いわし まぐろ さけ うなぎ あなご いくら'.split(' ').slice(0, 256);
  const ROUNDS = 1000000, derive = async (words, salt, rounds) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, await crypto.subtle.importKey('raw', new TextEncoder().encode(letters(words)), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const lock = async (token, words) => { const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await derive(words, salt, ROUNDS), new TextEncoder().encode(token)); return { note: 'The key of the editing page, encrypted with the password. See README.md.', rounds: ROUNDS, salt: S.base64(salt), iv: S.base64(iv), data: S.base64(data) }; };
  const unlock = async (box, words) => new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: S.bytes(box.iv) }, await derive(words, S.bytes(box.salt), box.rounds), S.bytes(box.data)));
  /* A new domain can work for up to a day before it has https. Until then the browser gives the page neither encryption nor a microphone. */
  if (!window.isSecureContext) { const safe = location.href.replace(/^http:/, 'https:'); fetch(new URL('version.json', safe), { mode: 'no-cors' }).then(() => location.replace(safe), () => {}); }
  /* The copy on the site can be a minute older than the one in the repository. */
  const boxes = [async () => { const r = await fetch('key.json', { cache: 'no-store' }); return r.ok ? r.json() : null; }, async () => S.json('key.json', null)];
  const signIn = async words => {
    if (!crypto.subtle) return 'このページは、安全な接続（https）になってから使えます。1時間ほどたってから、もう一度開いてください。';
    let found = false;
    for (const get of boxes) { const box = await get().catch(() => null); if (!box) continue; found = true; try { S.store('site-key', await unlock(box, words)); return ''; } catch { /* another password, or an older copy */ } }
    return found ? '合言葉が違います。ひらがなかローマ字で、六つの言葉を続けて入れてください。' : 'このページは、まだ準備中です。Joelに知らせてください。';
  };
  $('#pass-see').addEventListener('change', e => { $('#pass').type = e.target.checked ? 'text' : 'password'; });
  $('#sign').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('#sign .btn'), say = $('#sign-say'); if (!$('#pass').value.trim()) { $('#pass').focus(); return; }
    b.disabled = true; b.textContent = '確認しています'; say.textContent = await signIn($('#pass').value); b.disabled = false; b.textContent = '開く'; if (!say.textContent) { $('#pass').value = ''; route(); }
  });
  $('#out').addEventListener('click', () => { if (confirm('この端末からサインアウトしますか。次に開くときは、合言葉が必要です。')) { S.signOut(); route(); } });

  /* ---------- Frame of a panel ---------- */
  let dirty = false, open = '';
  const page = (title, lead, ...kids) => { panel.replaceChildren(el('a', { className: 'back', href: '#' }, '← メニューに戻る'), el('h2', { tabIndex: -1 }, title), ...(lead ? [el('p', {}, ...[].concat(lead))] : []), ...kids); };
  const saver = (work, check, name = '公開する') => {
    const say = el('p', { role: 'status', className: 'small' }), b = button(name, async () => {
      const bad = check?.(); if (bad) { say.textContent = bad; return; }
      b.disabled = true; say.textContent = '送っています。このまま少しお待ちください。';
      try { await work(); dirty = false; location.hash = ''; } catch (e) { console.error(e); say.textContent = S.why(e); b.disabled = false; }
    }, 'btn');
    b.disabled = true;
    return { bar: el('div', { className: 'save' }, say, b), changed: () => { dirty = true; b.disabled = false; say.textContent = ''; }, say };
  };
  const settings = () => S.json('settings.json', {});
  /* Writes only what this panel is about into the newest settings. */
  const saveSettings = (title, note, change, more = {}) => S.save(title, note, async f => { const s = await f.json('settings.json', {}); change(s); return { ...(typeof more === 'function' ? await more(f, s) : more), 'settings.json': S.write(s) }; });

  /* ---------- Texts ---------- */
  const texts = async () => {
    const own = D.langs.filter(l => l[2]), rest = D.langs.filter(l => !l[2]), other = select([['', 'ほかの言葉'], ...rest], ''), at = c => `../${c}/?fix`;
    other.addEventListener('change', () => { if (other.value) location.href = at(other.value); }); other.setAttribute('aria-label', 'ほかの言葉');
    const drafts = S.drafts(), list = el('ul', { className: 'list-e' }), s = saver(() => S.publishTexts());
    for (const [c, l] of Object.entries(drafts)) {
      const t = await (await fetch(`texts/${c}.json`, { cache: 'no-cache' })).json().catch(() => ({ values: {} })), box = document.createElement('template');
      const plain = raw => { box.innerHTML = raw.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1').replace(/\{(\w+)\}/g, (m, k) => t.values[k] ?? m); return box.content.textContent; };
      for (const pair of l) list.append(el('li', {}, el('span', {}, el('b', {}, NAME[c]), el('br'), el('span', { className: 'old', lang: c }, plain(pair[0])), el('br'), '→ ', el('span', { lang: c }, plain(pair[1]))), button('取り消す', () => { const d = S.drafts(); d[c] = (d[c] || []).filter(e => e[0] !== pair[0]); if (!d[c].length) delete d[c]; S.drafts(d); texts(); }, 'quiet')));
    }
    const any = list.children.length;
    page('文を直す', 'ページを開いて、直したい文を押してください。文を書きかえて「保存する」を押すと、ここにたまります。最後にまとめて公開します。', el('div', { className: 'edit-l' }, ...own.map(([c, t]) => el('a', { className: 'btn btn-line', href: at(c) }, t))), el('div', { style: 'margin-top:12px' }, other), ...(any ? [el('h3', {}, 'まだ公開していない直し'), list, s.bar] : []));
    if (any) { s.changed(); dirty = false; }
  };

  /* ---------- Prices ---------- */
  const PRICES = [['1回だけのレッスン（60分）', ['one', '1名'], ['two', '2名']], ['毎週のプラン（60分を月4回）', ['oneMonth', '1名、1か月'], ['twoMonth', '2名、1か月']], ['旅行の6回コース', ['oneTrip', '1名'], ['twoTrip', '2名']], ['日本で暮らすための12回', ['oneLive', '1名'], ['twoLive', '2名']], ['子ども・中高生（45分を月4回）', ['kidsMonth', '1名、1か月'], ['kidsTwo', '2名、1か月']], ['グループと読書会', ['groupMonth', 'グループ、1か月'], ['readingClub', '読書会、1回']], ['会社と文章（「〜から」と出る金額）', ['companyFrom', '会社、60分'], ['workshopFrom', 'ワークショップ'], ['textHour', '文章、1時間']]];
  const prices = async () => {
    const s = await settings(), f = {}, before = s.prices, hint = el('p', { className: 'small', style: 'margin-top:8px' });
    const money = (k, label) => { f[k] = amount(before[k] ?? ''); f[k].id = `p-${k}`; return el('div', { className: 'field' }, el('label', { htmlFor: f[k].id }, label), el('div', { className: 'euro' }, f[k], el('span', {}, 'ユーロ'))); };
    const minutes = select([15, 20, 30, 45, 60].map(m => [m, `${m}分`]), before.firstLessonMinutes);
    /* Two rules. The site mentions them only after she has chosen. */
    const R = { fifthLessonForTwo: '', makeUpDays: 0, ...s.rules }, fifth = select([['', 'サイトに書かない'], ['month', ''], ['single', '']], R.fifthLessonForTwo), moved = select([[0, 'サイトに書かない'], ...[...new Set([30, 60, 90, R.makeUpDays])].filter(Boolean).sort((a, b) => a - b).map(d => [d, `${d}日以内の別の日に振り替える`])], R.makeUpDays);
    const fifthHelp = el('span');
    const save = saver(() => {
      const list = Object.keys(f).filter(k => number(f[k].value) !== before[k]), names = Object.fromEntries(PRICES.flatMap(([t, ...r]) => r.map(([k, l]) => [k, `${t}、${l}`])));
      const note = [...list.map(k => `${names[k]}：${before[k]}→${number(f[k].value)}ユーロ`), +minutes.value !== before.firstLessonMinutes ? `無料レッスン：${minutes.value}分` : '', fifth.value !== R.fifthLessonForTwo ? `5回目のレッスン、2名：${fifth.selectedOptions[0].text}` : '', +moved.value !== R.makeUpDays ? `24時間前までのキャンセル：${moved.selectedOptions[0].text}` : ''].filter(Boolean).join('\n');
      return saveSettings('prices', `料金を変えた\n${note}`, x => { for (const k of list) x.prices[k] = number(f[k].value); x.prices.firstLessonMinutes = +minutes.value; x.rules = { ...x.rules, fifthLessonForTwo: fifth.value, makeUpDays: +moved.value }; });
    }, () => { const bad = Object.values(f).find(i => !number(i.value)); if (bad) { bad.focus(); return '金額を数字で入れてください。'; } return ''; });
    const check = () => {
      const m = number(f.oneMonth.value), o = number(f.one.value); fifth.options[1].text = `${number(f.twoMonth.value) / 4}ユーロ（月額の4分の1）`; fifth.options[2].text = `${number(f.two.value)}ユーロ（1回だけのレッスンと同じ）`; fifthHelp.textContent = `1名の場合は${m / 4}ユーロ（月額の4分の1）と、サイトに書いてあります。`;
      hint.textContent = m && o ? `毎週のプランは、1回あたり${m / 4}ユーロです。${m / 4 >= o ? '1回だけのレッスンより高くなっています。金額をご確認ください。' : ''}` : '';
    };
    const form = el('form', { className: 'form' }, ...PRICES.map(([t, ...r]) => el('div', { className: 'box-e' }, el('h3', { style: 'margin-top:0' }, t), el('div', { className: 'pair' }, ...r.map(([k, l]) => money(k, l))), ...(r[0][0] === 'oneMonth' ? [hint, el('div', { style: 'margin-top:14px' }, field('5週ある月の5回目のレッスン（2名）', fifth, fifthHelp))] : []))), el('div', { className: 'box-e' }, field('24時間前までにキャンセルされたレッスン', moved)), el('div', { className: 'box-e' }, field('無料レッスンの長さ', minutes)));
    form.addEventListener('input', () => { save.changed(); check(); }); form.addEventListener('submit', e => e.preventDefault()); check();
    page('料金', ['20の言葉のすべてのページで、金額が一度に変わります。今の生徒さんへの値上げのお知らせは、', el('a', { href: '../sensei/#price' }, '返事を書くページ'), 'で作れます。'], form, save.bar);
  };

  /* ---------- Hours and days off ---------- */
  const DAYS = [['mon', '月'], ['tue', '火'], ['wed', '水'], ['thu', '木'], ['fri', '金'], ['sat', '土'], ['sun', '日']], CLOCK = Array.from({ length: 35 }, (_, i) => `${two(6 + (i >> 1))}:${i % 2 ? '30' : '00'}`);
  const hours = async () => {
    const s = await settings(), B = s.booking, week = Object.fromEntries(DAYS.map(([k]) => [k, (B.hours[k] || '').split(' ').filter(Boolean).map(r => r.split('-').map(t => t.padStart(5, '0')))])), today = iso(new Date());
    let closed = B.closed.filter(d => d >= today).sort(), stays = (B.periods || []).filter(x => x.to >= today);
    const save = saver(() => saveSettings('hours', '教える時間と休みの日を変えた', x => { for (const [k] of DAYS) x.booking.hours[k] = week[k].map(r => r.join('-')).join(' '); x.booking.periods = stays; x.booking.closed = closed; x.booking.yearly = yearly.checked ? YEARLY : []; x.booking.noticeHours = +notice.value; x.booking.days = +ahead.value; x.booking.cal = calName(cal.value); }), () => { if (DAYS.some(([k]) => week[k].some(([a, b]) => a >= b))) return '終わりの時刻を、始まりより後にしてください。'; if (from.value) addOff(); return jTo.value && !addStay() ? '日本にいる間の時間をご確認ください。' : ''; });
    const box = el('div'), times = v => CLOCK.includes(v) ? CLOCK : [...CLOCK, v].sort();
    const draw = () => box.replaceChildren(...DAYS.map(([k, t]) => el('div', { className: 'day' }, el('b', {}, t), el('div', {}, ...week[k].map((r, i) => {
      const a = select(times(r[0]).map(x => [x, x]), r[0]), b = select(times(r[1]).map(x => [x, x]), r[1]); a.setAttribute('aria-label', `${t}曜日の始まり`); b.setAttribute('aria-label', `${t}曜日の終わり`);
      a.addEventListener('change', () => { r[0] = a.value; save.changed(); }); b.addEventListener('change', () => { r[1] = b.value; save.changed(); });
      return el('div', { className: 'span' }, a, '〜', b, el('button', { type: 'button', className: 'x', 'aria-label': 'この時間を消す', onclick: () => { week[k].splice(i, 1); save.changed(); draw(); } }, '×'));
    }), week[k].length ? null : el('p', { style: 'padding-top:.75em' }, 'レッスンなし'), week[k].length < 4 ? button('＋ 時間を足す', () => { const last = week[k].at(-1)?.[1]; week[k].push(last && last < '21:00' ? [last, '21:00'] : week[k].length ? ['08:00', '09:00'] : ['10:00', '13:00']); save.changed(); draw(); }, 'quiet') : null))));
    draw();
    const copy = button('月曜の時間を、火曜から金曜にも使う', () => { for (const k of ['tue', 'wed', 'thu', 'fri']) week[k] = week.mon.map(r => [...r]); save.changed(); draw(); drawMonth(); });
    box.addEventListener('click', e => { if (e.target.closest('button')) drawMonth(); });
    /* Days off: a month to press on. The list below it shows the same days as stretches. */
    const YEARLY = ['01-01', '01-06', '12-25'], yearly = el('input', { type: 'checkbox', checked: (B.yearly || []).length > 0 }); yearly.addEventListener('change', () => { save.changed(); drawMonth(); });
    let month = today.slice(0, 7); const step = n => { const [y, m] = month.split('-').map(Number), d = new Date(y, m - 1 + n, 1); month = `${d.getFullYear()}-${two(d.getMonth() + 1)}`; drawMonth(); };
    const grid = el('div', { className: 'month' }), title = el('b', { role: 'status' }), before = button('前の月', () => step(-1)), after = button('次の月', () => step(1));
    const press = d => { const is = closed.includes(d); closed = is ? closed.filter(x => x !== d) : [...closed, d].sort(); save.changed(); drawOff(); save.say.textContent = `${day(d).replace(/^\d+年/, '')}を${is ? '元に戻しました' : '休みにしました'}。「公開する」を押してください。`; };
    const drawMonth = () => {
      const [y, m] = month.split('-').map(Number), lead = (new Date(y, m - 1, 1).getDay() + 6) % 7, at = document.activeElement?.dataset.d; title.textContent = `${y}年${m}月`; before.disabled = month <= today.slice(0, 7);
      grid.replaceChildren(...DAYS.map(([, t]) => el('span', {}, t)), ...Array.from({ length: lead }, () => el('i')), ...Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => {
        const d = `${month}-${two(i + 1)}`, none = !week[DAYS[(lead + i) % 7][0]].length, always = yearly.checked && YEARLY.includes(d.slice(5)), is = always || closed.includes(d);
        return el('button', { type: 'button', 'data-d': d, disabled: d < today || always || (none && !is), 'aria-pressed': is, 'aria-label': `${day(d)}${is ? '、休み' : none ? '、レッスンなし' : ''}`, onclick: () => press(d) }, String(i + 1));
      }));
      if (at) $(`[data-d="${at}"]`, grid)?.focus({ preventScroll: true });
    };
    const off = el('ul', { className: 'list-e' }), next = d => { const x = noon(d); x.setDate(x.getDate() + 1); return iso(x); };
    const drawOff = () => { const runs = []; for (const d of closed) { const r = runs.at(-1); if (r && next(r[1]) === d) r[1] = d; else runs.push([d, d]); } off.replaceChildren(...runs.map(([a, b]) => el('li', {}, el('span', {}, a === b ? day(a) : `${day(a)} 〜 ${day(b)}`), el('button', { type: 'button', className: 'x', 'aria-label': 'この休みを消す', onclick: () => { closed = closed.filter(d => d < a || d > b); save.changed(); drawOff(); } }, '×')))); drawMonth(); };
    drawOff();
    const from = el('input', { type: 'date', min: today }), to = el('input', { type: 'date', min: today });
    from.addEventListener('change', () => { to.min = from.value; if (!to.value || to.value < from.value) to.value = from.value; });
    const addOff = () => { if (!from.value) { from.focus(); return; } const end = to.value && to.value >= from.value ? to.value : from.value; for (let d = from.value, i = 0; d <= end && i < 180; d = next(d), i++) if (!closed.includes(d)) closed.push(d); closed.sort(); from.value = to.value = ''; save.changed(); drawOff(); }, add = button('休みに入れる', addOff); from.addEventListener('change', () => { if (from.value) save.changed(); });
    /* Stays in Japan: a period and hours in Japanese time. Two entries for the same days are two stretches of hours.
       The file is public, so it says only "other hours on these days", in minutes after midnight UTC. Japan is always nine hours ahead. */
    const toUtc = t => { const [h, m] = t.split(':'); return h * 60 + +m - 540; }, inJapan = u => { const m = u + 540; return `${two(Math.floor(m / 60))}:${two(m % 60)}`; };
    const there = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Tokyo'; } catch { return false; } })(), hoursEarlier = d => { const at = Date.parse(`${d}T03:00Z`), h = +new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Madrid', hourCycle: 'h23', hour: 'numeric' }).format(at); return 12 - h; };
    const inSpain = (t, d) => { const [h, m] = t.split(':'), x = +h - hoursEarlier(d); return `${x < 0 ? '前の日の' : ''}${(x + 24) % 24}:${m}`; };
    const jp = el('ul', { className: 'list-e' }), jFrom = el('input', { type: 'date', min: today, value: there ? today : '' }), jTo = el('input', { type: 'date', min: today }), jA = select(CLOCK.map(x => [x, x]), '16:00'), jB = select(CLOCK.map(x => [x, x]), '22:00'), jSay = el('p', { className: 'small', role: 'status' });
    const jHint = () => { const d = jFrom.value || today; jSay.textContent = jA.value < jB.value ? `日本の${jA.value}〜${jB.value}は、スペインの${inSpain(jA.value, d)}〜${inSpain(jB.value, d)}です。` : '終わりの時刻を、始まりより後にしてください。'; };
    [jFrom, jA, jB].forEach(x => x.addEventListener('change', jHint)); jHint(); jFrom.addEventListener('change', () => { jTo.min = jFrom.value || today; });
    const drawJp = () => jp.replaceChildren(...stays.map((x, i) => el('li', {}, el('span', {}, `${day(x.from)} 〜 ${day(x.to)}`, el('br'), `日本時間 ${x.utc.map(inJapan).join('〜')}`), el('button', { type: 'button', className: 'x', 'aria-label': 'この期間を消す', onclick: () => { stays.splice(i, 1); save.changed(); drawJp(); } }, '×')))); drawJp();
    const addStay = () => {
      const bad = !jFrom.value ? jFrom : !jTo.value || jTo.value < jFrom.value ? jTo : jA.value >= jB.value ? jB : null;
      if (bad) { if (bad === jB) jHint(); else jSay.textContent = bad === jFrom ? '最初の日を入れてください。' : '最後の日を入れてください。'; bad.focus(); return false; }
      stays.push({ from: jFrom.value, to: jTo.value, utc: [toUtc(jA.value), toUtc(jB.value)] }); stays.sort((a, b) => a.from < b.from ? -1 : 1); jFrom.value = jTo.value = ''; save.changed(); drawJp(); jSay.textContent = '足しました。「公開する」を押すと、サイトに出ます。'; return true;
    };
    const jAdd = button('日本にいる期間を足す', addStay); jTo.addEventListener('change', () => { if (jTo.value) save.changed(); });
    const japan = el('div', {}, el('h3', {}, '日本にいる間の時間'), el('p', {}, 'この期間は、ふだんの時間の代わりに、下の時間が予約カレンダーに出ます。日本の時刻で入れてください。ふだんレッスンのない曜日は、日本にいる間も休みです。サイトに出るのは時間だけです。日本にいることは、どこにも書かれません。'), jp, el('div', { className: 'pair', style: 'margin-top:16px' }, field('日本での最初の日', jFrom), field('日本での最後の日', jTo)), el('div', { className: 'pair', style: 'margin-top:14px' }, field('始まり', jA), field('終わり', jB)), el('div', { style: 'margin-top:10px' }, jSay), el('div', { className: 'btns', style: 'margin-top:12px' }, jAdd));
    const notice = select([6, 12, 20, 24, 48, 72].concat([6, 12, 20, 24, 48, 72].includes(B.noticeHours) ? [] : B.noticeHours).map(h => [h, `${h}時間前`]), B.noticeHours), ahead = select([14, 21, 28, 42, 56].concat([14, 21, 28, 42, 56].includes(B.days) ? [] : B.days).map(d => [d, d % 7 ? `${d}日先` : `${d / 7}週間先`]), B.days);
    const calName = v => v.trim().replace(/^.*cal\.com\//, '').replace(/[/?#].*$/, ''), cal = text(B.cal, { placeholder: 'cal.com/…' }); [notice, ahead, cal].forEach(x => x.addEventListener('input', save.changed));
    const usual = el('div', {}, el('h3', {}, 'ふだんの時間'), el('p', {}, 'スペインの時刻で入れてください。'), box, el('div', { className: 'btns' }, copy));
    page('教える時間と休みの日', '', el('h3', { style: 'margin-top:.6em' }, '休みの日'), el('p', {}, '休みたい日を押すと、その日は予約できなくなります。もう一度押すと、元に戻ります。'),
      el('div', { className: 'month-h' }, before, title, after), grid, off, el('label', { className: 'tick' }, yearly, el('span', {}, '1月1日、1月6日、12月25日は、毎年休みにする')),
      el('h3', {}, '長い休み'), el('p', {}, '最初の日と最後の日を入れると、その間がすべて休みになります。'), el('div', { className: 'pair', style: 'margin-top:12px' }, field('休みの最初の日', from), field('休みの最後の日', to)), el('div', { className: 'btns', style: 'margin-top:12px' }, add),
      el('p', { style: 'margin-top:2.4em;border-top:2px solid var(--ink);padding-top:1.2em' }, '次は、予約カレンダーに出る時間です。生徒さんには、その人の国の時刻で出ます。'), ...(there ? [japan, usual] : [usual, japan]),
      el('h3', {}, '予約できる期間'), el('div', { className: 'pair' }, field('何時間前まで', notice), field('どのくらい先まで', ahead)),
      el('h3', {}, '自動の予約（Cal.com）'), field('自分のページのアドレス', cal, ['空欄のときは、希望の時間がメッセージで届きます。入れると、', link('https://cal.com/signup', 'Cal.com'), 'のカレンダーに直接予約が入ります。']), save.bar);
  };

  /* ---------- Groups ---------- */
  const LEVELS = [['zero', 'はじめて'], ['N5', 'N5'], ['N4', 'N4'], ['N3', 'N3'], ['N2', 'N2']];
  const groups = async () => {
    const s = await settings(); let list = (s.groups || []).filter(g => g.start >= iso(new Date()));
    const box = el('div'), save = saver(() => saveSettings('groups', 'グループの日程を変えた', x => { x.groups = list; }), () => list.some(g => !g.start) ? '始まる日を入れてください。' : '');
    const draw = () => box.replaceChildren(...list.map((g, i) => {
      const level = select(LEVELS, g.level), start = el('input', { type: 'date', value: g.start, min: iso(new Date()) }), time = select(CLOCK.map(c => [c, c]), g.time), places = select([1, 2, 3, 4, 5, 6].map(x => [x, `${x}名`]), g.places);
      const put = () => { Object.assign(g, { level: level.value, start: start.value, time: time.value, places: +places.value }); save.changed(); }; [level, start, time, places].forEach(x => x.addEventListener('change', put));
      return el('div', { className: 'box-e form' }, el('div', { className: 'pair' }, field('レベル', level), field('始まる日', start), field('時刻（スペイン時間）', time), field('空いている席', places)), button('このグループを消す', () => { list.splice(i, 1); save.changed(); draw(); }, 'quiet'));
    }), ...(list.length ? [] : [el('p', {}, '今、日程はありません。サイトには「キャンセル待ち」のボタンが出ています。')]));
    draw();
    page('グループの日程', '日程を入れると、料金の表に「次のグループ」として出ます。日が過ぎると、自動で消えます。', box, el('div', { className: 'btns' }, button('＋ グループを足す', () => { const d = new Date(Date.now() + 21 * 864e5); list.push({ level: 'zero', start: iso(d), time: '19:00', places: 4 }); save.changed(); draw(); })), save.bar);
  };

  /* ---------- Photos ---------- */
  const cropper = async (file, ratio) => {
    const img = el('img', { alt: '', draggable: false }); img.src = URL.createObjectURL(file); await img.decode();
    const frame = el('div', { className: 'crop', style: `aspect-ratio:${ratio}` }, img), zoom = el('input', { type: 'range', min: 1, max: 4, step: 0.01, value: 1, 'aria-label': '大きさ' }); let x = 0.5, y = 0.5;
    const size = () => { const W = frame.clientWidth, H = W / ratio, k = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom.value, w = img.naturalWidth * k, h = img.naturalHeight * k; x = Math.min(1 - W / w / 2, Math.max(W / w / 2, x)); y = Math.min(1 - H / h / 2, Math.max(H / h / 2, y)); return { W, H, w, h, left: W / 2 - x * w, top: H / 2 - y * h }; };
    const place = () => { const p = size(); Object.assign(img.style, { width: `${p.w}px`, height: `${p.h}px`, left: `${p.left}px`, top: `${p.top}px` }); };
    let last = null; frame.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; frame.setPointerCapture(e.pointerId); });
    frame.addEventListener('pointermove', e => { if (!last) return; const p = size(); x -= (e.clientX - last[0]) / p.w; y -= (e.clientY - last[1]) / p.h; last = [e.clientX, e.clientY]; place(); });
    for (const t of ['pointerup', 'pointercancel']) frame.addEventListener(t, () => { last = null; }); zoom.addEventListener('input', place); new ResizeObserver(place).observe(frame);
    const make = width => new Promise(ok => { const p = size(), c = el('canvas', { width, height: Math.round(width / ratio) }), k = width / p.W, g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, p.left * k, p.top * k, p.w * k, p.h * k); c.toBlob(b => b.type === 'image/webp' ? ok(b) : c.toBlob(ok, 'image/jpeg', 0.86), 'image/webp', 0.84); });
    return { node: el('div', {}, frame, el('p', { className: 'small', style: 'margin-top:.6em' }, '写真を指で動かして、位置を決めます。下のつまみで大きさを変えます。'), zoom), make };
  };
  const pack = async b => ({ base64: S.base64(await b.arrayBuffer()) }), kind = b => b.type === 'image/webp' ? 'webp' : 'jpg';
  const photos = async () => {
    const s = await settings(), hero = s.hero || {}, stamp = Date.now().toString(36); let face = null, wide = null, back = {};
    const save = saver(async () => {
      const files = {}, set = [];
      if (face) { const b = await face.make(800), f = `mariko-${stamp}.${kind(b)}`; files[`photo/${f}`] = await pack(b); set.push(x => { x.photo = f; }); } else if (back.face) set.push(x => { x.photo = 'mariko.webp'; });
      if (wide) { const b = await wide.make(1600), c = await wide.make(900), f = `hero-${stamp}.${kind(b)}`, g = `hero-${stamp}-s.${kind(c)}`; files[`photo/${f}`] = await pack(b); files[`photo/${g}`] = await pack(c); set.push(x => { x.hero = { file: f, small: g, alt: who.checked ? 'Mariko Furuya' : '' }; }); } else if (back.wide) set.push(x => { x.hero = {}; });
      /* Pictures that are no longer used leave the folder. The history keeps them. */
      return saveSettings('photos', [face && 'まり子さんの写真を変えた', wide && 'トップの写真を変えた', !face && back.face && 'まり子さんの写真を元に戻した', !wide && back.wide && 'トップの絵を元に戻した'].filter(Boolean).join('\n'), x => set.forEach(f => f(x)), async (f, x) => { const used = [x.photo, x.hero?.file, x.hero?.small, 'mariko.webp'], old = Object.keys(await f.files()).filter(p => /^photo\/(mariko|hero)-/.test(p) && !used.includes(p.slice(6))); return { ...files, ...Object.fromEntries(old.map(p => [p, null])) }; });
    });
    const part = (title, lead, now, cls, ratio, set, undo, more) => {
      const box = el('div'), input = el('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true }), start = () => box.replaceChildren(...(now ? [el('img', { className: `now ${cls}`, src: now, alt: '今の写真' })] : []), el('div', { className: 'btns', style: 'margin-top:14px' }, button('写真を選ぶ', () => input.click()), undo ? button(undo[0], () => { undo[1](); save.changed(); box.replaceChildren(el('p', {}, '「公開する」を押すと、元に戻ります。')); }) : null));
      input.addEventListener('change', async () => { const file = input.files[0]; if (!file) return; try { const c = await cropper(file, ratio); set(c); box.replaceChildren(c.node, ...(more ? [more] : []), el('div', { className: 'btns', style: 'margin-top:8px' }, button('ほかの写真を選ぶ', () => input.click()))); save.changed(); } catch { box.replaceChildren(el('p', { className: 'err' }, 'この写真は開けませんでした。ほかの写真でお試しください。'), button('写真を選ぶ', () => input.click())); } input.value = ''; });
      start(); return el('div', {}, el('h3', {}, title), el('p', { style: 'margin-bottom:14px' }, lead), box, input);
    };
    const who = el('input', { type: 'checkbox', checked: true }), tick = el('label', { className: 'tick' }, who, el('span', {}, 'まり子さんが写っています'));
    page('写真', '', part('まり子さんの写真', '明るい所で、正面を向いた写真がよく合います。', `../assets/${s.photo}`, '', 1, c => { face = c; }, s.photo !== 'mariko.webp' ? ['最初の写真に戻す', () => { back.face = 1; }] : null),
      part('トップの大きな写真', 'レッスンの様子や、まり子さんの手書きの文字など、横長の写真を入れます。ほかの人が写っているときは、その人の許可が必要です。', hero.file ? `../assets/${hero.file}` : '../assets/pictures/coast-1536.webp', 'wide-e', 4 / 3, c => { wide = c; }, hero.file ? ['最初の絵に戻す', () => { back.wide = 1; }] : null, tick), save.bar);
  };

  /* ---------- Voice ---------- */
  /* Cuts the silence, brings every sentence to the same loudness and writes a WAV file, which every browser can play. */
  const clean = async blob => {
    const A = window.AudioContext || window.webkitAudioContext, ctx = new A(), raw = await ctx.decodeAudioData(await blob.arrayBuffer()); ctx.close(); const rate = 24000;
    const o = new OfflineAudioContext(1, Math.ceil(raw.duration * rate), rate), src = o.createBufferSource(), low = o.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 70; src.buffer = raw; src.connect(low).connect(o.destination); src.start();
    const d = (await o.startRendering()).getChannelData(0); let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v)); if (peak < 0.01) throw new Error('silent');
    const step = 240, loud = []; for (let i = 0; i < d.length; i += step) { let e = 0; for (let j = i; j < Math.min(d.length, i + step); j++) e += d[j] * d[j]; loud.push(Math.sqrt(e / step)); }
    const top = Math.max(...loud), on = loud.map(v => v > top * 0.06), a = Math.max(0, on.indexOf(true) * step - rate * 0.12), b = Math.min(d.length, (on.lastIndexOf(true) + 1) * step + rate * 0.25), cut = d.subarray(a, b), gain = 0.89 / peak, view = new DataView(new ArrayBuffer(44 + cut.length * 2)), str = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
    str(0, 'RIFF'); view.setUint32(4, 36 + cut.length * 2, true); str(8, 'WAVEfmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); str(36, 'data'); view.setUint32(40, cut.length * 2, true);
    const edge = rate * 0.01; cut.forEach((v, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v * gain * Math.min(1, i / edge, (cut.length - i) / edge))) * 32767, true));
    return new Blob([view], { type: 'audio/wav' });
  };
  const voice = async () => {
    const made = new Map(), gone = new Set(), have = k => D.have.find(f => f.replace(/\.\w+$/, '') === k), say = el('p', { role: 'status' }); let stop = null, player = null;
    const save = saver(() => S.save('voice', [made.size && `声を録音した（${made.size}つ）`, gone.size && `録音を消した（${gone.size}つ）`].filter(Boolean).join('\n'), async f => { const now = Object.keys(await f.files()), out = {}; for (const k of [...made.keys(), ...gone]) for (const p of now) if (p.startsWith(`media/${k}.`)) out[p] = null; for (const [k, b] of made) out[`media/${k}.wav`] = await pack(b); return out; }));
    const play = src => { player?.pause(); player = new Audio(src); player.play().catch(() => { say.textContent = '音を出せませんでした。'; }); };
    const row = ([k, t]) => {
      const box = el('div', { className: 'btns' }), node = el('div', { className: 'say-e' }, el('p', { lang: 'ja' }, t), box);
      const draw = () => { const own = made.get(k), old = !gone.has(k) && have(k); box.replaceChildren(button(own || old ? '録り直す' : '録音する', record), ...(own || old ? [button('聞く', () => play(own ? URL.createObjectURL(own) : `../assets/media/${old}`))] : []), ...(own || old ? [button('消す', () => { made.delete(k); if (old) gone.add(k); save.changed(); draw(); }, 'quiet')] : []), el('span', { className: 'small', style: 'align-self:center' }, own ? '新しい録音' : old ? '録音ずみ' : '')); };
      const record = async () => {
        if (stop) return stop(); player?.pause(); let stream; say.textContent = '';
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); } catch { say.textContent = 'マイクを使えません。ブラウザの設定で、このページのマイクを許可してください。'; say.scrollIntoView({ block: 'center' }); return; }
        const r = new MediaRecorder(stream), parts = [], b = button('止める', () => stop(), 'btn rec'), timer = setTimeout(() => stop?.(), 12000); r.ondataavailable = e => parts.push(e.data);
        r.onstop = async () => { stream.getTracks().forEach(x => x.stop()); clearTimeout(timer); stop = null; try { const w = await clean(new Blob(parts, { type: r.mimeType })); made.set(k, w); gone.delete(k); save.changed(); draw(); play(URL.createObjectURL(w)); } catch { draw(); say.textContent = '声が入っていませんでした。もう一度録音してください。'; } };
        stop = () => { if (r.state !== 'inactive') r.stop(); }; r.start(); box.replaceChildren(b, el('span', { className: 'small', style: 'align-self:center' }, '話してください。')); b.focus();
      };
      draw(); return node;
    };
    page('声の録音', '「録音する」を押して、文をゆっくり読み、「止める」を押します。前後の無音は自動で切ります。録音がない文は、相手の機械の声で流れます。機械の声がない端末では、「聞く」ボタンが出ません。', say, ...D.voices.flatMap(([t, list]) => [el('h3', {}, t), ...list.map(row)]), save.bar);
  };

  /* ---------- Reviews ---------- */
  const reviews = async () => {
    const s = await settings(), R = s.reviews, f = {}; let list = [...(s.testimonials || [])];
    const num = (p, k) => (f[`${p}.${k}`] = amount(R[p][k]));
    const save = saver(() => saveSettings('reviews', '感想を変えた', x => { for (const p of ['superprof', 'tusclases']) { x.reviews[p].rating = Math.min(5, number(f[`${p}.rating`].value)) || x.reviews[p].rating; x.reviews[p].count = Math.round(number(f[`${p}.count`].value)) || x.reviews[p].count; } x.testimonials = list; }));
    const box = el('ul', { className: 'list-e' }), draw = () => box.replaceChildren(...(list.length ? [] : [el('li', {}, 'まだありません。')]), ...list.map((t, i) => el('li', {}, el('span', {}, Object.values(t.text)[0], el('br'), el('b', {}, t.name)), el('button', { type: 'button', className: 'x', 'aria-label': 'この感想を消す', onclick: () => { list.splice(i, 1); save.changed(); draw(); } }, '×')))); draw();
    const who = text('', { placeholder: 'Ana, Valencia' }), lang = select(D.langs, 'es'), words = el('textarea', { rows: 4 }), ok = el('input', { type: 'checkbox' }), err = el('p', { className: 'err' });
    const add = button('感想を足す', () => { err.textContent = !words.value.trim() ? '感想を入れてください。' : !who.value.trim() ? '名前の出し方を入れてください。' : !ok.checked ? '本人の許可をもらってから、のせてください。' : ''; if (err.textContent) return; list.push({ name: who.value.trim(), text: { [lang.value]: words.value.trim().replace(/\s+/g, ' ') } }); who.value = words.value = ''; ok.checked = false; save.changed(); draw(); });
    const site = (p, t) => el('div', { className: 'box-e' }, el('b', {}, t), el('div', { className: 'pair', style: 'margin-top:8px' }, field('評価（5点満点）', num(p, 'rating')), field('口コミの数', num(p, 'count'))));
    const form = el('div', { className: 'form' }, site('superprof', 'Superprof'), site('tusclases', 'Tusclasesparticulares・Vos Cours')); form.addEventListener('input', save.changed);
    page('生徒さんの感想', '新しい口コミが付いたら、数を書きかえてください。サイトには二つの合計が出ます。', form, el('h3', {}, 'のせている感想'), box, el('h3', {}, '新しい感想'), el('div', { className: 'form' }, field('生徒さんの言葉', words, '本人が書いたとおりに入れてください。'), el('div', { className: 'pair' }, field('名前の出し方', who), field('書いた言葉', lang)), el('label', { className: 'tick' }, ok, el('span', {}, '名前と感想をサイトにのせる許可を、本人からもらいました')), err, el('div', {}, add)), save.bar);
  };

  /* ---------- Contact and payment ---------- */
  const contact = async () => {
    const s = await settings(), c = s.contact, p = s.payments, L = s.legal || {}, plainMail = m => { try { return !m || m.includes('@') ? m || '' : atob(m); } catch { return ''; } };
    const named = /[a-z_]/i.test(c.whatsapp || ''), wa = text(!c.whatsapp ? '' : named ? `@${c.whatsapp}` : `+${c.whatsapp}`.replace(/^\+34(\d{3})(\d{3})(\d{3})$/, '+34 $1 $2 $3'), { autocapitalize: 'off', spellcheck: false }), mail = text(plainMail(c.email), { type: 'email' }), bizum = text(p.bizum, { inputMode: 'tel' }), paypal = text(p.paypal, { placeholder: 'paypal.me/…', autocapitalize: 'off', spellcheck: false }), card = text(p.card, { inputMode: 'url', autocapitalize: 'off', spellcheck: false, placeholder: 'https://buy.stripe.com/…' }), own = plainMail(c.email), nif = text(L.taxNumber), home = text(L.address), warn = el('p', { className: 'small' });
    const ways = ['bizum', 'paypal'].map(k => el('input', { type: 'checkbox', value: k, checked: (p.ways || []).includes(k) }));
    const phone = v => { const d = v.normalize('NFKC').replace(/\D/g, '').replace(/^00/, ''); return /^[67]\d{8}$/.test(d) ? `34${d}` : d; },
      /* A number, or the user name that Mariko has chosen in WhatsApp: 3 to 35 small letters, digits, points and underscores */
      chat = v => { const n = v.normalize('NFKC').trim(); return /[a-z_]/i.test(n) ? n.replace(/^.*wa\.me\//i, '').replace(/^@/, '').toLowerCase() : phone(v); }, id = v => v.normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
    /* The last letter of a Spanish number follows from the digits, so a typing mistake shows at once. */
    const right = v => { const m = /^([XYZ]?)(\d{7,8})([A-Z])$/.exec(id(v)); return !!m && 'TRWAGMYFPDXBNJZSQVHLCKE'[Number(({ X: '0', Y: '1', Z: '2' }[m[1]] || '') + m[2]) % 23] === m[3]; };
    nif.addEventListener('input', () => { warn.textContent = nif.value.trim() && !right(nif.value) ? '番号と最後の文字が合いません。もう一度ご確認ください。' : ''; });
    /* One link for all prices. What follows the address, such as a language, is added on the payment page. */
    const bare = v => v.normalize('NFKC').trim().replace(/[?#].*$/, '').replace(/\/+$/, ''), cardError = v => !v || /^https:\/\/buy\.stripe\.com\/(?!test_)\w{8,60}$/.test(v) ? '' : /(?:^|\W)(?:sk|rk|pk|whsec)_/.test(v) ? 'これは鍵（キー）です。だれにも見せないでください。ここに入れるのは、https://buy.stripe.com/ で始まるリンクだけです。' : /stripe\.com\/test_/.test(v) ? 'これはテスト用のリンクです。Stripeをテスト環境から本番環境に切り替えて、もう一度リンクを作ってください。' : 'Stripeの支払いリンクをご確認ください。https://buy.stripe.com/ で始まります。';
    /* The translation service: a script in Mariko's own Google account, see service/form.gs. The text is here before the press, because Safari copies only at once. */
    const service = text(c.formEndpoint, { inputMode: 'url', autocapitalize: 'off', spellcheck: false, placeholder: 'https://script.google.com/…/exec' }), copied = el('span', { role: 'status', className: 'small' }); let script = '';
    fetch('form.txt', { cache: 'no-cache' }).then(r => r.ok ? r.text() : '').then(t => { script = t; }, () => {});
    const copy = button('スクリプトをコピーする', async () => { try { if (!script) throw 0; await navigator.clipboard.writeText(script); copied.textContent = 'コピーしました。'; } catch { copied.replaceChildren(link('form.txt', 'このページ'), 'の文字を全部選んで、コピーしてください。'); } });
    const save = saver(() => saveSettings('contact', '連絡先と支払い方法を変えた', x => { x.contact.whatsapp = chat(wa.value); x.contact.formEndpoint = service.value.trim(); x.contact.email = mail.value.trim() ? btoa(mail.value.trim()) : ''; x.payments.ways = ways.filter(i => i.checked).map(i => i.value); x.payments.card = bare(card.value); x.payments.bizum = bizum.value.trim(); x.payments.paypal = paypal.value.trim().replace(/^.*paypal\.(me|com\/paypalme)\//i, '').replace(/[/?#].*$/, ''); x.legal = { taxNumber: id(nif.value), address: home.value.trim() }; }), () => service.value.trim() !== (c.formEndpoint || '') && !/^(?:https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)?$/.test(service.value.trim()) ? 'ウェブアプリのアドレスをご確認ください。https://script.google.com/ で始まり、/exec で終わります。' : mail.value.trim() && !/^[\x21-\x7E]+@[\x21-\x7E]+\.[a-z]{2,}$/i.test(mail.value.trim()) ? 'メールアドレスをご確認ください。' : wa.value.trim() && !/^(?:\d{8,15}|(?=.*[a-z_])[a-z0-9._]{3,35})$/.test(chat(wa.value)) ? 'WhatsAppの番号かユーザーネームをご確認ください。ユーザーネームに使えるのは、英字、数字、ピリオド、下線です。' : paypal.value.includes('@') ? 'PayPalのメールアドレスは、だれでも見られるようになるので、ここには入れられません。PayPal.meのアドレスだけを入れてください。' : cardError(bare(card.value)));
    const form = el('div', { className: 'form' }, field('WhatsAppの番号、またはユーザーネーム', wa, ['番号の場合は、WhatsAppのボタンを押した人に番号が見えます。', link('https://faq.whatsapp.com/2535820043482794', 'ユーザーネーム'), 'をWhatsAppで作って、番号の代わりに @名前 を入れると、番号は見えません。空欄にすると、WhatsAppのボタンの代わりにメールのボタンが出ます。']), field('メールアドレス', mail),
      el('details', { className: 'field public steps', open: !!c.formEndpoint }, el('summary', {}, 'お問い合わせを日本語で受け取る'), el('p', { className: 'small' }, '相手が何語で書いても、日本語に訳したメールがGmailに届くようになります。無料です。パソコンで、一度だけ設定します。'), el('ol', {}, el('li', {}, link('https://script.new', 'script.new'), 'を開いて、ご自分のGoogleアカウントでサインインします。'), el('li', {}, el('span', {}, 'スクリプトをコピーします。script.newの画面に初めから入っている文字を消して、貼り付けて、保存します。'), el('span', { className: 'btns' }, copy, copied)), el('li', {}, '画面の上の欄で「test」を選んで、「実行」を押します。許可を求められます。「確認されていません」と出たら、「詳細」から進んでください。見本のメールが届けば成功です。'), el('li', {}, '「デプロイ」「新しいデプロイ」「ウェブアプリ」の順に選びます。「次のユーザーとして実行」は「自分」、「アクセスできるユーザー」は「全員」にして、「デプロイ」を押します。'), el('li', {}, '「/exec」で終わるアドレスをコピーして、下の欄に貼り付けます。')), field('ウェブアプリのアドレス', service)),
      el('div', {}, el('h3', { style: 'margin-top:0' }, '支払い方法'), el('p', { className: 'small' }, 'サイトには「使える」とだけ出ます。番号やアドレスは出ません。支払い先を聞かれたら、', el('a', { href: '../sensei/#pay' }, '返事を書くページ'), 'から送れます。'), ...['Bizum', 'PayPal'].map((t, i) => el('label', { className: 'tick' }, ways[i], el('span', {}, `${t}が使える`)))),
      el('details', { className: 'field public steps', open: !!p.card }, el('summary', {}, 'カード払いを始める（Stripe）'), el('p', { className: 'small' }, '生徒さんがサイトから、カード、Apple Pay、Google Pay、Bizumで払えるようになります。一つのリンクを、すべての料金に使います。金額はサイトが入れます。'), el('ol', {}, el('li', {}, link('https://dashboard.stripe.com/register', 'Stripe'), `に${own ? `、${own} で` : ''}登録します。本人確認の書類、NIF、住所、入金用の口座は、必ずご自分で入れてください。`), el('li', {}, link('https://dashboard.stripe.com/settings/public', '公開情報'), `で、メールを${own ? ` ${own} ` : '仕事用のアドレス'}にして、電話番号は表示しない設定にします。ここの住所は領収書に出るので、自宅の住所は入れないでください。`), el('li', {}, link('https://dashboard.stripe.com/settings/payment_methods', '支払い方法'), 'で、Bizumを有効にします。'), el('li', {}, link('https://dashboard.stripe.com/payment-links/create/customer-chooses-pricing', '支払いリンク'), 'を作ります。名前は「Mariko Furuya」、通貨はユーロ（EUR）にします。金額は決めません。'), el('li', {}, 'できたリンクをコピーして、下の欄に貼り付けます。公開すると、支払いのページにカードのボタンが出ます。')), field('Stripeの支払いリンク', card, 'https://buy.stripe.com/ で始まります。鍵（キー）やパスワードは入れないでください。リンクを変えると、念のためJoelにも知らせが届きます。')),
      el('details', { className: 'field public', open: !!(p.bizum || p.paypal) }, el('summary', {}, '仕事用の番号やアドレスをサイトに出す'), el('p', { className: 'small' }, 'ここに入れたものは、だれでも見られます。個人の番号やアドレス、銀行の口座番号は入れないでください。空欄のままで大丈夫です。'), field('仕事用のBizumの番号', bizum), field('PayPal.meのアドレス', paypal, [link('https://www.paypal.com/paypalme/', 'PayPal.me'), `で、仕事用のリンクを作れます。名前と写真はだれでも見られます。町の名前は表示しない設定にしてください。先にPayPalのメインのアドレスを${own ? ` ${own} ` : '仕事用のアドレス'}に変えてください。個人のアドレスのままだと、払った人に見えます。リンクを入れると、支払いのページにPayPalのボタンが出ます。`])),
      el('h3', { style: 'margin-bottom:0' }, '法律で必要な表示'), field('NIF（税金の番号）', nif), warn, field('住所', home, 'スペインの法律（LSSI）で、仕事のサイトには名前、NIF、住所、メールが必要です。プライバシーのページにだけ出ます。'));
    form.addEventListener('input', save.changed);
    page('連絡先と支払い方法', '', form, save.bar);
  };

  /* ---------- Offers ---------- */
  const offers = async () => {
    const s = await settings(), hide = new Set(s.hide || []), boxes = Object.entries(D.offers).map(([k, t]) => { const i = el('input', { type: 'checkbox', checked: !hide.has(k), value: k }); return el('label', { className: 'tick' }, i, el('span', {}, t)); });
    const box = el('div', {}, ...boxes), save = saver(() => { const now = $$('input', box).filter(i => !i.checked).map(i => i.value); return saveSettings('offers', `サービスを変えた\n休む：${now.map(k => D.offers[k]).join('、') || 'なし'}`, x => { x.hide = now; }); }); box.addEventListener('change', save.changed);
    page('サービスを出す・休む', 'チェックを外したサービスは、ページ、料金、メニュー、申し込みの選択肢から消えます。またチェックを入れると、元どおりに出ます。', box, save.bar);
  };

  /* ---------- History ---------- */
  const MINE = /^(settings\.json|edits\.json|photo\/|media\/)/;
  const history = async () => {
    const list = (await S.call('commits?per_page=60')).filter(c => c.commit.message.startsWith('Mariko: ') && !c.commit.message.startsWith('Mariko: key')).slice(0, 12), say = el('p', { role: 'status' }), when = d => new Intl.DateTimeFormat('ja', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(d));
    const back = async (c, note) => {
      if (!confirm(`「${note.split('\n')[0]}」の前の状態に戻しますか。これより後の変更も取り消されます。`)) return; say.textContent = '戻しています。'; say.scrollIntoView({ block: 'center' });
      try { await S.save('undo', `前の状態に戻した（「${note.split('\n')[0]}」の前）`, async f => { const a = await S.files(c.parents[0].sha), b = await f.files(), out = {}; for (const p of new Set([...Object.keys(a), ...Object.keys(b)])) if (MINE.test(p) && a[p] !== b[p]) out[p] = a[p] ? { sha: a[p] } : null; return out; }); S.store('site-new', null); location.hash = ''; } catch (e) { console.error(e); say.textContent = S.why(e); }
    };
    page('前の状態に戻す', list.length ? 'ボタンを押すと、その変更の前の状態に戻ります。それより後の変更も取り消されます。' : '', say, list.length ? el('ul', { className: 'list-e' }, ...list.map(c => { const note = c.commit.message.split('\n\n').slice(1).join('\n\n') || c.commit.message; return el('li', {}, el('span', {}, el('span', { className: 'small' }, when(c.commit.committer.date)), el('br'), ...note.split('\n').flatMap((t, i) => i ? [el('br'), t] : [el('b', {}, t)])), button('この前に戻す', () => back(c, note))); })) : el('p', {}, 'まだ変更はありません。'));
  };

  /* ---------- A note to Joel ---------- */
  const ask = async () => {
    const a = el('textarea', { rows: 7 }), say = el('p', { role: 'status' });
    const send = async () => { if (!a.value.trim()) { a.focus(); return; } const t = `サイトのお願い\n\n${a.value.trim()}`; if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(t); say.textContent = 'コピーしました。Signalに貼り付けて、Joelに送ってください。'; } catch { a.select(); say.textContent = '上の文章をコピーして、Joelに送ってください。'; } };
    page('Joelに頼む', 'デザインや新しいページ、読めない言葉のことなど、ここで変えられないものを書いてください。', el('div', { className: 'form' }, field('お願いしたいこと', a), el('div', {}, button('送る', send, 'btn')), say));
  };

  /* ---------- First set-up, for Joel ---------- */
  const setup = async () => {
    const token = el('input', { type: 'password', autocomplete: 'off', spellcheck: false, placeholder: 'github_pat_…' }), say = el('p', { role: 'status', className: 'err' }), out = el('div');
    const url = `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({ name: 'Mariko edits her site', description: `Editing page of ${S.REPO}. Only this repository.`, target_name: S.REPO.split('/')[0], expires_in: 'none', contents: 'write', actions: 'read' })}`;
    const make = async () => {
      const t = token.value.trim() || S.key(); if (!t) { token.focus(); return; } if (!crypto.subtle) { say.textContent = 'This page needs https. Tick "Enforce HTTPS" in the settings of GitHub Pages first. GitHub needs up to a day for a new domain.'; return; } go.disabled = true; say.textContent = ''; out.replaceChildren(el('p', {}, 'Checking the token and saving the encrypted key…')); const before = S.key();
      const pick = crypto.getRandomValues(new Uint8Array(6)), words = [...pick].map(i => WORDS[i]), address = words.map(roman).join('-');
      try {
        S.store('site-key', t); await S.save('key', '編集ページの合言葉を作った', async () => ({ 'key.json': S.write({ ...await lock(t, address) }) })); token.value = '';
        const message = `サイトを自分で直せるページを作ったよ。\n${S.up}edit/#${address}\nこのリンクを開くと、すぐに使える。文、料金、時間、写真、声を変えられる。変えたものは1分くらいでサイトに出る。まちがえても元に戻せる。\n最初に「教える時間と休みの日」「連絡先と支払い方法」「写真」「声の録音」の四つを入れてもらえると助かる。\nほかの端末で開くときは ${S.up}edit/ で合言葉「${words.join(' ')}」を入れてね。このリンクはほかの人に送らないで。`;
        const area = el('textarea', { rows: 11, readOnly: true, value: message, lang: 'ja' }), done = el('p', { role: 'status' });
        out.replaceChildren(el('h3', {}, 'Ready'), el('p', {}, 'Send this message to Mariko on Signal. The link signs her in. It is not shown again.'), area, el('div', { className: 'btns', style: 'margin-top:12px' }, button('Copy the message', async () => { try { await navigator.clipboard.writeText(message); } catch { area.select(); document.execCommand('copy'); } done.textContent = 'Copied.'; }, 'btn'), el('a', { className: 'btn btn-line', href: '#' }, 'Open the menu')), done);
      } catch (e) { S.store('site-key', before || null); out.replaceChildren(); say.textContent = e.status === 401 ? 'GitHub does not know this token. Copy it again.' : [403, 404].includes(e.status) ? 'The token cannot write to this repository. Check "Repository access" (mariko-furuya) and "Contents: Read and write".' : `It did not work: ${e.message}`; }
      go.disabled = false;
    };
    const go = button('Create the link for Mariko', make, 'btn');
    page('Set-up for Joel', '', el('div', { className: 'setup', lang: 'en' }, el('ol', {}, el('li', {}, link(url, 'Open this page at GitHub'), '. Name, expiry and permissions are filled in. Under "Repository access", choose "Only select repositories" and then "mariko-furuya". Click "Generate token" and copy it.'), el('li', {}, 'Paste the token here and click the button. The page encrypts it with a new password of six Japanese words and saves only the encrypted form.')), el('div', { className: 'form', style: 'margin-top:16px' }, field('GitHub token', token, S.key() ? 'Leave this empty to make a new password for the token that this browser already has.' : ''), el('div', {}, go), say), out, el('p', { className: 'small', style: 'margin-top:2em' }, 'Whoever has the password can change this website and nothing else in your GitHub account. To lock everyone out, delete the token: ', link('https://github.com/settings/personal-access-tokens', 'github.com/settings/personal-access-tokens'))));
  };

  /* ---------- Menu and addresses ---------- */
  const STATE = { wait: ['公開しています。あと1分ほどで、サイトに出ます。', 'busy'], done: ['公開できました。古いページが見えるときは、ページを読み込み直してください。', ''], late: ['まだ公開中です。少し時間がかかっています。', 'busy'], failed: ['公開できませんでした。サイトは前のままです。Joelに知らせてください。', 'bad'] };
  const status = (t, cls) => { $('#state p').textContent = t; $('#state').className = `state-e ${cls}`; }, follow = () => S.watch(s => { status(...STATE[s]); if (s === 'done') $('#state a').href = `../ja/?${Date.now().toString(36)}`; });
  const PANELS = { texts, prices, hours, groups, photos, voice, reviews, contact, offers, history, ask, setup }, show = id => { for (const x of ['in', 'home', 'panel']) $(`#${x}`).hidden = x !== id; };
  const route = async () => {
    const id = location.hash.slice(1);
    if (dirty && id !== open && !confirm('まだ公開していません。変えた内容を捨てて、戻りますか。')) { window.history.replaceState(null, '', `#${open}`); return; }
    dirty = false; open = id; document.querySelectorAll('audio').forEach(a => a.pause());
    if (/^[a-z]+(-[a-z]+){5}$/.test(id)) { window.history.replaceState(null, '', location.pathname); open = ''; show('in'); $('#sign-say').textContent = '開いています。'; const bad = await signIn(id); $('#sign-say').textContent = bad; if (bad) return; return route(); }
    if (id !== 'setup' && !S.key()) { show('in'); return; }
    if (PANELS[id]) {
      show('panel'); page('', ''); panel.append(el('p', {}, '読み込んでいます。')); scrollTo(0, 0);
      try { await PANELS[id](); $('h2', panel)?.focus({ preventScroll: true }); } catch (e) { console.error(e); page('開けませんでした', S.why(e), button('もう一度開く', route)); if (e.status === 401) { S.signOut(); } }
      return;
    }
    show('home'); const n = Object.values(S.drafts()).flat().length, row = $('.menu-e a[href="#texts"] span'); row.dataset.text ||= row.textContent; row.textContent = n ? `まだ公開していない\u200B直しが\u200B${n}か所\u200Bあります` : row.dataset.text;
    if (S.store('site-wait')) { status(...STATE.wait); follow(); } else if (!$('#state p').textContent) status('今のサイトは最新です。', '');
  };
  addEventListener('hashchange', route); addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
  route();
})();
