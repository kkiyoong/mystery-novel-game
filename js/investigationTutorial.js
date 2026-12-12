/**
 * 조사 화면 첫 안내 (튜토리얼 말풍선)
 *
 * 처음 조사 화면에 들어오면 한 번만, 차례대로 짚어 줍니다.
 *   1) 조사 지점   2) 좌우 화살표   3) 위쪽 미니맵
 * 화면이 없거나 숨겨진 단계는 건너뜁니다.
 * 본 기록은 진행 데이터(state 의 플래그 tutorial_investigation_done)에 남고, "새로 시작하기" 하면 다시 나옵니다.
 * 다시 보고 싶으면 콘솔에서 state.setFlag('tutorial_investigation_done', false)
 */
import { state } from './state.js?v=20261212_prologue';

const DONE_FLAG = 'tutorial_investigation_done';

const STEPS = [
  {
    target: () => document.querySelector('#investigation-view .investigation-hotspot:not(.is-collected)')
      || document.querySelector('#investigation-view .investigation-hotspot'),
    text: '반짝이는 <b>조사 지점</b>을 눌러 주변을 살펴보세요.<br>단서나 물건을 찾을 수 있어요.'
  },
  {
    target: () => visible(document.getElementById('inv-nav-right')) || visible(document.getElementById('inv-nav-left')),
    text: '양옆의 <b>화살표</b>를 누르면<br>근처 장소로 바로 이동해요.'
  },
  {
    target: () => document.getElementById('investigation-minimap-bar'),
    text: '위의 <b>미니맵</b>을 옆으로 밀어 장소를 고르고,<br><b>두 번 누르면</b> 그곳으로 이동해요.'
  }
];

function visible(el) {
  if (!el || el.classList.contains('hidden')) return null;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 ? el : null;
}

// 주머니 안내: 프롤로그에서 주머니가 해금되는 순간 손잡이를 짚어 줍니다.
const POCKET_FLAG = 'tutorial_pocket_done';
const POCKET_STEPS = [
  {
    target: () => document.getElementById('pocket-handle'),
    text: '<b>주머니</b>를 열어보세요.',
    passThrough: true // 안내가 떠 있어도 주머니를 바로 누를 수 있게
  }
];

let running = false;
let current = null; // { steps, flag }

export function maybeShowInvestigationTutorial() {
  if (running || state.getFlag(DONE_FLAG)) return;
  const view = document.getElementById('investigation-view');
  if (!view || view.classList.contains('hidden')) return;
  start(STEPS, DONE_FLAG);
}

export function maybeShowPocketTutorial() {
  if (running || state.getFlag(POCKET_FLAG)) return;
  if (!visible(document.getElementById('pocket-handle'))) return;
  start(POCKET_STEPS, POCKET_FLAG);
}

function start(steps, flag) {
  running = true;
  current = { steps, flag };
  showStep(0);
}

function showStep(index) {
  document.querySelector('.inv-tutorial')?.remove();
  const STEPS = current.steps;
  if (index >= STEPS.length) return finish();

  const step = STEPS[index];
  const target = visible(step.target());
  if (!target) return showStep(index + 1);
  target.scrollIntoView?.({ block: 'nearest', behavior: 'auto' });

  const pad = 8;
  const overlay = document.createElement('div');
  overlay.className = 'inv-tutorial';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-live', 'polite');

  const hole = document.createElement('div');
  hole.className = 'inv-tutorial-hole';

  const remaining = STEPS.slice(index + 1).filter((s) => visible(s.target())).length;
  const bubble = document.createElement('div');
  bubble.className = 'inv-tutorial-bubble';
  bubble.innerHTML = `
    <p>${step.text}</p>
    <div class="inv-tutorial-actions">
      <button type="button" class="inv-tutorial-skip">건너뛰기</button>
      <button type="button" class="inv-tutorial-next">${remaining > 0 ? '다음' : '알겠어요'}</button>
    </div>
  `;

  overlay.append(hole, bubble);
  if (step.passThrough) {
    // 어두운 화면은 그대로 두고 클릭은 아래로 통과 → 대상(주머니)을 바로 누를 수 있음
    overlay.classList.add('is-pass-through');
    target.addEventListener('click', () => {
      if (document.body.contains(overlay)) { overlay.remove(); finish(); }
    }, { once: true, capture: true });
  }
  document.body.appendChild(overlay);

  // 대상 위치에 맞춰 밝은 구멍과 말풍선을 놓습니다.
  // 대상이 아직 움직이는 중일 수 있어서(주머니 손잡이가 올라오는 동작 등) 잠시 동안 계속 따라갑니다.
  const place = () => {
    const rect = target.getBoundingClientRect();
    Object.assign(hole.style, {
      left: `${rect.left - pad}px`,
      top: `${rect.top - pad}px`,
      width: `${rect.width + pad * 2}px`,
      height: `${rect.height + pad * 2}px`
    });
    // 말풍선은 대상 아래쪽에, 공간이 모자라면 위쪽에
    const bubbleRect = bubble.getBoundingClientRect();
    const below = rect.bottom + pad + 14;
    const top = below + bubbleRect.height < window.innerHeight - 12
      ? below
      : Math.max(12, rect.top - pad - 14 - bubbleRect.height);
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - bubbleRect.width / 2),
      window.innerWidth - bubbleRect.width - 12
    );
    bubble.style.top = `${top}px`;
    bubble.style.left = `${left}px`;
    bubble.classList.toggle('is-below', top > rect.top);
    bubble.classList.toggle('is-above', top <= rect.top);
    bubble.style.setProperty('--tail-x', `${rect.left + rect.width / 2 - left}px`);
  };
  place();
  const followUntil = performance.now() + 1500;
  const follow = () => {
    if (!document.body.contains(overlay)) return;
    place();
    if (performance.now() < followUntil) requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);
  window.addEventListener('resize', place);

  bubble.querySelector('.inv-tutorial-skip').addEventListener('click', (e) => {
    e.stopPropagation();
    overlay.remove();
    finish();
  });
  const next = (e) => {
    e?.stopPropagation();
    showStep(index + 1);
  };
  bubble.querySelector('.inv-tutorial-next').addEventListener('click', next);
  overlay.addEventListener('click', next);
}

function finish() {
  document.querySelector('.inv-tutorial')?.remove();
  running = false;
  if (current?.flag) state.setFlag(current.flag, true);
  current = null;
}
