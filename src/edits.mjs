/* Everything that Mariko changes on her editing page (edit/) and that is not a plain number in settings.json. */

const SKIP = ['code', 'name', 'og', 'tag', 'slugs', 'compact'];
const walk = (o, fn, path = []) => { for (const k of Object.keys(o)) { if (!path.length && SKIP.includes(k)) continue; const p = [...path, k]; if (typeof o[k] === 'string') { const s = fn(o[k], p); if (s !== undefined) o[k] = s; } else if (o[k] && typeof o[k] === 'object') walk(o[k], fn, p); } };

/* edits.json: { "es": [["text in src/content/es.mjs", "Mariko's text"], …] }. The old text is the key, so a correction finds its place also after the files have moved on. */
export function correct(L, list = []) {
  const map = new Map(list), used = new Set();
  if (map.size) walk(L, s => { if (map.has(s)) { used.add(s); return map.get(s); } });
  for (const [was] of list) if (!used.has(was)) console.log(`${L.code}: a correction has no place any more: ${was.slice(0, 70)}`);
}

/* The list in which the page finds the sentence that Mariko has pressed. Short codes such as "trip" are not text. */
export const texts = L => { const out = []; walk(L, (s, p) => { if (s.trim() && !/^[a-z0-9_?=#&/.-]*$/.test(s) && !['title', 'desc'].includes(p[p.length - 1])) out.push([p.join('.'), s]); }); return out; };

/* Offers that Mariko can switch off: "hide" in settings.json. The page goes away, and with it every link, price and choice in the form. */
export const OFFERS = { kids: '子ども・中高生のレッスン', group: 'グループレッスン', club: '日本語の読書会', live: '日本で暮らすための12回', gift: 'ギフト券', companies: '会社・学校のレッスン', workshop: 'バレンシアのワークショップ', texts: '日本語の文章のチェック', local: 'バレンシアでの対面レッスン', languages: 'ほかの言葉のレッスン（スペイン語、フランス語、ドイツ語など）' };
export function prune(L, hide, GOAL) {
  const off = new Set(hide); if (!off.size) return;
  const gone = to => { const [, k, q = '', h = ''] = to.match(/^([^?#]*)(\?[^#]*)?(?:#(.*))?$/); return off.has(k) || off.has(h) || [...off].some(x => GOAL[x] !== undefined && new RegExp(`goal=${GOAL[x]}\\b`).test(q) || q.includes(`wait=${x}`)); };
  for (const k of off) delete L.slugs[k];
  L.ui.nav = Object.fromEntries(Object.entries(L.ui.nav).filter(([k]) => !gone(k)));
  L.home.goals.items = L.home.goals.items.filter(x => !gone(x[6] || ''));
  /* A sentence with links cannot lose a part in twenty languages. The names of the pages that are left take its place. */
  if (L.home.goals.also) { const to = [...L.home.goals.also.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]); if (to.some(gone)) L.home.goals.also = [...new Set(to.filter(t => !gone(t)).map(t => t.split(/[?#]/)[0]))].filter(k => k !== 'lessons' && L.foot[k]).map(k => `[${L.foot[k]}](${k})`).join(', '); }
  if (L.lessons) L.lessons.paths.items = L.lessons.paths.items.filter(x => !gone(x[3] || ''));
  if (L.companies && off.has('texts')) L.companies.use.items = L.companies.use.items.filter(x => !x[1].includes('{textHour}'));
  if (['kids', 'group', 'companies'].some(k => off.has(k))) { if (L.ui.prices) L.ui.prices = L.foot.lessons; if (off.has('group')) L.home.afterLink = L.foot.lessons || L.prices.h2; }
}
