/* The page works without this file. It adds the red sheet, the light and the size of the text,
   the lessons, the level test and the contact form. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const keep = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } };
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k in n && k !== 'lang' ? n[k] = v : n.setAttribute(k, v);
    n.append(...kids); return n;
  };
  const shuffle = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
  const draw = box => { box.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('read'))); };

  /* Light and dark. The prints follow: day by the sea, or the same coast under the moon. */
  const theme = $('.theme'), system = matchMedia('(prefers-color-scheme: dark)');
  if (theme) {
    const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    const label = () => { $('.t', theme).textContent = isDark() ? theme.dataset.light : theme.dataset.dark; };
    const prints = () => {
      $$('source[data-night]').forEach(s => { s.media = isDark() ? 'all' : 'not all'; });
      $$('meta[name=theme-color]').forEach(m => { m.content = isDark() ? '#051B2C' : '#ffffff'; });
    };
    if (root.dataset.theme) prints();
    label(); system.addEventListener('change', label);
    theme.addEventListener('click', async () => {
      const next = isDark() ? 'light' : 'dark';
      const change = () => { root.dataset.theme = next; prints(); label(); };
      keep('theme', next);
      const seen = $('.art source[data-night]');
      if (seen && !calm.matches && document.startViewTransition) {
        /* Fetch the other print first, so that day fades into night without a gap. */
        const img = $('.art img'), other = new Image();
        other.sizes = img.sizes; other.srcset = next === 'dark' ? seen.srcset : $('.art source[data-day]').srcset;
        await Promise.race([other.decode().catch(() => {}), new Promise(r => setTimeout(r, 900))]);
        document.startViewTransition(change);
      } else change();
    });
  }

  /* Size of the text: small A, large A. */
  const sizes = [0.9, 1, 1.125, 1.25, 1.4, 1.6], buttons = $$('[data-size]');
  if (buttons.length) {
    let at = sizes.indexOf(parseFloat(root.style.getPropertyValue('--z')) || 1); if (at < 0) at = 1;
    const mark = () => buttons.forEach(b => { b.disabled = !sizes[at + +b.dataset.size]; });
    mark();
    buttons.forEach(b => b.addEventListener('click', () => {
      at += +b.dataset.size; root.style.setProperty('--z', sizes[at]); keep('size', sizes[at] === 1 ? null : sizes[at]); mark();
    }));
  }

  /* Red sheet. --x runs from 0 (covers everything) to 1 (parked at the right edge). */
  for (const page of $$('[data-sheet]')) {
    const sheet = $('.sheet', page), grip = $('.grip', page), hero = page.dataset.sheet === 'word';
    const box = page.closest('[data-study]') || page.parentElement, toggle = $('[data-toggle]', box);
    let x = 1;
    const width = () => page.style.setProperty('--w', page.clientWidth + 'px');
    const set = (v, slide) => {
      x = Math.min(1, Math.max(0, v));
      page.classList.toggle('slide', !!slide && !calm.matches);
      page.style.setProperty('--x', x.toFixed(4));
      const open = x > 0.5;
      grip.setAttribute('aria-valuenow', Math.round(x * 100));
      grip.setAttribute('aria-valuetext', open ? grip.dataset.off : grip.dataset.on);
      if (toggle) toggle.textContent = open ? toggle.dataset.cover : toggle.dataset.uncover;
      if (hero && x > 0.86) box.classList.add('read');
    };
    width();
    new ResizeObserver(width).observe(page);
    set(hero ? 0.03 : 1);

    let from = null, moved = false;
    const down = e => {
      if (e.button) return;
      from = { px: e.clientX, x }; moved = false;
      e.currentTarget.setPointerCapture(e.pointerId);
      page.classList.add('drag');
    };
    const move = e => {
      if (!from) return;
      const dx = e.clientX - from.px;
      if (Math.abs(dx) > 5) moved = true;
      if (moved) set(from.x + dx / page.clientWidth);
    };
    const up = () => {
      if (!from) return;
      from = null; page.classList.remove('drag');
      if (!moved) set(x > 0.5 ? 0 : 1, true);
      else if (x > 0.8) set(1, true);
      else if (x < 0.06) set(0, true);
    };
    for (const el of [sheet, grip]) {
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', () => { from = null; page.classList.remove('drag'); });
    }
    grip.addEventListener('keydown', e => {
      const step = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1, PageUp: 0.3, PageDown: -0.3 }[e.key];
      if (step) set(x + step, true);
      else if (e.key === 'Home') set(0, true);
      else if (e.key === 'End') set(1, true);
      else if (e.key === 'Enter' || e.key === ' ') set(x > 0.5 ? 0 : 1, true);
      else return;
      e.preventDefault();
    });
    if (toggle) toggle.addEventListener('click', () => set(x > 0.5 ? 0 : 1, true));

    /* One small push, so a visitor sees that the sheet can be moved. */
    if (hero && !calm.matches) setTimeout(() => {
      if (from || x > 0.1) return;
      set(0.11, true);
      setTimeout(() => { if (!from && x < 0.2) set(0.03, true); }, 760);
    }, 1300);
  }

  /* The bar with text size, light and language leaves while the visitor reads on. A small scroll up brings it back. */
  const top = $('.site');
  if (top) {
    let last = scrollY, busy = false;
    const move = () => {
      const y = Math.max(0, scrollY), open = $$('details[open]', top).length;
      if (y < 160 || open || top.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) top.classList.remove('up');
      else if (y > last + 6) top.classList.add('up');
      else if (y < last - 6) top.classList.remove('up');
      last = y; busy = false;
    };
    addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(move); } }, { passive: true });
    top.addEventListener('focusin', () => top.classList.remove('up'));
  }

  /* Close open menus with Escape or a click outside. */
  const menus = $$('details.menu, details.lang');
  addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(m => { if (m.open) { m.open = false; $('summary', m).focus(); } }); });
  addEventListener('click', e => menus.forEach(m => { if (m.open && !m.contains(e.target)) m.open = false; }));

  /* Level test. Five bands. The test stops at the first band that is not passed. */
  const quiz = $('#quiz');
  if (quiz) {
    const t = JSON.parse($('#quiz-text').textContent);
    const bands = [
      [['ね', ['ne', 're', 'wa', 'nu']], ['さかな', ['sakana', 'sakama', 'kisana', 'sanaka']], ['コーヒー', ['kōhī', 'kōrī', 'sōhī', 'kosshi']]],
      [['わたしは まいあさ コーヒー＿ のみます。', ['を', 'に', 'で', 'へ']], ['きのう、ともだちと えいがを ＿。', ['みました', 'みます', 'みて', 'みる']], ['ここで しゃしんを とらない＿ ください。', ['で', 'に', 'を', 'と']]],
      [['日本へ 行った ＿ が あります。', ['こと', 'もの', 'とき', 'ところへ']], ['弟に ケーキを ＿、かなしかったです。', ['食べられて', '食べて', '食べながら', '食べたら']]],
      [['先生の ＿、試験に 合格できました。', ['おかげで', 'せいで', 'くせに', '代わりに']], ['駅に ＿ とたん、電車が 出てしまった。', ['着いた', '着く', '着いて', '着き']]],
      [['一度 引き受けた ＿、最後まで やり抜きます。', ['からには', 'ばかりに', 'とたんに', 'どころか']], ['彼は 経験が 浅い ＿、判断は いつも 的確だ。', ['わりに', 'あまり', 'にあたって', 'ついでに']]]
    ];
    const total = bands.flat().length;
    let band = 0, i = 0, right = 0, asked = 0;
    const show = (node, focus) => { quiz.replaceChildren(node); if (focus) $(focus, quiz)?.focus({ preventScroll: true }); };
    const result = () => {
      const [title, text, href] = t.results[band];
      const flower = $('#flower').content.firstElementChild.cloneNode(true);
      show(el('div', { className: 'res' }, flower,
        el('h2', { tabIndex: -1, id: 'res' }, title), el('p', {}, text),
        el('div', { className: 'btns' },
          el('a', { className: 'btn', href: `${t.contact}?level=${band}` }, t.send),
          el('a', { className: 'btn btn-line', href }, t.see)),
        el('p', {}, t.note),
        el('button', { className: 'quiet', type: 'button', onclick: () => { band = i = right = asked = 0; ask(); } }, t.again)), '#res');
      draw(flower.parentElement);
    };
    const reply = ok => {
      if (ok) right++;
      i++; asked++;
      if (i < bands[band].length) return ask();
      const passed = right >= 2;
      if (!passed) return result();
      band++; i = 0; right = 0;
      band < bands.length ? ask() : result();
    };
    const ask = () => {
      const [text, options] = bands[band][i], gap = text.includes('＿');
      const line = el('p', { className: 'ask', lang: 'ja' });
      if (gap) { const [a, b] = text.split('＿'); line.append(a, el('span', { className: 'gap', role: 'img', 'aria-label': '…' }), b); } else line.append(text);
      const roman = band === 0;
      const opts = el('div', { className: 'opts' }, ...shuffle(options).map(o =>
        el('button', { type: 'button', lang: roman ? 'ja-Latn' : 'ja', onclick: () => reply(o === options[0]) }, o)));
      const bar = el('div', { className: 'meter', 'aria-hidden': 'true' }, el('i', { style: `width:${Math.round(asked / total * 100)}%` }));
      show(el('div', { className: 'quiz-q' },
        el('div', {}, line),
        el('div', {}, el('h2', { tabIndex: -1, id: 'ask-h' }, gap ? t.gap : t.read), opts,
          el('button', { className: 'quiet', type: 'button', onclick: () => reply(false) }, t.dunno),
          el('p', { className: 'vh' }, t.q.replace('{n}', asked + 1)), bar)), '#ask-h');
    };
    $('#start').addEventListener('click', ask);
  }

  /* The address may be stored in an encoded form, so that address collectors do not find it. */
  const address = s => { if (!s || s.includes('@')) return s || ''; try { return atob(s); } catch { return ''; } };
  for (const a of $$('[data-mail]')) { const to = address(a.dataset.mail); if (to) { a.textContent = to; a.href = 'mailto:' + to; } }

  /* Contact form. It writes one message with two parts: the visitor's own words, then the same facts in Japanese for Mariko. */
  const form = $('#form');
  if (form) {
    const c = JSON.parse($('#form-text').textContent), q = new URLSearchParams(location.search), f = form.elements, J = c.ja;
    const to = address(c.mail);

    /* Links from other pages fill in only what they know. */
    const pick = (k, v) => { const o = v !== null && $(`option[value="${CSS.escape(v)}"]`, f[k]); if (o) f[k].value = v; };
    for (const k of ['goal', 'level', 'people']) pick(k, q.get(k));
    if (q.get('goal') === String(c.companyIndex)) pick('people', '2');
    const wait = q.get('wait'); if (c.waits[wait]) { f.text.value = c.waits[wait]; pick('people', '0'); }
    /* A link from the page about gifts brings the chosen gift. */
    const gift = c.gifts?.[q.get('gift')]; if (gift) f.text.value = c.giftText.replace('{x}', gift);
    f.goal.addEventListener('change', () => { if (f.goal.value === '0' && !f.level.value) f.level.value = '0'; if (f.goal.value === String(c.companyIndex) && !f.people.value) f.people.value = '2'; });

    /* Time zone of the visitor and its distance from Spain. A city is enough: "Lima" finds America/Lima. */
    const zones = () => { try { return Intl.supportedValuesOf('timeZone'); } catch { return []; } };
    const minutes = z => {
      const now = new Date(Math.floor(Date.now() / 60000) * 60000), v = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(now).map(p => [p.type, +p.value]));
      return Math.round((Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute) - now) / 60000);
    };
    const zoneOf = s => { const t = s.replace(/\s*\(.*$/, '').trim().replace(/ /g, '_').toLowerCase(); return zones().find(z => z.toLowerCase() === t || z.toLowerCase().endsWith('/' + t)) || t; };
    const hours = s => { try { return (minutes(zoneOf(s)) - minutes('Europe/Madrid')) / 60; } catch { return null; } };
    try {
      const z = Intl.DateTimeFormat().resolvedOptions().timeZone, m = minutes(z), a = Math.abs(m);
      f.tz.value = `${z.split('/').pop().replace(/_/g, ' ')} (UTC${m < 0 ? '−' : '+'}${Math.floor(a / 60)}${a % 60 ? ':' + a % 60 : ''})`;
    } catch { /* old browser: the visitor writes it */ }
    f.tz.addEventListener('focus', () => { const l = $('#zones'); if (!l.children.length) l.append(...zones().map(z => el('option', { value: z.replace(/_/g, ' ') }))); f.tz.select(); }, { once: true });

    const check = n => {
      const bad = !n.value.trim() ? c.required : n.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(n.value.trim()) ? c.badEmail : '';
      $('#e-' + n.name).textContent = bad; n.setAttribute('aria-invalid', !!bad); return !bad;
    };
    const need = $$('[data-need]', form);
    need.forEach(n => {
      n.addEventListener('blur', () => { if (n.value) check(n); });
      /* A corrected field loses its note at once. Later, the button would move away under the pointer. */
      n.addEventListener('input', () => { if (n.getAttribute('aria-invalid') === 'true') check(n); });
    });

    const shown = k => f[k]?.value ? f[k].selectedOptions[0].textContent : '';
    const typed = k => (f[k]?.value || '').trim();
    const whens = () => $$('[name=when]:checked', form);
    const visitorPart = () => [['goal', shown('goal')], ['level', shown('level')], ['people', shown('people')], ['explain', shown('explain')], ['place', typed('place')], ['tz', typed('tz')], ['when', whens().map(n => n.parentElement.textContent.trim()).join(', ')], ['name', typed('name')], ['email', typed('email')]]
      .filter(([, v]) => v).map(([k, v]) => `${c[k]}: ${v}`).join('\n') + (typed('text') ? `\n\n${typed('text')}` : '');
    const google = (sl, tl, t) => `https://translate.google.com/?sl=${sl}&tl=${tl}&op=translate${t ? `&text=${encodeURIComponent(t)}` : ''}`;
    const japanesePart = (room, brief) => {
      if (!J) return '';
      const at = (list, k) => f[k]?.value ? list[+f[k].value] : '', h = hours(typed('tz')), n = h === null ? '' : String(Math.abs(h)), day = [[9, 12], [13, 17], [18, 21]];
      const far = h === null ? '' : h === 0 ? J.same : (h > 0 ? J.later : J.earlier).replace('{n}', n);
      const time = whens().map(w => { const i = +w.value, r = day[i]; return J.whens[i] + (r && h ? `（${J.spain} ${r.map(x => { const v = ((x - h) % 24 + 24) % 24; return `${Math.floor(v)}:${String(Math.round(v % 1 * 60)).padStart(2, '0')}`; }).join('〜')}）` : ''); }).join('、');
      const facts = [at(J.goals, 'goal'), at(J.levels, 'level'), at(J.peoples, 'people'), time];
      if (brief) return `\n\n${J.title}\n${facts.filter(Boolean).join('、')}`;
      const t = typed('text'), full = google('auto', 'ja', t);
      const rows = [[J.site, J.langs[c.code]], [J.goal, at(J.goals, 'goal')], [J.level, at(J.levels, 'level')], [J.people, at(J.peoples, 'people')], [J.explain, f.explain ? J.langs[f.explain.value] || '日本語' : ''], [J.place, typed('place')], [J.tz, typed('tz') && typed('tz') + (far ? `（${far}）` : '')], [J.when, time], [J.name, typed('name')], [J.email, typed('email')], [J.text, t && room !== null && (encodeURIComponent(full).length < room ? full : google('auto', 'ja', ''))], [J.reply, c.own ? '' : google('ja', c.code === 'nb' ? 'no' : c.code, '')]];
      return `\n\n${J.title}\n` + rows.filter(([, v]) => v).map(([k, v]) => `${k}：${v}`).join('\n');
    };
    const compose = (room, brief) => visitorPart() + japanesePart(room, brief);
    const finish = id => {
      const box = $(id); form.hidden = true; box.hidden = false;
      box.scrollIntoView(); $('h3', box).focus({ preventScroll: true }); draw(box);
    };
    const offer = subject => {
      const s = encodeURIComponent(subject), long = encodeURIComponent(compose(5000)), w = $('#by-wa');
      $('#text').textContent = compose(5000);
      if (to) {
        const mail = $('#by-mail'), gmail = $('#by-gmail'), link = body => `mailto:${to}?subject=${s}&body=${encodeURIComponent(body)}`;
        /* Windows opens an email link only up to about 2,000 characters, so a long message gets a shorter Japanese part. */
        const links = [link(compose(900)), link(compose(0)), link(compose(0, true))];
        mail.href = links.find(h => h.length < 1950) || links[2];
        gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${s}&body=${long}`;
        mail.hidden = gmail.hidden = false; $('#address').textContent = to;
      }
      if (w) w.href = `https://wa.me/${c.wa}?text=${long}`;
      finish('#copybox');
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const ok = need.map(check); if (ok.includes(false)) { need[ok.indexOf(false)].focus(); return; }
      if (f.website.value) return;
      const by = e.submitter?.value || 'mail', firm = f.goal.value === String(c.companyIndex), subject = (firm ? c.subjectCompany : c.subject) + (J ? `（${firm ? J.subjectCompany : J.subject}）` : '');
      if (c.endpoint) {
        const b = e.submitter || $('[type=submit]', form), script = c.endpoint.includes('script.google.com'); b.disabled = true;
        try {
          /* The Google service accepts only plain text from another address. */
          const r = await fetch(c.endpoint, { method: 'POST', headers: script ? { 'Content-Type': 'text/plain;charset=utf-8' } : { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, name: typed('name'), email: typed('email'), text: typed('text'), ...(script ? { kind: J ? (firm ? J.subjectCompany : J.subject) : subject, facts: japanesePart(null).trim(), original: visitorPart() } : { message: compose(5000) }) }) });
          if (!r.ok || (script && !(await r.json()).ok)) throw 0; finish('#sent');
        } catch { $('#copy-lead').textContent = c.failed; offer(subject); }
        b.disabled = false; return;
      }
      $('#copy-lead').textContent = c.readyP;
      offer(subject);
      if (by === 'wa') window.open($('#by-wa').href, '_blank', 'noopener'); else if (to) location.href = $('#by-mail').href;
    });
    $('#edit').addEventListener('click', () => { $('#copybox').hidden = true; form.hidden = false; f.goal.focus(); });
    $('#copy').addEventListener('click', async e => {
      const text = $('#text');
      try { await navigator.clipboard.writeText(text.textContent); }
      catch { const r = document.createRange(); r.selectNodeContents(text); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); }
      e.target.textContent = c.copied; setTimeout(() => { e.target.textContent = c.copy; }, 2200);
    });
    /* On a phone, one button stays in reach between the opening and the form. */
    const dock = $('.dock'), first = $('[data-first]');
    if (dock && first) {
      const seen = new Map([[first, true], [$('#talk'), false]]);
      const io = new IntersectionObserver(list => {
        list.forEach(i => seen.set(i.target, i.isIntersecting));
        const past = first.getBoundingClientRect().bottom < 0;
        dock.hidden = !past || [...seen.values()].some(Boolean);
      });
      seen.forEach((v, n) => io.observe(n));
    }
  }

  /* Mini lesson */
  const mini = $('#mini-text');
  if (mini) {
    const t = JSON.parse(mini.textContent), picks = $$('[data-pick]'), done = new Set();
    picks.forEach(b => b.addEventListener('click', () => {
      const [, stem, tail, roman, tip] = t.say[+b.dataset.pick];
      picks.forEach(o => o.setAttribute('aria-pressed', o === b));
      $('#stem').textContent = stem; $('#tail').textContent = tail; $('#roma').textContent = roman; $('#tip').innerHTML = tip;
      const v = $('#s2 .say'); v.dataset.say = `ラーメンは${stem}${tail}です。`; const own = t.sounds[+b.dataset.pick]; if (own) v.dataset.audio = own; else delete v.dataset.audio; v.hidden = !(own || (window.speechSynthesis?.getVoices() || []).some(x => /^ja/i.test(x.lang)));
    }));
    $$('[data-board]').forEach(b => b.addEventListener('click', () => {
      const right = b.dataset.board === '1';
      $$('[data-board]').forEach(o => o.setAttribute('aria-pressed', o === b));
      $('#board-tip').innerHTML = right ? t.right : t.wrong;
    }));
    /* The questions. A missed one comes back at the end, with a link to the step that explains it. */
    const box = $('#check');
    const run = () => {
      let queue = t.check.map((c, i) => i), missed = new Set(), n = 0;
      const next = () => {
        if (!queue.length) return finish();
        const i = queue.shift(), [title, word, options, step] = t.check[i], japanese = /[\u3040-\u30ff]/.test(options[0]);
        const reply = el('div', { className: 'answer', role: 'status' });
        const opts = el('div', { className: 'opts' }, ...shuffle(options).map(o => el('button', { type: 'button', lang: japanese ? 'ja' : (i ? root.lang : 'ja-Latn'), onclick: e => answer(o, e.target) }, o)));
        const answer = (o, b) => {
          $$('button', opts).forEach(x => { x.disabled = true; }); b.setAttribute('aria-pressed', 'true');
          const good = o === options[0];
          const text = el('p', {}, good ? t.ok : t.no + ' ');
          if (!good) { missed.add(i); queue.push(i); text.append(el('b', { lang: japanese ? 'ja' : root.lang }, options[0]), ' ', el('a', { href: '#s' + step }, t.back.replace('{n}', step))); }
          const go = el('button', { type: 'button', className: 'btn', onclick: next }, t.next);
          reply.append(text, go); go.focus({ preventScroll: true }); n++;
        };
        box.replaceChildren(el('div', { className: 'quiz-q' }, el('div', {}, el('h3', { tabIndex: -1, className: word ? '' : 'ask' }, title), word ? el('p', { className: 'ask', lang: 'ja' }, word) : ''), el('div', {}, opts, reply)));
        if (n) $('h3', box).focus({ preventScroll: true });
      };
      const finish = () => {
        const flower = $('#flower').content.firstElementChild.cloneNode(true);
        const list = [...missed].map(i => el('li', {}, el('span', {}, t.check[i][0] + (t.check[i][1] ? ' ' + t.check[i][1] : '')), el('a', { href: '#s' + t.check[i][3] }, t.back.replace('{n}', t.check[i][3]))));
        box.replaceChildren(el('div', { className: 'res' }, flower, el('h3', { tabIndex: -1, style: 'font-size:1.7rem;font-weight:400' }, t.done), el('p', {}, t.doneP), ...(list.length ? [el('ul', { className: 'found' }, ...list)] : []), el('div', { className: 'btns' }, el('a', { className: 'btn', href: t.contact }, t.cta)), el('button', { type: 'button', className: 'quiet', onclick: run }, t.again)));
        $('h3', box).focus({ preventScroll: true }); draw($('.res', box));
      };
      next();
    };
    $('#check-start').addEventListener('click', run);
  }

  /* Voice: a recording by Mariko when there is one, or else the Japanese voice of the device. */
  const says = $$('[data-say]'), signs = $$('.k');
  if (says.length || signs.length) {
    const up = document.body.dataset.up, synth = window.speechSynthesis; let voice = null, player = null;
    const speak = t => { synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.voice = voice; u.rate = 0.85; synth.speak(u); };
    const ready = () => {
      voice = synth ? synth.getVoices().find(v => /^ja/i.test(v.lang)) : null;
      says.forEach(b => { b.hidden = !(b.dataset.audio || voice); });
      const own = says.length && says.every(b => b.dataset.audio), note = $('#voice-note'), none = $('#no-voice');
      if (note) note.hidden = !voice || own; if (none) none.hidden = !!voice || own;
      /* In the table, every sign becomes a button that says its sound. */
      if (voice) signs.forEach(k => { if (k.tagName === 'SPAN' && k.isConnected) { const b = el('button', { type: 'button', className: 'k', lang: 'ja', onclick: () => speak(k.textContent) }, k.textContent); k.replaceWith(b); } });
    };
    ready(); if (synth) synth.addEventListener?.('voiceschanged', ready);
    says.forEach(b => b.addEventListener('click', () => {
      if (synth) synth.cancel(); if (player) player.pause();
      if (b.dataset.audio) { player = new Audio(`${up}assets/media/${b.dataset.audio}`); player.play(); return; }
      speak(b.dataset.say);
    }));
  }

  $('[data-print]')?.addEventListener('click', () => print());

  /* Prices are in euros. A visitor whose device is set to another currency area also sees the approximate amount there. */
  const amounts = $$('[data-eur]');
  if (amounts.length) {
    const RATES = /*RATES*/{}, AREAS = {
      GBP: 'Europe/London Europe/Belfast Europe/Jersey Europe/Guernsey Europe/Isle_of_Man', CHF: 'Europe/Zurich Europe/Vaduz', SEK: 'Europe/Stockholm', DKK: 'Europe/Copenhagen Atlantic/Faroe', NOK: 'Europe/Oslo Arctic/Longyearbyen', ISK: 'Atlantic/Reykjavik', PLN: 'Europe/Warsaw', CZK: 'Europe/Prague', HUF: 'Europe/Budapest', RON: 'Europe/Bucharest', TRY: 'Europe/Istanbul',
      CAD: 'America/Toronto America/Vancouver America/Edmonton America/Winnipeg America/Halifax America/Regina America/St_Johns America/Montreal America/Moncton America/Glace_Bay America/Whitehorse America/Yellowknife America/Iqaluit America/Swift_Current America/Dawson_Creek',
      MXN: 'America/Mexico_City America/Monterrey America/Tijuana America/Cancun America/Merida America/Chihuahua America/Ciudad_Juarez America/Hermosillo America/Mazatlan America/Matamoros America/Ojinaga America/Bahia_Banderas',
      BRL: 'America/Sao_Paulo America/Bahia America/Fortaleza America/Recife America/Maceio America/Belem America/Manaus America/Cuiaba America/Campo_Grande America/Porto_Velho America/Boa_Vista America/Rio_Branco America/Araguaina America/Santarem America/Noronha',
      EUR: 'America/Cayenne America/Guadeloupe America/Martinique America/Miquelon America/St_Barthelemy America/Marigot',
      JPY: 'Asia/Tokyo', KRW: 'Asia/Seoul', CNY: 'Asia/Shanghai Asia/Urumqi', HKD: 'Asia/Hong_Kong', SGD: 'Asia/Singapore', MYR: 'Asia/Kuala_Lumpur Asia/Kuching', THB: 'Asia/Bangkok', PHP: 'Asia/Manila', IDR: 'Asia/Jakarta Asia/Makassar Asia/Jayapura Asia/Pontianak', INR: 'Asia/Kolkata Asia/Calcutta', ILS: 'Asia/Jerusalem Asia/Tel_Aviv', NZD: 'Pacific/Auckland Pacific/Chatham', ZAR: 'Africa/Johannesburg', USD: 'Pacific/Honolulu Pacific/Guam'
    };
    let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* old browser */ }
    /* In the rest of America, dollars are the most familiar second price. */
    const code = Object.keys(AREAS).find(k => AREAS[k].split(' ').includes(zone)) || (/^Australia\//.test(zone) ? 'AUD' : /^America\//.test(zone) ? 'USD' : '');
    if (RATES[code]) {
      const show = new Intl.NumberFormat(root.lang, { style: 'currency', currency: code, maximumFractionDigits: 0 });
      amounts.forEach(n => { const v = n.dataset.eur * RATES[code]; n.append(el('small', { className: 'fx' }, ` ≈\u00A0${show.format(+v.toPrecision(3))}`)); });
      $$('.fx-note').forEach(n => { n.hidden = false; });
    }
  }
})();
