// Makes one Stripe payment link for every price in settings.json and writes the addresses to payments.json.
// The workflow "Payment links" runs it. On a computer: STRIPE_KEY=… node stripe.mjs
// The key needs write access to Products, Prices and Payment Links, and to nothing else. It never enters this repository.
import fs from 'fs';

const KEY = process.env.STRIPE_KEY, API = process.env.STRIPE_API || 'https://api.stripe.com/v1/', FILE = 'payments.json';
if (/_test_/.test(KEY || '') && !process.env.STRIPE_API) { console.error('This is a test key. Its links take no real money, so they must not go on the site.'); process.exit(1); }
if (!KEY) { console.error('STRIPE_KEY is missing. See "Take payments" in README.md.'); process.exit(1); }
const S = JSON.parse(fs.readFileSync('settings.json', 'utf8'));
const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};

/* The name on the payment page and on the receipt, and whether it is paid every month */
const ITEMS = {
  oneMonth: ['Clases de japonés (Japanese lessons), 4 × 60 min al mes, 1 persona', true],
  twoMonth: ['Clases de japonés (Japanese lessons), 4 × 60 min al mes, 2 personas', true],
  one: ['Clase de japonés (Japanese lesson), 60 min, 1 persona'],
  two: ['Clase de japonés (Japanese lesson), 60 min, 2 personas'],
  oneTrip: ['Japonés para viajar (Japanese for travel), 6 × 60 min, 1 persona'],
  twoTrip: ['Japonés para viajar (Japanese for travel), 6 × 60 min, 2 personas'],
  oneLive: ['Japonés para vivir en Japón (Living in Japan), 12 × 60 min, 1 persona'],
  twoLive: ['Japonés para vivir en Japón (Living in Japan), 12 × 60 min, 2 personas'],
  kidsMonth: ['Japonés para niños y adolescentes (Children and teenagers), 4 × 45 min al mes, 1 persona', true],
  kidsTwo: ['Japonés para niños y adolescentes (Children and teenagers), 4 × 45 min al mes, 2 personas', true],
  groupMonth: ['Grupo de japonés (Japanese group), 4 × 60 min al mes, 1 persona', true],
  readingClub: ['Club de lectura en japonés (Reading club), 90 min, 1 persona'],
  other: ['Clases con Mariko Furuya (Lessons with Mariko Furuya)']
};

/* Stripe reads nested values as price_data[currency]=eur */
const flat = (o, before = '') => Object.entries(o).flatMap(([k, v]) => { const name = before ? `${before}[${k}]` : k; return v && typeof v === 'object' ? flat(v, name) : [[name, String(v)]]; });
const post = async (path, params) => {
  const r = await fetch(API + path, { method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(flat(params)) });
  const j = await r.json();
  if (!r.ok) throw new Error(`${path}: ${j.error?.message || r.status}`);
  return j;
};

const links = {};
for (const [key, [name, monthly]] of Object.entries(ITEMS)) {
  const amount = key === 'other' ? 0 : S.prices[key], before = old[key];
  if (key !== 'other' && !amount) continue;
  /* Nothing changed: the old link stays, so links in old messages go on working. */
  if (before && before.amount === amount && before.name === name) { links[key] = before; continue; }
  const product = before?.product || (await post('products', { name })).id;
  if (before && before.name !== name) await post(`products/${product}`, { name });
  const price = await post('prices', { product, currency: 'eur', ...(amount ? { unit_amount: Math.round(amount * 100) } : { custom_unit_amount: { enabled: true, minimum: 500 } }), ...(monthly ? { recurring: { interval: 'month' } } : {}) });
  const link = await post('payment_links', { line_items: { 0: { price: price.id, quantity: 1 } }, metadata: { item: key } });
  if (before?.id) await post(`payment_links/${before.id}`, { active: false });
  links[key] = { url: link.url, id: link.id, product, amount, name };
  fs.writeFileSync(FILE, JSON.stringify({ ...old, ...links }, null, 2) + '\n');   // keeps what is done if a later step fails
  console.log(key, amount || 'any amount', monthly ? 'every month' : '');
}
/* An offer that has gone takes no more payments. */
for (const [key, x] of Object.entries(old)) if (!links[key] && x.id) await post(`payment_links/${x.id}`, { active: false });
fs.writeFileSync(FILE, JSON.stringify(links, null, 2) + '\n');
console.log(`${Object.keys(links).length} payment links`);
