// All drawings are made here. Red parts use the sheet colour, so they vanish under the red sheet.
// The colours come from the style sheet, so the drawings follow the light and the dark version.
const RED = 'var(--red)', INK = 'var(--ink)', PAPER = 'var(--paper)';

// Hanamaru: the flower a Japanese teacher draws on good work. One continuous stroke: spiral, then petals.
export function hanamaruPath() {
  const pts = [];
  const cx = 100, cy = 100, turns = 2.35, steps = 96;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, a = -Math.PI * 0.35 + t * turns * 2 * Math.PI;
    const r = 5 + 41 * Math.pow(t, 0.92) + 1.6 * Math.sin(a * 1.7);
    pts.push([cx + r * Math.cos(a) * 1.03, cy + r * Math.sin(a) * 0.98]);
  }
  let d = `M${pts[0].map(n => n.toFixed(1)).join(' ')}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const n = 7, start = -Math.PI * 0.35 + turns * 2 * Math.PI;
  const wob = [0, 2.4, -1.6, 1.8, -2.2, 1.2, -1, 1.5], out = [0, 3, -3, 2, 4, -2, 1, 0];
  const P = k => { const a = start + (k / n) * 2 * Math.PI, r = 55 + wob[k % 8]; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a]; };
  d += `L${P(0).slice(0, 2).map(v => v.toFixed(1)).join(' ')}`;
  for (let k = 0; k < n; k++) {
    const p0 = P(k), p1 = P(k + 1), R = 101 + out[k % 8];
    const a0 = p0[2] + 0.02, a1 = p1[2] - 0.02;
    d += `C${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)} ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return d;
}
export const hanamaru = (cls = '', w = 7) => `<svg class="hana ${cls}" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="${hanamaruPath()}" fill="none" stroke="${RED}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>`;

export const kaki = `<svg class="pic" viewBox="0 0 312 240" aria-hidden="true" focusable="false">
<path fill="${RED}" d="M122 62c26-9 62-8 84 10 21 17 30 43 27 70-3 31-22 56-52 66-18 6-39 7-59 7s-41-1-59-7c-30-10-49-35-52-66-3-27 6-53 27-70 22-18 58-19 84-10z"/>
<g fill="none" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"><path d="M60 104c-13 22-15 50-3 74"/></g>
<g fill="${INK}">
<path d="M120 74c-6-19-24-33-46-34-17-1-32 5-41 15-3 4-1 9 4 10 6 2 9 6 13 11 12 14 34 18 52 11 8-3 14-7 18-13z"/>
<path d="M124 74c6-19 24-33 46-34 17-1 32 5 41 15 3 4 1 9-4 10-6 2-9 6-13 11-12 14-34 18-52 11-8-3-14-7-18-13z"/>
<path d="M121 73c-18 4-32 17-35 35-2 12 1 23 8 31 3 3 7 2 9-2 2-5 6-7 11-9 14-7 20-21 17-36-2-8-5-14-10-19z"/>
<path d="M123 73c18 4 32 17 35 35 2 12-1 23-8 31-3 3-7 2-9-2-2-5-6-7-11-9-14-7-20-21-17-36 2-8 5-14 10-19z"/>
<path d="M113 72c1-11 0-21-3-31-1-3 1-5 4-6 6-1 11-1 17 0 3 1 4 3 3 6-3 10-4 20-3 31z"/><circle cx="122" cy="74" r="11"/>
</g>
<circle cx="232" cy="168" r="68" fill="${PAPER}"/><circle cx="232" cy="168" r="61" fill="${RED}"/>
<path fill="${PAPER}" d="M232.0 159.3Q221.4 145.0 232.0 129.2Q242.6 145.0 232.0 159.3zM238.4 161.8Q241.3 144.4 260.3 140.6Q256.3 159.0 238.4 161.8zM241.0 168.0Q255.7 157.7 272.0 168.0Q255.7 178.3 241.0 168.0zM238.4 174.2Q256.3 177.0 260.3 195.4Q241.3 191.6 238.4 174.2zM232.0 176.7Q242.6 191.0 232.0 206.8Q221.4 191.0 232.0 176.7zM225.6 174.2Q222.7 191.6 203.7 195.4Q207.7 177.0 225.6 174.2zM223.0 168.0Q208.3 178.3 192.0 168.0Q208.3 157.7 223.0 168.0zM225.6 161.8Q207.7 159.0 203.7 140.6Q222.7 144.4 225.6 161.8z"/><circle cx="232" cy="168" r="4" fill="${PAPER}"/></svg>`;

export const emoji = `<svg class="pic" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
<circle cx="120" cy="124" r="94" fill="${RED}"/>
<path fill="${PAPER}" d="M44 110c5-24 18-41 38-50 4-2 6 2 3 5-15 13-24 28-28 48-2 8-14 6-13-3z"/>
<g fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"><path d="M88 94v20M152 94v20M74 146c10 26 28 38 46 38s36-12 46-38"/></g></svg>`;

export const sushi = `<svg class="pic" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
<path fill="${PAPER}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M46 118c-6 30 6 56 40 59 50 5 100 5 150 0 34-3 46-29 40-59z"/>
<g fill="${INK}"><ellipse cx="78" cy="146" rx="9" ry="4.5" transform="rotate(-18 78 146)"/><ellipse cx="112" cy="160" rx="9" ry="4.5" transform="rotate(12 112 160)"/><ellipse cx="212" cy="158" rx="9" ry="4.5" transform="rotate(-10 212 158)"/><ellipse cx="246" cy="142" rx="9" ry="4.5" transform="rotate(20 246 142)"/></g>
<path fill="${RED}" d="M22 116C28 62 84 24 162 24s132 36 138 88c1 12-8 18-20 16-78-14-158-14-238 2-12 2-22-4-20-14z"/>
<g fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"><path d="M84 48c-8 18-14 40-16 62M124 36c-6 20-10 44-12 68M204 36c6 20 10 44 12 68M244 50c8 18 14 38 16 58"/></g>
<path fill="${INK}" d="M142 22c14-2 28-2 42 0 5 52 6 105 2 160-16 1-32 1-48 0-4-55-2-108 4-160z"/></svg>`;

export const pics = { kaki, emoji, sushi };
export const arrows = `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M17 13 6 24l11 11M31 13l11 11-11 11M7 24h34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="square"/></svg>`;

export const icons = {
  chat: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4.5h16v11.4H10.6L6 20v-4.1H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 4.2 5.6 4.2 9s-1.2 6.4-4.2 9c-3-2.6-4.2-5.6-4.2-9S9 5.6 12 3z"/></g></svg>`,
  moon: `<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.2A8.6 8.6 0 0 1 9.8 4 8.6 8.6 0 1 0 20 14.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  sun: `<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3M4.8 4.8l2.1 2.1M17.1 17.1l2.1 2.1M19.2 4.8l-2.1 2.1M6.9 17.1l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.2 8.6a4.8 4.8 0 0 1 0 6.8M18.8 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
};
