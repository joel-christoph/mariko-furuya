/* Payment page. It works out the total and opens the chosen way to pay.
   The end of the address carries the choice, so Mariko can send a finished link: pay/#twoMonth or pay/#85.
   When the visitor chooses something else, the address changes with it. So a reload and a copied link keep the choice. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const form = $('#pay');
  if (!form) return;
  const c = JSON.parse($('#pay-text').textContent), f = form.elements;
  const to = (s => { if (!s || s.includes('@')) return s || ''; try { return atob(s); } catch { return ''; } })(c.mail);
  const money = n => c.money.replace('{x}', Number.isInteger(n) ? n : n.toFixed(2).replace('.', c.comma ? ',' : '.'));
  /* 85, 85,50 and 85.50, also 1.200, 1,200.00 and 1 200,00. A point or comma before three digits separates thousands, because euros have two decimals.
     The sign for euros stands before or after the number. Everything else, such as 1.200.00 or 12€00, is no clear amount and gives 0, and so does an amount of 10,000 or more. */
  const number = s => {
    const t = s.normalize('NFKC').trim().replace(/^(?:€|EUR)\s*|\s*(?:€|euros?|EUR|ユーロ)$/i, ''), m = t.match(/^(\d{1,3}(?:([.,'’\s])\d{3})(?:\2\d{3})*|\d+)(?:([.,])(\d{1,2}))?$/);
    if (!m || (m[3] && m[3] === m[2])) return 0;
    const n = +`${m[1].replace(/\D/g, '')}.${m[4] || 0}`; return n >= 1 && n < 10000 ? n : 0;
  };
  const mail = (subject, body) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = text => `https://wa.me/${c.wa}?text=${encodeURIComponent(text)}`;

  /* What is chosen now. After a link with a wrong code, no lesson is chosen and there is no total. */
  let wrong = '';
  const none = () => !f.what.value;
  const now = () => {
    if (none()) return { sum: 0, total: '' };
    const [title, one, two, month, ja] = c.items[+f.what.value], pair = !!two && f.people.value === '1', key = pair ? two : one;
    const sum = key ? c.prices[key] : number(f.amount.value);
    return { title, two, month, ja, pair, key, sum, total: !sum ? '' : month ? c.month.replace('{x}', money(sum)) : money(sum) };
  };
  const card = $('#by-card'), paypal = $('#by-paypal'), wa = $('#ask-wa'), email = $('#ask-mail');
  /* The end of the page: what is paid every month can be stopped, and "stop the plan" is chosen there until the visitor chooses something else. For a single lesson, a course, the reading club or another amount, only the withdrawal is left. */
  const stop = $('#stop'), leave = stop.elements['stop-what'];
  let own = false;
  stop.addEventListener('change', e => { if (e.target.name === 'stop-what') own = true; });
  const ending = month => { $$('[data-for]').forEach(n => { n.hidden = (n.dataset.for === 'plan') !== month; }); if (!month) leave.value = '1'; else if (!own) leave.value = '0'; };
  const show = () => {
    const s = now(), pair = f.people.value === '1';
    $('#e-what').textContent = none() ? c.badLink : '';
    $('#pay-people').hidden = !s.two;
    $('#pay-amount').hidden = none() || !!s.key;
    if (s.key || s.sum) error('');
    $('.total', form).hidden = !s.sum;
    $('#total').textContent = s.total;
    /* The list shows the price for two as soon as two people are chosen. */
    $$('[data-item]').forEach(n => { const [, one, two, month] = c.items[+n.dataset.item], sum = c.prices[pair && two ? two : one]; n.textContent = month ? c.month.replace('{x}', money(sum)) : money(sum); });
    if (card) {
      /* A price with a link of its own has a fixed amount at Stripe, for example a monthly subscription. The link for everything else gets the amount in cents, and Stripe fills it in. */
      const own = c.links[s.key], link = own || c.card; $('#card').hidden = !link;
      if (link) card.href = `${link}?${new URLSearchParams({ ...(own ? {} : { prefilled_amount: Math.round(s.sum * 100) }), locale: { ca: 'es', uk: 'auto' }[c.code] || c.code })}`;
      $('#renew').hidden = !own || !s.month; $('#once').hidden = !!own;
    }
    if (paypal) { paypal.hidden = false; paypal.href = `https://www.paypal.com/paypalme/${encodeURIComponent(c.paypal)}/${s.sum}EUR`; }
    const what = [s.key && s.title, s.pair && c.people[1], s.total].filter(Boolean).join(c.code === 'ja' ? '、' : ', ');
    /* The link opens Mariko's page with the finished reply. Her payment details come from her own device. */
    const reply = `${c.site}sensei/#${new URLSearchParams({ l: c.code, p: end(s) })}`;
    const text = c.hello.replace('{x}', what) + (c.code === 'ja' ? `\n\n${c.forTeacher}：${reply}` : `\n\n【日本語】\n支払い先を聞いています。\n内容：${[s.key && s.ja, s.pair && c.ja[1], `${s.sum}ユーロ${s.month ? '（毎月）' : ''}`].filter(Boolean).join('、')}\n${c.answer}：${reply}`);
    if (wa) wa.href = whatsapp(text);
    if (to) { email.href = mail(c.subject + (c.code === 'ja' ? '' : '（お支払い）'), text); email.hidden = false; }
    /* The example about the first 14 days counts with the plan that is chosen. A lesson is a quarter of the month. */
    ending(!!s.month);
    const ex = $('#stop-ex'), one = Math.round(s.sum * 25) / 100;
    if (s.month) ex.textContent = c.stopEx.replace('{oneMonth}', money(s.sum)).replace('{perLesson}', money(one)).replace('{refund}', money(Math.round((s.sum - one) * 100) / 100));
    /* Without a clear amount, no button leads anywhere. */
    ways.forEach(a => { if (s.sum) a.removeAttribute('aria-disabled'); else { a.removeAttribute('href'); a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true'); a.tabIndex = 0; } });
    /* The links to the other languages keep the choice. */
    others.forEach(a => { a.hash = end(s); });
    document.documentElement.classList.remove('coded');
  };
  /* The choice at the end of an address: twoMonth, 85 or, before an amount is there, other. A wrong code stays, so a reload and the other languages say the same. */
  const end = s => none() ? wrong : s.key || String(s.sum || 'other');
  const follow = () => { show(); const h = `#${end(now())}`; if (location.hash !== h) try { history.replaceState(null, '', h); } catch { /* Safari allows 100 changes in 30 seconds. The next one brings the address up to date. */ } };
  const error = t => { $('#e-amount').textContent = t; f.amount.setAttribute('aria-invalid', !!t); };
  const complain = () => { if (none()) $('#e-what').textContent = c.badLink; else error(f.amount.value.trim() ? c.badAmount : c.required); };
  const ways = [card, paypal, wa, email].filter(Boolean), others = $$('a[hreflang]');
  ways.forEach(a => {
    a.addEventListener('click', e => { if (now().sum) return; e.preventDefault(); complain(); (none() ? $('[name=what]') : f.amount).focus(); });
    a.addEventListener('keydown', e => { if (e.key === 'Enter' && !a.href) a.click(); });
  });
  f.amount.addEventListener('blur', () => { if (f.amount.value.trim() && !now().sum) complain(); });
  /* The key for "done" on a phone closes the keyboard, so the total and the ways to pay are visible. */
  form.addEventListener('submit', e => { e.preventDefault(); f.amount.blur(); if (now().sum) window.bring?.($('.total', form)); });
  form.addEventListener('input', follow);
  /* On a phone, the field for the amount could be below the screen. */
  form.addEventListener('change', e => { follow(); if (e.target.name === 'what' && !now().key) window.bring?.($('#pay-amount')); });

  const fromAddress = () => {
    const raw = location.hash.slice(1), h = (() => { try { return decodeURIComponent(raw); } catch { return raw; } })(), i = c.items.findIndex((x, i) => h && (x[1] === h || x[2] === h) && $(`[name=what][value="${i}"]`));
    if (i > -1) { f.what.value = i; if (c.items[i][2]) f.people.value = c.items[i][2] === h ? '1' : '0'; }
    else if (h === 'other') f.what.value = c.items.length - 1;
    else if (number(h)) { f.what.value = c.items.length - 1; const n = number(h); f.amount.value = Number.isInteger(n) ? n : n.toFixed(2).replace('.', c.comma ? ',' : '.'); }
    /* Without a code, the usual choice stays, also after a link inside the page. Any other code is wrong, such as twomonth or the code of an offer that is gone.
       A guess could ask for the wrong amount, so the visitor chooses the lesson again. */
    else if (h && !$$('a[href^="#"]').some(a => a.getAttribute('href') === `#${h}`)) { wrong = raw; $$('[name=what]').forEach(n => { n.checked = false; }); f.people.value = '0'; f.amount.value = ''; }
    show();
  };
  /* A link inside the page, such as the one to the main text, takes the place of the choice in the address. The choice goes back in. */
  addEventListener('hashchange', () => { fromAddress(); follow(); });
  fromAddress();

  /* Stop the plan, or withdraw. The message goes from the student's own WhatsApp or email, so both sides keep a copy with the date. */
  stop.addEventListener('submit', e => {
    e.preventDefault();
    const s = stop.elements, name = s['stop-name'].value.trim(), i = +leave.value, month = !!now().month;
    $('#e-stop').textContent = name ? '' : c.required; s['stop-name'].setAttribute('aria-invalid', !name);
    if (!name) { s['stop-name'].focus(); return; }
    const text = c.stopHello.replace('{n}', name).replace('{x}', c.stops[i]) + (c.code === 'ja' ? '' : `\n\n【日本語】\n${name}さん：${c.jaStops[i]}`);
    if (e.submitter?.value === 'mail' || !c.wa) location.href = mail((month ? c.stopSubject : c.withdrawSubject) + (c.code === 'ja' ? '' : month ? '（プランの終了・契約の解除）' : '（契約の解除）'), text);
    else open(whatsapp(text), '_blank', 'noopener');
  });
  /* Everything is in place: only now can the form be sent. */
  window.ready = true; document.documentElement.classList.remove('no-form'); $$('[type=submit]', stop).forEach(b => { b.disabled = false; });
})();
