/* Payment page. It works out the total and opens the chosen way to pay.
   The end of the address can carry the choice, so Mariko can send a finished link: pay/#twoMonth or pay/#85 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const form = $('#pay');
  if (!form) return;
  const c = JSON.parse($('#pay-text').textContent), f = form.elements;
  const to = (s => { if (!s || s.includes('@')) return s || ''; try { return atob(s); } catch { return ''; } })(c.mail);
  const money = n => c.money.replace('{x}', Number.isInteger(n) ? n : n.toFixed(2).replace('.', c.comma ? ',' : '.'));
  const number = s => { const n = parseFloat(s.replace(/[\s€]/g, '').replace(',', '.')); return n >= 1 && n < 5000 ? Math.round(n * 100) / 100 : 0; };
  const mail = (subject, body) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = text => `https://wa.me/${c.wa}?text=${encodeURIComponent(text)}`;

  /* What is chosen now */
  const now = () => {
    const [title, one, two, month, ja] = c.items[+f.what.value], pair = !!two && f.people.value === '1', key = pair ? two : one;
    const sum = key ? c.prices[key] : number(f.amount.value);
    return { title, two, month, ja, pair, key, sum, total: !sum ? '' : month ? c.month.replace('{x}', money(sum)) : money(sum) };
  };
  const card = $('#by-card'), paypal = $('#by-paypal'), wa = $('#ask-wa'), email = $('#ask-mail');
  const show = () => {
    const s = now(), pair = f.people.value === '1';
    $('#pay-people').hidden = !s.two;
    $('#pay-amount').hidden = !!s.key;
    if (s.key || s.sum) error('');
    $('.total', form).hidden = !s.sum;
    $('#total').textContent = s.total;
    /* The list shows the price for two as soon as two people are chosen. */
    $$('[data-item]').forEach(n => { const [, one, two, month] = c.items[+n.dataset.item], sum = c.prices[pair && two ? two : one]; n.textContent = month ? c.month.replace('{x}', money(sum)) : money(sum); });
    if (card) {
      const link = c.links[s.key || 'other']; $('#card').hidden = !link;
      if (link) card.href = `${link}${link.includes('?') ? '&' : '?'}locale=${{ ca: 'es', uk: 'auto' }[c.code] || c.code}`;
      $('#renew').hidden = !s.month;
    }
    if (paypal) paypal.hidden = false;
    if (paypal) paypal.href = `https://www.paypal.com/paypalme/${encodeURIComponent(c.paypal)}/${s.sum}EUR`;
    const what = [s.key && s.title, s.pair && c.people[1], s.total].filter(Boolean).join(c.code === 'ja' ? '、' : ', ');
    const text = c.hello.replace('{x}', what) + (c.code === 'ja' ? '' : `\n\n【日本語】\n振込先を聞いています。\n内容：${[s.key && s.ja, s.pair && c.ja[1], `${s.sum}ユーロ${s.month ? '（毎月）' : ''}`].filter(Boolean).join('、')}`);
    if (wa) wa.href = whatsapp(text);
    if (to) { email.href = mail(c.subject + (c.code === 'ja' ? '' : '（お支払い）'), text); email.hidden = false; }
  };
  const error = t => { $('#e-amount').textContent = t; f.amount.setAttribute('aria-invalid', !!t); };
  [card, paypal, wa, email].forEach(a => a?.addEventListener('click', e => {
    if (now().sum) return;
    e.preventDefault(); error(c.required); f.amount.focus();
  }));
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', show);
  form.addEventListener('change', show);

  const fromAddress = () => {
    const h = decodeURIComponent(location.hash.slice(1)), i = c.items.findIndex(x => h && (x[1] === h || x[2] === h));
    if (i > -1) { f.what.value = i; if (c.items[i][2]) f.people.value = c.items[i][2] === h ? '1' : '0'; }
    else if (/^\d+([.,]\d+)?$/.test(h) && number(h)) { f.what.value = c.items.length - 1; f.amount.value = h.replace('.', c.comma ? ',' : '.'); }
    show();
  };
  addEventListener('hashchange', fromAddress);
  /* A change of language keeps the choice. */
  $$('a[hreflang]').forEach(a => a.addEventListener('click', () => { const n = now(); a.hash = n.key || String(n.sum || ''); }));
  fromAddress();

  /* Stop the plan, or withdraw. The message goes from the student's own WhatsApp or email, so both sides keep a copy with the date. */
  const stop = $('#stop');
  stop?.addEventListener('submit', e => {
    e.preventDefault();
    const s = stop.elements, name = s['stop-name'].value.trim(), i = +s['stop-what'].value;
    $('#e-stop').textContent = name ? '' : c.required; s['stop-name'].setAttribute('aria-invalid', !name);
    if (!name) { s['stop-name'].focus(); return; }
    const text = c.stopHello.replace('{n}', name).replace('{x}', c.stops[i]) + (c.code === 'ja' ? '' : `\n\n【日本語】\n${name}さん：${c.jaStops[i]}`);
    if (e.submitter?.value === 'mail' || !c.wa) location.href = mail(c.stopSubject + (c.code === 'ja' ? '' : '（プランの終了・契約の解除）'), text);
    else open(whatsapp(text), '_blank', 'noopener');
  });
  /* Everything is in place: only now can the form be sent. */
  window.ready = true; document.documentElement.classList.remove('no-form'); $$('[type=submit]', stop).forEach(b => { b.disabled = false; });
})();
