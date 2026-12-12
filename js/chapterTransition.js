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

function clickSound() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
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

export function playChapterTransition({ label = '', title = '', sound = true, onCovered } = {}) {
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
  root.classList.remove('is-titled');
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
      if (sound && !skipped) clickSound();
      for (const [w, ms] of [[70, 70], [0, 90], [70, 60], [0, 120]]) {
        if (skipped || cancelled) break;
        width = w; setBeam(width);
        await sleep(ms);
      }
      if (!skipped) { width = 70; setBeam(width); }
      await sleep(320);
      await tween(OPEN_W, 900);
      root.classList.add('is-titled');
      await sleep(2300);
    }

    // 닫기: 제목이 사라지고 빛이 렌즈로 모인 뒤 화면이 걷힙니다.
    skipped = true;
    root.classList.remove('is-titled');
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
