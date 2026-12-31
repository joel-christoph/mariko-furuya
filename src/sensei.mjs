/* Mariko's own page, in Japanese. It writes finished messages to students, opens the correction mode and lists what is still to be set up.
   Two views: the whole toolbox at sensei/, and only the answer when the page is opened from the link in a request (sensei/#l=es&t=…&n=Ana).
   Nobody finds it with a search engine, but the address is not secret. Keep private facts out of it. */
import { hanamaru } from './art.mjs';
import { REPLIES } from './replies.mjs';
import { CITIES, GIFTS, LINKS } from './templates.mjs';

const NAMES = { es: 'スペイン語', ca: 'バレンシア語', en: '英語', de: 'ドイツ語', fr: 'フランス語', nl: 'オランダ語', ja: '日本語', it: 'イタリア語', pt: 'ポルトガル語', pl: 'ポーランド語', ro: 'ルーマニア語', cs: 'チェコ語', hu: 'ハンガリー語', sv: 'スウェーデン語', da: 'デンマーク語', nb: 'ノルウェー語', fi: 'フィンランド語', el: 'ギリシャ語', uk: 'ウクライナ語', ru: 'ロシア語' };
/* How a language says "you" to a friend and to someone else */
const FORMS = { es: ['tú', 'usted'], ca: ['tu', 'vosté'], de: ['du', 'Sie'], fr: ['tu', 'vous'], nl: ['je', 'u'] };
const TYPES = [['confirm', '予約を受ける'], ['other', '別の時間を提案する'], ['plan', '無料レッスンのあと'], ['pay', '支払いをお願いする'], ['remind', '前の日に知らせる'], ['price', '値上げを知らせる'], ['same', '料金は同じと伝える'], ['review', '口コミをお願いする'], ['gift', 'ギフト券を案内する'], ['group', 'グループに誘う'], ['quote', '会社に見積もりを送る']];
const ZONES = [['Europe/Madrid', 'スペインと同じ時刻（フランス、ドイツなど）'], ['Atlantic/Canary', 'カナリア諸島'], ['Europe/London', 'イギリス、ポルトガル'], ['Europe/Athens', 'ギリシャ、ルーマニア、フィンランド'], ['Europe/Kyiv', 'ウクライナ'], ['America/New_York', 'アメリカ東部'], ['America/Los_Angeles', 'アメリカ西部'], ['America/Mexico_City', 'メキシコ'], ['America/Bogota', 'コロンビア、ペルー'], ['America/Santiago', 'チリ'], ['America/Argentina/Buenos_Aires', 'アルゼンチン'], ['America/Sao_Paulo', 'ブラジル'], ['Asia/Tokyo', '日本'], ['Australia/Sydney', 'オーストラリア東部']];
const plain = s => s.replace(/<[^>]+>/g, '').replace(/\u00AD/g, '');

export function sensei({ langs, S, money }) {
  const P = S.prices, at = (L, key) => `${L.code}/${L.slugs[key] ? L.slugs[key] + '/' : ''}`, name = (L, id) => plain(L.prices.more.find(x => x[0] === id)[1]).replace(/[.。]$/, '');
  /* The same list as on the payment page: price key, the name in Japanese, paid every month */
  const ITEMS = [['oneMonth', '毎週のプラン、1名', 1], ['twoMonth', '毎週のプラン、2名', 1], ['one', '1回だけのレッスン、1名', 0], ['two', '1回だけのレッスン、2名', 0], ['oneTrip', '旅行の6回コース、1名', 0], ['twoTrip', '旅行の6回コース、2名', 0], ['oneLive', '日本で暮らすための12回、1名', 0], ['twoLive', '日本で暮らすための12回、2名', 0], ['kidsMonth', '子ども・中高生、1名', 1], ['kidsTwo', '子ども・中高生、2名', 1], ['groupMonth', 'グループ', 1], ['readingClub', '読書会', 0],
    /* A gift is paid once, also a whole month, so its link carries only the amount. */
    ...GIFTS.map((k, i) => [k, `ギフト券、${['1回のレッスン', '1か月（4回）', '旅行の6回コース', '旅行の6回コース、2名'][i]}`, 0, 1])];
  const data = {
    cities: CITIES.ja,
    site: S.siteUrl.replace(/\/?$/, '/'), prices: P, minutes: P.firstLessonMinutes, items: ITEMS, forms: FORMS, names: NAMES,
    langs: Object.fromEntries(langs.map(L => {
      const r = L.prices.rows.map(x => plain(x[0])), two = plain(L.prices.head[2]), pair = t => [t, `${t}, ${two}`];
      return [L.code, { ...REPLIES[L.code], tag: L.code === 'en' ? 'en-GB' : L.tag || L.code, money: money(L, 7).replace('7', '{x}'), comma: !['en', 'ja'].includes(L.code), month: L.pay.month,
        what: [...pair(L.pay.plan), ...pair(r[1]), ...pair(r[2]), ...pair(r[3]), ...pair(name(L, 'kids')), name(L, 'group'), name(L, 'club'), ...(L.gift ? L.gift.card.whats : L.contact.gifts)],
        payUrl: at(L, 'pay'), sheetUrl: L.companies && L.slugs.companies ? `${L.code}/${L.slugs.companies}.pdf` : '', giftUrl: L.slugs.gift === undefined ? '' : at(L, 'gift'), subject: plain(L.contact.subject), paySubject: plain(L.pay.h1), cardName: plain(L.pay.card), giftSubject: plain(L.foot.gift || '') }];
    })),
    reviews: { superprof: LINKS.superprof, tusclases: LINKS.tusclases }, card: Object.keys(S.links).length > 0, online: !!(Object.keys(S.links).length || S.payments.paypal || S.payments.bizum)
  };
  const week = [['mon', '月'], ['tue', '火'], ['wed', '水'], ['thu', '木'], ['fri', '金'], ['sat', '土'], ['sun', '日']], hours = [];
  for (const [k, d] of week) { const h = S.booking.hours[k], last = hours[hours.length - 1]; if (last && last[1] === h) last[0].push(d); else hours.push([[d], h]); }
  const times = hours.map(([d, h]) => `<li><b>${d.length > 1 ? `${d[0]}〜${d[d.length - 1]}` : d[0]}</b> ${h ? h.replace(/-/g, '〜').replace(/ /g, '、') : 'なし'}</li>`).join('');
  const md = d => `${+d.slice(5, 7)}月${+d.slice(8)}日`, own = (S.booking.periods || []).filter(x => x.to >= new Date().toISOString().slice(0, 10)).map(x => `<li data-own="${x.from} ${x.utc.join(' ')}"><b>${md(x.from)}〜${md(x.to)}</b> </li>`).join('');
  const yes = (on, t, no) => `<li><b>${t}</b> ${on ? '使えます' : no}</li>`;
  const shown = (t, k, what) => `<li><b>${t}</b> ${S.payments[k] ? `サイトに${what}を出しています` : (S.payments.ways || []).includes(k) ? `サイトには「使える」とだけ書いてあります。${what}は出していません` : 'サイトに書いていません'}</li>`;
  /* "known": already clear when the page is opened from a request, so these places stay closed there */
  const field = (id, label, input, on, help = '', known) => `<div class="field${known ? ' known' : ''}" data-on="${on}"><label for="${id}">${label}</label>${input}${help ? `<p class="small">${help}</p>` : ''}</div>`;
  const text = (id, type = 'text', more = '') => `<input type="${type}" id="${id}" name="${id}" autocomplete="off"${more}>`;
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>まり子の道具箱</title>
<link rel="icon" href="../favicon.ico" sizes="32x32"><link rel="icon" href="../assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../assets/icon-180.png"><meta name="apple-mobile-web-app-title" content="道具箱"><link rel="stylesheet" href="../assets/site.css"><meta name="color-scheme" content="light dark"><style>
/* System fonts, because the messages can contain any character. */
body,h1,h2,h3,.btn,input,select,textarea,.quiet{font-family:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",Meiryo,sans-serif!important}
html[lang=ja] h1{font-size:clamp(1.7rem,6cqi,2.6rem);font-weight:700;letter-spacing:0;margin-top:.4em}html[lang=ja] h2{font-size:1.45rem;font-weight:700;letter-spacing:0;margin-bottom:.6em}
.wrap{max-width:46rem}.top-s{padding-top:26px}.top-s .hana{width:3.4rem}.top-s p{margin-top:.5em}
.box{border-top:2px solid var(--ink);padding-block:30px 44px}.box:first-of-type{margin-top:26px}
.box ol{list-style:decimal;padding-left:1.5em}.box ol li{padding:.3em 0}.box ul.state li{padding:.3em 0}
#out{min-height:17rem;background:var(--field)}
.mean{background:var(--tint);padding:14px 16px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.75}
.keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11.5rem),1fr));gap:10px;margin-top:0}.keys .btn{width:100%}
.asked{border:2px solid var(--red);padding:14px 16px;margin-top:20px}.asked p+p{margin-top:.3em}
#asked-times{display:grid;gap:8px;margin-top:10px}#asked-times button{text-align:left;padding:.7em .9em;border:2px solid var(--ink);border-radius:0;background:var(--paper);color:var(--ink);font:inherit;cursor:pointer}#asked-times button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
.one .full,.one:not(.more) .known{display:none!important}html:not(.one) .part,.more .part{display:none}html:not(.one) .asked{display:none}
input[type=date],input[type=datetime-local]{min-height:3.2rem}
.pay-to{border:2px solid var(--ink);padding:14px 16px}.pay-to>summary{cursor:pointer;font-weight:700;line-height:1.5}.pay-to[open]>summary{margin-bottom:.4em}.pay-to .field{margin-top:16px}#write fieldset>.small{margin-top:.8em}#my-saved{font-weight:700;margin-top:.6em}#my-saved:empty{display:none}
.fixes{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:10px}
</style></head><body><div class="all"><main class="wrap">
<header class="top-s">${hanamaru('', 11)}<h1 id="title">まり子の道具箱</h1><p class="full">生徒さんに送る文章を作るページです。検索には出ません。</p><p class="small" id="for-others" hidden>Mariko’s page for writing her reply. / Página de Mariko para escribir su respuesta.</p>
<div class="asked"><p id="asked-who"></p><div id="asked-times"></div><p id="asked-card" hidden>お支払いを確認したら、<a href="../card/">ギフト券を作ります</a>。</p><p id="asked-read" hidden>本文を日本語で読むときは、<a href="#read-box">ここ</a>に貼り付けます。</p></div></header>
<section class="box" id="write-box"><h2 class="full">文章を作る</h2><form class="form" id="write" onsubmit="return false">
<fieldset class="field"><legend>何を送りますか</legend><div class="chips">${TYPES.map(([k, t], i) => `<label${i > 4 ? ' class="full"' : ''}><input type="radio" name="type" value="${k}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div><p class="small" data-on="same">サイトの料金を見て、今の生徒さんが心配したときの文章です。</p><p class="small" data-on="gift">サイトの料金は、新しい方の料金です。今の生徒さんには送らなくて大丈夫です。</p></fieldset>
${field('name', '相手のお名前', text('name'), '', '', true)}
${field('lang', '送る文章の言葉', `<select id="lang" name="lang">${langs.map(L => `<option value="${L.code}">${NAMES[L.code]}</option>`).join('')}</select>`, '', '', true)}
<fieldset class="field" id="form-box"><legend>話し方</legend><div class="chips two"><label><input type="radio" name="form" value="0" checked><span id="form-0"></span></label><label><input type="radio" name="form" value="1"><span id="form-1"></span></label></div></fieldset>
${field('when', '日時（スペイン時間）', text('when', 'datetime-local') + '<p class="small" id="mine" role="status" hidden></p>', 'confirm plan remind group', '', true)}
<div class="field" data-on="other"><label for="when-1">ご提案する日時（スペイン時間、三つまで）</label>${text('when-1', 'datetime-local')}<div style="height:8px"></div>${text('when-2', 'datetime-local', ' aria-label="二つ目の日時"')}<div style="height:8px"></div>${text('when-3', 'datetime-local', ' aria-label="三つ目の日時"')}</div>
${field('zone', '相手の住んでいる所', `<select id="zone" name="zone">${ZONES.map(([z, t]) => `<option value="${z}">${t}</option>`).join('')}</select>`, 'confirm remind group', '時差があるときは、相手の時刻も書きます。', true)}
${field('count', 'レッスンの回数', text('count', 'text', ' inputmode="numeric" value="8"'), 'quote')}
${field('each', '1回の料金（ユーロ）', text('each', 'text', ` inputmode="decimal" value="${P.companyFrom}"`), 'quote', '合計は自動で計算します。ワークショップのときは、下の文章を直してください。')}
${field('min', 'レッスンの長さ', `<select id="min" name="min">${[30, 45, 60, 90].map(n => `<option value="${n}"${n === P.firstLessonMinutes ? ' selected' : ''}>${n}分</option>`).join('')}</select>`, 'confirm', '', true)}
${field('link', 'ビデオ通話のリンク', text('link', 'url', ' placeholder="https://"'), 'confirm remind', `${link('https://meet.google.com/', 'Google Meet')}の「新しい会議を作成」で作れます。空欄なら「あとで送ります」と書きます。このスマートフォンやパソコンが覚えます。`)}
${field('plan', 'プラン', `<select id="plan" name="plan"><option value="oneMonth">1名、月${P.oneMonth}ユーロ</option><option value="twoMonth">2名、月${P.twoMonth}ユーロ</option></select>`, 'plan')}
${field('what', 'お支払いの内容', `<select id="what" name="what">${ITEMS.map(([k, t, m], i) => `<option value="${i}">${t}、${m ? '月' : ''}${P[k]}ユーロ</option>`).join('')}<option value="x">その他の金額</option></select>`, 'pay')}
${field('sum', '金額（ユーロ）', text('sum', 'text', ' inputmode="decimal"'), 'sum')}
<details class="field pay-to" id="pay-to" data-on="pay"><summary>自分の支払い先<span id="my-state"></span></summary><p class="small">入れたものは、生徒さんへの文章に入ります。サイトには出ません。使わないものは空欄のままにします。</p>
${field('my-bizum', 'Bizumの番号', text('my-bizum', 'text', ' inputmode="tel"'), '')}
${field('my-paypal', 'PayPalのメールアドレス、またはPayPal.meのアドレス', text('my-paypal', 'text', ' inputmode="email" autocapitalize="off" spellcheck="false"'), '')}
${field('my-iban', '銀行口座（IBAN）', text('my-iban', 'text', ' autocapitalize="characters" spellcheck="false" aria-describedby="e-iban"'), '')}<p class="err" id="e-iban" role="alert"></p><div class="btns" style="margin-top:16px"><button type="button" class="btn" id="my-save">保存する</button></div><p id="my-saved" role="status"></p><p class="small">覚えるのは、このスマートフォンやパソコンだけです。iPhoneでは、1週間以上このページを開かないと消えることがあります。そのときは、もう一度入れてください。</p></details>
${field('old', '今の料金（60分、ユーロ）', text('old', 'text', ' inputmode="decimal"'), 'price same')}
${field('p1', '新しい料金（60分、ユーロ）', text('p1', 'text', ' inputmode="decimal"'), 'price', '今の料金に1ユーロを足した金額が入ります。変えることもできます。')}
${field('from', '新しい料金の始まる日', text('from', 'date'), 'price', '1か月以上先の日にすると、考える時間があります。')}
${field('site', '書いてもらう場所', '<select id="site" name="site"><option value="">このメッセージへの返事</option><option value="superprof">Superprof</option><option value="tusclases">Tusclasesparticulares・Vos Cours</option></select>', 'review')}
<button type="button" class="quiet part" id="more">名前、言葉、日時を変える</button>
<div class="field"><label for="out">送る文章（ここで直せます）</label><p class="err" id="no-ways" role="status"></p><textarea id="out" rows="12"></textarea></div>
<div class="field" id="mean-box"><p><b>日本語の意味</b></p><p class="mean" id="mean"></p></div>
<div class="btns keys"><a class="btn" id="wa" target="_blank" rel="noopener">WhatsAppで送る</a><button type="button" class="btn btn-line" id="copy">コピー</button><a class="btn btn-line" id="mail">メールで送る</a><button type="button" class="btn btn-line" id="share" hidden>ほかのアプリで送る</button><a class="btn btn-line" id="gcal" target="_blank" rel="noopener">Googleカレンダーに入れる</a></div>
<p class="small">「WhatsAppで送る」を押したら、相手を選びます。文章は押すまで送られません。</p></form></section>
<section class="box" id="read-box"><h2>届いた文章を日本語で読む</h2><div class="form"><div class="field"><label for="got">文章を貼り付けてください</label><textarea id="got"></textarea></div><div class="btns keys"><button type="button" class="btn btn-line" id="paste" hidden>貼り付ける</button><a class="btn btn-line" id="to-ja" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&amp;tl=ja&amp;op=translate">日本語に訳す</a></div></div></section>
<section class="box full"><h2>サイトを直す</h2><p>文、料金、教える時間、写真、声を自分で変えられます。</p><div class="btns"><a class="btn btn-line" href="../edit/">サイトの編集を開く</a></div></section>
<section class="box full"><h2>ギフト券を作る</h2><p>お支払いを確認してから作り、PDFで送ります。</p><div class="btns"><a class="btn btn-line" href="../card/">ギフト券の画面を開く</a></div></section>
<section class="box full"><h2>今のサイトの設定</h2><p><b>予約できる時間（スペイン時間）</b></p><ul class="state">${times}${own}</ul><p style="margin-top:1.2em"><b>予約と支払い</b></p><ul class="state">${yes(S.booking.cal, '自動の予約', '準備中。今は希望の時間がメッセージで届きます')}${yes(Object.keys(S.links).length, 'カード', '準備中')}${shown('Bizum', 'bizum', '番号')}${shown('PayPal', 'paypal', 'アドレス')}<li><b>銀行振込</b> サイトには「使える」とだけ書いてあります。口座番号は出していません</li></ul><p style="margin-top:1.2em">支払い先を聞かれたら、上の「支払いをお願いする」で送れます。</p><p style="margin-top:.6em"><a href="../edit/#hours">時間</a>と<a href="../edit/#contact">支払い方法</a>は、「サイトの編集」で変えられます。</p></section>
<section class="box full"><h2>カード払いを始める</h2><ol><li>${link('https://dashboard.stripe.com/register', 'Stripe')}に登録します。</li><li>画面の案内に従って、本人確認の書類、NIF、住所、入金用の口座（IBAN）を入れます。これは必ず自分で入れてください。</li><li>${link('https://dashboard.stripe.com/settings/team', 'チームの設定')}で、Joelを「開発者」として招待します。料金ごとの支払いリンクはJoelが作り、サイトに載せます。</li></ol></section>
<section class="box full"><h2>自動の予約を始める</h2><ol><li>${link('https://cal.com/signup', 'Cal.com')}に、Googleのアカウントで登録します。一人で使う分は無料です。</li><li>${link('https://app.cal.com/apps/google-calendar', 'Googleカレンダー')}をつなぎます。予定のある時間は、自動で予約できなくなります。</li><li>${link('https://app.cal.com/availability', '教えられる時間')}を入れます。</li><li>${link('https://app.cal.com/event-types', '予約の種類')}に${P.firstLessonMinutes}分のレッスンを作り、場所をGoogle Meetにします。</li><li>自分のページのアドレス（cal.com/…）をJoelに送ります。</li></ol></section>
</main></div><script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script><script src="../assets/sensei.js" defer></script></body></html>
`;
}
