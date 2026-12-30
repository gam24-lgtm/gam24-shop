/* 가게 브금. 음원 파일 없이 브라우저가 직접 연주하는 8비트 곡(이 사이트용으로 새로 쓴 곡)
   한 줄 = 한 마디(8분음표 8칸). 숫자 = 음 높이, '-' = 앞 음 이어가기, 0 = 쉼 */
const BGM = {
  tempo: 108,
  tune: ['72 - 69 72 77 - 72 -', '74 - 69 74 77 - - 0', '70 - 74 70 67 - 69 70', '72 - 70 67 64 - - 0', '69 - 72 69 65 - 69 72', '74 - 72 74 78 - 74 -', '79 77 74 70 72 - 76 -', '77 - 0 72 77 - 0 0',
    '74 77 - 74 70 - 74 -', '73 77 - 73 70 - - 0', '72 69 - 72 77 - 76 77', '78 - 76 74 72 - 69 -', '70 74 - 79 77 - 74 -', '76 - 74 72 70 - 67 -', '69 72 - 69 68 71 - 68', '67 - 0 67 72 0 72 0'].map(b => b.split(' ')),
  /* [베이스 두 음, 화음] */
  chord: { F: [[41, 48], [60, 65, 69]], Dm: [[38, 45], [57, 62, 65]], Gm: [[43, 38], [58, 62, 67]], C: [[36, 43], [58, 60, 64]], D: [[38, 45], [57, 60, 66]], Bb: [[46, 41], [58, 62, 65]], Bbm: [[46, 41], [58, 61, 65]], o: [[41, 44], [59, 62, 68]], GC: [[43, 36], [58, 62, 64]] },
  form: 'F Dm Gm C F D GC F Bb Bbm F D Gm C o C'.split(' '),
  /* ctx 에 start 초부터 한 마디 n 을 그린다 */
  bar(ctx, out, n, start) {
    const e = 30 / this.tempo, at = i => start + (i + (i % 2 ? .16 : 0)) * e, N = n % 16, L = this.tune[N], [bass, ch] = this.chord[this.form[N]], hz = m => 440 * 2 ** ((m - 69) / 12);
    const play = (m, t, d, type, v) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = hz(m); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + .008); a.gain.exponentialRampToValueAtTime(v * .45, t + d * .6); a.gain.linearRampToValueAtTime(0, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d + .02); };
    L.forEach((x, i) => { if (x === '-' || x === '0') return; let k = 1; while (L[i + k] === '-') k++; play(+x, at(i), k * e * .88, 'square', .085); if (n % 32 > 15) play(+x - 12, at(i), k * e * .7, 'triangle', .07); });
    [0, 4].forEach((i, k) => play(bass[k], at(i), e * 1.7, 'triangle', .3)); [2, 6].forEach(i => ch.forEach(m => play(m, at(i), e * .5, 'square', .02)));
    for (const i of [2, 5, 6]) { const s = ctx.createBufferSource(), a = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = this.hiss(ctx); f.type = 'highpass'; f.frequency.value = 6000; a.gain.setValueAtTime(i === 5 ? .03 : .06, at(i)); a.gain.exponentialRampToValueAtTime(.001, at(i) + .05); s.connect(f).connect(a).connect(out); s.start(at(i)); s.stop(at(i) + .06); }
    return e * 8;
  },
  hiss(ctx) { if (this.buf) return this.buf; const b = ctx.createBuffer(1, ctx.sampleRate * .1 | 0, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return this.buf = b; }
};
{
  const b = document.getElementById('bgm'), mem = { get: () => { try { return localStorage.getItem('gam24bgm'); } catch { } }, set: v => { try { localStorage.setItem('gam24bgm', v); } catch { } } };
  let ctx, out, n = 0, next = 0, on = false, timer;
  const show = () => { b.textContent = on ? '브금 끄기' : '브금 켜기'; b.setAttribute('aria-pressed', on); };
  const tick = () => { if (ctx.state !== 'running') return; if (next < ctx.currentTime) next = ctx.currentTime + .08; while (next < ctx.currentTime + 1) next += BGM.bar(ctx, out, n++, next); };
  const set = v => { on = v; mem.set(v ? '1' : '0'); show(); if (v) { if (!ctx) { ctx = new (window.AudioContext || webkitAudioContext)(); out = ctx.createGain(); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 5200; out.gain.value = 1.1; out.connect(f).connect(ctx.destination); } ctx.resume().then(tick); clearInterval(timer); timer = setInterval(tick, 250); } else { clearInterval(timer); ctx?.suspend(); } };
  b.onclick = () => set(!on); show();
  /* 지난번에 켜 뒀으면 처음 화면을 누를 때 다시 켠다(브라우저가 저절로 소리 나는 걸 막아서) */
  if (mem.get() === '1') addEventListener('click', e => { if (!on && !e.target.closest?.('#snd')) set(true); }, { once: true });
  document.addEventListener('visibilitychange', () => { if (on && ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
}
