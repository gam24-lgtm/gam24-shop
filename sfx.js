/* 효과음. 음원 파일 없이 브라우저가 직접 내는 8비트 소리. 소리를 바꾸려면 SFX 표만 고치면 된다
   n(시작 음높이, 끝 음높이, 언제, 길이, 모양, 크기) = 음 / z(언제, 길이, 크기, 낮은 소리부터 자를 높이) = 바람·물 같은 잡음 */
/* 소리 버튼 도트 아이콘. 켜지면 초록, 꺼지면 회색에 빨간 X */
function soundIcon(b, kind, on, name) {
  const M = { note: ['....#####', '....#####', '....#...#', '....#...#', '....#...#', '.####.###', '#########', '.##...##.'], horn: ['...#.....', '..##...#.', '####.#..#', '####..#.#', '####..#.#', '####.#..#', '..##...#.', '...#.....'] }[kind];
  const c = document.createElement('canvas'); c.width = c.height = 17; const x = c.getContext('2d'); x.fillStyle = '#0c0810'; x.fillRect(1, 0, 15, 17); x.fillRect(0, 1, 17, 15);
  x.fillStyle = on ? '#4be05c' : '#b3a6a8'; M.forEach((l, j) => [...l].forEach((k, i) => { if (k === '#' && (on || kind !== 'horn' || i < 4)) x.fillRect(4 + i, 4 + j, 1, 1); }));
  if (!on) { x.fillStyle = '#ff4a55'; for (let i = 0; i < 4; i++) { x.fillRect(10 + i, 9 + i, 1, 1); x.fillRect(13 - i, 9 + i, 1, 1); } }
  b.replaceChildren(c); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', name); b.title = name + (on ? ' 끄기' : ' 켜기');
}
const SFX = {
  /* 버튼 */
  tap: (n) => n(620, 760, 0, .05, 'square', .10), back: (n) => n(560, 380, 0, .07, 'square', .10), err: (n) => { n(200, 190, 0, .09, 'square', .12); n(160, 150, .1, .14, 'square', .12); },
  flap: (n, z) => { z(0, .07, .16, 900); z(.1, .06, .12, 1200); z(.2, .08, .1, 900); }, post: (n, z) => { z(0, .1, .12, 2500); n(150, 90, .38, .1, 'triangle', .5); n(660, 660, .55, .08, 'square', .08); n(990, 990, .64, .16, 'square', .08); },
  /* 말소리 */
  voice: (n) => { const f = 300 + Math.random() * 90; n(f, f * .94, 0, .045, 'square', .11); }, act: (n, z) => z(0, .03, .05, 3000), hole: (n) => { for (let i = 0; i < 4; i++) { const f = 105 + Math.random() * 45; n(f, f * .85, i * .085, .075, 'triangle', .42); } },
  /* 개미 표정과 행동. 이름 = 표정 이름 */
  hi: (n) => [523, 659, 784].forEach((f, i) => n(f, f, i * .07, .08, 'square', .09)), happy: (n) => { n(659, 784, 0, .08, 'square', .08); n(784, 880, .1, .1, 'square', .08); }, love: (n) => [784, 988, 1175, 1568].forEach((f, i) => n(f, f, i * .06, .12, 'triangle', .2)),
  wide: (n) => n(420, 1250, 0, .1, 'square', .1), look: (n) => { n(392, 370, 0, .09, 'triangle', .22); n(440, 494, .13, .11, 'triangle', .22); }, sus: (n) => { n(196, 185, 0, .14, 'square', .08); n(175, 156, .17, .2, 'square', .08); }, glare: (n) => n(130, 104, 0, .28, 'sawtooth', .09),
  no: (n) => [0, .09, .18].forEach(t => n(233, 175, t, .06, 'square', .11)), guard: (n, z) => { [0, .05, .1, .15].forEach(t => z(t, .025, .13, 2000)); n(330, 620, .2, .08, 'square', .09); }, sad: (n) => [440, 370, 294].forEach((f, i) => n(f, f * .95, i * .15, .15, 'triangle', .24)),
  tickle: (n) => [0, .07, .14, .21, .28].forEach((t, i) => n(i % 2 ? 940 : 780, 860, t, .045, 'square', .08)), flop: (n, z) => { n(900, 180, 0, .3, 'square', .08); n(110, 50, .31, .14, 'triangle', .4); z(.31, .07, .14, 300); }, melt: (n) => n(480, 90, 0, .7, 'triangle', .26), small: (n) => [700, 880, 1110, 1400].forEach((f, i) => n(f, f, i * .08, .05, 'square', .06)),
  run: (n, z) => { for (let i = 0; i < 12; i++) z(i * .06, .025, .13, 1500); n(300, 900, 0, .4, 'square', .05); }, lift: (n) => [0, .42, .84].forEach(t => n(140, 210, t, .16, 'square', .1)), derp: (n) => { for (let i = 0; i < 6; i++) n(i % 2 ? 330 : 520, i % 2 ? 520 : 330, i * .11, .11, 'triangle', .2); },
  away: (n) => { n(1175, 1320, 0, .16, 'sine', .13); n(1320, 1047, .2, .24, 'sine', .13); }, stomp: (n, z) => [0, .19, .38].forEach(t => { n(120, 55, t, .1, 'triangle', .4); z(t, .04, .12, 400); }), up: (n) => n(500, 740, 0, .12, 'triangle', .2),
  /* 구멍 */
  water: (n, z) => { z(0, 2.6, .035, 1400); for (let i = 0; i < 9; i++) { const f = 700 + Math.random() * 600; n(f, f * 1.5, .5 + i * .3 + Math.random() * .1, .06, 'sine', .11); } }, bubble: (n) => { for (let i = 0; i < 6; i++) n(360 + i * 60, 800 + i * 80, i * .5, .07, 'sine', .15); },
  tentacle: (n) => { n(150, 240, 0, .5, 'sine', .24); n(230, 150, .55, .5, 'sine', .22); }, spit: (n, z) => { z(0, .14, .2, 1800); n(700, 240, .32, .16, 'sine', .2); }, hide: (n) => n(720, 210, 0, .09, 'triangle', .22)
};
const sfx = (() => {
  let ctx, on = true, last = 0, buf; try { on = localStorage.getItem('gam24sfx') !== '0'; } catch { }
  const play = (name, vol = 1, c = ctx, out = c.destination, t0 = c.currentTime + .01) => {
    const g = c.createGain(); g.gain.value = vol * .9; g.connect(out);
    const env = (t, d, v) => { const a = c.createGain(); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + .005); a.gain.linearRampToValueAtTime(0, t + d); a.connect(g); return a; };
    SFX[name]((a, b, t, d, type, v) => { const o = c.createOscillator(); t += t0; o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + d); o.connect(env(t, d, v)); o.start(t); o.stop(t + d + .01); }, (t, d, v, hp) => {
      if (!buf) { buf = c.createBuffer(1, c.sampleRate, c.sampleRate); const x = buf.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(), f = c.createBiquadFilter(); t += t0; s.buffer = buf; s.loop = true; f.type = 'highpass'; f.frequency.value = hp; s.connect(f).connect(env(t, d, v)); s.start(t); s.stop(t + d + .01); });
  };
  const say = (name, vol) => { if (!on || !SFX[name] || ctx?.state !== 'running' || document.hidden) return; const t = performance.now(); if (name === 'voice') { if (t - last < 60) return; last = t; } play(name, vol); };
  say.play = play; const b = document.getElementById('sfx'), show = () => { soundIcon(b, 'horn', on, '효과음'); }; show();
  b.onclick = () => { on = !on; try { localStorage.setItem('gam24sfx', on ? '1' : '0'); } catch { } show(); say('tap'); };
  /* 브라우저는 손님이 한 번 누른 다음부터 소리를 허락한다 */
  addEventListener('click', e => {
    if (!on) return; if (!ctx) ctx = new (window.AudioContext || webkitAudioContext)(); const q = e.target.closest?.('#ui button,#ui a,#back'), go = () => { if (q) say(q.classList.contains('back') ? 'back' : 'tap'); }; ctx.state === 'running' ? go() : ctx.resume().then(go);
  }, true);
  return say;
})();
