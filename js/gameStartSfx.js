/**
 * 게임 시작 효과음 (판타지풍 마법 차임, 약 3초)
 * - 홈 화면에서 게임을 시작할 때 재생됩니다. 홈 브금이 뚝 끊기지 않도록 이 소리 아래로 브금이 서서히 꺼집니다.
 * - 파일 없이 Web Audio로 합성합니다 (engine.js의 발자국 소리와 같은 방식).
 * - 구성: 바람 같은 스윕 → 하프 아르페지오 상승 → 종소리 화음이 피어나며 반짝임이 흩어짐.
 *   홈 브금 조성(C장조)에 맞춘 Cmaj9 화음이라 페이드아웃되는 브금과 겹쳐도 어울립니다.
 */
export function playGameStart(engine, now) {
  const ctx = engine.audioCtx;
  const vol = 0.2;
  const t0 = now + 0.02;

  const master = ctx.createGain();
  master.gain.value = vol;
  master.connect(ctx.destination);

  // 잔향: 길이가 다른 두 개의 피드백 딜레이 + 고음 깎기
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  master.connect(wet);
  [[0.137, 0.5, -0.3], [0.211, 0.45, 0.3]].forEach(([time, fbAmt, panAmt]) => {
    const dl = ctx.createDelay(1);
    dl.delayTime.value = time;
    const fb = ctx.createGain();
    fb.gain.value = fbAmt;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3800;
    wet.connect(dl);
    dl.connect(lp).connect(fb).connect(dl);
    let out = ctx.destination;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = panAmt;
      p.connect(ctx.destination);
      out = p;
    }
    const tail = ctx.createGain();
    tail.gain.value = vol;
    fb.connect(tail).connect(out);
  });

  const panned = (panAmt) => {
    if (!ctx.createStereoPanner) return master;
    const p = ctx.createStereoPanner();
    p.pan.value = panAmt;
    p.connect(master);
    return p;
  };
  const tone = (freq, t, peak, attack, decay, type = 'sine', out = master, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.detune.setValueAtTime(detune, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  };

  // 1) 마법 바람 스윕 (노이즈가 위로 쓸려 올라감)
  if (!engine.sfxNoise) {
    const len = Math.floor(ctx.sampleRate * 2);
    engine.sfxNoise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = engine.sfxNoise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = engine.sfxNoise;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 2.5;
  bp.frequency.setValueAtTime(500, t0);
  bp.frequency.exponentialRampToValueAtTime(5200, t0 + 0.7);
  bp.frequency.exponentialRampToValueAtTime(7000, t0 + 1.6);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.exponentialRampToValueAtTime(0.22, t0 + 0.55);
  ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);
  noise.connect(bp).connect(ng).connect(master);
  noise.start(t0, 0, 1.7);

  // 2) 하프 아르페지오 상승 (G3 → G5)
  const arp = [196.0, 261.63, 329.63, 392.0, 493.88, 587.33, 659.25, 783.99];
  arp.forEach((f, i) => {
    const t = t0 + i * 0.06;
    const out = panned(-0.4 + (i / (arp.length - 1)) * 0.8);
    tone(f, t, 0.32, 0.005, 1.8, 'triangle', out);
    tone(f * 2, t, 0.07, 0.003, 0.5, 'sine', out);
  });

  // 3) 종소리 화음이 피어남 (Cmaj9: C5 E5 G5 B5 D6) + 아래 받침음 C3
  const bloom = t0 + 0.5;
  [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
    const out = panned([-0.25, 0.2, -0.1, 0.3, 0][i]);
    tone(f, bloom + i * 0.012, 0.16, 0.02, 3.2, 'sine', out, -4);
    tone(f, bloom + i * 0.012, 0.16, 0.02, 3.2, 'sine', out, 4);
    tone(f * 2.76, bloom + i * 0.012, 0.03, 0.005, 0.6, 'sine', out); // 종 특유의 배음
  });
  const pad = ctx.createOscillator();
  pad.type = 'sine';
  pad.frequency.value = 130.81;
  const pg = ctx.createGain();
  pg.gain.setValueAtTime(0.0001, t0 + 0.2);
  pg.gain.exponentialRampToValueAtTime(0.18, bloom + 0.1);
  pg.gain.exponentialRampToValueAtTime(0.0001, bloom + 2.8);
  pad.connect(pg).connect(master);
  pad.start(t0 + 0.2);
  pad.stop(bloom + 2.9);

  // 4) 반짝이는 가루 (높은 음이 무작위로 톡톡)
  const sparkle = [2093.0, 2349.32, 2637.02, 3135.96, 3520.0, 4186.01];
  for (let i = 0; i < 16; i++) {
    const t = t0 + 0.35 + Math.random() * 1.5;
    const f = sparkle[Math.floor(Math.random() * sparkle.length)];
    tone(f, t, 0.035 + Math.random() * 0.035, 0.002, 0.18 + Math.random() * 0.2, 'sine', panned(Math.random() * 1.6 - 0.8));
  }
}
