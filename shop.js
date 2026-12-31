{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const art = {}, get = id => art[id] ||= doll(id);
const draw = (w, h, f) => { const p = pad(w, h); f(p); return p.canvas(); };

/* ───── 가게에 진열된 소품. 하나가 작품 하나 ───── */
const O = '#2a1220', PROP = {
  dotchi: p => { p.ell(5, 7, 4, 4, '#ff5c86'); p.ell(13, 7, 4, 4, '#2a2230'); p.rect(8, 5, 3, 5, '#fff'); p.line(8, 10, 5, 16, '#ff5c86', 2); p.line(11, 10, 14, 16, '#2a2230', 2); },
  summer: p => { p.ell(9, 7, 6, 6, '#bfeaff'); p.rect(3, 10, 13, 3, '#bfeaff'); p.ell(7, 6, 2, 2, '#ff6a5c'); p.px(6, 4, '#fff'); p.rect(9, 13, 1, 2, '#fff'); p.rect(7, 14, 5, 4, '#ffe28a'); },
  echo: p => { p.rect(1, 6, 17, 11, '#8a4a3a'); p.rect(2, 7, 15, 9, '#b5674a'); p.ell(6, 11, 3, 3, '#3a1c24'); p.rect(11, 8, 5, 3, '#ffd98a'); p.rect(13, 8, 1, 3, '#d0342c'); p.rect(11, 13, 2, 2, '#ffd98a'); p.rect(14, 13, 2, 2, '#ffd98a'); p.line(14, 5, 17, 0, '#d8d0c8', 1); },
  kyou: p => { p.rect(5, 1, 8, 7, '#fff4cc'); p.rect(5, 3, 8, 5, '#ffc83a'); p.rect(6, 8, 6, 2, '#ffc83a'); p.rect(8, 10, 2, 6, '#fff4cc'); p.rect(5, 16, 8, 2, '#fff4cc'); p.px(7, 5, '#fff'); p.px(10, 4, '#fff'); },
  taomi: p => { p.ell(9, 11, 7, 7, '#ff9f94'); p.ell(7, 10, 4, 4, '#ffc4b0'); p.line(9, 6, 9, 14, '#e06a72', 1); p.rect(9, 1, 1, 4, '#6a3a2a'); p.ell(13, 3, 3, 2, '#6fbf4a'); },
  winter: p => { p.ell(9, 8, 7, 7, '#dff1ff'); p.ell(9, 13, 5, 2, '#fff'); p.rect(8, 6, 3, 6, '#3f7a5a'); p.rect(7, 9, 5, 2, '#3f7a5a'); p.px(4, 6, '#fff'); p.px(13, 5, '#fff'); p.px(12, 9, '#fff'); p.rect(3, 15, 13, 3, '#a03a44'); },
  omen: p => { p.rect(3, 2, 13, 16, '#7a1f28'); p.rect(5, 2, 11, 14, '#9c2c34'); p.rect(5, 16, 11, 1, '#fff0d0'); p.rect(8, 5, 5, 1, '#e8b84a'); p.rect(8, 7, 5, 1, '#e8b84a'); p.rect(12, 0, 2, 9, '#1f6a5a'); },
  nocturne: p => { p.rect(7, 0, 5, 2, '#5a5468'); p.rect(4, 3, 11, 2, '#5a5468'); p.rect(5, 5, 9, 9, '#8a6bff'); p.ell(9.5, 9, 3, 4, '#e9deff'); p.rect(9, 5, 1, 9, '#5a5468'); p.rect(3, 14, 13, 3, '#5a5468'); },
  ilchon: p => { p.rect(4, 0, 11, 8, '#ff8a3a'); p.rect(6, 2, 7, 5, '#cfeaff'); p.rect(4, 9, 11, 9, '#ff8a3a'); for (const y of [11, 13, 15]) for (const x of [6, 9, 12]) p.rect(x, y, 2, 1, '#fff2dc'); p.rect(15, 0, 1, 3, '#7a3a20'); },
  jiok: p => { p.ell(9.5, 9, 8.6, 8.6, '#d9a93c'); p.ell(9.5, 9, 6, 6, '#7a1f28'); for (const [a, b, c, d] of [[9, 1, 9, 17], [2, 5, 16, 13], [2, 13, 16, 5]]) p.line(a, b, c, d, '#d9a93c', 1); p.ell(9.5, 9, 2, 2, '#fff0c0'); }
};
const props = WORKS.map(w => draw(20, 20, p => { PROP[w.id](p); p.outline(O); }));
/* 개미의 말. [대사, 표정] 표정: hi 신남 / talk 보통 / happy 웃음 / wide 놀람 / sus 째려봄 / look 딴 데 봄 / no 싫음 / guard 포도 지키기 / sad 시무룩 / tickle 간지럼 / love 하트 / flop 뒤집힘 / melt 납작 / small 쪼그라듦 / run 뛰쳐나감 / derp 눈알 따로 굴리기 / lift 포도 들기 */
const PITCH = {
  dotchi: ['하나만 고르려고 했는데 둘이 같이 쳐다봄', 'wide'], summer: ['지금 겨울인데 여기만 매미 움', 'look'], echo: ['서로 자기 자리래. 의자는 하나인데', 'sus'],
  kyou: ['저 잔 치우려고 하면 다시 차 있음', 'wide'], taomi: ['복숭아 냄새 나서 돌아보면 조금 가까워져 있음', 'look'], winter: ['흔들면 눈 옴. 너무 흔들면 조용해짐', 'guard'],
  omen: ['저 장부 저절로 넘어감. 안 보는 게 나아', 'sus'], nocturne: ['불 꺼도 입은 보임', 'wide'], ilchon: ['가끔 벨 울려. 받으면 끊음', 'look'], jiok: ['가만히 둬도 돌아감. 나도 따라 돌아감', 'flop']
};
const GRAPE = [
  [['안 팜', 'guard'], ['여섯 알밖에 없어', 'sad']],
  [['안 판다니까', 'guard'], ['왜 자꾸 포도만 봐', 'sus']],
  [['......얼마까지 생각하고 왔는데', 'sus'], ['아니야 안 팔아. 물어만 본 거야', 'no']],
  [['한 알만 줄까', 'look'], ['*다시 집어넣으며*', 'guard'], ['아니다', 'talk']],
  [['이거 진짜 무거워', 'lift'], ['근데 내려놓으면 네가 가져갈 거잖아', 'sus']],
  [['냄새만 맡아', 'sus'], ['야 너무 오래 맡는다', 'wide']],
  [['너 포도 사러 왔지', 'sus'], ['뒤에 작품 있는 거 보이긴 해?', 'sad']]
];
const POKE = [
  [['아 간지러 ㅋㅋㅋㅋ', 'tickle']], [['아 넘어졌잖아', 'flop'], ['일으켜줘', 'flop']], [['더듬이는 좀......', 'no']],
  [['자꾸 누르면 나 작아진다', 'sus'], ['거봐', 'small']], [['왜 자꾸 눌러', 'sus'], ['......한 번만 더 해봐', 'look']], [['그만 눌러 닳아', 'tickle']]
];
const TALK = [
  ['여기 머 하는 데야?', [['갬24가 만든 작품 모아둔 데야', 'hi'], ['할 말 있으면 우체통에 넣고 가', 'happy']]],
  ['그 포도 얼마야?', GRAPE],
  ['어디 보는 거야?', [['왼쪽 눈은 너 보고 있고', 'derp'], ['오른쪽은 걔 맘임', 'derp']]],
  ['저 구멍 머야?', [['다음 작품 파는 중', 'hi'], ['가끔 배고프다는 소리 나는데 못 들은 척해', 'look']]]
];
const SIGN = [[['빨면 글씨 지워져', 'wide'], ['......이미 좀 지워졌네', 'look']], [['한쪽 떨어졌다', 'wide'], ['이따 붙일게', 'look']]];

/* ───── 그림 ───── */
const cv = $('scene'), g = cv.getContext('2d'); let W = 195, H = 170, S = 2, bg, spots = [], seats = [], hole = null;
/* 개미 움직이기: 프로필 그림의 칸을 부위별로 나눠 옮긴다 */
const poses = {};
function pose(o) {
  const key = JSON.stringify(o); if (poses[key]) return poses[key]; const p = pad(80, 82), K = '#0b090e', W_ = '#fffdf6', X = 6, Y = 13, put = [];
  ANT.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return; let a = x + X, b = y + Y, z = 1;
    if (c === 'p' || c === 'g') { a += Math.round((o.gx || 0) * (45 - y) / 45); b += o.gy || 0; z = 0; }
    else if (x < 27 && (y < 30 || (x < 10 && y < 33))) { const h = 31 - y; b += (o.hy || 0) + (o.an === 'down' ? Math.round(h * .75) : o.an === 'up' ? -Math.round(h * .25) : 0); a += Math.round(h * (o.sw || 0)); }
    else if (x < 27 && y < 54) b += o.hy || 0;
    else if (y >= 49) { const leg = x < 27 ? 0 : x < 39 ? 1 : x < 51 ? 2 : 3; if (o.leg !== undefined && leg % 2 === o.leg) b -= 2; }
    put.push([z, a, b, c, x, y]); if (o.an === 'up' && x < 27 && y < 33 && c === 'k') put.push([z, a, b + 1, c]);
  }));
  put.sort((a, b) => a[0] - b[0]); for (const [, a, b, c] of put) p.px(a, b, c === 'k' ? K : c === 'w' ? (o.eye ? K : W_) : c === 'p' ? '#6a14f0' : '#25e03a');
  const hy = o.hy || 0, E = [[14 + X, 40 + Y + hy, 3.7, 4.2], [21 + X, 41 + Y + hy, 3.1, 3.8]];
  if (o.eye) E.forEach(([x, y, rx, ry], i) => {
    if (o.eye === 'shut') p.rect(x - 3, y + 1, 6, 1, W_);
    else if (o.eye === 'happy') { p.line(x - 3, y + 1, x, y - 2, W_); p.line(x, y - 2, x + 3, y + 1, W_); p.rect(x - 1, y - 2, 2, 1, W_); }
    else if (o.eye === 'tight') { const d = i ? -1 : 1; p.line(x - 2 * d, y - 3, x + 2 * d, y, W_); p.line(x + 2 * d, y, x - 2 * d, y + 3, W_); }
    else if (o.eye === 'love') { p.rect(x - 3, y - 2, 3, 3, '#ff5c86'); p.rect(x + 1, y - 2, 3, 3, '#ff5c86'); p.rect(x - 2, y, 5, 2, '#ff5c86'); p.rect(x - 1, y + 2, 3, 1, '#ff5c86'); p.px(x, y + 3, '#ff5c86'); }
    else {
      const big = o.eye === 'wide' ? 1 : 0; p.ell(x, y, rx + big * .6, ry + big, W_); const [dx, dy] = o.pe ? o.pe[i] : { wide: [0, 0], left: [-2, 0], up: [1, -2], down: [-1, 2], sus: [-2, 1], glare: [2, -1], away: [-2, -1] }[o.eye] || [0, 0];
      p.rect(x + dx, y + dy, big && !o.pe ? 1 : 2, big && !o.pe ? 1 : 2, K); if (o.eye === 'sus' || o.eye === 'glare') p.rect(x - 4, y - 5, 9, o.eye === 'sus' ? 5 : 4, K);
    }
  });
  if (o.blush) { p.rect(10 + X, 46 + Y + hy, 3, 1, '#ff5c86'); p.rect(22 + X, 46 + Y + hy, 3, 1, '#ff5c86'); }
  if (o.hat) { const y = 34 + Y + hy; p.ell(17 + X, y, 9, 8, '#ffd23a', (a, b) => b <= y); p.rect(5 + X, y, 24, 2, '#e0a81e'); p.rect(16 + X, y - 8, 2, 8, '#fff0a8'); p.rect(12 + X, y - 5, 3, 2, '#fff6d0'); }
  return poses[key] = p.canvas();
}
const EMO = {
  '!': p => { p.rect(3, 0, 3, 6, '#ffe14a'); p.rect(3, 8, 3, 2, '#ffe14a'); }, '?': p => { p.rect(1, 0, 6, 2, '#fff6e4'); p.rect(5, 1, 2, 4, '#fff6e4'); p.rect(3, 4, 2, 3, '#fff6e4'); p.rect(3, 8, 2, 2, '#fff6e4'); },
  h: p => { p.rect(0, 1, 3, 3, '#ff3d6e'); p.rect(4, 1, 3, 3, '#ff3d6e'); p.rect(1, 3, 5, 2, '#ff3d6e'); p.rect(2, 5, 3, 1, '#ff3d6e'); p.px(3, 6, '#ff3d6e'); }, w: p => { p.px(3, 0, '#8fe4ff'); p.rect(2, 1, 3, 2, '#8fe4ff'); p.rect(1, 3, 5, 4, '#8fe4ff'); p.rect(2, 7, 3, 1, '#8fe4ff'); p.px(2, 4, '#fff'); },
  z: p => { p.rect(0, 0, 6, 1, '#fff6e4'); p.line(5, 1, 1, 5, '#fff6e4', 1); p.rect(0, 6, 6, 1, '#fff6e4'); }, x: p => { p.line(3, 0, 3, 3, '#e0304a'); p.line(0, 3, 3, 3, '#e0304a'); p.line(6, 0, 6, 3, '#e0304a'); p.line(6, 3, 9, 3, '#e0304a'); p.line(0, 6, 3, 6, '#e0304a'); p.line(3, 6, 3, 9, '#e0304a'); p.line(6, 6, 9, 6, '#e0304a'); p.line(6, 6, 6, 9, '#e0304a'); }
}; for (const k in EMO) EMO[k] = draw(12, 12, p => { const o = { ...p, px: (x, y, c) => p.px(x + 1, y + 1, c), rect: (x, y, a, b, c) => p.rect(x + 1, y + 1, a, b, c), line: (a, b, c, d, e, t) => p.line(a + 1, b + 1, c + 1, d + 1, e, t) }; EMO[k](o); p.outline(O); });
let mood = 'talk', since = 0, poked = 0; const feel = m => { if (m !== mood) sfx(m, typing ? .8 : .6); mood = m; since = poked = performance.now(); };
const asleep = t => !typing && t - poked > 30000 && ['home', 'talk', 'bye'].includes(st.mode);
/* 표정 하나 = 지금 시각의 자세, 몸 위치, 머리 위 표시 */
function act(t) {
  const e = calm ? 0 : t - since, s = f => Math.sin(e / f), beat = (n, k = 2) => Math.floor(e / n) % k, blink = !calm && t % 3900 < 140, hop = (n, h) => calm ? 0 : -Math.round(Math.abs(Math.sin(e / n)) * h), idle = asleep(t);
  const o = { sw: Math.round(s(500) * 2) / 20, gy: beat(700) }; let x = 0, y = 0, em = null, flip = 0, kx = 1, ky = 1;
  const flop = q => { flip = calm || q > 160 ? 1 : 0; o.eye = q > 160 || calm ? 'wide' : 'tight'; o.leg = beat(110); o.gy = 0; y = q < 320 && !calm ? -Math.round(Math.sin(q / 320 * Math.PI) * 14) : 0; x = q > 320 && !calm ? Math.round(Math.sin(q / 170) * 1.5) : 0; em = q > 900 ? 'w' : null; };
  if (idle) return { o: { eye: 'shut', an: 'down', gy: beat(1400), hy: 2 }, x, y, em: 'z' };
  if (typing) { o.hy = beat(130); o.sw = beat(130) ? .15 : -.05; }
  switch (mood) {
    case 'hi': if (e < 1500) { y = hop(150, 9); o.leg = beat(90); } o.eye = 'happy'; o.an = 'up'; em = e < 1500 ? '!' : null; break;
    case 'happy': y = hop(170, 3); o.eye = 'happy'; o.blush = 1; break;
    case 'love': y = hop(190, 5); o.eye = 'love'; em = 'h'; break;
    case 'wide': o.eye = 'wide'; o.an = 'up'; if (e < 420) x = beat(50) ? 1 : -1; em = e < 1400 ? '!' : null; break;
    case 'up': o.eye = 'up'; o.an = 'up'; em = '?'; break;
    case 'sus': o.eye = 'sus'; o.sw = 0; x = -Math.min(4, Math.round(e / 90)); break;
    case 'look': o.eye = ['left', 'up', 'left', 'down'][beat(650, 4)]; em = '?'; break;
    /* 구멍이랑 티키타카할 때: 올려다보며 째려봄 / 휘파람 부는 척 / 발 구르기 */
    case 'glare': o.eye = 'glare'; o.sw = .15; o.an = 'up'; x = Math.min(2, Math.round(e / 120)); break;
    case 'away': o.eye = 'away'; o.sw = Math.round(s(260) * 2) / 10; o.hy = beat(520); break;
    case 'stomp': o.eye = 'glare'; o.an = 'up'; o.leg = beat(110); y = hop(120, 4); em = 'x'; break;
    case 'derp': { const q = calm ? 0 : e / 300, c = (a, r) => [Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)]; o.eye = 'wide'; o.sw = 0; o.pe = calm ? [[-2, 1], [2, -2]] : [c(q, 2.4), c(-q * 1.7 + 2, 2.2)]; break; }
    case 'no': o.eye = 'tight'; x = e < 1300 ? (beat(80) ? 3 : -3) : 0; em = 'x'; break;
    case 'guard': o.eye = 'wide'; o.an = 'up'; x = Math.min(7, Math.round(e / 45)) + (e < 1500 ? beat(50) : 0); o.gx = 3; o.gy = -2; o.leg = e < 700 ? beat(70) : undefined; em = 'w'; break;
    case 'sad': o.eye = 'down'; o.an = 'down'; o.sw = 0; o.hy = 2; o.gy = 1; em = 'w'; break;
    case 'tickle': o.eye = 'tight'; o.blush = 1; if (e < 2200) { x = beat(60) ? 2 : -2; o.leg = beat(70); o.sw = beat(90) ? .3 : -.2; } else o.eye = 'happy'; break;
    case 'flop': flop(e); break;
    case 'melt': ky = calm ? .5 : Math.max(.45, 1 - e / 900) + (e > 900 ? s(500) * .02 : 0); kx = 1 + (1 - ky) * .5; o.eye = 'down'; o.an = 'down'; o.sw = 0; break;
    case 'small': kx = ky = calm ? .4 : e < 500 ? 1 - Math.floor(e / 100) * .12 : .4; o.eye = 'wide'; em = null; y = calm || e < 500 ? 0 : beat(420) ? -2 : 0; break;
    case 'run': { const w = W / 2 + 50; o.leg = beat(60); o.an = 'up'; o.eye = 'wide'; if (!calm) { if (e < 600) x = -Math.round(e / 600 * w); else if (e < 1500) x = Math.round((1 - (e - 600) / 900) * w); else { o.leg = undefined; o.eye = 'happy'; o.an = undefined; } if (e < 1500) y = beat(80) * -2; } break; }
    case 'lift': o.eye = beat(420) ? 'tight' : 'wide'; o.gy = beat(420) ? -7 : 1; o.hy = beat(420) ? 0 : 1; x = beat(420) && !calm ? beat(60) : 0; em = 'w'; break;
    default: if (!typing && !calm && e % 16000 > 13400) flop(e % 16000 - 13400); else if (blink) o.eye = 'shut'; else if (!typing && e % 9000 > 7000) { o.eye = 'up'; o.gy = -1; }
  }
  if (st.mode === 'save') { flip = 0; o.leg = undefined; o.eye = blink ? 'shut' : undefined; em = null; x = 0; y = 0; o.hat = 1; o.an = 'down'; if (e % 1200 < 500) y = beat(120) ? -2 : 0; }
  if (blink && !['happy', 'love', 'tight'].includes(o.eye)) o.eye = 'shut';
  return { o, x, y, em, flip, kx, ky };
}
const st = { mode: 'home', sel: 0, who: 0, cur: {}, tab: '전체', open: {}, scroll: 0 }; let typing = false, lift = 0;
/* 꼬질하고 낡은 현수막. drop = 오른쪽 끈이 풀려 처진 정도, wave = 펄럭이는 정도 */
function banner(drop, wave) {
  const w = 136, h = 26, f = draw(w, h, p => {
    p.rect(0, 0, w, h, '#d9c69c'); for (const [x, y, a, b, c] of [[20, 20, 15, 6, '#c6ad7e'], [112, 5, 14, 6, '#c9b184'], [76, 25, 20, 5, '#bfa371'], [4, 3, 8, 5, '#c6ad7e'], [97, 19, 5, 4, '#b08f60'], [97, 19, 3, 2, '#d3be92']]) p.ell(x, y, a, b, c);
    for (const x of [34, 68, 102]) { p.rect(x, 0, 1, h, '#b99c6c'); p.rect(x + 1, 0, 1, h, '#e8d8b2'); } p.rect(0, 13, w, 1, '#cbb487');
    p.rect(0, 0, w, 2, '#a98a5c'); for (let x = 3; x < w; x += 6) p.px(x, 1, '#6b4a3a');
    for (const [x, y, n] of [[52, 5, 4], [55, 6, 3], [15, 9, 3], [118, 20, 5]]) p.rect(x, y, n, 1, '#8a6a4a');
    const hole = (x, y, a, b) => { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) if (p.g[y + j]) p.g[y + j][x + i] = null; };
    for (let x = 0; x < w; x += 3) hole(x, h - 1 - (x * 7 % 5 === 0 ? 1 : 0), x * 5 % 7 < 4 ? 2 : 1, 2); hole(77, 21, 4, 5); hole(78, 19, 2, 2); hole(3, 19, 3, 3); hole(0, 22, 3, 4);
    p.rect(123, 15, 9, 7, '#a8625c'); for (const [x, y] of [[122, 16], [122, 20], [132, 17], [126, 14], [129, 22]]) p.px(x, y, '#fff0d0'); /* 덧댄 천 */
  }), c = f.getContext('2d', { willReadFrequently: true });
  const k = el('canvas', { width: w, height: h }), q = k.getContext('2d', { willReadFrequently: true }); q.textBaseline = 'middle'; let x = 13;
  [...'갬24 상점'].forEach((ch, i) => { q.font = '700 22px G'; q.fillText(ch, x, 14 + [0, 1, 0, 0, -1, 1][i]); x += Math.round(q.measureText(ch).width) + 1; });
  const d = q.getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 110) { const n = i >> 2, a = n % w, b = n / w | 0, z = (a * 13 + b * 29 + a * b) % 47; c.fillStyle = z < 4 || (a > 96 && b > 19) ? '#8d78b0' : '#5b3a9c'; c.fillRect(a, b, 1, 1); }
  const W2 = w + 12, out = el('canvas', { width: W2, height: 44 }), o = out.getContext('2d'), yy = i => { const u = i / w; return 3 + Math.round(Math.sin(u * Math.PI) * 3 + u * u * drop + Math.sin(u * 9 + wave * 2) * (wave ? 1.6 : .7)); };
  o.fillStyle = '#5b382f'; for (let i = 0; i < 6; i++) { o.fillRect(i, Math.round(i / 6 * yy(0)), 1, 1); if (!drop) o.fillRect(w + 6 + i, Math.round((1 - i / 6) * yy(w)), 1, 1); } if (drop) o.fillRect(w + 7, yy(w), 1, 9);
  for (let i = 0; i < w; i++) { const y = yy(i); o.drawImage(f, i, 0, 1, h, i + 6, y, 1, h); if (yy(i + 3) > y) { o.fillStyle = 'rgba(80,45,30,.13)'; o.fillRect(i + 6, y, 1, h - 2); } } return out;
}
const box = draw(28, 44, p => { p.rect(12, 28, 4, 15, '#5b382f'); p.rect(8, 41, 12, 2, '#3f2229'); p.ell(14, 11, 11, 9, '#c8323f'); p.rect(3, 11, 23, 18, '#c8323f'); p.rect(3, 11, 4, 18, '#e0566a'); p.rect(23, 11, 3, 18, '#8f2130'); p.rect(7, 13, 14, 3, '#1d0d14'); p.rect(9, 19, 10, 7, '#f3ecdc'); p.line(9, 19, 13, 22, '#b9a9a0'); p.line(18, 19, 14, 22, '#b9a9a0'); p.outline(O); });
const letter = draw(14, 11, p => { p.rect(1, 1, 12, 9, '#fff6e4'); p.line(1, 1, 6, 5, '#b9a9a0'); p.line(12, 1, 7, 5, '#b9a9a0'); p.outline(O); });
let signs = [], tilt = 0, swing = -9999, post = -9999;
function size() {
  const b = $('top').getBoundingClientRect(); if (!b.width) return; /* 전체 목록이 화면을 덮은 동안 */ const r = devicePixelRatio || 1; S = Math.max(1, Math.floor(Math.min(b.width / 194, b.height / 128) * r)) / r;
  W = Math.ceil(b.width / S); H = Math.ceil(b.height / S); cv.width = W; cv.height = H; cv.style.width = W * S + 'px'; cv.style.height = H * S + 'px';
  const p = pad(W, H), m = W >> 1, T = H - 38; spots = [];
  p.rect(0, 0, W, H, '#d98f86'); /* 흙벽 */
  for (let y = 0, i = 0; y < H; y += 13) for (let x = (y % 26 ? -9 : 0); x < W; x += 27, i++) { p.rect(x, y + (i * 5) % 7, 9 + (i * 3) % 8, 1, '#c5766f'); p.rect(x + 14, y + 5 + (i % 3), 3, 2, i % 4 ? '#cb7f78' : '#ecab9c'); }
  p.rect(0, T - 8, W, H, '#8f4a50'); p.rect(0, T - 8, W, 1, '#6d343d');
  for (let x = 0; x < W; x += 6) { const h = 4 + (x * 7) % 9; p.rect(x, 0, 6, h, '#8f4a50'); if (x % 18 === 0) p.line(x + 2, h, x + 5, h + 7, '#6d343d', 1); }
  if (H > 145) for (let x = 6, k = 0; x < W - 12; x += 17, k++) { const y = 22 + Math.round(Math.sin(k * .9) * 3), c = ['#6a14f0', '#fff6e4', '#25b03a'][k % 3]; p.rect(x - 4, y - 1, 17, 1, '#6d343d'); for (let j = 0; j < 9; j++) p.rect(x + (j >> 1), y + j, 9 - 2 * (j >> 1), 1, c); }
  /* 다음 이야기를 파는 구멍 */
  hole = [m, T - 68 - 13]; if (hole[1] < 15) hole = null;
  /* 선반 둘씩, 소품 열 개 */
  const sh = Math.min(28, (W - 194) / 4 | 0), L = [[2 + sh, 0], [W - 62 - sh, 1]];
  L.forEach(([x, s]) => [[T - 58, 3], [T - 26, 2]].forEach(([y, n], r) => {
    p.rect(x, y, 60, 4, '#7a3f38'); p.rect(x, y, 60, 1, '#a55f4c'); p.rect(x + 6, y + 4, 3, 5, '#5b2b2e'); p.rect(x + 51, y + 4, 3, 5, '#5b2b2e');
    for (let k = 0; k < n; k++) spots.push({ i: s * 5 + r * 3 + k, x: x + (n === 3 ? k * 20 : 9 + k * 23), y: y - 20 });
  }));
  if (W > 250) for (const x of [0, W - 14]) { p.rect(x, 0, 14, H - 30, '#6a4a8c'); for (let k = 0; k < 14; k += 5) p.rect(x + k, 0, 2, H - 30, '#54386f'); }
  bg = p.canvas(); const c = bg.getContext('2d'); for (const s of spots) c.drawImage(props[s.i], s.x, s.y);
  /* 계산대 */
  const q = pad(W, 38); q.rect(0, 0, W, 38, '#e0b37a'); q.rect(0, 0, W, 4, '#f4d3a0'); q.rect(0, 4, W, 2, '#8a5638'); for (let x = 12; x < W; x += 31) { q.rect(x, 6, 1, 32, '#c6955f'); q.rect(x + 9, 14 + x % 13, 12, 1, '#c6955f'); }
  desk = q.canvas(); signs = [banner(0, 0), banner(9, 0), banner(3, 1), banner(1, 2.6), banner(4, 4)];
  frame(performance.now());
}
let desk;
function frame(t) {
  if (!bg) return; g.drawImage(bg, 0, 0); const m = W >> 1, T = H - 38, buy = st.mode === 'buy', cast = buy ? WORKS[st.sel].cast : [], two = cast.length > 5;
  if (hole) { const [x, y] = hole; g.fillStyle = '#6d343d'; for (let k = -11; k <= 11; k++) { const w = Math.sqrt(121 - k * k) * 1.7 | 0; g.fillRect(x - w, y + k, w * 2, 1); } g.fillStyle = '#1a0c18'; for (let k = -9; k <= 9; k++) { const w = Math.sqrt(81 - k * k) * 1.8 | 0; g.fillRect(x - w, y + k, w * 2, 1); } holeEyes(t, x, y); }
  drawGag(t);
  if (buy) for (const s of spots) if (s.i === st.sel) { g.fillStyle = '#fff6e4'; g.fillRect(s.x + 2, s.y + 24, 16, 2); g.drawImage(bg, s.x, s.y - 1, 20, 21, s.x, s.y - 1, 20, 21); }
  const goal = two ? 24 : 0; lift += calm ? goal - lift : Math.sign(goal - lift) * Math.min(3, Math.abs(goal - lift));
  g.drawImage(desk, 0, T); const sw = !calm && t - swing < 700; g.drawImage(signs[sw ? 2 + ((t - swing) / 110 % 3 | 0) : tilt], m - 87, T + 1);
  { const e = t - post, y = H - 45 + (!calm && e > 420 && e < 700 ? 2 : 0); g.drawImage(box, W - 32, y); if (!calm && e < 420) g.drawImage(letter, W - 25, Math.round(y - 26 + e / 420 * 34)); }
  const a = act(t), ax = m - 40 + a.x, ay = T + 4 - 82 + 2 - lift + a.y; 
  { const c = pose(a.o), kx = a.kx || 1, ky = a.ky || 1, w = Math.round(80 * kx), h = Math.round(82 * ky), by = ay + 82; g.imageSmoothingEnabled = false; if (a.flip) { g.save(); g.translate(0, by - 82 + 82 + 12); g.scale(1, -1); g.drawImage(c, ax, 0); g.restore(); } else g.drawImage(c, Math.round(ax + 40 - w / 2), by - h, w, h); }
  if (a.em && $('say2').hidden) { const f = calm ? 0 : Math.round(Math.sin(t / 260) * 1.5); if (a.em === 'z') for (let k = 0; k < 3; k++) { const q = calm ? k / 3 : (t / 2600 + k / 3) % 1; g.drawImage(EMO.z, ax + 16 - Math.round(q * 12), ay + 32 - Math.round(q * 26)); } else g.drawImage(EMO[a.em], ax + 26, ay + 22 + f); }
  seats = []; const n = cast.length, gap = Math.min(37, (W - 6) / Math.min(n, 5));
  cast.forEach((id, k) => { const r = two && k < 5 ? 1 : 0, c = two ? 5 : n, j = two ? k % 5 : k, hop = k === st.who && !calm ? Math.abs(Math.sin(t / 260)) * 3 | 0 : 0; const x = Math.round(m + (j - (c - 1) / 2) * gap - 17), y = H - 41 - r * 27 - hop; g.drawImage(get(id), x, y); seats.push({ k, x, y }); });
  const w = seats[st.who], tg = $('tag'); tg.hidden = !w; if (w) { const half = tg.offsetWidth / 2 + 4; tg.style.left = Math.max(half, Math.min(W * S - half, (w.x + 17) * S)) + 'px'; tg.style.top = Math.max(26, (H - 43 - (two && st.who < 5 ? 27 : 0)) * S) + 'px'; }
}
/* ───── 구멍에서 새어 나오는 것들. 무엇이 나올지는 works.js 의 NEXT 에서 고른다 ───── */
/* 주소 뒤에 #gag=water 처럼 붙이면 그것만 나온다(확인용) */
const ONLY = (/^#gag=(\w+)$/.exec(location.hash) || [])[1]; if (ONLY) NEXT.gags = [ONLY].filter(k => /^(water|bubble|say|tentacle|peek)$/.test(k));
let gag = null, gagAt = performance.now() + 5000; const bub = $('say'), bub2 = $('say2');
const GAG = { /* [걸리는 시간, 그리기(지난 시간 e, 구멍 x, y, 남은 비율 k)] */
  water: [6500, (e, x, y) => {
    const T = H - 38, len = Math.min(T - y - 4, e / 9), stop = Math.max(0, (e - 4300) / 9), a = x - 15; g.fillStyle = '#5fb8d8'; if (len > stop) g.fillRect(a, y + 4 + stop, 4, len - stop); g.fillStyle = '#bff0ff'; for (let i = stop; i < len; i += 7) g.fillRect(a + 1, Math.round(y + 4 + i + e / 60 % 5), 1, 3);
    const w = Math.min(24, Math.max(0, (e - 900) / 90)) * Math.min(1, Math.max(0, (6500 - e) / 1200)) | 0; if (w) { g.fillStyle = '#5fb8d8'; g.fillRect(a + 2 - w, T - 2, w * 2, 2); g.fillStyle = '#bff0ff'; g.fillRect(a - w / 2, T - 2, w, 1); }
  }, 'look'],
  bubble: [5200, (e, x, y) => { for (let i = 0; i < 6; i++) { const q = (e - i * 520) / 2400; if (q < 0 || q > 1) continue; const r = 1 + i % 3, a = Math.round(x - 14 + i * 6 + Math.sin(q * 9 + i) * 3), b = Math.round(y - q * 34); g.fillStyle = '#bff0ff'; g.fillRect(a - r, b, 1, 1 + r); g.fillRect(a + r, b, 1, 1 + r); g.fillRect(a - r + 1, b - 1, r * 2 - 1, 1); g.fillRect(a - r + 1, b + 1 + r, r * 2 - 1, 1); } }],
  say: [4600, () => { }],
  tentacle: [7000, (e, x, y) => { /* 해파리 촉수가 천천히 나와서 두리번거리다 들어간다 */
    const L = Math.round(26 * Math.min(1, e / 2000, (7000 - e) / 1800)); for (let i = 0; i < L; i++) { const a = Math.round(x + 9 + i * .75 + Math.sin(i / 5 + e / 520) * i / 9), b = Math.round(y + 3 + Math.sin(i / 8) * -5 + i * .35); g.fillStyle = i % 5 === 2 ? '#e9f4ff' : '#9fb4ff'; g.fillRect(a, b, i > L - 6 ? 2 : 3, i > L - 6 ? 2 : 3); }
  }, 'sus'],
  peek: [4200, () => { }]
};
/* 구멍 눈 모양. look = 눈이 향한 쪽 */
function holeEyes(t, x, y) {
  const k = gag?.on ? gag.eye : null, L = { grape: [4, 3], up: [0, -3], left: [-6, 0], right: [6, 0] }[k] || [0, 0]; let dx = L[0], dy = L[1];
  if (k === 'hide' || (t % 5200 < 260 && k !== 'glare')) return; if (gag?.on && gag.k === 'peek' && !calm) dx = Math.round(Math.sin((t - gag.at) / 420) * 6);
  g.fillStyle = NEXT.eyes; for (const d of [-1, 1]) { const a = x + (d < 0 ? -5 : 4) + dx, b = y + dy;
    if (k === 'glare') { g.fillRect(d < 0 ? a - 1 : a, b + 1, 3, 2); g.fillRect(d < 0 ? a - 1 : a + 2, b, 1, 1); }
    else if (k === 'happy') { g.fillRect(a - 1, b + 1, 1, 2); g.fillRect(a, b, 2, 1); g.fillRect(a + 2, b + 1, 1, 2); }
    else if (k === 'wide') g.fillRect(a - 1, b - 1, 4, 5); else if (k === 'half') g.fillRect(a - 1, b + 1, 4, 1); else g.fillRect(a, b, 2, 3); }
}
/* 개미랑 구멍의 티키타카. 한 줄 = [걸리는 시간, 개미 표정(null이면 그대로), 구멍 눈, 구멍 말, 움직임, 개미 말] */
const DUET = {
  stare: [[1500, null, 'grape'], [1700, 'glare', 'grape', '', '', '봤지'], [1700, 'glare', 'hide', '안 봤어'], [1700, 'sus', 'hide', '', '', '눈 보였는데'], [1300, 'away', 'grape'], [900, 'glare', 'grape'], [1100, 'glare', 'hide']],
  steal: [[2600, null, 'grape', '', 'reach'], [1500, 'guard', 'wide', '', 'hold', '야'], [1900, 'glare', 'left', '손이 미끄러졌어', 'back'], [2000, 'glare', 'left', '', '', '너 손 없잖아'], [1300, 'sus', 'half']],
  contest: [[1700, 'glare', '', '', '', '눈싸움 하자'], [2800, 'glare', 'glare'], [1000, 'no', 'glare'], [1500, 'no', 'happy', 'ㅋ'], [2000, 'sad', 'happy', '', '', '안 깜빡였어']],
  spit: [[1100, 'away', 'grape'], [700, 'away', 'happy', '', 'spit'], [1600, 'up', 'happy', '', '', '비 와?'], [1300, 'up', 'happy', 'ㅋㅋ'], [1700, 'stomp', 'wide', '', '', '너지'], [1100, 'glare', 'hide']],
  beg: [[1700, null, 'grape', '한 알만'], [1500, 'no', 'grape', '', '', '안 돼'], [1800, 'sus', 'half', '치사하다'], [2100, 'guard', 'half', '', '', '여섯 알밖에 없다고']],
  bump: [[1500, 'up', 'hide', '', '', '자?'], [1700, 'stomp', 'hide', '', '', '야 자냐고'], [1700, 'wide', 'glare', '시끄러워'], [1900, 'small', 'half', '', '', '미안']],
  taste: [[1700, null, 'grape', '배고프다'], [1600, 'sus', '', '', '', '나 보지 마'], [2200, 'sus', '', '개미는 무슨 맛이야'], [1300, 'wide', '', '', '', '야'], [1500, 'glare', 'happy', '농담'], [2000, 'glare', 'wide', '', '', '눈이 안 웃는데']],
  when: [[1700, 'up', '', '', '', '너 언제 나와?'], [1700, 'talk', 'half', '공사 중'], [1900, 'sus', 'half', '', '', '어제도 그랬잖아'], [1900, 'sus', 'left', '어제도 공사했어'], [1700, 'sad', 'half', '', '', '맞긴 해']]
};
function limb(x, y, L) { for (let i = 0; i < L; i++) { const a = Math.round(x + 10 + i * .8), b = Math.round(y + 2 + i * i / 26 + Math.sin(i / 3 + performance.now() / 300)); g.fillStyle = i % 5 === 2 ? '#e9f4ff' : '#9fb4ff'; const z = i > L - 6 ? 2 : 3; g.fillRect(a, b, z, z); } }
function step(n, t) { const [, face, eye, text, , mine] = DUET[gag.k][n]; bub2.textContent = mine || ''; bub2.hidden = !mine; gag.n = n; gag.t0 = t; gag.eye = eye; if (face) { if (face !== mood) feel(face); gag.face = face; } bub.textContent = text || ''; bub.hidden = !text; const mv = DUET[gag.k][n][4]; if (text) sfx('hole', .8); else if (mine) for (let i = 0; i < Math.min(6, mine.length); i++) setTimeout(() => sfx('voice', .8), i * 75); else if (mv === 'reach') sfx('tentacle', .7); else if (mv === 'spit') sfx('spit', .8); else if (eye === 'hide' && DUET[gag.k][n - 1]?.[2] !== 'hide') sfx('hide', .8); }
function duet(t) {
  const D = DUET[gag.k]; if (typing || (gag.mode ? gag.mode !== st.mode : !['home', 'talk'].includes(st.mode)) || (gag.face && mood !== gag.face)) return stop(t); /* 손님이 말을 걸면 바로 그만둔다 */
  if (t - gag.t0 > D[gag.n][0]) { if (gag.n + 1 >= D.length) return stop(t); step(gag.n + 1, t); }
  const q = Math.min(1, (t - gag.t0) / D[gag.n][0]), m = D[gag.n][4], [x, y] = hole || [0, 0]; if (m === 'reach') limb(x, y, Math.round(q * 24)); if (m === 'hold') limb(x, y, 24); if (m === 'back') limb(x, y, Math.round(24 * Math.max(0, 1 - q * 2.5)));
  if (m === 'spit') { g.fillStyle = '#8fe4ff'; const a = Math.round(x - 10 - q * 12), b = Math.round(y + 4 + q * q * 40); g.fillRect(a, b, 3, 4); g.fillRect(a + 1, b - 2, 1, 2); }
}
/* 개미를 누르면 화면은 그대로 두고 표정과 말풍선으로만 반응한다 */
function react(lines) {
  if (typing) $('line')?.click(); const t = performance.now(); if (gag?.on) stop(t); mood = '';
  DUET.react = lines.map(([a, f]) => [Math.max(1400, 800 + a.length * 90), f, '', '', '', a]); gag = { k: 'react', at: t, on: true, duet: true, mode: st.mode }; step(0, t);
}
function stop(t) { const f = gag.face; gag.on = false; bub.hidden = bub2.hidden = true; gagAt = t + 6000 + Math.random() * 7000; if (f && mood === f && !typing) feel('talk'); }
let lastDuet = '', turn = 0;
function startDuet(k) {
  const t = performance.now(), L = (NEXT.duets || []).filter(v => DUET[v]); if (!L.length || typing || !['home', 'talk'].includes(st.mode)) return false;
  if (!k) { const M = asleep(t) && L.includes('steal') ? ['steal'] : L.filter(v => v !== lastDuet || L.length < 2); k = M[Math.random() * M.length | 0]; } /* 졸고 있으면 포도를 노린다 */
  lastDuet = k; gag = { k, at: t, on: true, duet: true }; step(0, t); return true;
}
function startGag(k = NEXT.gags[Math.random() * NEXT.gags.length | 0]) {
  if (ONLY && DUET[ONLY]) return startDuet(ONLY); if (!ONLY && turn++ % 2 === 0 && startDuet()) return; if (!k) return;
  if (gag?.k === k && NEXT.gags.length > 1) k = NEXT.gags[(NEXT.gags.indexOf(k) + 1) % NEXT.gags.length];
  gag = { k, at: performance.now(), on: true }; const [text, face] = k === 'say' ? NEXT.says[Math.random() * NEXT.says.length | 0] : ['', GAG[k][2]]; bub.textContent = text; bub.hidden = !text; sfx(text ? 'hole' : k, .7);
  if (face && !typing && !asleep(performance.now()) && ['home', 'talk'].includes(st.mode)) { feel(face); gag.face = face; }
}
function drawGag(t) {
  const mine = gag?.on && gag.k === 'react';
  if (!mine && (!hole || $('game').classList.contains('form'))) { bub.hidden = bub2.hidden = true; return; }
  if (!gag?.on) { if (t > gagAt && !document.hidden) startGag(); if (!gag?.on) return; }
  if (gag.duet) duet(t); else {
    const e = t - gag.at, d = GAG[gag.k][0]; if (e > d) { gag.on = false; bub.hidden = true; gagAt = t + 7000 + Math.random() * 8000; if (gag.face && mood === gag.face && !typing) feel('talk'); return; }
    GAG[gag.k][1](calm ? d * .45 : e, ...hole);
  }
  if (!bub2.hidden) { const w = bub2.offsetWidth / 2 + 4; bub2.style.left = Math.max(w, ((W >> 1) - 17) * S) + 'px'; bub2.style.top = Math.max(bub2.offsetHeight + 4, (H - 38 - lift - (mood === 'small' ? 30 : mood === 'stomp' ? 56 : mood === 'flop' ? 70 : 52)) * S) + 'px'; }
  if (!bub.hidden) { const w = bub.offsetWidth / 2 + 4; bub.style.left = Math.max(w, Math.min($('snd').offsetLeft - w, hole[0] * S)) + 'px'; bub.style.top = Math.max(bub.offsetHeight + 4, (hole[1] - 7) * S) + 'px'; }
}
let last = 0; const loop = t => { requestAnimationFrame(loop); if (t - last > (calm ? 200 : 70)) { last = t; frame(t); } };

/* ───── 대사창과 메뉴 ───── */
const ui = $('ui'); let timer = 0;
/* 돌아가기는 어느 화면이든 맨 아래 같은 자리. 첫 화면에서만 숨긴다 */
/* 도트 로딩바. p = 0~100, 열 칸. 만드는 중이면 다음 칸이 깜빡인다 */
const gauge = (p = 0) => { const n = Math.round(p / 10), g = el('div', { className: 'gauge' + (p >= 100 ? ' full' : '') }, el('i', {}, ...Array.from({ length: 10 }, (_, k) => el('u', { className: k < n ? 'on' : k === n && p > 0 ? 'next' : '' }))), el('span', { textContent: p + '%' })); g.setAttribute('role', 'img'); g.setAttribute('aria-label', '진행 ' + p + '%'); return g; };
/* 새 공지 표시. 올린 지 7일이 안 됐고 이 기기에서 아직 안 읽은 글에만 붙는다 */
let seen = []; try { seen = JSON.parse(localStorage.getItem('gam24news')) || []; } catch { }
const nid = n => n.day + n.t, fresh = n => !seen.includes(nid(n)) && Date.now() - new Date(n.day.replace(/\./g, '-') + 'T00:00:00+09:00') < 6048e5;
const read = n => { if (seen.includes(nid(n))) return; seen = [...seen, nid(n)].filter(k => NOTICE.some(x => nid(x) === k)); try { localStorage.setItem('gam24news', JSON.stringify(seen)); } catch { } };
const newIcon = () => { const c = el('canvas', { className: 'new', width: 11, height: 11 }), x = c.getContext('2d'); ['..rrrrrrr..', '.rrrrrrrrr.', 'rrrrrrrrrrr', 'rrrwrrrwrrr', 'rrrwwrrwrrr', 'rrrwrwrwrrr', 'rrrwrrwwrrr', 'rrrwrrrwrrr', 'rrrrrrrrrrr', '.ddddddddd.', '..ddddddd..'].forEach((l, b) => [...l].forEach((k, a) => { if (k !== '.') { x.fillStyle = { r: '#ff4a55', d: '#b3263a', w: '#fff6e4' }[k]; x.fillRect(a, b, 1, 1); } })); c.setAttribute('role', 'img'); c.setAttribute('aria-label', '새 글'); return c; };
/* 내 쪽지 지우기. 한 번 더 물어보고 지운다. 우체통 서버가 지우기를 알 때만(can) 나온다 */
const drop = (code, out) => {
  const box = el('div', { className: 'drop' }), err = el('p', { className: 'err', role: 'alert' });
  const ask = () => { const yes = el('button', { className: 'b', textContent: '지우기', onclick: async () => {
    yes.disabled = true; yes.textContent = '지우는 중'; try { await mail('drop', { code }); } catch (e) { err.textContent = e.message; yes.disabled = false; yes.textContent = '지우기'; return; }
    out.replaceChildren(el('p', { className: 'wait', textContent: '쪽지를 지웠어요.' })); } }), no = el('button', { className: 'b', textContent: '그대로 두기', onclick: idle });
    box.replaceChildren(el('p', { textContent: '정말 지울까요? 답변도 함께 지워지고 되돌릴 수 없어요.' }), el('div', { className: 'row' }, yes, no), err); no.focus(); };
  const idle = () => box.replaceChildren(el('button', { className: 'b', textContent: '쪽지 지우기', onclick: ask })); idle(); return box;
};
const bar = fn => { $('back').hidden = !fn; $('back').onclick = fn ? () => fn() : null; };
const item = (t, fn, c = '', isNew) => el('button', { className: 'm ' + c, onclick: fn }, t, isNew ? newIcon() : '');
function speak(box, lines) {
  clearInterval(timer); const full = lines.map(l => (l[0][0] === '*' ? '' : '* ') + l[0]), ps = full.map(() => el('p')); box.replaceChildren(...ps); box.setAttribute('aria-label', lines.map(l => l[0]).join(' ')); let i = 0, n = 0, wait = 0; feel(lines[0][1]);
  const end = () => { clearInterval(timer); if (typing) { typing = false; if (mood !== lines.at(-1)[1]) feel(lines.at(-1)[1]); } ps.forEach((p, k) => p.textContent = full[k]); }; typing = true; box.onclick = end; if (calm) return end();
  timer = setInterval(() => { if (wait) { if (!--wait) { typing = true; feel(lines[i][1]); } return; } ps[i].textContent = full[i].slice(0, ++n); if (/[가-힣ㄱ-ㅎㅏ-ㅣ\w]/.test(full[i][n - 1])) sfx(full[i][0] === '*' && full[i][1] !== ' ' ? 'act' : 'voice'); if (n >= full[i].length) { i++; n = 0; if (i >= full.length) end(); else { typing = false; wait = 14; } } }, 34);
}
function talkBox(lines, items, key) {
  const old = $('menu')?.dataset.k === key ? $('menu').scrollTop : 0, kb = document.activeElement?.matches?.(':focus-visible') && ui.contains(document.activeElement);
  const l = el('section', { id: 'line', className: 'box' }), m = el('nav', { id: 'menu', className: 'box' }, ...items); m.dataset.k = key;
  const on = items[st.cur[key] || 0]; items.forEach((b, i) => { b.classList.toggle('on', b === on); b.addEventListener('click', () => { st.cur[key] = i; items.forEach(x => x.classList.toggle('on', x === b)); }, true); });
  view(''); bar(key !== 'home' && (() => go.home())); ui.replaceChildren(l, m); m.scrollTop = old; if (kb) on.focus(); speak(l, lines);
}
/* 화면 배치: 쪽지를 쓰는 화면은 가게 그림을 줄이고 글 칸을 넓힌다 */
function view(c, form) { ui.className = c; const G = $('game').classList, was = G.contains('full'), full = c.includes('full'); G.toggle('full', full); if (G.contains('form') !== !!form || was && !full) { G.toggle('form', !!form); size(); } }
const HELLO = [
  [['헐 손님?', 'wide'], ['아 잠만 나 아직 준비 안 됐는데', 'run'], ['......암튼 어서와', 'happy']],
  [['어 왔어?', 'hi'], ['*포도를 슬쩍 뒤로 숨기며*', 'guard'], ['편하게 봐', 'talk']],
  [['오 손님이다', 'wide'], ['*더듬이 정리하며*', 'look'], ['어서와', 'happy']]
], MORE = [[['또 머 볼래', 'talk']], [['나 신경 쓰지 말고 봐', 'talk'], ['*신경 쓰며*', 'look']], [['아 다리 저려', 'melt'], ['여섯 개 다', 'melt']], [['구경만 하고 가도 됨', 'happy'], ['진짜임', 'sad']], [['진짜 안 고를 거야?', 'sus']]]; let hi = 0, gp = 0, pk = 0; const grape = () => GRAPE[gp++ % GRAPE.length], more = () => MORE[hi++ % MORE.length];
const at = i => st.cur.home = i;
/* ALL(셒) 초록, +19(언셒) 빨강 마크 */
const marks = (safe, un) => el('span', { className: 'marks' }, ...safe ? [el('i', { className: 'sf', textContent: 'ALL', title: '전체 이용가' })] : [], ...un ? [el('i', { className: 'uf', textContent: '+19', title: '성인용' })] : []);
const chip = (t, on, fn) => { const b = el('button', { type: 'button', className: 'chip', textContent: t, onclick: () => fn(b) }); b.setAttribute('aria-pressed', on); return b; };
const one = b => b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
const head = (x, own) => el('div', { className: 'nh' }, el('b', { textContent: x.kind }), own ? el('small', { textContent: x.a ? (x.open ? '게시판에 공개됨' : '나만 보임') : '답변 전' }) : '');
function sheet(mode, title, pos = 4, back = () => go.mail(), demo = !MAIL_API) {
  st.mode = mode; at(pos); clearInterval(timer); typing = false; feel('talk'); view('wide one', true); bar(back); const f = el('div', { className: 'sheet' });
  ui.replaceChildren(el('section', { id: 'info', className: 'box' }, el('h2', { textContent: title }), !demo ? '' : el('p', { className: 'demo', textContent: '시안이에요. 쪽지가 실제로 저장되거나 전달되지 않아요.' }), f)); return f;
}
const sets = l => [...new Set(l.map(p => p.s || ''))], shown = () => { const l = pics(st.album).filter(p => !st.work || p.w === st.work); return sets(l).flatMap(s => l.filter(p => (p.s || '') === s)); }, nameOf = p => p.s ? p.t + ' · ' + p.s : p.t;
const pics = t => GALLERY.find(x => x.t === t)?.pics || [];
const go = { 
  home(lines) { st.mode = 'home'; talkBox(lines || more(), [item('구경하기', () => go.buy(st.sel)), item('갤러리', () => go.gallery()), item('작업 현황', go.save), item('공지', () => go.news(), '', NOTICE.some(fresh)), item('문의하기', go.mail), item('말 걸기', () => go.talk()), item('나가기', go.bye)], 'home'); },
  talk(lines, q) { st.mode = 'talk'; at(5); if (q !== undefined) st.cur.talk = q; talkBox(lines || [['어 말해', 'talk'], ['포도 얘기면 안 들림', 'sus']], [...TALK.map(([q, a]) => item(q, () => go.talk(a === GRAPE ? grape() : a)))], 'talk'); },
  mail(lines) { if (!MAIL_API) { st.mode = 'mail'; at(4); return talkBox([['우체통 아직 조립 중', 'look'], ['조금만 기다려', 'happy']], [], 'mail'); } st.mode = 'mail'; at(4); talkBox(Array.isArray(lines) ? lines : [['할 말 있으면 여기 넣어', 'hi'], ['이름은 안 써도 됨', 'talk']], [item('쪽지 쓰기', go.write), item('답변 게시판', go.board), item('내 쪽지 확인', () => go.check())], 'mail'); },
  write() {
    const d = { kind: KINDS[0] }, f = sheet('write', '쪽지 쓰기');
    const ta = el('textarea', { id: 'msg', maxLength: 500, rows: 5, placeholder: '하고 싶은 말' }), n = el('small', { textContent: '0 / 500' }), err = el('p', { className: 'err', role: 'alert' }); ta.oninput = () => { n.textContent = `${ta.value.length} / 500`; err.textContent = ''; };
    const hide = el('input', { type: 'checkbox' }), trap = el('input', { type: 'text', name: 'website', className: 'vh', tabIndex: -1, autocomplete: 'off', ariaHidden: 'true' }), chips = el('div', { className: 'chips', role: 'group', ariaLabel: '쪽지 종류' }, ...KINDS.map(k => chip(k, k === d.kind, b => { d.kind = k; one(b); })));
    const go1 = el('button', { className: 'b', textContent: '우체통에 넣기', onclick: async () => {
      const text = ta.value.trim(); if (!text) { err.textContent = '내용을 먼저 써 주세요.'; sfx('err'); ta.focus(); return; }
      go1.disabled = true; go1.textContent = '넣는 중'; let code; try { code = (await mail('send', { kind: d.kind, text, secret: hide.checked, website: trap.value })).code; } catch (e) { err.textContent = e.message; go1.disabled = false; go1.textContent = '우체통에 넣기'; return; }
      post = performance.now(); sfx('post'); if (!f.isConnected) go.home();
      const s = sheet('sent', '넣었어요'); feel('hi'); s.append(el('p', { textContent: '답변은 이 번호로 확인해요. 꼭 적어 두세요.' }), el('p', { className: 'code', textContent: code }), el('button', { className: 'b', textContent: '내 쪽지 확인', onclick: () => go.check(code) }));
    } });
    f.append(chips, el('label', { htmlFor: 'msg', className: 'vh', textContent: '쪽지 내용' }), ta, n, trap, el('label', { className: 'chk' }, hide, '답변을 나만 볼래요'), err, go1);
  },
  async board() {
    const f = sheet('board', '답변 게시판'), wait = el('p', { className: 'wait', textContent: '가져오는 중' }); f.append(wait); let all; try { all = (await mail('board')).list; } catch (e) { wait.textContent = e.message; return; } if (!f.isConnected) return;
    const out = el('div', { className: 'sheet' }), show = k => { st.tab = k; const l = all.filter(x => k === '전체' || x.kind === k); out.replaceChildren(...l.length ? l.map(x => el('article', { className: 'note' }, head(x), el('p', { textContent: x.text }), el('p', { className: 'ans', textContent: x.a }))) : [el('p', { className: 'wait', textContent: '아직 여기엔 답변이 없어요.' })]); };
    const tabs = ['전체', ...KINDS], cur = tabs.includes(st.tab) ? st.tab : '전체';
    f.replaceChildren(el('div', { className: 'chips', role: 'group', ariaLabel: '종류별로 보기' }, ...tabs.map(k => chip(`${k} ${k === '전체' ? all.length : all.filter(x => x.kind === k).length}`, k === cur, b => { one(b); show(k); }))), out); show(cur);
  },
  check(code) {
    const f = sheet('check', '내 쪽지 확인'), inp = el('input', { id: 'code', type: 'text', placeholder: MAIL_API ? '포도-ABCD-EFGH' : '포도-1234', value: typeof code === 'string' ? code : '', autocomplete: 'off' }), out = el('div', { ariaLive: 'polite' });
    const find = async () => { if (!inp.value.trim()) return inp.focus(); let x; out.replaceChildren(el('p', { className: 'wait', textContent: '찾는 중' })); try { x = (await mail('check', { code: inp.value })).note; } catch (e) { return out.replaceChildren(el('p', { className: 'err', textContent: e.message })); } out.replaceChildren(x ? el('article', { className: 'note' }, head(x, 1), el('p', { textContent: x.text }), el('p', { className: x.a ? 'ans' : 'wait', textContent: x.a || '아직 답변 전이에요.' }), x.can ? drop(inp.value, out) : '') : el('p', { className: 'err', textContent: '그 번호로 넣은 쪽지가 없어요. 번호를 다시 확인해 주세요.' })); };
    f.append(el('label', { htmlFor: 'code', textContent: '쪽지 넣을 때 받은 번호' }), el('div', { className: 'row' }, inp, el('button', { className: 'b', textContent: '확인', onclick: find })), out); inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) find(); }; if (inp.value) find();
  },
  bye() { st.mode = 'bye'; at(6); talkBox([['어 가? 잘가', 'sad'], ['......', 'look'], ['안 가네', 'sus']], [item('다시 구경하기', () => go.home([['어 손님', 'hi'], ['*처음 본 척하며*', 'look']]))], 'bye'); },
  gallery(k, w) { /* k 없이 부르면(사진 보고 돌아올 때) 보던 자리로 */
    const back = typeof k !== 'string' && st.scroll || 0;     const cur = GALLERY.find(x => x.t === (typeof k === 'string' ? k : st.album)) || GALLERY[0]; if (typeof k === 'string') st.work = w; st.album = cur.t;
    const f = sheet('gallery', '갤러리', 1, () => go.home(), false), ws = [...new Set(cur.pics.map(p => p.w).filter(Boolean))]; if (!ws.includes(st.work)) st.work = ''; const l = shown();
    f.append(el('div', { className: 'chips', role: 'group', ariaLabel: '앨범 고르기' }, ...GALLERY.map(x => chip(x.t, x === cur, () => go.gallery(x.t)))));
    if (ws.length > 1 && !cur.fold) f.append(el('div', { className: 'chips sub', role: 'group', ariaLabel: '작품별로 보기' }, ...['', ...ws].map(v => chip(v || '전체', v === st.work, () => go.gallery(cur.t, v)))));
    const sub = f.querySelector('.sub'), on = sub?.querySelector('[aria-pressed=true]'); if (on) sub.scrollLeft = on.offsetLeft - sub.offsetLeft - 60; /* 작품 탭은 한 줄로 옆으로 밀고, 고른 탭이 늘 보이게 */
    const isOpen = s => st.open[cur.t + s] ?? s === sets(l)[0]; /* 테마는 첫 번째만 펼친 채로 시작 */
    const soon = () => el('div', { className: 'pic none' }, ant(), el('span', { textContent: '업로드 예정' }));
    const card = p => el('button', { className: 'pic', ariaLabel: nameOf(p) + ' 크게 보기', onclick: () => { st.scroll = $('info').scrollTop; go.pic(l.filter(x => x.src).indexOf(p)); } }, el('img', { src: p.src, alt: '', loading: 'lazy' }), el('span', { textContent: p.t }));
    if (l.length) for (const s of sets(l)) {
      const m = l.filter(p => (p.s || '') === s), box = el('div', { className: 'pics' }, ...m.map(p => p.src ? card(p) : soon())); if (!s) { f.append(box); continue; }
      const t = el('button', { type: 'button', className: 'fold' }, el('b', { textContent: s }), el('small', { textContent: m[0].src ? m.length + '장' : '준비 중' })), set = o => { box.hidden = !o; t.setAttribute('aria-expanded', o); }; set(isOpen(s)); t.onclick = () => { st.open[cur.t + s] = box.hidden; set(box.hidden); };
      f.append(el('h3', {}, t), box);
    }
    else f.append(el('div', { className: 'pics' }, ...[0, 1, 2, 3].map(soon)));
    $('info').scrollTop = back;
  },
  pic(i) {
    const l = shown().filter(p => p.src), n = l.length, p = l[i]; if (!p) return go.gallery(); const f = sheet('pic', nameOf(p), 1, () => go.gallery(), false); feel('love');
    if (p.href) f.append(el('a', { className: 'b go', href: p.href, target: '_blank', rel: 'noopener', textContent: p.go || '들어가기' }));
    if (n > 1) f.append(el('div', { className: 'row' }, el('button', { className: 'b', textContent: '이전', onclick: () => go.pic((i + n - 1) % n) }), el('span', { textContent: `${i + 1} / ${n}` }), el('button', { className: 'b', textContent: '다음', onclick: () => go.pic((i + 1) % n) })));
    f.append(el('img', { className: 'big', src: p.src, alt: nameOf(p) }), p.w || p.d ? el('p', { textContent: [p.w, p.d].filter(Boolean).join('\n') }) : '');
  },
  news(k) { /* k 없음 = 목록, 있으면 그 글 */
    const n = NOTICE[k]; if (n) read(n); st.mode = 'news'; at(3); feel('talk'); clearInterval(timer); typing = false; view('wide');
    const tag = n => el('span', { className: 'tag t' + (['안내', '일정', '휴식', '이벤트'].indexOf(n.k) + 1), textContent: n.k });
    ui.replaceChildren(el('section', { className: 'box' }, el('div', { textContent: n ? '* 다 읽으면 접어서 도로 붙여 놔' : '* 공지 붙여 둠. 테이프가 좀 모자랐음' })), n
      ? el('section', { className: 'box post' }, el('div', { className: 'head' }, tag(n), el('h2', { textContent: n.t }), el('small', { textContent: n.day })), ...n.d.map(x => x.startsWith('- ') ? el('p', { className: 'li', textContent: x.slice(2) }) : el('p', { textContent: x })))
      : el('section', { className: 'box' }, ...NOTICE.map((n, k) => el('button', { className: 'news', onclick: () => go.news(k) }, tag(n), el('b', {}, n.t, fresh(n) ? newIcon() : ''), el('small', { textContent: n.day })))));
    bar(() => n ? go.news() : go.home());
  },
  save() {
    st.mode = 'save'; at(2); feel('talk'); clearInterval(timer); typing = false; view('wide');
    ui.replaceChildren(el('section', { className: 'box' }, el('div', { textContent: '* 저 안에서 파는 중. 헬멧은 그냥 멋임' })), el('section', { className: 'box' }, ...SLOTS.map(s => el('div', { className: 'slot' }, el('h2', {}, s.t, marks(s.safe, s.un)), gauge(s.p), el('p', {}, el('b', { textContent: s.s })), el('p', { textContent: s.d }), pics('작업 중').some(p => p.w === s.w && p.src) ? el('button', { className: 'b see', textContent: '그림 보기', onclick: () => { st.open['작업 중' + s.w] = true; go.gallery('작업 중'); } }) : ''))));
    bar(() => go.home());
  },
  buy(i, who = 0) {
    Object.assign(st, { mode: 'buy', sel: i, who }); at(0); clearInterval(timer); typing = false; const w = WORKS[i], n = w.cast.length;
    const nm = el('b'), turn = d => { st.who = (st.who + d + n) % n; name(); }, name = () => { const s = DOLLS[w.cast[st.who]].n; nm.textContent = n > 1 ? `${s} ${st.who + 1}/${n}` : s; $('tag').textContent = s; }; pick = k => { st.who = k; name(); };
    const row = el('div', { id: 'who' }); if (n > 1) row.append(el('button', { textContent: '◀', ariaLabel: '이전 캐릭터', onclick: () => turn(-1) }), nm, el('button', { textContent: '▶', ariaLabel: '다음 캐릭터', onclick: () => turn(1) })); else { row.append(nm); row.style.cssText = 'min-height:44px;justify-content:center'; }
    const b = el('div', { id: 'go' }), a = (h, t, c) => b.append(el('a', { className: 'b ' + c, href: h, target: '_blank', rel: 'noopener', textContent: t })); if (w.safe) a(w.safe, 'ALL 버전', 'sfb'); if (w.un) a(w.un, '+19 버전', 'ufb'); if (w.wait) b.append(el('span', { textContent: w.wait }));
    const N = WORKS.length, arrow = (t, l, d) => el('button', { textContent: t, ariaLabel: l, onclick: () => { go.buy((i + d + N) % N); if (kb) ui.querySelector(`[aria-label="${l}"]`).focus(); } }), kb = document.activeElement?.matches?.(':focus-visible');
    const no = el('small', { textContent: `${i + 1} / ${N}` }); no.append(marks(w.safe || w.wait, w.un || w.wait));
    view('wide one buy'); bar(() => go.home()); ui.replaceChildren(el('section', { id: 'info', className: 'box' }, el('div', { id: 'which' }, arrow('◀', '이전 작품', -1), el('div', {}, el('h2', { textContent: w.t }), no), arrow('▶', '다음 작품', 1)), el('p', { className: 'ln', textContent: w.line }), row, el('p', { className: 'pitch', textContent: '* ' + PITCH[w.id][0] }), b, el('button', { className: 'b all', textContent: '작품 전체 목록', onclick: go.list })));
    feel(PITCH[w.id][1]); name();
  },
  list() {
    const f = sheet('list', '작품 전체 목록', 0, () => go.buy(st.sel), false), ls = WORKS.map((v, k) => { const e = item(v.t, () => go.buy(k), k === st.sel ? 'on' : ''), c = el('canvas', { width: props[k].width, height: props[k].height }); c.getContext('2d').drawImage(props[k], 0, 0); e.prepend(c); e.append(marks(v.safe || v.wait, v.un || v.wait)); e.setAttribute('aria-current', k === st.sel); return e; });
    view('wide one full', true); f.id = 'list'; f.append(...ls); ls[st.sel].scrollIntoView({ block: 'nearest' });
  }
}; let pick = () => { };
cv.onclick = e => {
  const x = e.offsetX / S, y = e.offsetY / S, s = [...seats].reverse().find(s => x > s.x + 2 && x < s.x + 32 && y > s.y && y < s.y + 41); if (s) return pick(s.k);
  const p = spots.find(p => x >= p.x - 1 && x < p.x + 21 && y >= p.y - 4 && y < p.y + 25); if (p) return go.buy(p.i);
  if (x > W - 34 && y > H - 46) return go.mail();
  if (st.mode !== 'buy' && Math.abs(x - W / 2 + 13) < 68 && y > H - 34) { tilt = 1 - tilt; swing = performance.now(); sfx('flap'); if (st.mode === 'home' || st.mode === 'talk') { const l = $('line'); if (l) speak(l, SIGN[tilt]); } return; }
  if (hole && Math.hypot(x - hole[0], y - hole[1]) < 18) { if (!gag?.on) startGag(); return; }
  const T = H - 38 - lift; if (x > W / 2 - 6 && x < W / 2 + 32 && y > T - 70 && y < T - 24) return react(grape());
  if (Math.abs(x - W / 2) < 36 && y > T - 50 && y < T + 6) react(POKE[pk++ % POKE.length]);
};
addEventListener('keydown', e => {
  if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.code === 'Escape' && st.mode !== 'home') return go.home(); const d = { ArrowDown: 1, ArrowUp: -1 }[e.code]; if (!d) { if (st.mode === 'buy' && /^Arrow(Left|Right)$/.test(e.code)) { const n = WORKS[st.sel].cast.length; pick((st.who + (e.code === 'ArrowLeft' ? n - 1 : 1)) % n); } return; }
  const b = [...ui.querySelectorAll('button,a'), ...$('back').hidden ? [] : [$('back')]], k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + d + b.length) % b.length]?.focus();
});
addEventListener('resize', size); size(); feel('talk'); document.fonts?.load('700 22px G', '갬24 상점').then(size, () => { });
const h = self.claude?.hot; h?.snapshot?.(() => st); const boot = d => { if (d) { st.cur = d.cur || {}; st.tab = d.tab; st.album = d.album; st.work = d.work; } boot2(d); }, boot2 = d => d && d.mode === 'buy' ? go.buy(d.sel, d.who) : d && d.mode !== 'home' && go[d.mode] ? go[d.mode]() : go.home(HELLO[Math.random() * HELLO.length | 0]); h?.ready ? h.ready(boot) : boot(h?.data);
requestAnimationFrame(loop);
}
