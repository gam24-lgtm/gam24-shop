/* 솜인형 도트. 인형 하나 = 아래 DOLLS 표의 한 줄. 34x40 격자에 코드로 찍는다. */
const W = 34, H = 40;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const dk = (c, t = .28) => mix(c, '#1a0f24', t), lt = (c, t = .28) => mix(c, '#fff6e6', t);

function pad(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill(null));
  const p = {
    g, w, h,
    px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = c; },
    rect(x, y, a, b, c) { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) p.px(x + i, y + j, c); },
    ell(cx, cy, rx, ry, c, test) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && (!test || test(x, y))) p.px(x, y, c); },
    line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) p.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); },
    outline(c) { const o = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!g[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b]?.[x + a])) o.push([x, y]); o.forEach(([x, y]) => g[y][x] = c); },
    canvas() { const k = document.createElement('canvas'); k.width = w; k.height = h; const q = k.getContext('2d'); g.forEach((r, y) => r.forEach((c, x) => { if (c) { q.fillStyle = c; q.fillRect(x, y, 1, 1); } })); return k; }
  };
  return p;
}

/* hair: back(뒤쪽 길이) long|wave|bob|none, bang(앞머리) up|part|full|messy|cover|curtain|buzz|slick, extra: bun, tail, spike ... */
const DOLLS = {
  yuu:     { n: '카미시로 유우', skin: '#f3dcd6', hair: '#2a2433', eye: '#c9384a', bang: 'cover', back: 'shag', top: '#25222c', in: '#e9e6ea', leg: '#1d1a24' },
  akira:   { n: '카미시로 아키라', skin: '#f6e3dc', hair: '#cfcad8', eye: '#8f88a6', bang: 'messy', back: 'shag', top: '#8d8794', in: '#f4f1f3', leg: '#35323d', smile: 1 },
  jh18:    { n: '정재혁', skin: '#c98a5c', hair: '#ecc75e', eye: '#241a1c', bang: 'slick', back: 'none', extra: ['bun'], top: '#f1eee6', in: '#2a2a33', leg: '#e8e4da', lid: 1 },
  sh18:    { n: '임시현', skin: '#f3d3bd', hair: '#262a3e', eye: '#c98a35', bang: 'part', back: 'none', extra: ['glass'], top: '#2c3a63', in: '#f2efe9', leg: '#6b7080' },
  sw18:    { n: '임시우', skin: '#f8e4da', hair: '#2b2436', eye: '#7a45c9', bang: 'full', back: 'bob', top: '#2c3a63', in: '#f2efe9', leg: '#6b7080', lid: 1 },
  yj18:    { n: '한예지', skin: '#fae0d0', hair: '#d9a88e', eye: '#a5502f', bang: 'curtain', back: 'wave', top: '#2c3a63', in: '#f2efe9', leg: '#5b3038', smile: 1 },
  jh27:    { n: '정재혁', skin: '#c98a5c', hair: '#ddb552', eye: '#241a1c', bang: 'slick', back: 'none', extra: ['bun'], top: '#d9d0bd', in: '#5a5f55', leg: '#4a4038', lid: 1 },
  sh27:    { n: '임시현', skin: '#f3d3bd', hair: '#262a3e', eye: '#c98a35', bang: 'part', back: 'shag', extra: ['glass'], top: '#c9994a', in: '#f2efe9', leg: '#2a2c38' },
  sw27:    { n: '임시우', skin: '#f8e4da', hair: '#2b2436', eye: '#7a45c9', bang: 'full', back: 'bob', top: '#9da0a8', in: '#f2efe9', leg: '#3b6f78', lid: 1 },
  yj27:    { n: '한예지', skin: '#fae0d0', hair: '#e6c199', eye: '#a5502f', bang: 'curtain', back: 'wave', top: '#5d3a2c', in: '#f0dfca', leg: '#3a251f', smile: 1 },
  taeyoon: { n: '강태윤', skin: '#efc9ae', hair: '#23263a', eye: '#2a2330', bang: 'slick', back: 'none', extra: ['glass', 'brow'], top: '#262c44', in: '#f2efe9', leg: '#1f2436' },
  doyoon:  { n: '최도윤', skin: '#b87547', hair: '#33211c', eye: '#8a4a1e', bang: 'buzz', back: 'none', extra: ['brow'], top: '#d8873b', in: '#f3e06c', leg: '#c47430', smile: 1, vest: 1 },
  jaeha:   { n: '윤재하', skin: '#f6e0da', hair: '#b7a1dc', eye: '#7d6aa8', bang: 'messy', back: 'none', extra: ['tail'], top: '#6c4a96', in: '#2a2436', leg: '#25222e', stripe: 1, shut: 1 },
  ian:     { n: '서이안', skin: '#f6e3da', hair: '#6f7580', eye: '#3f8f88', bang: 'messy', back: 'none', top: '#f1f1ee', in: '#33406a', leg: '#2a2d38', lid: 1 },
  woojin:  { n: '백우진', skin: '#f8e8e2', hair: '#c4cfe6', eye: '#c94a5a', bang: 'messy', back: 'long', top: '#a9c0dd', in: '#f4f4f1', leg: '#8aa3c4', smile: 1, shut: 1 },
  kyou:    { n: '쿄우', skin: '#cf9468', hair: '#25222f', eye: '#2a1c22', bang: 'part', back: 'none', extra: ['topknot', 'brow'], top: '#f3efe8', in: '#8d2438', leg: '#22202a' },
  taomi:   { n: '타오미', skin: '#fbece4', hair: '#f1eee9', eye: '#2b2a33', bang: 'full', back: 'shag', extra: ['panda', 'straw', 'scarf'], top: '#5c6b62', in: '#c9d0c8', leg: '#2c2b33', lid: 1 },
  kyosuke: { n: '오니즈카 쿄스케', skin: '#c98d63', hair: '#8e2b32', eye: '#3a1c1c', bang: 'buzz', back: 'none', extra: ['burn'], top: '#33302f', in: '#a9cf9b', leg: '#2a2728', smile: 1, shut: 1 },
  shizuma: { n: '오니즈카 시즈마', skin: '#c08259', hair: '#8c2a3d', eye: '#2fa79a', bang: 'messy', back: 'none', extra: ['braid'], top: '#a9cf9b', in: '#c08259', leg: '#33302f' },
  cipher:  { n: '사이퍼', shade: '#35d0b8', bang: 'slick', back: 'none', top: '#23272e' },
  ember:   { n: '엠버', shade: '#ff9a2e', bang: 'none', back: 'none', extra: ['lowtail'], top: '#2b2624' },
  vesper:  { n: '베스퍼', shade: '#ff4fb0', bang: 'full', back: 'bob', top: '#221c26', leg: '#c22a7c' },
  saint:   { n: '세인트', shade: '#f0e04a', bang: 'none', back: 'none', extra: ['hightail'], top: '#22232b' },
  raze:    { n: '레이즈', shade: '#ff3b3b', bang: 'none', back: 'spiky', top: '#2a2022' },
  vex:     { n: '벡스', shade: '#7a5cff', bang: 'none', back: 'flip', top: '#241f33' },
  hex:     { n: '헥스', shade: '#d8f03a', bang: 'none', back: 'flip', top: '#24271f' },
  moss:    { n: '모스', shade: '#4fc98a', bang: 'none', back: 'curl', top: '#1f2b2c' },
  rift:    { n: '리프트', shade: '#3aa8f0', bang: 'none', back: 'curl', top: '#22242c' },
  ghost:   { n: '고스트', shade: '#e8e8f0', bang: 'none', back: 'none', extra: ['hood'], top: '#33303c' },
  woobin:  { n: '반우빈', skin: '#f5dccd', hair: '#262532', eye: '#2b2430', bang: 'diag', back: 'shag', extra: ['scarf'], top: '#2c3a63', in: '#f2efe9', leg: '#777c88', smile: 1 },
  jingwang:{ n: '진광대왕', skin: '#e9e4dc', hair: '#aab4c2', eye: '#1c1820', bang: 'blade', back: 'none', extra: ['rays', 'inkeye'], top: '#f0ece6', in: '#a8283a', leg: '#ddd6cc' },
  songje:  { n: '송제대왕', skin: '#7fb0d8', hair: '#e6eff8', eye: '#a8ecff', bang: 'messy', back: 'long', extra: ['ice'], top: '#f2f5f8', in: '#7fb0d8', leg: '#d3e0ec' },
  yeomra:  { n: '염라대왕', skin: '#f4f1ec', hair: '#1f1a22', eye: '#1c1820', bang: 'mask', back: 'long', extra: ['crown'], top: '#25202a', in: '#b8262f', leg: '#25202a', hem: '#d9a93c' },
  chogang: { n: '초강대왕', skin: '#f3f1f5', hair: '#1d1c33', eye: '#0b0a10', bang: 'slick', back: 'long', extra: ['inktear', 'inkhand'], top: '#eceaf0', in: '#1d1c26', leg: '#d9d6e2', smile: 1 },
  ogwan:   { n: '오관대왕', skin: '#8db59a', hair: '#a3a19d', eye: '#17131a', bang: 'messy', back: 'shag', extra: ['branch', 'flower', 'grin'], top: '#57555c', in: '#8db59a', leg: '#3a383f' },
  byeonseong: { n: '변성대왕', skin: '#c6c9d1', hair: '#20332f', eye: '#e0422e', bang: 'buzz', back: 'none', extra: ['sword', 'veil', 'snake'], top: '#25242b', leg: '#1d1c22', lid: 1 },
  taesan:  { n: '태산대왕', skin: '#efbf9a', hair: '#5c3a2b', eye: '#e8ae2c', bang: 'slick', back: 'none', extra: ['quiff', 'coin'], top: '#2b2c33', in: '#d9a93c', leg: '#24252b', smile: 1 },
  pyeongdeung: { n: '평등대왕', skin: '#343a4b', hair: '#1c1f2a', eye: '#f4f7ff', bang: 'slick', back: 'none', extra: ['nails', 'blank'], top: '#3c404c', in: '#23252e', leg: '#1e2028', hem: '#c9a55c' },
  dosi:    { n: '도시대왕', skin: '#cdbdf0', hair: '#c9c6d6', eye: '#8d6fce', bang: 'curtain', back: 'long', extra: ['petals', 'holes'], top: '#b9a5e2', in: '#4a5fb8', leg: '#9a86c9', shut: 1 },
  odo:     { n: '오도전륜대왕', skin: '#0c0a12', bang: 'none', back: 'none', extra: ['wheel', 'star'], top: '#1f2f9c', leg: '#17236f', hair: '#0c0a12', dark: 1 },
  muyeon:  { n: '무연', jelly: 1 }
};

/* 색: 개미의 새까만 몸과 쨍한 포도에 맞춰, 어두운 색은 같은 검정으로, 나머지는 더 진하게 */
const INK = '#0b090e', vivid = (c, k = 1.35) => { const [r, g, b] = hex(c), l = r * .3 + g * .59 + b * .11; if (l < 46 && Math.max(r, g, b) - Math.min(r, g, b) < 34) return INK; return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(l + (v - l) * k))).toString(16).padStart(2, '0')).join(''); };
function doll(id, rim) {
  const dk = c => c, lt = c => c; /* 명암 없이 한 색으로 */
  const d = { ...DOLLS[id] }, p = pad(W, H), cx = 16.5, cy = 17, ex = d.extra || [], has = k => ex.includes(k);
  for (const k of ['hair', 'top', 'in', 'leg']) if (d[k]) d[k] = vivid(d[k]); if (d.skin && !d.dark) d.skin = vivid(d.skin, 1.12);
  if (d.jelly) {
    for (const [x, l] of [[8, 13], [11, 17], [22, 17], [25, 12]]) for (let i = 0; i < l; i++) p.px(x + Math.round(Math.sin(i * .8 + x)), 20 + i, i % 3 ? '#a99cf0' : '#d8d0ff');
    p.ell(cx, 32, 7, 6, '#cfd3f4'); p.rect(15, 26, 4, 12, '#eceaff'); p.ell(11, 36, 3, 2.4, '#b9b8ea'); p.ell(22, 36, 3, 2.4, '#b9b8ea');
    p.ell(cx, 16, 13, 12, '#6f78dc', (x, y) => y < 21); p.ell(cx, 15, 11, 10, '#8f98ee', (x, y) => y < 20); p.ell(13, 11, 6, 4, '#bcc4ff');
    for (let x = 4; x < 30; x++) p.rect(x, 21 + (x >> 1) % 2, 1, 2, x % 3 ? '#d9b8f0' : '#f4dcff');
    for (const [x, y] of [[14, 15], [17, 13], [20, 15], [16, 17], [19, 18], [13, 18], [22, 17]]) { p.rect(x, y, 2, 2, '#fff8dc'); p.px(x + 1, y + 1, '#e4cf9a'); }
    if (rim) p.outline(rim); return p.canvas();
  }
  const sh = d.shade, skin = sh ? INK : d.skin, hair = sh ? INK : d.hair, hd = dk(hair, .35), hl = lt(hair, sh ? .12 : .3), top = d.top, leg = d.leg || dk(top, .3), out = '#150d1c';
  /* 뒤쪽 머리와 장식 */
  if (has('rays')) for (let a = -8; a <= 8; a++) { const t = a * .21; p.line(16.5, 15, 16.5 + Math.sin(t) * 17, 15 - Math.cos(t) * 15, a % 2 ? '#e6ecf3' : '#8b97a8', 1); }
  if (has('nails')) for (let a = -5; a <= 5; a++) { const t = a * .24; p.line(16.5, 14, 16.5 + Math.sin(t) * 15.5, 14 - Math.cos(t) * 14, '#8f97ab', 1); }
  if (has('wheel')) { p.ell(cx, 15, 16.5, 15, '#8a6420'); p.ell(cx, 15, 15.5, 14, '#e2b04a'); for (let a = 0; a < 16; a++) { const t = a * Math.PI / 8; p.line(cx + Math.cos(t) * 11, 15 + Math.sin(t) * 10, cx + Math.cos(t) * 15, 15 + Math.sin(t) * 13.5, '#8a6420'); } for (let a = 0; a < 16; a++) { const t = (a + .5) * Math.PI / 8; p.px(cx + Math.cos(t) * 13.6, 15 + Math.sin(t) * 12.2, '#2a1a10'); } }
  if (has('branch')) { for (const [a, b, c2, e] of [[8, 28, 1, 18], [4, 23, 0, 24], [25, 28, 32, 17], [29, 23, 33, 24]]) p.line(a, b, c2, e, '#4a332e', 1); for (const [x, y] of [[1, 17], [0, 24], [3, 21], [31, 17], [32, 24], [30, 21]]) p.rect(x, y, 2, 2, '#e0312e'); }
  if (has('sword')) { p.line(24, 27, 31, 12, '#aeb6c4', 3); p.line(25, 27, 32, 13, '#e3e8f0', 1); p.line(22, 30, 25, 25, '#8a5a34', 2); }
  if (has('petals')) for (const [x, y] of [[1, 12], [3, 7], [30, 9], [32, 16], [1, 34], [32, 33]]) p.rect(x, y, 2, 1, '#f08ad0');
  if (has('ice')) { p.line(6, 27, 1, 18, '#a9d8f4', 2); p.line(27, 27, 31, 18, '#a9d8f4', 2); p.line(6, 30, 2, 27, '#d6f0ff', 2); p.line(27, 30, 31, 27, '#d6f0ff', 2); }
  if (has('hightail')) { p.ell(27, 8, 3, 3, hair); for (let i = 0; i < 24; i++) p.rect(27 + Math.round(Math.sin(i / 7) * 2), 8 + i, i > 19 ? 2 : 4, 1, hair); }
  if (d.back === 'long') { p.ell(cx, 19, 14, 13, hd); p.rect(3, 20, 6, 14, hd); p.rect(25, 20, 6, 14, hd); p.line(4, 21, 4, 32, hair, 2); p.line(28, 21, 28, 32, hair, 2); }
  if (d.back === 'wave') for (let i = 0; i < 17; i++) { const s = Math.round(Math.sin(i * .9) * 1.3); p.rect(2 + s, 15 + i, 7, 1, i % 4 === 1 ? hl : hair); p.rect(25 - s, 15 + i, 7, 1, i % 4 === 1 ? hl : hair); p.px(8 + s, 15 + i, hd); p.px(25 - s, 15 + i, hd); }
  if (d.back === 'bob') { p.ell(cx, 18, 13, 12, hd); p.rect(4, 18, 5, 10, hair); p.rect(25, 18, 5, 10, hair); p.rect(4, 27, 5, 1, hd); p.rect(25, 27, 5, 1, hd); }
  if (d.back === 'shag') { p.ell(cx, 18, 12.6, 11, hd); for (const [x, y] of [[4, 22], [6, 25], [28, 22], [26, 25]]) p.rect(x, y, 2, 4, hair); }
  if (d.back === 'spiky') { for (let a = 0; a < 13; a++) { const t = Math.PI * (.95 + a / 11); p.line(cx + Math.cos(t) * 9, cy + Math.sin(t) * 9, cx + Math.cos(t) * 14.5, cy + Math.sin(t) * 14, hair, 2); } }
  if (d.back === 'flip') { p.ell(cx, 18, 12.6, 11, hair); p.line(6, 23, 1, 27, hair, 3); p.line(26, 23, 30, 27, hair, 3); p.line(7, 25, 4, 30, hd, 2); p.line(26, 25, 28, 30, hd, 2); }
  if (d.back === 'curl') for (let a = 0; a < 15; a++) { const t = Math.PI * (.88 + a / 11.3); p.ell(cx + Math.cos(t) * 11, cy + Math.sin(t) * 10.5, 2.6, 2.6, a % 2 ? hair : lt(hair, .1)); }
  if (has('lowtail')) { p.ell(27, 27, 3, 2.4, hair); p.line(28, 28, 30, 33, hair, 2); }
  if (has('tail')) { p.ell(28, 21, 3, 2.5, hair); p.line(29, 22, 30, 27, hair, 2); p.px(28, 20, hl); }
  if (has('bun')) { p.ell(28, 12, 3.4, 3.2, hair); p.ell(27.6, 11.4, 1.6, 1.2, hl); p.line(29, 15, 30, 17, hd); }
  if (has('topknot')) { p.ell(cx, 5, 3, 2.5, hair); for (const [x, y] of [[10, 1], [13, 0], [17, 0], [21, 0], [24, 2]]) p.line(cx, 5, x, y, hair, 2); }
  if (has('braid')) for (let i = 0; i < 5; i++) { p.ell(26 + i * .5, 26 + i * 2.6, 2, 1.7, i % 2 ? hair : hl); }
  if (has('hood')) { p.ell(cx, 17, 15, 15, top); p.ell(cx, 18, 12.5, 12, INK); }
  /* 몸통, 팔, 다리 */
  { const arm = d.top, hand = sh ? INK : skin; p.line(12, 29, 8, 32, arm, 2); p.line(8, 32, 7, 35, arm, 2); p.line(20, 29, 24, 32, arm, 2); p.line(24, 32, 25, 35, arm, 2); p.rect(7, 35, 2, 2, hand); p.rect(25, 35, 2, 2, hand); }
  p.line(13, 34, 12, 39, leg, 2); p.line(19, 34, 20, 39, leg, 2); p.rect(11, 39, 3, 1, leg); p.rect(20, 39, 3, 1, leg);
  p.ell(cx, 31, 5.6, 5, top);
  if (d.in) p.rect(15, 27, 4, 7, d.in);
  if (d.hem) { p.line(14, 28, 14, 34, d.hem); p.line(19, 28, 19, 34, d.hem); }
  if (d.stripe) for (let y = 29; y < 36; y += 2) p.rect(12, y, 10, 1, d.in);
  if (d.vest) { p.rect(12, 30, 10, 2, d.in); p.rect(12, 33, 10, 1, '#cfe3e0'); }
  if (sh) { p.line(14, 28, 14, 34, sh); p.line(19, 28, 19, 34, sh); }
  /* 머리 */
  p.ell(cx, cy, 12, 11, dk(skin, .14)); p.ell(cx - .6, cy - .8, 11.2, 10, skin);
  if (!sh) { p.rect(4, 18, 1, 3, dk(skin, .2)); p.rect(29, 18, 1, 3, dk(skin, .2)); }
  /* 얼굴 */
  if (d.dark) { p.rect(11, 19, 4, 1, '#e2b04a'); p.rect(19, 19, 4, 1, '#e2b04a'); p.line(9, 10, 13, 7, '#2b2740'); }
  else if (has('blank')) { for (const x of [10, 20]) { p.rect(x, 18, 4, 3, d.eye); p.px(x + (x < 15 ? 0 : 3), 18, skin); } p.line(9, 14, 12, 10, '#6d7690'); p.rect(15, 24, 4, 1, '#12141c'); p.px(14, 23, '#12141c'); p.px(19, 23, '#12141c'); p.rect(16, 12, 1, 14, '#454c60'); }
  else if (has('inktear')) { for (const x of [10, 20]) { p.rect(x, 17, 4, 4, d.eye); p.rect(x + 1, 16, 2, 1, d.eye); p.rect(x, 21, 1, 4, d.eye); p.rect(x + 2, 21, 1, 6, d.eye); } }
  else if (has('flower')) { p.rect(19, 16, 5, 6, '#fffaf0'); p.rect(21, 18, 2, 2, d.eye); p.rect(19, 15, 5, 1, '#3a4a40'); }
  else if (sh) { const m = [[10, 21], [11, 22], [12, 23], [13, 24], [14, 24], [15, 24], [16, 24], [17, 24], [18, 24], [19, 24], [20, 23], [21, 22], [22, 21]]; m.forEach(([x, y]) => { p.rect(x, y, 1, id === 'raze' ? 3 : 2, sh); }); }
  else if (d.bang === 'mask') { for (const s of [-1, 1]) { p.line(cx + s * 7, 17, cx + s * 5, 15.4, d.eye); p.line(cx + s * 5, 15.4, cx + s * 3, 17, d.eye); } p.line(12, 22, 14, 24, d.eye); p.line(14, 24, 19, 24, d.eye); p.line(19, 24, 21, 22, d.eye); p.rect(16, 11, 2, 2, '#b8262f'); p.ell(9, 21, 1.4, 1, '#e8b8b4'); p.ell(24, 21, 1.4, 1, '#e8b8b4'); }
  else if (has('inkeye')) { p.line(10, 19, 16, 16, d.eye); p.line(16, 16, 23, 19, d.eye); p.line(10, 19, 16, 22, d.eye); p.line(16, 22, 23, 19, d.eye); p.ell(16.5, 19, 1.8, 1.8, d.eye); for (const y of [13, 24]) p.line(7, y + 1, 26, y, dk(skin, .22)); }
  else for (const s of [0, 1]) {
    const x = s ? 20 : 10;
    if (d.shut) { p.line(x, 19, x + 1, 18, '#2a1a22'); p.rect(x + 1, 18, 2, 1, '#2a1a22'); p.px(x + 3, 19, '#2a1a22'); }
    else {
      const n = [...id].reduce((a, c) => a + c.charCodeAt(0), 0), [px, py] = [[-1, -1], [1, 0], [0, 1], [-1, 1], [1, -1], [0, -1]][(n + s * (n % 2 ? 2 : 3)) % 6], ex2 = x + 1.5, pc = mix(d.eye, INK, .35);
      p.ell(ex2, 19, 4.4, 4.6, INK); p.ell(ex2, 19, 3.4, 3.6, '#fffdf6'); p.rect(Math.round(ex2 - 1 + px), 18 + py, 3, 3, pc); if (d.lid) { p.rect(x - 2, 14, 8, 4, skin); p.rect(x - 2, 17, 8, 1, INK); }
    }
    p.rect(s ? 25 : 7, 24, 2, 1, mix(skin, '#ff4f78', .5));
    if (has('brow')) p.line(s ? 20 : 9, s ? 15 : 13, s ? 24 : 13, s ? 13 : 15, dk(hair, .2), 1);
  }
  if (!sh && !d.dark && d.bang !== 'mask' && !has('inkeye') && !has('blank') && !has('grin') && !has('veil')) { if (d.smile) { p.px(14, 23, '#7a2d38'); p.rect(15, 24, 4, 1, '#7a2d38'); p.px(19, 23, '#7a2d38'); } else p.rect(15, 24, 4, 1, '#7a2d38'); }
  if (has('grin')) { p.rect(12, 23, 10, 2, '#fff6e6'); for (let x = 12; x < 22; x += 2) p.px(x, 24, '#3a1a20'); p.px(11, 22, '#3a1a20'); p.px(22, 22, '#3a1a20'); p.rect(12, 25, 10, 1, '#3a1a20'); }
  if (has('veil')) { p.ell(cx, 24, 9.5, 4.6, '#26252d', (x, y) => y > 21); p.rect(6, 21, 22, 1, '#26252d'); p.line(11, 24, 20, 25, '#3b3944'); }
  if (has('burn')) { p.ell(10.5, 15, 3.6, 4, '#a8574a'); p.px(9, 13, '#8c3d38'); p.px(12, 16, '#8c3d38'); p.line(9, 18, 12, 18, '#5c2526'); }
  if (has('glass')) { for (const x of [9, 19]) { p.rect(x, 22, 6, 1, '#8a8f9c'); p.px(x, 21, '#8a8f9c'); p.px(x + 5, 21, '#8a8f9c'); } p.rect(15, 20, 4, 1, '#8a8f9c'); }
  /* 앞머리: 열마다 길이를 정한다 */
  const cap = (fn, c = hair) => { for (let x = 4; x <= 29; x++) { const u = (x - cx) / 12.5; if (Math.abs(u) > 1) continue; const y0 = Math.round(cy - 1 - Math.sqrt(1 - u * u) * 11.5), y1 = fn(x); for (let y = y0; y < y1; y++) p.px(x, y, y === y1 - 1 ? hd : (y - y0 > 1 && y - y0 < 4 && x > 8 && x < 20 ? hl : c)); } };
  const side = Math.abs, B = {
    slick: x => 11 - (side(x - cx) < 5 ? 1 : 0) + (side(x - cx) > 9 ? 6 : 0),
    buzz: x => 11 + (side(x - cx) > 9 ? 4 : 0) + (x % 2 ? 0 : 0),
    part: x => x < 15 ? 12 + (15 - x) * .8 : x < 18 ? 9 : 11 + (x - 18) * .8,
    full: x => 15 + (x % 4 === 0 ? 1 : 0) + (side(x - cx) > 9 ? 7 : 0),
    messy: x => 14 + [0, 3, 1, 4, 2][(x + 1) % 5] - (x % 7 === 0 ? 2 : 0) + (side(x - cx) > 9 ? 5 : 0),
    diag: x => 11 + (x < 24 ? (24 - x) * .42 : (x - 24)) + (x % 3 ? 0 : 1) + (side(x - cx) > 10 ? 4 : 0),
    cover: x => (x > 14 ? 24 - side(x - 21) * .5 : 14 + (x % 3)) + (side(x - cx) > 10 ? 2 : 0),
    curtain: x => 9 + Math.pow(side(x - cx), 1.25) * .8,
    blade: x => 10 + (x % 4) * 2 + (side(x - cx) > 9 ? 7 : 0),
    mask: x => 8 + (side(x - cx) > 10 ? 10 : 0)
  };
  if (B[d.bang] && !(sh && d.bang === 'slick')) cap(B[d.bang]); else if (sh && d.bang === 'slick') cap(x => 10, INK);
  if (has('flower')) { for (const [x, y] of [[8, 16], [13, 16], [10, 14], [8, 20], [13, 20]]) p.ell(x, y, 2.6, 2.6, '#e0312e'); p.ell(10.5, 17.5, 1.6, 1.6, '#2a1218'); p.px(9, 14, '#ff7a68'); }
  if (has('quiff')) { p.ell(14, 6, 6, 3, hair); p.line(10, 6, 16, 4, hl); }
  if (has('snake')) { for (let i = 0; i < 12; i++) p.rect(6 + Math.round(Math.sin(i * .9) * 2), 25 + i, 2, 1, i % 3 ? '#5fb83a' : '#9be060'); p.rect(4, 23, 4, 2, '#5fb83a'); p.px(4, 23, '#e0312e'); p.rect(12, 33, 10, 2, '#e0303f'); }
  if (has('coin')) { p.ell(27, 30, 2.6, 2.6, '#f0c04a'); p.rect(26, 29, 2, 2, '#8a6420'); }
  if (has('inkhand')) { p.ell(8, 35, 2, 1.8, '#0b0a10'); p.ell(25, 35, 2, 1.8, '#0b0a10'); }
  if (has('holes')) for (const [x, y] of [[13, 29], [13, 32], [19, 28], [19, 31]]) p.rect(x, y, 2, 2, INK);
  if (has('star')) { p.rect(16, 28, 1, 7, '#ffe9a0'); p.rect(13, 31, 7, 1, '#ffe9a0'); p.px(16, 31, '#ffffff'); p.line(21, 27, 12, 36, '#0c0a12', 1); }
  if (d.bang === 'messy' || d.bang === 'cover') { p.line(17, 5, 21, 3, hair, 2); }
  if (id === 'woojin') p.line(27, 18, 28, 26, '#8d9cc4');
  /* 위에 얹는 것 */
  if (has('ice')) { p.line(7, 9, 4, 3, '#d6f0ff', 2); p.line(25, 9, 28, 3, '#d6f0ff', 2); }
  if (has('panda')) { p.ell(7, 7, 3.6, 3.6, '#26232c'); p.ell(26, 7, 3.6, 3.6, '#26232c'); }
  if (has('straw')) { p.ell(cx, 11, 15.5, 3.6, '#c99a4a'); p.ell(cx, 10, 15, 3, '#e6c074'); for (let i = 0; i < 8; i++) p.rect(16 - i * 1.4, 2 + i, 2 + i * 2.8, 1, i % 2 ? '#e6c074' : '#d4a956'); p.ell(8, 6.6, 2.6, 2.4, '#26232c'); p.ell(25, 6.6, 2.6, 2.4, '#26232c'); for (let x = 3; x < 31; x += 3) p.px(x, 11, '#a87c35'); }
  if (has('scarf')) { p.rect(9, 27, 16, 3, '#c8323f'); p.rect(9, 29, 16, 1, '#8f2130'); p.rect(21, 29, 3, 6, '#c8323f'); p.rect(21, 35, 3, 1, '#f0a0a0'); }
  if (has('crown')) { p.ell(cx, 4, 3, 2.6, '#1f1a22'); p.rect(13, 5, 8, 2, '#d9a93c'); p.rect(9, 4, 16, 1, '#f4d477'); }
  if (has('hood')) { for (let x = 4; x < 30; x++) { const u = (x - cx) / 14.5, y = Math.round(17 - Math.sqrt(Math.max(0, 1 - u * u)) * 14); p.rect(x, y, 1, 3, x < 17 ? lt(top, .16) : top); } p.rect(8, 27, 18, 3, lt(top, .1)); }
  if (id === 'taomi') { p.ell(10, 32, 2.6, 2.6, '#f7f4ef'); p.px(8, 30, '#222'); p.px(12, 30, '#222'); p.px(9, 32, '#222'); p.px(11, 32, '#222'); }
  if (rim) p.outline(rim); return p.canvas();
}

/* 손님: 하얀 천을 뒤집어쓴 유령. dir 0 앞 1 뒤 2 옆 */
function visitor(dir, f) {
  const p = pad(26, 34), c = '#ece6da', s = '#b9b0ac', b = f === 1 ? 1 : 0;
  p.rect(8 + (f === 1 ? 0 : 1), 30 - (f === 1 ? 1 : 0), 4, 3, '#3a2a33'); p.rect(14, 30 - (f === 2 ? 1 : 0), 4, 3, '#3a2a33');
  p.ell(13, 11 + b, 8, 8.5, c); p.rect(5, 11 + b, 17, 13, c); for (let y = 22; y < 31; y++) p.rect(5 - ((y - 21) >> 2), y, 17 + ((y - 21) >> 2) * 2, 1, c);
  for (let x = 3; x < 24; x++) if ((x + f) % 4 < 2) p.px(x, 30, null);
  p.rect(18, 12 + b, 3, 17, s); p.rect(20, 14 + b, 2, 15, s); p.line(9, 21, 8, 28, s); p.line(14, 23, 15, 29, s); p.rect(8, 5 + b, 5, 1, '#ffffff');
  if (dir === 0) { p.ell(9.5, 12 + b, 1.8, 2.4, '#1a0f1c'); p.ell(16.5, 12 + b, 1.8, 2.4, '#1a0f1c'); p.px(9, 11 + b, '#ff8aa0'); p.px(16, 11 + b, '#ff8aa0'); }
  if (dir === 2) { p.ell(17.5, 12 + b, 1.8, 2.4, '#1a0f1c'); p.ell(11.8, 12 + b, 1.2, 2.2, '#1a0f1c'); }
  if (dir !== 1) { p.rect(21, 20, 4, 1, '#6b4a2a'); p.rect(21, 21, 4, 5, '#ffcf6b'); p.rect(22, 22, 2, 3, '#fff6c8'); p.rect(21, 26, 4, 1, '#6b4a2a'); }
  p.outline('#150d1c'); return p.canvas();
}

/* 갬24 프로필 개미. 원본 그림을 그대로 격자로 옮긴 것 */
const ANT = `...........................................gg.....................
....................................ggg....ggg....................
....................................ggggg..gggg...g...............
....................................ggggg..ggggggggg..............
....................................gggggggggggggggg..............
...............................gggg.gggggggggggggggg..............
.............................ggggggggggggggggggggggg..............
............................ggggggggggggggggggggggg...............
..............................gggggggggggggggggggg................
................................gggggggggggggggggg...ppppppp......
................................ggggggggggggggggg....pppppppp.....
................................gggggggggggggggpp...pppppppppp....
....................................gggggggggppppp..pppppppppp....
.....................................ggggggpppppppp.pppppppppp....
..........................................pppppppppppppppppppp....
..........................................pppppppppppppppppppp....
...................................ppppp..ppppppppppp..ppppp......
.................................pppppppp.pppppppppp...ppp........
................................pppppppppppppppppppp..pppppp......
...............................ppppppppppppppppppppp.ppppppp......
................kkkkk..........ppppppppppppppppppp..ppppppppp.....
..............kkkkkkk.........ppppppppppppp..ppppp..pppppppppp....
.......kk.....kkkkkkkk........ppppppppppppp...ppp...pppppppppp....
.....kkkkkk....kk..kkk........ppppppppppppp..pppppp.pppppppppp....
...kkkkkkkkk.......kkk........pppppppppppppppppppppppppppppppp....
...kkkk..kkk........kk........pppppppppppppppppppppppppppppppp....
...kkkk...kk........kkk.......ppppppppppppppppppppppp.ppppppp.....
..kkkk....kkk........kk.......ppppppppppppppppppppppp..ppppp......
.kkk.......kkk.......kk........pppppppppp..pppppppppp.pppp........
kkk.........kkk.......k.........pppppppp...pppppppppppppppp.......
kk...........kkk...kkkkkkk........pppp.....ppppppppppppppppp......
.............kkk...kkkkkkkk................pppppppppppppppppp.....
..............kkkkkkkkkkkkkkk................ppppp.pppppppppp.....
...............kkkkkkkkkkkkkkk...kkkkkk........pp..pppppppppp.....
..............kkkkkkkkkkkkkkk...kkkkkkkkk..........pppppppppp.....
.............kkkkkkkkkkkkkkkk..kkkkkkkkkk..........ppppppppp......
............kwwwwkkkkkkkkkkkkkkkkkkkkkkkk..........pppppppp.......
...........kkwwwwwkkkwwwkkkkkkkkkkkkkkkkk....kkkkkkkkppppp........
...........kkkwwwwkkwwwwwkkkkkkkkkkkkkkkkk.kkkkkkkkkkkpppk........
..........kwwwwwwwkwwwwwwkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.......
..........kwwwwwwwkwwwwwwkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.....
..........kwwwwwwkkwwwwwwkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.....
..........kkwwwwwkkwwwwkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk....
.........kkkkwwwkkkwwwwkkkkk..kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk...
.........kkkkkkkkkkkwwwwkkkk...kkkkkkkkk.kkkkkkkkkkkkkkkkkkkkkk...
.........kkkkkkkkkkkkkkkkkkk...kkkkkkkkk..kkkkkkkkkkkkkkkkkkkkk...
.........kkkkkkkkkkkkkkkkkk......kkkkkkk..kkkkkkkkkkkkkkkkkkkkk...
..........kkkkkkkkkkkkkkkk........kk.......kkkkkkkkkkkkkkkkkkkk...
..........kkkkkkkkkkkkkkk.........kk.......kkkkkkkkkkkkkkkkkkkk...
..........kkkkkkkkkkkkkkk..........k.......kk.kkkkkkkkkkkkk...kk..
..........kkkkkkkkkkkkkk...........kk.....kkk.kkkkkkkkkkkk....kkk.
............kkkkkkkkkkk.............k.....kk..kkk......kk.....kkk.
............kkkkkkkkkk..............k......kk.kk.......kk......kk.
...............kkkkkkk..............k.......kkkk.......kk......kk.
...................kk...............k.......kkkk.......kk.......k.
...................kk..............kk.......kkkk.......kk.......kk
...................kk..............kk.......kkk.........kk......kk
..................kkk...............kk......kkk.........kk......kk
..................kkk................k.....kkk..........kk.......k
..................kkk................k.....kkk.........kk........k
..................kkkk...............k....kkkk.........kk.......kk
....................kk....................kkk..........kk.......kk
....................kk....................kk....................k.
.........................................kkk......................
.........................................kkk......................`.split('\n');
function ant(rim, bob, blink) {
  const w = ANT[0].length, h = ANT.length, p = pad(w + 2, h + 2), C = { k: '#0b090e', w: '#fffdf6', p: '#6a14f0', g: '#25e03a' };
  ANT.forEach((r, y) => [...r].forEach((c, x) => { if (C[c]) p.px(x + 1, y + 1 + (bob && y < 45 ? 1 : 0), blink && c === 'w' && y !== 41 ? C.k : C[c]); }));
  if (rim) p.outline(rim); return p.canvas();
}
