/**
 * 회차 전환 연출: 짙은 갈색 화면 아래의 손전등이 켜지고,
 * 렌즈에서 은은한 금빛 부채꼴 빛이 퍼지며 "제N장 / 제목"이 자주색 글씨로 떠오릅니다.
 * (색감: 촛불 금빛 시안 B — 본문 양피지 톤에 맞춤)
 *
 * 사용법:
 *   playChapterTransition({
 *     label: '제2장',      // 화면에는 "제2장. 첫 날"로 표시
 *     title: '첫 날',
 *     sound: true,
 *     onCovered: () => { ...화면이 완전히 가려진 뒤 다음 회차를 그리는 코드... }
 *   }).then(() => { ...연출이 끝난 뒤... });
 *
 * 화면을 누르면 연출을 건너뜁니다.
 */

const VB_W = 390;
const VB_H = 844;
const LENS = { x: 195, y: 640, r: 20 };
const OPEN_W = 330;

let root = null;
let running = null;
let audioCtx = null;

function ensureDom() {
  if (root) return root;
  const style = document.createElement('style');
  style.id = 'chapter-transition-style';
  style.textContent = `
.chapter-transition{position:fixed;inset:0;z-index:100000;background:#1E1712;opacity:0;pointer-events:none;transition:opacity .35s ease;display:grid;place-items:center;overflow:hidden;-webkit-tap-highlight-color:transparent}
.chapter-transition.is-visible{opacity:1;pointer-events:auto}
.chapter-transition .ct-stage{position:relative;height:100%;aspect-ratio:${VB_W}/${VB_H};max-width:100%}
.chapter-transition svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.chapter-transition .ct-text{position:absolute;left:0;right:0;top:32%;padding:0 12%;text-align:center;color:#6A2E35;opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s ease;font-family:"Nanum Myeongjo","Noto Serif KR","AppleMyungjo",serif}
.chapter-transition.is-titled .ct-text{opacity:1;transform:none}
.chapter-transition .ct-label{display:block;font-size:clamp(14px,2.2vh,17px);font-weight:700;letter-spacing:.08em;margin-bottom:.55em}
.chapter-transition .ct-label:empty{display:none}
.chapter-transition .ct-seq{position:absolute;left:6%;right:6%;top:14%;display:flex;flex-direction:column;align-items:center;gap:14px;pointer-events:none}
.chapter-transition .ct-seq-item{opacity:0;transform:translateY(8px);transition:opacity .5s ease,transform .5s ease;text-align:center;word-break:keep-all;max-width:100%}
.chapter-transition .ct-seq-item.is-in{opacity:1;transform:none}
.chapter-transition .ct-seq-status{padding:8px 16px;border:1px solid rgba(120,220,255,.75);background:rgba(18,32,58,.88);color:#DDF6FF;font:700 clamp(13px,2vh,16px)/1.4 "Pretendard","Noto Sans KR",sans-serif;letter-spacing:.02em;box-shadow:0 0 14px rgba(110,220,255,.5),inset 0 0 10px rgba(110,220,255,.25);border-radius:3px}
.chapter-transition .ct-seq-text{color:#4A2A20;font:600 clamp(14px,2.1vh,17px)/1.6 "Nanum Myeongjo","Noto Serif KR","AppleMyungjo",serif}
.chapter-transition .ct-fly{position:absolute;opacity:0;transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1);pointer-events:none}
.chapter-transition .ct-fly img{width:100%;height:auto;image-rendering:pixelated;display:block}
.chapter-transition .ct-fly-status{left:51%;top:41%;width:28%;transform:translate(40px,-10px) scale(.9)}
.chapter-transition .ct-fly-possum{left:25%;top:49%;width:25%;transform:translate(-50px,14px) scale(.9)}
.chapter-transition.is-possum .ct-fly{opacity:1;transform:none}
.chapter-transition.is-possum .ct-fly-possum img{animation:ct-bob 2.4s ease-in-out .7s infinite}
.chapter-transition.is-possum .ct-fly-status img{animation:ct-float 3.6s ease-in-out .7s infinite,ct-glow 3.6s ease-in-out .3s infinite}
@keyframes ct-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5%)}}
@keyframes ct-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5%)}}
@keyframes ct-glow{0%,100%{filter:drop-shadow(0 0 4px rgba(110,240,255,.5))}50%{filter:drop-shadow(0 0 9px rgba(110,240,255,.85))}}
.chapter-transition .ct-title{display:block;font-size:clamp(22px,3.4vh,30px);font-weight:800;line-height:1.25;word-break:keep-all;text-wrap:balance}
`;
  document.head.appendChild(style);

  root = document.createElement('div');
  root.className = 'chapter-transition';
  root.setAttribute('aria-live', 'polite');
  root.innerHTML = `
    <div class="ct-stage">
      <svg viewBox="0 0 ${VB_W} ${VB_H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <polygon class="ct-beam" fill="#F6E2B3" points="" style="filter:drop-shadow(0 0 22px rgba(246,210,140,.55))"/>
        <g fill="none" stroke="#E2B866" stroke-width="2.4" stroke-linejoin="round" transform="translate(${LENS.x} ${LENS.y})">
          <ellipse class="ct-lens" cx="0" cy="0" rx="${LENS.r}" ry="4.5" fill="#1E1712"/>
          <path d="M-${LENS.r} 0 L-13 32 H13 L${LENS.r} 0"/>
          <rect x="-10" y="32" width="20" height="54" rx="3"/>
          <path d="M-10 48 H10"/>
          <rect x="-3.5" y="58" width="7" height="11" rx="2"/>
        </g>
      </svg>
      <div class="ct-text"><span class="ct-label"></span><span class="ct-title"></span></div>
      <div class="ct-seq"></div>
      <div class="ct-fly ct-fly-status"><img src="assets/images/home/home_status_window.png" alt="" draggable="false"></div>
      <div class="ct-fly ct-fly-possum"><img src="assets/images/home/home_possum.png" alt="" draggable="false"></div>
    </div>`;
  document.body.appendChild(root);
  return root;
}

function setBeam(w) {
  const beam = root.querySelector('.ct-beam');
  const lens = root.querySelector('.ct-lens');
  if (w <= 0) {
    beam.setAttribute('points', '');
    lens.setAttribute('fill', '#1E1712');
    return;
  }
  // 위쪽 끝은 화면 밖까지 길게 뻗어, 넓은 화면에서도 부채꼴이 잘리지 않게 합니다.
  const top = -VB_H;
  const k = (LENS.y - top) / LENS.y;
  const tw = LENS.r + (w - LENS.r) * k;
  beam.setAttribute('points', `${LENS.x - LENS.r},${LENS.y} ${LENS.x + LENS.r},${LENS.y} ${LENS.x + tw},${top} ${LENS.x - tw},${top}`);
  lens.setAttribute('fill', '#F6E2B3');
}

function clickSound(volume = 1, switchClick = false) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (switchClick) {
      // 손전등 스위치: 짧고 딱딱한 "딸깍" (높은 틱 + 낮은 울림), 작은 소리
      const t = audioCtx.currentTime;
      const out = audioCtx.createGain();
      out.gain.value = volume;
      out.connect(audioCtx.destination);
      [[0, 3800, 0.012], [0.055, 2600, 0.018]].forEach(([at, freq, dur]) => {
        const n = Math.floor(audioCtx.sampleRate * dur);
        const b = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
        const d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4;
        const src = audioCtx.createBufferSource();
        const f = audioCtx.createBiquadFilter();
        f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.4;
        src.buffer = b;
        src.connect(f).connect(out);
        src.start(t + at);
      });
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, t + 0.05);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.setValueAtTime(0.5, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(g).connect(out);
      osc.start(t + 0.05);
      osc.stop(t + 0.13);
      return;
    }
    const len = Math.floor(audioCtx.sampleRate * 0.035);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    const src = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    src.buffer = buf;
    filter.type = 'bandpass';
    filter.frequency.value = 2500;
    src.connect(filter).connect(audioCtx.destination);
    src.start();
  } catch (e) { /* 소리는 없어도 연출은 계속됩니다 */ }
}

/** STORY_EPISODES의 순서로 "제N장" 라벨을 만듭니다. */
export function chapterLabelFor(episodes, episodeId) {
  // 프롤로그(isPrologue)는 번호 없이 제목만 보여주고, 장 번호 계산에서도 빠집니다.
  if (episodes?.[episodeId]?.isPrologue) return '';
  const numbered = Object.keys(episodes || {}).filter((id) => !episodes[id]?.isPrologue);
  const index = numbered.indexOf(episodeId);
  return index >= 0 ? `제${index + 1}장` : '';
}

export function playChapterTransition({ label = '', title = '', sound = true, onCovered, clickVolume = 1, switchClick = false, holdMs = 2300, sequence = [], possum = false } = {}) {
  ensureDom();
  if (running) running.cancel();

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let skipped = false;
  let cancelled = false;
  let wakeSkip = null;
  let width = 0;

  // "제2장" 아래 줄에 회차 이름을 보여줍니다. 번호 없는 회차(프롤로그 등)는 이름만 보여줍니다.
  root.querySelector('.ct-label').textContent = label || '';
  root.querySelector('.ct-title').textContent = title;
  root.classList.remove('is-titled', 'is-possum');
  const seqBox = root.querySelector('.ct-seq');
  seqBox.innerHTML = '';
  setBeam(0);

  const sleep = (ms) => new Promise((resolve) => {
    if (skipped || cancelled) return resolve();
    const t = setTimeout(resolve, reduced ? Math.min(ms, 200) : ms);
    wakeSkip = () => { clearTimeout(t); resolve(); };
  });

  const tween = (to, ms) => new Promise((resolve) => {
    if (skipped || cancelled || reduced) { width = to; setBeam(width); return resolve(); }
    const from = width;
    const t0 = performance.now();
    wakeSkip = () => { width = to; setBeam(width); resolve(); };
    const step = (now) => {
      if (skipped || cancelled) return;
      const k = Math.min(1, (now - t0) / ms);
      width = from + (to - from) * (1 - (1 - k) ** 3);
      setBeam(width);
      if (k < 1) requestAnimationFrame(step); else resolve();
    };
    requestAnimationFrame(step);
  });

  const onTap = () => {
    if (skipped) return;
    skipped = true;
    if (wakeSkip) wakeSkip();
  };

  const finished = (async () => {
    root.classList.add('is-visible');
    await new Promise((r) => setTimeout(r, 380));
    try { if (onCovered) onCovered(); } catch (e) { console.error('[chapterTransition] onCovered 오류', e); }
    root.addEventListener('click', onTap);

    if (!skipped) {
      await sleep(450);
      if (sound && !skipped) clickSound(clickVolume, switchClick);
      for (const [w, ms] of [[70, 70], [0, 90], [70, 60], [0, 120]]) {
        if (skipped || cancelled) break;
        width = w; setBeam(width);
        await sleep(ms);
      }
      if (!skipped) { width = 70; setBeam(width); }
      await sleep(320);
      await tween(OPEN_W, 900);
      if (title || label) root.classList.add('is-titled');
      // 전환 화면 위에 상태창 줄 · 문장을 하나씩 띄운다.
      for (const item of sequence) {
        if (skipped || cancelled) break;
        const el = document.createElement('div');
        el.className = `ct-seq-item ${item.type === 'status' ? 'ct-seq-status' : 'ct-seq-text'}`;
        el.textContent = item.text;
        seqBox.appendChild(el);
        requestAnimationFrame(() => el.classList.add('is-in'));
        await sleep(item.type === 'status' ? 1300 : 1600);
      }
      if (possum && !skipped && !cancelled) {
        root.classList.add('is-possum');
        await sleep(2600);
      }
      await sleep(holdMs);
    }

    // 닫기: 제목이 사라지고 빛이 렌즈로 모인 뒤 화면이 걷힙니다.
    skipped = true;
    root.classList.remove('is-titled');
    seqBox.querySelectorAll('.ct-seq-item').forEach((el) => el.classList.remove('is-in'));
    root.classList.remove('is-possum');
    await new Promise((r) => setTimeout(r, reduced ? 0 : 250));
    if (!cancelled && !reduced) {
      const from = width;
      const t0 = performance.now();
      await new Promise((resolve) => {
        const step = (now) => {
          const k = Math.min(1, (now - t0) / 380);
          width = from + (LENS.r - from) * k * k;
          setBeam(width);
          if (k < 1 && !cancelled) requestAnimationFrame(step); else resolve();
        };
        requestAnimationFrame(step);
      });
    }
    setBeam(0);
    root.removeEventListener('click', onTap);
    await new Promise((r) => setTimeout(r, reduced ? 0 : 250));
    if (!cancelled) root.classList.remove('is-visible');
    await new Promise((r) => setTimeout(r, 360));
    if (running && running.promise === finished) running = null;
  })();

  running = { promise: finished, cancel: () => { cancelled = true; if (wakeSkip) wakeSkip(); root.removeEventListener('click', onTap); } };
  return finished;
}
