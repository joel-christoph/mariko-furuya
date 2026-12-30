/* The picture that WhatsApp, Signal and others show next to a shared link, 1200 × 630 pixels. render.mjs takes a photo of this page. */
const plain = s => s.replace(/<[^>]+>/g, '').replace(/\u00AD/g, '');
export const share = (L, S, proof) => {
  const ja = L.code === 'ja', own = S.hero.file;
  return `<!doctype html><html lang="${L.tag || L.code}"><meta charset="utf-8"><link rel="stylesheet" href="assets/site.css"><style>
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#fff}
.p{position:absolute;right:0;top:0;width:${own ? 560 : 930}px;height:630px;${own ? '' : '-webkit-mask:linear-gradient(90deg,transparent 6%,#000 42%);mask:linear-gradient(90deg,transparent 6%,#000 42%)'}}.p img{width:100%;height:100%;object-fit:cover;object-position:${own ? '50% 50%' : '60% 40%'}}
.t{position:absolute;left:64px;top:0;bottom:0;width:${own ? 530 : ja ? 560 : 610}px;display:flex;flex-direction:column;justify-content:center}h1{font-size:${ja ? 66 : 74}px!important;line-height:${ja ? 1.3 : 1.06}!important}
.cta{display:inline-block;align-self:flex-start;background:var(--cta);color:#fff;font:700 30px/1.2 var(--serif);padding:16px 26px;margin-top:34px}html[lang=ja] .cta{font-family:var(--jp)}
.r{display:flex;align-items:center;gap:20px;margin-top:38px;font-size:25px;line-height:1.35}.r img{width:112px;height:112px;border-radius:50%}.r b{display:block;font-size:30px;line-height:1.25}.r span{display:block;max-width:300px}
</style><body><div class="p"><img src="assets/${own || 'pictures/coast-1536.webp'}"></div><div class="t"><h1>${L.home.h1}</h1><span class="cta">${L.ui.cta}</span><div class="r">${S.photo ? `<img src="assets/${S.photo}">` : ''}<div>${ja ? '' : '<b>Mariko Furuya</b>'}<span>${plain(proof)}</span></div></div></div></body></html>`;
};
