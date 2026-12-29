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
    const label = () => theme.setAttribute('aria-label', isDark() ? theme.dataset.light : theme.dataset.dark);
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

  /* Contact form. With an address in the settings it opens an email that is already written. */
  const form = $('#form');
  if (form) {
    const c = JSON.parse($('#form-text').textContent), q = new URLSearchParams(location.search);
    /* The address may be stored in an encoded form, so that address collectors do not find it. */
    let to = c.mail || ''; if (to && !to.includes('@')) try { to = atob(to); } catch { to = ''; }
    for (const k of ['goal', 'level']) {
      const v = q.get(k), s = form.elements[k];
      if (v !== null && s.options[+v]) s.selectedIndex = +v;
    }
    const check = f => {
      const bad = !f.value.trim() ? c.required : f.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(f.value.trim()) ? c.badEmail : '';
      $('#e-' + f.name).textContent = bad; f.setAttribute('aria-invalid', !!bad); return !bad;
    };
    const need = $$('[data-need]', form);
    need.forEach(f => f.addEventListener('blur', () => { if (f.value || f.getAttribute('aria-invalid') === 'true') check(f); }));
    const compose = () => {
      const g = form.elements, whens = $$('[name=when]:checked', form).map(n => n.value).join(', ');
      return [`${c.goal}: ${g.goal.value}`, `${c.level}: ${g.level.value}`, `${c.people}: ${g.people.value}`, whens && `${c.when}: ${whens}`, `${c.name}: ${g.name.value.trim()}`, g.email && `${c.email}: ${g.email.value.trim()}`, g.message.value.trim() && `\n${g.message.value.trim()}`].filter(Boolean).join('\n');
    };
    const finish = id => {
      const box = $(id); form.hidden = true; box.hidden = false;
      box.scrollIntoView({ block: 'center' }); $('h3', box).focus({ preventScroll: true }); draw(box);
    };
    const offer = subject => {
      const text = compose(), s = encodeURIComponent(subject), b = encodeURIComponent(text), wa = $('#by-wa');
      $('#text').textContent = text;
      if (to) {
        const mail = $('#by-mail'), gmail = $('#by-gmail');
        mail.href = `mailto:${to}?subject=${s}&body=${b}`; gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${s}&body=${b}`;
        mail.hidden = gmail.hidden = false; $('#address').textContent = to;
      }
      if (wa) wa.href = `https://wa.me/${wa.dataset.wa}?text=${b}`;
      finish('#copybox');
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const ok = need.map(check); if (ok.includes(false)) { need[ok.indexOf(false)].focus(); return; }
      if (form.elements.website.value) return;
      const subject = form.elements.goal.selectedIndex === c.companyIndex ? c.subjectCompany : c.subject;
      if (c.endpoint) {
        const b = $('[type=submit]', form); b.disabled = true;
        try {
          const r = await fetch(c.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, email: form.elements.email.value.trim(), message: compose() }) });
          if (!r.ok) throw 0; finish('#sent');
        } catch { $('#copy-lead').textContent = c.failed; offer(subject); }
        b.disabled = false;
      } else {
        if (to) $('#copy-lead').textContent = c.mailed;
        offer(subject);
        if (to) location.href = $('#by-mail').href;
      }
    });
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
      const v = $('#s2 .say'); v.dataset.say = `ラーメンは${stem}${tail}です。`; if (v.dataset.audio) v.dataset.audio = 'ramen' + (+b.dataset.pick || '');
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
  const says = $$('[data-say]');
  if (says.length) {
    const up = document.body.dataset.up, synth = window.speechSynthesis; let voice = null, player = null;
    const ready = () => {
      voice = synth ? synth.getVoices().find(v => /^ja/i.test(v.lang)) : null;
      says.forEach(b => { b.hidden = !(b.dataset.audio || voice); });
      const note = $('#voice-note'); if (note) note.hidden = !voice || says.every(b => b.dataset.audio);
    };
    ready(); if (synth) synth.addEventListener?.('voiceschanged', ready);
    says.forEach(b => b.addEventListener('click', () => {
      if (synth) synth.cancel(); if (player) player.pause();
      if (b.dataset.audio) { player = new Audio(`${up}assets/media/${b.dataset.audio}.mp3`); player.play(); return; }
      const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = 'ja-JP'; u.voice = voice; u.rate = 0.85; synth.speak(u);
    }));
  }

  $('[data-print]')?.addEventListener('click', () => print());
})();
