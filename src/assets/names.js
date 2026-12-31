/* Your name in Japanese. The list on the page is the dictionary. In Spanish and Catalan, a name that is not on the list is written by its sound. */
(() => {
  const $ = s => document.querySelector(s), form = $('#name-form'); if (!form) return;
  const t = JSON.parse($('#name-text').textContent), out = $('#name-out');
  const bare = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const list = new Map([...document.querySelectorAll('.names li')].map(li => [bare(li.firstElementChild.textContent), li.lastElementChild.textContent]));

  /* Katakana to Latin letters, sign by sign */
  const LATIN = Object.fromEntries('アa イi ウu エe オo カka キki クku ケke コko ガga ギgi グgu ゲge ゴgo サsa シshi スsu セse ソso ザza ジji ズzu ゼze ゾzo タta チchi ツtsu テte トto ダda デde ドdo ナna ニni ヌnu ネne ノno ハha ヒhi フfu ヘhe ホho バba ビbi ブbu ベbe ボbo パpa ピpi プpu ペpe ポpo マma ミmi ムmu メme モmo ヤya ユyu ヨyo ラra リri ルru レre ロro ワwa ンn ヴvu'.split(' ').map(x => [x[0], x.slice(1)]));
  const SMALL = { ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o', ャ: 'a', ュ: 'u', ョ: 'o' };
  const signs = k => k.match(/[ァ-ヴ][ァィゥェォャュョ]?|[ー・]/g) || [];
  const latin = m => {
    const r = LATIN[m[0]]; if (m.length < 2) return r || '';
    const v = SMALL[m[1]], stem = { シ: 'sh', チ: 'ch', ジ: 'j', ウ: 'w', イ: 'y' }[m[0]] ?? r.slice(0, -1);
    return stem + ('ャュョ'.includes(m[1]) && !/^(シ|チ|ジ)$/.test(m[0]) ? 'y' : '') + v;
  };
  const LONG = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
  const readings = k => {
    const a = signs(k);
    return a.map((m, i) => m === 'ー' ? t.long : m === 'ッ' ? latin(a[i + 1] || 'ツ')[0] : m === '・' ? '' : latin(m));
  };
  const roman = k => {
    let s = ''; const a = signs(k);
    a.forEach((m, i) => { if (m === 'ー') s = s.replace(/[aiueo]$/, v => LONG[v]); else if (m === '・') s += ' '; else s += m === 'ッ' ? latin(a[i + 1] || 'ツ')[0] : latin(m); });
    return s.replace(/(^| )\S/g, c => c.toUpperCase());
  };

  /* Spanish spelling follows the sound, so rules are enough. Catalan differs in a few letters. */
  const ROWS = { '': 'アイウエオ', k: 'カキクケコ', g: 'ガギグゲゴ', s: 'サシスセソ', t: ['タ', 'ティ', 'トゥ', 'テ', 'ト'], d: ['ダ', 'ディ', 'ドゥ', 'デ', 'ド'], n: 'ナニヌネノ', h: 'ハヒフヘホ', b: 'バビブベボ', p: 'パピプペポ', m: 'マミムメモ', r: 'ラリルレロ', f: ['ファ', 'フィ', 'フ', 'フェ', 'フォ'], c: ['チャ', 'チ', 'チュ', 'チェ', 'チョ'], j: ['ジャ', 'ジ', 'ジュ', 'ジェ', 'ジョ'], x: ['シャ', 'シ', 'シュ', 'シェ', 'ショ'], N: ['ニャ', 'ニ', 'ニュ', 'ニェ', 'ニョ'], L: ['リャ', 'リ', 'リュ', 'リェ', 'リョ'], y: ['ヤ', 'イ', 'ユ', 'イェ', 'ヨ'], w: ['ワ', 'ウィ', 'ウ', 'ウェ', 'ウォ'] };
  const ALONE = { k: 'ク', g: 'グ', s: 'ス', t: 'ト', d: 'ド', n: 'ン', h: 'フ', b: 'ブ', p: 'プ', m: 'ム', r: 'ル', f: 'フ', c: 'チ', j: 'ジ', x: 'シュ', N: 'ン', L: 'ル', y: 'イ', w: 'ウ' };
  const bySound = (name, catalan) => {
    let s = name.toLowerCase().normalize('NFC').replace(/ñ/g, 'N').normalize('NFD').replace(/ç|c\u0327/g, 's').replace(/[\u0300-\u036f]/g, '');
    if (!/^[a-zN]+$/.test(s)) return '';
    s = s.replace(/ph/g, 'f').replace(/ch(?=[lr])/g, 'k').replace(/ch/g, 'C').replace(/sh/g, 'X').replace(/h/g, '')
      .replace(/qu(?=[ei])/g, 'k').replace(/gu(?=[ei])/g, 'G').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/z/g, 's').replace(/v/g, 'b');
    s = catalan ? s.replace(/ny/g, 'N').replace(/ll/g, 'L').replace(/ig$/, 'C').replace(/j|g(?=[ei])/g, 'J').replace(/ix/g, 'iX').replace(/^x/, 'X') : s.replace(/ll/g, 'J').replace(/j|g(?=[ei])/g, 'H').replace(/^x/, 's');
    s = s.replace(/x/g, 'ks').replace(/G/g, 'g').replace(/C/g, 'c').replace(/X/g, 'x').replace(/J/g, 'j').replace(/H/g, 'h').replace(/y(?![aeiou])/g, 'i').replace(/([a-zNL])\1/g, (m, c) => c === 'n' ? 'nn' : c);
    let k = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i] === 'l' ? 'r' : s[i], v = 'aiueo'.indexOf(c); if (v > -1) { k += ROWS[''][v]; continue; }
      const next = 'aiueo'.indexOf(s[i + 1] || '-');
      if (next > -1 && ROWS[c]) { k += ROWS[c][next]; i++; } else k += c === 'm' && /[pb]/.test(s[i + 1] || '') ? 'ン' : ALONE[c] || '';
    }
    return k;
  };
  const find = name => {
    const parts = name.trim().split(/[\s-]+/).filter(Boolean); let rule = false;
    const kana = parts.map(p => { const k = list.get(bare(p)); if (k) return k; rule = true; return t.sound ? bySound(p, t.code === 'ca') : ''; });
    return !parts.length || kana.includes('') ? null : { kana: kana.join('・'), rule };
  };

  let now = { name: t.sample, kana: t.kana };
  const ask = $('#name-ask');   // WhatsApp or email, with a finished question
  const show = (name, hit) => {
    out.classList.toggle('no', !hit); $('#name-none').hidden = !!hit; $('#name-yes').hidden = !hit;
    if (ask) ask.href = ask.href.replace(/\b(text|body)=[^&]*$/, (m, k) => `${k}=${encodeURIComponent(t.hello.replace('{x}', name))}`);
    if (!hit) return;
    now = { name, kana: hit.kana }; const r = readings(hit.kana);
    $('#name-signs').replaceChildren(...signs(hit.kana).map((m, i) => {
      const li = document.createElement('li'), box = document.createElement('span'), k = document.createElement('span'), a = document.createElement('span');
      if (m === '・') { li.className = 'gap-dot'; li.textContent = '・'; return li; }
      box.className = m.length > 1 ? 'sq two' : 'sq'; k.lang = 'ja'; k.textContent = m; box.append(k); a.className = 'ro'; if (m !== 'ー') a.lang = 'ja-Latn'; a.textContent = r[i]; li.append(box, a); return li;
    }));
    const line = `わたしは${hit.kana}です。`;
    $('#name-line').textContent = line; $('#name-roman').textContent = `Watashi wa ${roman(hit.kana)} desu.`; $('#name-me').textContent = t.me.replace('{x}', name);
    const say = $('#name-out .say'); if (say) say.dataset.say = line;
    $('#name-rule').hidden = !hit.rule;
  };
  const tidy = s => (s === s.toUpperCase() ? s.toLowerCase() : s).trim().replace(/\s+/g, ' ').slice(0, 40).replace(/(^|[\s-])\p{L}/gu, c => c.toUpperCase());
  /* The keyboard of a phone would cover the result, so it closes. */
  form.addEventListener('submit', e => { e.preventDefault(); const name = tidy($('#who').value); if (!name) return $('#who').focus(); show(name, find(name)); if (matchMedia('(hover:none)').matches) $('#who').blur(); window.bring?.($('#name-out')); });
  const asked = tidy(new URLSearchParams(location.search).get('n') || ''); if (asked) { $('#who').value = asked; show(asked, find(asked)); }

  /* Picture for a chat or a profile: the coast, the name in both scripts and the address of this site */
  $('#name-save').addEventListener('click', async () => {
    const c = document.createElement('canvas'), W = c.width = 1080, H = c.height = 1350, g = c.getContext('2d'), sea = new Image();
    sea.src = document.body.dataset.up + 'assets/pictures/coast-1536.webp';
    await Promise.all([sea.decode().catch(() => {}), document.fonts.load('600 200px Klee', now.kana + '古屋まり子'), document.fonts.load('400 60px Schola', 'a')]);
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    if (sea.naturalWidth) { const w = sea.naturalWidth, h = sea.naturalHeight, s = Math.max(W / w, 720 / h); g.drawImage(sea, W - w * s, 0, w * s, h * s); }
    const fade = g.createLinearGradient(0, 520, 0, 720); fade.addColorStop(0, 'rgba(255,255,255,0)'); fade.addColorStop(1, '#fff'); g.fillStyle = fade; g.fillRect(0, 520, W, 200); g.fillStyle = '#fff'; g.fillRect(0, 720, W, H - 720);
    g.fillStyle = '#1B2A72'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    let size = 260; do { size -= 6; g.font = `600 ${size}px Klee, sans-serif`; } while (g.measureText(now.kana).width > W - 120 && size > 60);
    g.fillText(now.kana, W / 2, 965);
    g.fillStyle = '#C2370F'; g.font = 'italic 400 54px Schola, Georgia, serif'; g.fillText(roman(now.kana), W / 2, 1050);
    g.fillStyle = '#1B2A72'; g.font = '400 62px Schola, Georgia, serif'; g.fillText(now.name, W / 2, 1140);
    g.fillRect(80, 1210, W - 160, 3); g.font = '400 32px Schola, Georgia, serif'; g.fillText(t.site, W / 2, 1278);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], `${bare(now.name).replace(/[^a-z]+/g, '-')}.png`, { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  });
})();
