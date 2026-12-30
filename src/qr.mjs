/* A QR code as one SVG path, for the printed pages. Byte mode, error correction level M, addresses of up to 106 characters. */
const LEVEL_M = [null, [10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27]]; // per version: check bytes, blocks, data bytes in each block

const exp = [], log = [];
for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x = (x << 1) ^ (x > 127 ? 285 : 0); }
const mul = (a, b) => (a && b ? exp[(log[a] + log[b]) % 255] : 0);
const check = (data, n) => {
  let g = [1];
  for (let i = 0; i < n; i++) g = [...g, 0].map((c, j) => c ^ mul(g[j - 1] || 0, exp[i]));
  const r = [...data, ...Array(n).fill(0)];
  for (let i = 0; i < data.length; i++) { const f = r[i]; g.forEach((c, j) => { r[i + j] ^= mul(c, f); }); }
  return r.slice(data.length);
};

const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];

/* Long runs, solid squares and an uneven share of dark cells make a code harder to scan. */
const cost = m => {
  const n = m.length; let p = 0, dark = 0;
  for (const get of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < n; a++) for (let b = 0, run = 0; b < n; b++) { run = b && get(a, b) === get(a, b - 1) ? run + 1 : 1; p += run === 5 ? 3 : run > 5 ? 1 : 0; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dark += m[y][x]; if (y && x && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; }
  return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
};

export const qr = text => {
  const bytes = [...new TextEncoder().encode(text)];
  const v = LEVEL_M.findIndex(e => e && e[1] * e[2] >= bytes.length + 2);
  if (v < 1) throw new Error(`This address is too long for the QR code: ${text}`);
  const [n, blocks, per] = LEVEL_M[v], size = 17 + 4 * v;

  // Mode, length, text and end mark, then the two filling bytes in turn
  const half = [4, bytes.length >> 4, bytes.length & 15, ...bytes.flatMap(b => [b >> 4, b & 15]), 0], data = [];
  for (let i = 0; i < half.length; i += 2) data.push((half[i] << 4) | half[i + 1]);
  for (let p = 236; data.length < blocks * per; p ^= 253) data.push(p);
  const parts = Array.from({ length: blocks }, (_, b) => data.slice(b * per, (b + 1) * per)), checks = parts.map(p => check(p, n));
  const words = [...Array.from({ length: per }, (_, i) => parts.map(p => p[i])), ...Array.from({ length: n }, (_, i) => checks.map(c => c[i]))].flat();
  const bits = words.flatMap(w => [7, 6, 5, 4, 3, 2, 1, 0].map(i => (w >> i) & 1));

  // Fixed parts: three corner marks, one small mark, two dotted lines
  const m = Array.from({ length: size }, () => Array(size).fill(null));
  const put = (x, y, on) => { if (m[y] && x >= 0 && x < size) m[y][x] = on ? 1 : 0; };
  const mark = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); put(cx + x, cy + y, r === 4 ? d !== 2 && d !== 4 : d !== 1); } };
  mark(3, 3, 4); mark(size - 4, 3, 4); mark(3, size - 4, 4);
  if (v > 1) mark(size - 7, size - 7, 2);
  for (let i = 8; i < size - 8; i++) { put(i, 6, i % 2 === 0); put(6, i, i % 2 === 0); }
  const format = mask => {
    let r = mask; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >> 9) * 0x537);
    const f = ((mask << 10) | r) ^ 0x5412, bit = i => (f >> i) & 1;
    for (let i = 0; i < 6; i++) put(8, i, bit(i));
    put(8, 7, bit(6)); put(8, 8, bit(7)); put(7, 8, bit(8));
    for (let i = 9; i < 15; i++) put(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) put(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) put(8, size - 15 + i, bit(i));
    put(8, size - 8, 1);
  };
  format(0);

  // The text runs up and down in pairs of columns
  const free = [];
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    const up = ((right + 1) & 2) === 0;
    for (let i = 0; i < size; i++) for (const x of [right, right - 1]) { const y = up ? size - 1 - i : i; if (m[y][x] === null) free.push([x, y]); }
  }
  let best = null;
  MASKS.forEach((mask, k) => {
    free.forEach(([x, y], i) => { m[y][x] = (bits[i] || 0) ^ (mask(x, y) === 0 ? 1 : 0); });
    format(k);
    const c = cost(m); if (!best || c < best.c) best = { c, m: m.map(r => [...r]) };
  });

  let d = '';
  best.m.forEach((row, y) => { for (let x = 0; x < size; x++) if (row[x]) { let w = 1; while (row[x + w]) w++; d += `M${x} ${y}h${w}v1h-${w}z`; x += w; } });
  return `<svg class="qr" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
};
