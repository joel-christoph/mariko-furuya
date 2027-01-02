/* Booking calendar and contact form.
   The visitor picks a time in the time zone of the device. Then there are two ways:
   1. Without a Cal.com name in settings.json, the form writes one message with up to three times. Mariko confirms one of them.
      The message has two parts: the visitor's own words, then the same facts in Japanese with a link that writes the answer.
   2. With a Cal.com name, the free times come from Mariko's calendar and the lesson is booked at once.
   If Cal.com cannot be reached, the first way takes over. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const form = $('#form');
  if (!form) return;
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k in n && k !== 'lang' ? n[k] = v : n.setAttribute(k, v);
    n.append(...kids); return n;
  };
  const draw = box => { box.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('read'))); };
  const c = JSON.parse($('#form-text').textContent), B = c.book, q = new URLSearchParams(location.search), f = form.elements, J = c.ja;
  /* The address may be stored in an encoded form, so that address collectors do not find it. */
  const address = s => { if (!s || s.includes('@')) return s || ''; try { return atob(s); } catch { return ''; } };
  const to = address(c.mail);

  /* ---------- Time ---------- */
  const SPAIN = 'Europe/Madrid', MIN = 60000, clocks = {};
  const clock = zone => clocks[zone] ||= new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  /* What a clock in this zone shows at a moment, and how many minutes it is ahead of UTC */
  const wall = (ms, zone) => { const v = {}; for (const p of clock(zone).formatToParts(ms)) v[p.type] = +p.value; return v; };
  const ahead = (ms, zone) => { const v = wall(ms, zone); return (Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute) - Math.floor(ms / MIN) * MIN) / MIN; };
  /* The moment at which a clock in this zone shows this time. The second step corrects the days on which the clocks change. */
  const moment = (y, m, d, minutes, zone) => { const guess = Date.UTC(y, m - 1, d, 0, minutes), t = guess - ahead(guess, zone) * MIN; return guess - ahead(t, zone) * MIN; };
  const zones = () => { try { return Intl.supportedValuesOf('timeZone'); } catch { return []; } };
  const city = (z, names = c.cities) => { const s = z.split('/').pop().replace(/_/g, ' '); return names[s] || s; };
  /* The calendar names only the city. Its distance to UTC changes during the year: New York has UTC−5 in January and UTC−4 from 14 March 2027.
     A city is enough, in English or in the language of the page, with or without accents: "Lima" and "Bruselas" find their zones. */
  const bare = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const zoneOf = s => { const t = bare(s.replace(/\s*\(.*$/, '').trim()), u = t.replace(/ /g, '_'), z = zones().find(x => bare(city(x)) === t || x.toLowerCase() === u || x.toLowerCase().endsWith('/' + u)) || u; try { clock(z); return z; } catch { return ''; } };
  let zone = SPAIN;
  try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; clock(z); zone = z || SPAIN; } catch { /* old browser: Spanish time, and the visitor can change it */ }
  /* A visitor from Mexico or the United States reads times as usual there. */
  const tag = (navigator.languages || []).find(l => l.toLowerCase().split('-')[0] === root.lang.split('-')[0]) || root.lang;
  const say = (ms, options, z = zone, t = tag) => new Intl.DateTimeFormat(t, { ...options, timeZone: z }).format(ms);
  const DAY = { weekday: 'long', day: 'numeric', month: 'long' }, HOUR = { hour: 'numeric', minute: '2-digit' };
  const key = v => `${v.year}-${v.month}-${v.day}`;

  /* ---------- Links from other pages fill in only what they know ---------- */
  const has = (k, v) => v !== null && $$(`[name="${k}"][value="${CSS.escape(v)}"],[name="${k}"] option[value="${CSS.escape(v)}"]`, form).length;
  const pick = (k, v) => { if (has(k, v)) f[k].value = v; };
  for (const k of ['goal', 'level', 'people', 'language', 'step']) pick(k, q.get(k));
  const isGift = () => f.goal.value === String(c.giftIndex), isCompany = () => f.goal.value === String(c.companyIndex), isKids = () => f.goal.value === String(c.kidsIndex), isOther = () => f.goal.value === String(c.otherIndex);   // another language than Japanese
  /* A waiting list or a workshop comes from the address. The form shows it, the visitor cannot delete it by mistake, and the message has it as a line of its own.
     A waiting list is for one person. This choice is not in the address, and it goes away with the list, unless the visitor has made it. */
  const wait = q.get('wait'), listed = ['group', 'club'].includes(wait) && c.lists[wait] || '', persons = $$('[name=people]', form);
  let queue = listed, over = '', what = q.get('what') === 'workshop' && !!c.workshop, preset = !!listed && !q.has('people');
  if (preset) pick('people', '0');
  persons.forEach(n => n.addEventListener('change', () => { preset = false; }));
  /* A link from the page about gifts brings the chosen gift. */
  pick('gift', q.get('gift'));
  /* A change of language keeps what is already written. The next page takes it over once and deletes it. */
  let kept = null; try { const k = JSON.parse(sessionStorage.getItem('form')); sessionStorage.removeItem('form'); if (k && Date.now() - k.at < 600000) kept = k; } catch { /* nothing kept */ }
  if (kept) for (const [k, v] of Object.entries(kept.fields)) { if (!f[k]) continue; if (f[k].tagName === 'INPUT' || f[k].tagName === 'TEXTAREA') f[k].value = v; else pick(k, v); }
  /* A list ends as soon as the goal or the level does not go with it (c.apart), and so does it with a gift, a company or another language. The address, the calendar and the message follow. Everything else stays as it is.
     When the visitor corrects the answer, the list comes back, because a finger can slip. It stays away for good after the link to a private lesson ("link") and after a time in the calendar ("time"). */
  const apart = () => !listed || over === 'link' || isGift() || isCompany() || isOther() ? '' : ['goal', 'level'].find(k => c.apart[wait][k].includes(f[k].value)) || '';
  const review = () => {
    const on = !!listed && !over && !isGift() && !isCompany() && !isOther() && !apart(); if (on === !!queue) return;
    queue = on ? listed : '';
    if (on && !persons.some(n => n.checked)) { pick('people', '0'); preset = true; } else if (!on && preset) { persons.forEach(n => { n.checked = false; }); preset = false; }
  };
  review();
  const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
  f.date.min = today();

  /* ---------- Calendar ---------- */
  const box = $('#when'), cal = $('#cal'), times = $('#times'), list = $('#picked');
  const hint = f.text.placeholder;
  let slots = [], chosen = [], day = '', live = null, asked = false;
  /* The calendar shows whole weeks, always the same number. It begins with the week of the first free time, also after a long holiday. */
  const weeks = Math.ceil(B.days / 7), far = weeks * 7 + 28;
  /* Nobody wants a lesson at four in the morning: the hours from midnight to six on the visitor's clock stay out. */
  const awake = () => {
    const s = slots.filter(ms => wall(ms, zone).hour > 5), all = s.length ? s : slots; if (!all.length) return all;
    const v = wall(all[0], zone), monday = v.day - (new Date(Date.UTC(v.year, v.month - 1, v.day)).getUTCDay() + 6) % 7, end = moment(v.year, v.month, monday + weeks * 7, 0, zone);
    return all.filter(ms => ms < end);
  };
  const most = () => live ? 1 : 3;
  /* Gifts, companies and waiting lists need no time. */
  const needsTime = () => !queue && !isGift() && !isCompany(), waits = () => !!queue, isWorkshop = () => what && isCompany();

  /* Without a calendar: the hours of settings.json, in Spanish time. A period can have other hours. They are minutes after midnight in UTC. */
  const JAPAN = 'Asia/Tokyo', other = date => B.periods.filter(s => s.from <= date && date <= s.to);
  const dateIn = (ms, zone) => { const v = wall(ms, zone); return new Date(Date.UTC(v.year, v.month - 1, v.day)).toISOString().slice(0, 10); };
  const usual = () => {
    const out = new Set(), first = Date.now() + B.notice * 60 * MIN, s = wall(Date.now(), SPAIN);
    for (let i = 0; i < far; i++) {
      const d = new Date(Date.UTC(s.year, s.month - 1, s.day + i)), date = d.toISOString().slice(0, 10), own = other(date);
      if (B.closed.includes(date) || B.yearly.includes(date.slice(5))) continue;
      const week = B.hours[['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][d.getUTCDay()]];
      if (!week) continue;
      const spans = own.length ? own.map(x => x.utc) : [...week.matchAll(/(\d+):(\d+)\s*[-–]\s*(\d+):(\d+)/g)].map(([, a, b, x, y]) => [a * 60 + +b, x * 60 + +y]);
      for (const [a, z] of spans)
        for (let t = a; t + B.minutes <= z; t += 30) {
          const ms = moment(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), t, own.length ? 'UTC' : SPAIN);
          if (ms > first) out.add(ms);
        }
    }
    return [...out].sort((a, b) => a - b);
  };

  const API = 'https://api.cal.com/v2/';
  const ask = async (path, version, body) => {
    const r = await fetch(API + path, { signal: AbortSignal.timeout?.(8000), headers: { 'cal-api-version': version, ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.status === 'error') throw Object.assign(new Error(j.error?.message || String(r.status)), { status: r.status });
    return j.data;
  };
  const free = async () => {
    const name = encodeURIComponent(B.cal);
    if (!live?.slug) {
      const types = (await ask(`event-types?username=${name}`, '2024-06-14')).filter(t => !t.hidden), t = types.find(x => x.lengthInMinutes === B.minutes) || types[0];
      if (!t) throw new Error('no type'); live = { slug: t.slug };
    }
    const iso = n => new Date(Date.now() + n * 24 * 60 * MIN).toISOString().slice(0, 10);
    const s = await ask(`slots?username=${name}&eventTypeSlug=${encodeURIComponent(live.slug)}&start=${iso(0)}&end=${iso(far)}&timeZone=UTC`, '2024-09-04');
    return Object.values(s).flat().map(x => Date.parse(x.start || x)).filter(x => x > Date.now()).sort((a, b) => a - b);
  };

  const showPicked = () => {
    list.replaceChildren(...chosen.map(ms => { const t = say(ms, { ...DAY, ...HOUR }); return el('li', {}, el('span', {}, t), el('button', { type: 'button', 'aria-label': `${B.remove}: ${t}`, onclick: () => { toggle(ms); (list.querySelector('button') || $('[aria-pressed=true]', cal))?.focus(); } }, '×')); }));
    list.hidden = !chosen.length;
    $$('button', times).forEach(b => { const on = chosen.includes(+b.dataset.at); b.setAttribute('aria-pressed', on); b.disabled = !on && !live && chosen.length >= most(); });
    const days = chosen.map(ms => key(wall(ms, zone)));
    $$('button', cal).forEach(b => b.classList.toggle('has', days.includes(b.dataset.day)));
    if (chosen.length) $('#e-when').textContent = '';
  };
  const toggle = ms => {
    if (chosen.includes(ms)) chosen = chosen.filter(x => x !== ms);
    else { if (live) chosen = []; if (chosen.length >= most()) return; chosen = [...chosen, ms].sort((a, b) => a - b); over ||= 'time'; }
    showPicked();
  };
  /* On a phone, the times of a day can be below the screen. The page moves just enough to show them. The day stays on the screen. */
  const follow = b => { const t = $('#day-name').getBoundingClientRect().top, by = t + Math.min(times.offsetHeight, 160) + 56 - innerHeight; if (by > 0) scrollBy({ top: Math.min(by, b.getBoundingClientRect().top - 12), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const showDay = d => {
    day = d;
    const now = awake().filter(ms => key(wall(ms, zone)) === d);
    $$('button', cal).forEach(b => b.setAttribute('aria-pressed', b.dataset.day === d));
    $('#day-name').textContent = now.length ? say(now[0], DAY) : '';
    times.classList.toggle('long', now.some(ms => say(ms, HOUR).length > 7));   // "12:30 p. m." needs a wider key
    times.replaceChildren(...now.map(ms => el('button', { type: 'button', 'data-at': ms, onclick: () => toggle(ms) }, say(ms, HOUR))));
    showPicked();
  };
  const showCal = () => {
    const open = awake(), byDay = new Map(); for (const ms of open) { const v = wall(ms, zone), k = key(v); if (!byDay.has(k)) byDay.set(k, { v, ms }); }
    const t = wall(Date.now(), zone), last = open.length ? wall(open[open.length - 1], zone) : t;
    /* Whole weeks from Monday to Sunday, from this week to the last free day. A week that is over does not take a row. */
    const firstDay = byDay.size ? [...byDay.values()][0].v : t, from = new Date(Date.UTC(firstDay.year, firstDay.month - 1, firstDay.day)), end = Date.UTC(last.year, last.month - 1, last.day);
    from.setUTCDate(from.getUTCDate() - (from.getUTCDay() + 6) % 7);
    const cells = [], short = new Intl.DateTimeFormat(tag, { month: 'short', timeZone: 'UTC' });
    for (let i = 0; i < 7; i++) cells.push(el('span', { className: 'wd', 'aria-hidden': 'true' }, new Intl.DateTimeFormat(tag, { weekday: root.lang === 'ja' ? 'narrow' : 'short', timeZone: 'UTC' }).format(Date.UTC(2027, 0, 4 + i)).replace(/\.$/, '')));
    for (const d = new Date(from); +d <= end || d.getUTCDay() !== 1; d.setUTCDate(d.getUTCDate() + 1)) {
      const k = key({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }), n = d.getUTCDate(), m = cells.length === 7 || n === 1 ? [el('small', { 'aria-hidden': 'true' }, short.format(d).replace(/\.$/, ''))] : [], here = byDay.get(k);
      /* The spoken name is the whole date. The number, with the month on the first day, is for the eye. */
      cells.push(here ? el('button', { type: 'button', 'data-day': k, 'aria-pressed': 'false', onclick: e => { showDay(k); follow(e.currentTarget); } }, el('span', { className: 'vh' }, say(here.ms, DAY)), ...m, el('b', { 'aria-hidden': 'true' }, String(n))) : el('span', { className: 'off', 'aria-hidden': 'true' }, ...m, String(n)));
    }
    cal.replaceChildren(...cells);
    $('#zone-name').textContent = B.zone.replace('{x}', city(zone));
    showDay(byDay.has(day) ? day : [...byDay.keys()][0] || '');
  };
  const fill = async () => {
    asked = true;
    if (B.cal) {
      box.setAttribute('aria-busy', 'true'); $('#when-hint').textContent = B.loading;
      try { live ||= {}; const s = await free(); if (!s.length) throw new Error('nothing free'); slots = s; } catch { live = null; }
      box.removeAttribute('aria-busy');
    }
    if (!live) slots = usual();
    form.classList.toggle('live', !!live);
    $('#when-hint').textContent = live ? B.live : B.hint;
    chosen = chosen.filter(ms => slots.includes(ms)).slice(0, most());
    showCal(); goal();
  };

  /* To the calendar, for somebody who still has to choose a time */
  const toTimes = () => { box.scrollIntoView({ block: 'start' }); ($('[aria-pressed=true]', cal) || $('button', cal))?.focus({ preventScroll: true }); };
  /* Why a waiting list has gone, next to the answer that does not go with it. Below the goal, the calendar follows at once. The level is further down, so there the line has a link to the calendar. */
  let told = '';
  const tell = () => {
    const k = apart(); if (k === told) return; told = k;
    $$('.instead', form).forEach(n => n.replaceChildren(...(n.dataset.at !== k ? [] : [c.instead[wait], ...(k === 'level' && slots.length ? [J ? ' ' : '', el('a', { href: '#when', onclick: e => { e.preventDefault(); toTimes(); } }, B.pick)] : [])])));
  };
  /* The heading, the questions and the steps follow what the visitor came for. */
  const head = $('[data-heads]');
  const goal = () => {
    const on = needsTime() && slots.length > 0;
    for (const [k, v] of Object.entries({ 'no-time': !on, 'is-gift': isGift(), 'is-company': isCompany(), 'is-other': isOther(), 'is-kids': isKids(), 'is-wait': waits(), 'on-group': waits() && wait === 'group', 'on-club': waits() && wait === 'club', 'on-workshop': isWorkshop() })) root.classList.toggle(k, v);
    /* The usual example is about one goal. It stays away from the others. */
    f.text.placeholder = isCompany() ? c.companyHint : waits() ? c.waitHint : ['', c.hintGoal].includes(f.goal.value) ? hint : '';
    $$('.only-live').forEach(n => { n.hidden = !(live && on); });
    window.headFor?.(f.goal.value, queue && wait); tell();
  };
  /* With an answer, the line of an offer above it comes or goes, and above the level also the calendar. The question has to stay where it is on the screen. Safari does not see to that itself. */
  const clean = () => { fields.forEach(n => { $('#e-' + n.name).textContent = ''; n.removeAttribute('aria-invalid'); }); $('#e-when').textContent = ''; };
  const steady = (n, act) => { const at = () => n.getBoundingClientRect().top, y = at(); window.guided = performance.now() + 900; root.style.overflowAnchor = 'none'; act(); scrollBy({ top: at() - y, behavior: 'instant' }); root.style.overflowAnchor = ''; };
  /* "From zero" fills in the level. With another goal the form takes it back, unless the visitor has chosen it. */
  let auto = false;
  const turnTo = n => {
    const was = told; steady(n, () => { if (n === f.goal) clean(); review(); goal(); });
    if (told && told !== was) window.bring?.($(`.instead[data-at=${told}]`, form));   // on a phone, the line could be below the screen
    if (B.cal && !asked && needsTime()) fill();
  };
  f.goal.addEventListener('change', () => { const zero = f.goal.value === '0'; if (zero && !f.level.value) { f.level.value = '0'; auto = true; } else if (!zero && auto) { f.level.value = ''; auto = false; } turnTo(f.goal); });
  f.level.addEventListener('change', () => { auto = false; if (listed) turnTo(f.level); });

  f.tz.value = city(zone);
  f.tz.addEventListener('focus', () => { const l = $('#zones'); if (!l.children.length) l.append(...zones().map(z => el('option', { value: c.cities[z.split('/').pop().replace(/_/g, ' ')] || z.replace(/_/g, ' ') }))); f.tz.select(); });
  f.tz.addEventListener('change', () => { const z = zoneOf(f.tz.value); if (z && z !== zone) { zone = z; showCal(); } f.tz.value = city(zone); });
  $('#zone-edit').addEventListener('click', e => { const z = $('#zone-box'); z.hidden = !z.hidden; e.currentTarget.setAttribute('aria-expanded', !z.hidden); if (!z.hidden) f.tz.focus(); });
  slots = usual();
  if (kept) { try { clock(kept.zone); zone = kept.zone; f.tz.value = city(zone); } catch { /* unknown zone */ } chosen = kept.times.filter(ms => B.cal || slots.includes(ms)).slice(0, 3); }
  showCal(); if (chosen.length) showDay(key(wall(chosen[0], zone))); goal();
  if (B.cal && needsTime()) fill();
  const typed = k => (f[k]?.value || '').trim();
  const shown = k => !typed(k) ? '' : f[k].selectedOptions ? f[k].selectedOptions[0].textContent : $$('span,strong', $(`[name=${k}]:checked`, form).parentElement).map(n => n.textContent.trim()).join(J ? ', ' : '、');
  /* The links to the other languages keep the offer in their address: goal, gift, level, number of people. Names and texts never go into an address.
     The direct way, by WhatsApp or email, says what it is about: a gift, a company, children, a waiting list. */
  const subjectOf = () => { const kind = isGift() ? 'subjectGift' : isWorkshop() ? 'subjectWorkshop' : isCompany() ? 'subjectCourse' : waits() ? 'subjectWait' : isOther() ? 'subjectOther' : 'subject'; return [(kind === 'subjectWait' ? `${c.wait}: ${queue}` : kind === 'subjectWorkshop' ? c.workshop : c[kind]) + (J ? `（${J[kind]}）` : ''), kind]; };
  const others = $$('a[hreflang]'), direct = $('.direct a'), alone = $$('.alone'), offerOf = () => {
    const p = new URLSearchParams();
    for (const k of ['goal', ...(isGift() ? ['gift'] : isCompany() ? [] : isOther() ? ['language', 'step', 'people'] : ['level', 'people'])]) if (f[k].value && !(k === 'people' && preset)) p.set(k, f[k].value);
    alone.forEach(a => { a.search = p; });   // the same wishes without the waiting list
    if (queue) p.set('wait', wait); if (isWorkshop()) p.set('what', 'workshop');
    others.forEach(a => { a.search = p; a.dataset.offer = 1; });
    const end = J ? '.' : '。', more = waits() ? c.waits[wait] : isWorkshop() ? c.workshop + end : isGift() && typed('gift') ? shown('gift') + end : '';
    const hello = encodeURIComponent((c.hello[f.goal.value] || c.hello['']) + (more && (J ? ' ' : '') + more));
    if (direct) direct.href = direct.href.replace(/\?.*$/, c.wa ? `?text=${hello}` : `?subject=${encodeURIComponent(subjectOf()[0])}&body=${hello}`);
    return p;
  };
  /* On the contact page the address follows the choice, so a reload and a copied link keep it. The question about the goal stays visible if the visitor chose the goal here. */
  const write = () => {
    const p = offerOf().toString(); if (!head && !listed) return;
    try { history.replaceState({ chosen: !root.matches('.from-gift,.from-other') }, '', location.pathname + (p && '?' + p) + location.hash); } catch { /* Safari allows 100 changes in 30 seconds */ }
  };
  form.addEventListener('change', write); if (listed && !queue) write(); else offerOf();
  /* A private lesson in the place of a waiting list, a workshop in the place of an online course, and back. What is already written stays. A new tab opens the address of the link. */
  const turn = (links, act) => links.forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); clean(); act(); }));
  turn(alone, () => { over = 'link'; review(); goal(); write(); if (B.cal && !asked) fill(); const h = $('#talk-h'); h.tabIndex = -1; h.focus({ preventScroll: true }); window.bring?.(h); });
  turn($$('.swap'), () => { what = !what; goal(); write(); $(`.for-${what ? 'workshop' : 'company'} a`).focus({ preventScroll: true }); });
  others.forEach(a => a.addEventListener('click', () => {
    const fields = {}; for (const n of $$('input,select,textarea', form)) if (n.name && !['tz', 'website'].includes(n.name) && n.value.trim() && (n.type !== 'radio' || n.checked)) fields[n.name] = n.value;
    const r = form.closest('.talk').getBoundingClientRect();
    try { sessionStorage.setItem('form', JSON.stringify({ at: Date.now(), fields, times: chosen, zone, near: r.top < innerHeight })); } catch { /* private window */ }
  }));
  if (kept?.near && !head) form.closest('.talk').scrollIntoView();

  /* ---------- Checks ---------- */
  const check = n => {
    const bad = n.type === 'date' ? (n.validity.badInput || (n.value && n.value < today()) ? c.badDate : '') : !n.value.trim() ? c.required : n.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(n.value.trim()) ? c.badEmail : '';
    $('#e-' + n.name).textContent = bad; n.setAttribute('aria-invalid', !!bad); return !bad;
  };
  const fields = $$('[data-need]', form);
  fields.forEach(n => {
    n.addEventListener('blur', () => { if (n.value) check(n); });
    /* A corrected field loses its note at once, and a day in the past gets it at once. Later, the button would move away under the pointer.
       While somebody types a year, it is 0002 or 0202 for a moment. */
    n.addEventListener('input', () => { if (n.getAttribute('aria-invalid') === 'true' || (n.type === 'date' && n.value >= '1000')) check(n); });
  });
  f.text.addEventListener('input', () => { $('#e-when').textContent = ''; });

  /* ---------- The message ---------- */
  const sent = () => needsTime() ? chosen : [];
  /* The day of a gift or of a company, always with the year */
  const until = (t, options) => f.date.value ? new Intl.DateTimeFormat(t, { year: 'numeric', ...options, timeZone: 'UTC' }).format(Date.parse(f.date.value + 'T12:00Z')) : '', size = () => typed('size').normalize('NFKC');
  const visitorPart = () => [['wait', waits() ? queue : ''], ['goal', isGift() && typed('gift') || isOther() || isCompany() && !what ? '' : shown('goal')], ['', isWorkshop() ? c.workshop : isCompany() ? c.subjectCourse : ''], ...(isGift() ? [['gift', shown('gift')], ['giftTo', typed('giftTo')], ['giftBy', typed('name')], ['giftDate', until(tag, DAY)]] : isCompany() ? [['size', size()], ['companyDate', until(tag, DAY)], ['explain', f.explain ? shown('explain') : ''], ['companyBy', typed('name')]] : [...(isOther() ? [['language', shown('language')], ['level', shown('step')]] : [['level', shown('level')]]), ['people', shown('people')], ['explain', f.explain ? shown('explain') : '']]), ['when', sent().map(ms => say(ms, { ...DAY, ...HOUR })).join('; ')], ['tz', needsTime() ? city(zone) : ''], [isKids() ? 'parent' : 'name', isGift() || isCompany() ? '' : typed('name')], ['email', typed('email')]]
    .filter(([, v]) => v).map(([k, v]) => !k ? v : `${c[k]}${/[?;]$/.test(c[k]) ? '' : ':'} ${v}`).join('\n') + (typed('text') ? `\n\n${typed('text')}` : '');
  /* How many hours the visitor's clock is ahead of the Spanish one at the chosen times. Summer time does not begin everywhere on the same day, so there can be two answers. */
  const gaps = () => [...new Set((sent().length ? sent() : [Date.now()]).map(ms => (ahead(ms, zone) - ahead(ms, SPAIN)) / 60))];
  /* This page writes the answer to the visitor. The facts stand after the #, so no server ever sees them. */
  const answer = () => `${c.site}sensei/#${new URLSearchParams({ l: c.code, ...(sent().length ? { t: sent().map(ms => (ms / MIN).toString(36)).join('-') } : {}), ...(gaps().some(h => h) ? { z: zone } : {}), n: typed('name'), ...(isGift() ? { g: f.gift.value, to: typed('giftTo') } : isCompany() ? { c: size(), ...(isWorkshop() ? { k: 1 } : {}) } : { ...(isOther() ? { x: f.language.value } : {}), ...(waits() ? { w: wait } : {}) }), ...((isGift() || isCompany()) && f.date.value ? { d: f.date.value } : {}) })}`;
  const japanesePart = brief => {
    if (!J) return `\n\n${c.forTeacher}：${answer()}`;
    const at = (names, k) => f[k]?.value ? names[+f[k].value] : '', [h, two] = gaps();
    const far = two !== undefined ? '' : `（${h === 0 ? J.same : (h > 0 ? J.later : J.earlier).replace('{n}', String(Math.abs(h)))}）`;
    /* On days with other hours, Mariko reads both clocks. */
    const D = { month: 'numeric', day: 'numeric', weekday: 'short', ...HOUR }, away = sent().some(ms => other(dateIn(ms, JAPAN)).length);
    const time = sent().map(ms => !away ? say(ms, D, SPAIN, 'ja') : other(dateIn(ms, JAPAN)).length ? `${say(ms, D, JAPAN, 'ja')}（${J.japan}、${J.spain}は${say(ms, HOUR, SPAIN, 'ja')}）` : `${say(ms, D, SPAIN, 'ja')}（${J.spain}）`).join('、') + (away || !sent().length ? '' : `（${J.spain}）`);
    const date = [J.date, until('ja', { month: 'numeric', day: 'numeric', weekday: 'short' })], explain = [J.explain, f.explain ? J.langs[f.explain.value] || '日本語' : ''];
    const present = isGift() ? [[J.gift, at(J.gifts, 'gift')], [J.giftTo, typed('giftTo')], [J.giftBy, typed('name')], date] : isCompany() ? [[J.people, /^\d+$/.test(size()) ? `${size()}名` : size()], date, explain, [J.company, typed('name')]] : [...(isOther() ? [[J.language, J.langs[f.language.value]], [J.level, at(J.steps, 'step')]] : [[J.level, at(J.levels, 'level')]]), [J.people, at(J.peoples, 'people')], explain];
    const facts = [waits() ? `${J.waits[wait]}の${J.wait}` : '', at(J.goals, 'goal'), isWorkshop() ? J.workshop : isCompany() ? J.course : '', ...present.slice(0, 2).map(x => x[1]), time];
    if (brief) return `\n\n${J.title}\n${facts.filter(Boolean).join('、')}\n${J.answer}：${answer()}`;
    const rows = [[J.site, J.langs[c.code]], [J.wait, waits() ? J.waits[wait] : ''], [J.goal, at(J.goals, 'goal')], [J.what, isWorkshop() ? J.workshop : isCompany() ? J.course : ''], ...present, [J.when, time], [J.tz, needsTime() ? city(zone, J.cities) + far : ''], [isKids() ? J.parent : J.name, isGift() || isCompany() ? '' : typed('name')], [J.email, typed('email')], [J.answer, answer()]];
    return `\n\n${J.title}\n` + rows.filter(([, v]) => v).map(([k, v]) => `${k}：${v}`).join('\n');
  };
  const compose = brief => visitorPart() + japanesePart(brief);
  const finish = id => {
    const out = $(id); form.hidden = true; out.hidden = false;
    out.scrollIntoView(); $('h3', out).focus({ preventScroll: true }); draw(out);
  };
  const offer = subject => {
    const s = encodeURIComponent(subject), text = compose(), long = encodeURIComponent(text), w = $('#by-wa');
    $('#text').textContent = text;
    if (to) {
      const mail = $('#by-mail'), gmail = $('#by-gmail'), link = body => `mailto:${to}?subject=${s}&body=${encodeURIComponent(body)}`;
      /* Windows opens an email link only up to about 2,000 characters, so a long message gets a shorter Japanese part. */
      mail.href = link(text).length < 1950 ? link(text) : link(compose(true));
      gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${s}&body=${long}`;
      mail.hidden = gmail.hidden = false; $('#address').textContent = to;
    }
    if (w) w.href = `https://wa.me/${c.wa}?text=${long}`;
    finish('#copybox');
  };

  /* ---------- Sending ---------- */
  const reserve = async button => {
    button.disabled = true;
    const send = language => ask('bookings', '2026-02-25', { start: new Date(chosen[0]).toISOString(), eventTypeSlug: live.slug, username: B.cal, attendee: { name: typed('name'), email: typed('email'), timeZone: zone, language }, bookingFieldsResponses: { notes: compose().slice(0, 4000) } });
    const code = c.code === 'nb' ? 'no' : c.code;
    try {
      try { await send(code); } catch (e) { if (e.status === 400 && /language/i.test(e.message)) await send('en'); else throw e; }
      $('#sent h3').textContent = B.done; $('#sent-when').textContent = say(chosen[0], { ...DAY, ...HOUR }); $('#sent-text').textContent = B.doneP;
      finish('#sent');
    } catch (e) {
      if ([400, 409].includes(e.status) && /avail|already|conflict|taken|book/i.test(e.message)) { chosen = []; await fill(); $('#e-when').textContent = B.taken; box.scrollIntoView({ block: 'center' }); }
      else { $('#copy-lead').textContent = c.failed; offer(c.subject); }
    }
    button.disabled = false;
  };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const by = e.submitter?.value || (live ? 'go' : 'mail'), book = by === 'go' && live && needsTime();
    /* A time or a few words: one of them is enough to begin. */
    const timeless = needsTime() && !chosen.length && (book || !typed('text'));
    $('#e-when').textContent = timeless ? B.need : '';
    const asks = { email: book || c.endpoint, language: isOther(), giftTo: isGift(), size: isCompany(), date: isGift() || isCompany(), text: isCompany() }, need = fields.filter(n => asks[n.name] ?? true), ok = need.map(check);
    if (timeless) { toTimes(); return; }
    if (ok.includes(false)) { need[ok.indexOf(false)].focus(); return; }
    if (f.website.value) return;
    if (book) return reserve(e.submitter || $('[value=go]', form));
    const [subject, kind] = subjectOf();
    if (c.endpoint) {
      const b = e.submitter || $('[type=submit]', form), script = c.endpoint.includes('script.google.com'); b.disabled = true;
      try {
        /* The Google service accepts only plain text from another address. */
        const r = await fetch(c.endpoint, { method: 'POST', headers: script ? { 'Content-Type': 'text/plain;charset=utf-8' } : { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, name: typed('name'), email: typed('email'), text: typed('text'), ...(script ? { kind: J ? J[kind] : subject, facts: japanesePart().trim(), original: visitorPart() } : { message: compose() }) }) });
        if (!r.ok || (script && !(await r.json()).ok)) throw 0; finish('#sent');
      } catch { $('#copy-lead').textContent = c.failed; offer(subject); }
      b.disabled = false; return;
    }
    $('#copy-lead').textContent = c.readyP;
    offer(subject);
    if (by === 'wa') window.open($('#by-wa').href, '_blank', 'noopener'); else if (to) location.href = $('#by-mail').href;
  });
  $('#edit').addEventListener('click', () => { $('#copybox').hidden = true; form.hidden = false; form.scrollIntoView(); f.name.focus({ preventScroll: true }); });
  $('#copy').addEventListener('click', async e => {
    const text = $('#text');
    try { await navigator.clipboard.writeText(text.textContent); }
    catch { const r = document.createRange(); r.selectNodeContents(text); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); }
    e.target.textContent = c.copied; setTimeout(() => { e.target.textContent = c.copy; }, 2200);
  });

  /* Everything is in place: only now can the form be sent. */
  window.ready = true; root.classList.remove('no-form'); $$('[type=submit]', form).forEach(b => { b.disabled = false; });
})();
