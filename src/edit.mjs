/* The page on which Mariko changes her site by herself, in Japanese and made for a phone. Address: edit/
   Joel sets it up once (edit/#setup, in English). After that she signs in with a password of six words, or with the link that contains it.
   What the page does is in assets/edit.js and assets/github.js. README.md explains it under "Mariko's editing page". */
import { hanamaru } from './art.mjs';
import { OFFERS } from './edits.mjs';
import { phrase } from './phrase.mjs';

const NAMES = { ja: '日本語', es: 'スペイン語', en: '英語', de: 'ドイツ語', fr: 'フランス語', nl: 'オランダ語', ca: 'バレンシア語', it: 'イタリア語', pt: 'ポルトガル語', pl: 'ポーランド語', ro: 'ルーマニア語', cs: 'チェコ語', hu: 'ハンガリー語', sv: 'スウェーデン語', da: 'デンマーク語', nb: 'ノルウェー語', fi: 'フィンランド語', el: 'ギリシャ語', uk: 'ウクライナ語', ru: 'ロシア語' };

export function editor({ langs, S, media }) {
  const es = langs.find(L => L.trip) || langs[0], mini = es.mini?.say || [];
  /* Every sentence that has a "listen" button: name of the file, text, place on the site */
  const rows = (o, key) => (o?.rows || []).map(([t], i) => [`${key}-${i + 1}`, t]);
  const voices = [
    ['ミニレッスン', [...mini.map((s, i) => [i ? `ramen${i}` : 'ramen', `ラーメンは${s[1]}${s[2]}です。`]), ['kyoto-1', 'この電車は京都に行きますか。'], ['kyoto-2', 'いいえ、次の電車です。']]],
    ['旅行のページ', rows(es.trip?.phrases, 'phrase')], ['日本で暮らすページ', rows(es.live?.phrases, 'live')], ['会社のページ', rows(es.companies?.phrases, 'work')]
  ].filter(([, list]) => list.length);
  const data = { langs: Object.keys(NAMES).filter(c => langs.some(L => L.code === c)).map(c => [c, NAMES[c], ['ja', 'es', 'en', 'de', 'fr', 'nl', 'ca'].includes(c)]), voices, have: media, offers: OFFERS, photo: S.photo, hero: S.hero.file || '' };
  /* Lines end between two phrases. The mark is a character, because edit.js reads and writes these lines as plain text. */
  const soft = t => phrase(t, '\u200B'), row = (id, t, d) => `<li><a href="#${id}"><b>${soft(t)}</b><span>${soft(d)}</span></a></li>`;
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><title>サイトの編集</title>
<link rel="icon" href="../favicon.ico" sizes="32x32"><link rel="icon" href="../assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../assets/icon-180.png"><meta name="apple-mobile-web-app-title" content="サイトの編集"><link rel="stylesheet" href="../assets/site.css"><meta name="color-scheme" content="light dark"><style>
/* System fonts, because the texts can contain any character. */
body,h1,h2,h3,.btn,input,select,textarea,.quiet,.menu-e b,.chips span{font-family:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",Meiryo,sans-serif!important}
html[lang=ja] h1{font-size:clamp(1.7rem,6cqi,2.4rem);font-weight:700;letter-spacing:0;margin-top:.4em}html[lang=ja] h2{font-size:1.5rem;font-weight:700;letter-spacing:0;margin:.2em 0 .5em}html[lang=ja] h3{font-size:1.15rem;font-weight:700;margin:1.8em 0 .5em}
.wrap{max-width:46rem}.top-s{padding-top:26px}.lead{margin-top:.6em;text-wrap:pretty}.top-s .hana{width:3.2rem}.top-s p{margin-top:.5em}
main{padding-bottom:9rem}
.state-e{border:2px solid var(--ink);padding:12px 16px;margin-top:20px;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between}.state-e p{margin:0}.state-e.busy{background:var(--tint)}.state-e.bad{border-color:var(--red);border-width:3px}
.menu-e{margin-top:26px;border-top:2px solid var(--ink)}.menu-e a{display:block;position:relative;padding:15px 40px 15px 0;border-bottom:1px solid var(--grid);text-decoration:none;line-height:1.5}.menu-e a:hover{color:inherit;background:var(--tint)}.menu-e b{display:block;font-size:1.25rem}.menu-e span{display:block}.menu-e :is(b,span),.lead{word-break:keep-all;overflow-wrap:anywhere;text-wrap:wrap}#pass-see{width:1.4rem;height:1.4rem;vertical-align:-.25em;margin-right:.3em}.menu-e a::after{content:"";position:absolute;right:12px;top:50%;width:.6rem;height:.6rem;border:solid currentColor;border-width:0 3px 3px 0;transform:translateY(-50%) rotate(-45deg)}
.back{display:inline-block;margin:22px 0 14px;font-weight:700}
.form{gap:20px}p+.form{margin-top:20px}.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:14px}.pair{align-items:end}.euro{position:relative}.euro input{padding-right:4.4em}.euro span{position:absolute;right:.9em;top:50%;transform:translateY(-50%);line-height:1.2;pointer-events:none}#panel h2:focus{outline:none}textarea[lang],.old,.list-e [lang]{font-family:inherit!important;font-weight:400!important}
.box-e{border-top:1px solid var(--grid);padding-top:18px}.box-e+.box-e{margin-top:6px}
.day{display:grid;grid-template-columns:3.2rem minmax(0,1fr);gap:8px 12px;padding:12px 0;border-top:1px solid var(--grid)}.day>b{padding-top:.75em}.span{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) 2.9rem;gap:6px;align-items:center;margin-bottom:8px}.span select{padding-inline:.5em 1.9em;background-position:right .85em top 54%,right .45em top 54%}
.month-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:16px 0 10px;max-width:30rem}.month-h b{font-size:1.2rem;text-align:center}.month-h .btn{padding:.6em .8em}
.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;max-width:30rem;margin-bottom:18px}.month span{text-align:center;font-weight:700;line-height:1.7}
.month button{display:grid;align-content:center;justify-items:center;min-height:3.3rem;padding:0;border:2px solid var(--ink);background:var(--paper);color:var(--ink);font:400 1.1rem/1.15 "Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",Meiryo,sans-serif;cursor:pointer;touch-action:manipulation}
.month button[aria-pressed=true]{background:var(--ink);color:var(--paper);font-weight:700}.month [aria-pressed=true]::after{content:"休";font-size:.85rem;line-height:1.1}.month button:disabled{border-color:transparent;opacity:.55;cursor:default}
.x{width:2.9rem;height:2.9rem;border:0;background:none;color:var(--ink);font:400 1.7rem/1 serif!important;cursor:pointer}
.list-e li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--grid);line-height:1.5}.list-e li>span{min-width:0;overflow-wrap:anywhere}.list-e li>button{flex:none;white-space:nowrap}.list-e .btn{padding:.6em .8em}
.save{position:fixed;inset:auto 0 0;z-index:12;background:var(--paper);border-top:2px solid var(--ink);padding:12px var(--pad,20px) calc(12px + env(safe-area-inset-bottom));display:grid;gap:8px;justify-items:center}.save .btn{width:min(46rem - 2*var(--pad,20px),100%)}.save p{margin:0;text-align:center}
.btn:disabled{opacity:.45;cursor:default}
.crop{position:relative;overflow:hidden;border:2px solid var(--ink);background:var(--tint);touch-action:none;cursor:grab;max-width:30rem}.crop img{position:absolute;max-width:none;user-select:none;-webkit-user-drag:none}
.now{max-width:min(16rem,100%);border:1px solid var(--grid)}.now.wide-e{max-width:min(24rem,100%)}
input[type=range]{width:100%;height:2.6rem;accent-color:var(--cta)}
.say-e{display:grid;gap:8px;padding:14px 0;border-top:1px solid var(--grid)}.say-e p{font-size:1.25rem;line-height:1.5}.say-e .btns{margin:0}.say-e .btn{padding:.6em 1em}.rec{background:var(--red);border-color:var(--red);color:#fff}
.tick{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--grid);cursor:pointer;line-height:1.5}.tick input{flex:none;width:1.6rem;height:1.6rem;margin:.1em 0 0;accent-color:var(--cta)}
.edit-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:10px;margin-top:1em}
.old{color:inherit;opacity:.75}:is(.setup,.steps) ol{list-style:decimal;padding-left:1.4em}:is(.setup,.steps) ol>li{padding:.5em 0;line-height:1.6}.steps .btns{margin:10px 0 0;align-items:center}.setup{font-family:Schola,Georgia,serif}
details.public{border:2px solid var(--ink);padding:14px 16px}details.public>summary{cursor:pointer;font-weight:700;line-height:1.5}details.public[open]>summary{margin-bottom:.4em}details.public .field{margin-top:16px}
input[type=password]{width:100%;font:400 1.125rem/1.4 var(--serif);color:var(--ink);background:var(--field);border:2px solid var(--ink);border-radius:0;padding:.68em .8em}
</style></head><body><div class="all"><main class="wrap">
<header class="top-s" id="top">${hanamaru('', 11)}<h1>サイトの編集</h1></header>
<section id="in" hidden><p class="lead">${soft('まり子さん専用のページです。Joelから届いたリンクを開くか、合言葉を入れてください。')}</p><form class="form" id="sign" style="margin-top:20px"><input type="text" name="username" autocomplete="username" value="mariko" hidden><div class="field"><label for="pass">合言葉（六つの言葉）</label><input type="password" id="pass" name="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" aria-describedby="sign-say"><label style="font-weight:400;margin-top:.5em"><input type="checkbox" id="pass-see"> 文字を見せる</label></div><p class="err" id="sign-say" role="alert"></p><div class="btns"><button type="submit" class="btn">開く</button></div></form><p class="small" style="margin-top:2.5em" lang="en"><a href="#setup">First set-up, for Joel</a></p></section>
<div id="home" hidden><p class="lead">${soft('変えたい所を選んでください。変えたものは、約1分でサイトに出ます。間違えても、いつでも前の状態に戻せます。')}</p>
<div class="state-e" id="state" role="status"><p></p><a href="../ja/">サイトを見る</a></div>
<ul class="menu-e">${row('hours', '教える時間と休みの日', '休みたい日を押すと、その日は予約が入りません')}${row('prices', '料金', 'すべての言葉のページが一度に変わります')}${row('texts', '文を直す', 'ページを開いて、直したい文を押します')}${row('groups', 'グループの日程', '始まる日と、空いている席')}${row('photos', '写真', 'まり子さんの写真と、トップの大きな写真')}${row('voice', '声の録音', '「聞く」ボタンで流れる声')}${row('reviews', '生徒さんの感想', '口コミの数と、許可をもらった感想')}${row('contact', '連絡先と支払い方法', 'WhatsApp、メール、Bizum、PayPal、NIF')}${row('offers', 'サービスを出す・休む', '今は受けないレッスンを、サイトから外します')}${row('history', '前の状態に戻す', '最近の変更の一覧')}</ul>
<div class="btns" style="margin-top:28px"><a class="btn btn-line" href="../sensei/">生徒さんに返事を書く</a><a class="btn btn-line" href="#ask">Joelに頼む</a></div>
<p class="small" style="margin-top:2em"><button type="button" class="quiet" id="out">この端末からサインアウトする</button></p></div>
<section id="panel" hidden></section>
</main></div><script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script><script src="../assets/github.js" data-up="../"></script><script src="../assets/edit.js" defer></script></body></html>
`;
}
