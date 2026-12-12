/**
 * 조사 화면 첫 안내 (튜토리얼 말풍선)
 *
 * 처음 조사 화면에 들어오면 한 번만, 차례대로 짚어 줍니다.
 *   1) 조사 지점   2) 좌우 화살표   3) 위쪽 미니맵
 * 화면이 없거나 숨겨진 단계는 건너뜁니다.
 * 본 기록은 진행 데이터(state 의 플래그 tutorial_investigation_done)에 남고, "새로 시작하기" 하면 다시 나옵니다.
 * 다시 보고 싶으면 콘솔에서 state.setFlag('tutorial_investigation_done', false)
 */
import { state } from './state.js?v=20261212_sil';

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
    target: () => visible(document.querySelector('.wheel-item[data-id="inventory"]')) || document.getElementById('pocket-handle'),
    text: '<b>주머니</b> 메뉴가 열렸어요!<br>여기서 소지품을 확인할 수 있어요.',
    passThrough: true,
    wait: true
  }
];

// 지도 안내: '입학 준비'에서 지도가 해금되면 주머니 → 지도 순서로 짚어 줍니다.
const MAP_FLAG = 'tutorial_map_done';
const MAP_STEPS = [
  {
    target: () => document.getElementById('pocket-handle'),
    text: '<b>지도</b>가 생겼어요.<br>먼저 <b>주머니</b>를 열어보세요.',
    passThrough: true
  },
  {
    target: () => document.querySelector('.wheel-item[data-id="map"]'),
    text: '<b>지도</b>를 눌러 확인해 보세요.',
    passThrough: true,
    wait: true
  },
  {
    target: () => document.querySelector('#panel-map .academy-map-svg'),
    text: '타일을 <b>한 번</b> 누르면 그 장소가 떠오르고<br>아래에 설명이 나와요.',
    wait: true
  },
  {
    target: () => document.getElementById('academy-map-description'),
    text: '<b>조사하기</b>를 누르거나 타일을 <b>두 번</b> 누르면<br>그 장소로 바로 이동해요.<br>지금 있는 곳은 <b>📍 현재 위치</b>로 표시돼요.'
  },
  {
    target: () => document.getElementById('map-return-story-btn'),
    text: '<b>어떻게 할까?</b>를 누르면<br>본문으로 돌아가요.'
  },
  {
    target: () => document.getElementById('pocket-handle'),
    text: '다 봤으면 <b>주머니</b>를 눌러 닫아요.',
    passThrough: true
  }
];

// 메모 안내: '입학 준비'에서 폴에게 메모장을 받으면 메모 탭을 열고 차례대로 짚어 줍니다.
const MEMO_FLAG = 'tutorial_memo_done';
const MEMO_STEPS = [
  {
    target: () => document.querySelector('#panel-codex .hex-board-frame'),
    wait: true,
    text: '<b>메모장</b>이에요.<br>조사하며 얻은 <b>단서</b>와 만난 <b>인물</b>이<br>육각 타일로 하나씩 쌓여요.'
  },
  {
    target: () => document.querySelector('#panel-codex .memo-node.hex-tile'),
    text: '<b>타일</b>을 누르면 아래에 자세한 내용이 나와요.<br>새로 생긴 타일에는 표시가 붙어요.'
  },
  {
    target: () => document.querySelector('#panel-codex .codex-categories'),
    text: '위의 탭으로 <b>주제</b>나 <b>인물</b>만<br>골라 볼 수 있어요.'
  },
  {
    target: () => document.querySelector('#panel-codex .codex-search-box'),
    text: '기억나는 낱말로 <b>검색</b>할 수도 있어요.'
  },
  {
    target: () => document.getElementById('pocket-handle'),
    text: '다 봤으면 <b>주머니</b>를 눌러 닫아요.',
    passThrough: true
  }
];

let running = false;
let current = null; // { steps, flag }

export function maybeShowInvestigationTutorial() {
  if (running || state.getFlag(DONE_FLAG)) return;
  // 조사 화면 안내는 프롤로그에서만 보여줍니다. (다른 회차에서 시작하면 나오지 않음)
  if ((state.getCurrentEpisodeId?.() || '') !== 'prologue') return;
  const view = document.getElementById('investigation-view');
  if (!view || view.classList.contains('hidden')) return;
  start(STEPS, DONE_FLAG);
}

function ensurePocketBarOpen(then) {
  const wheel = window.app?.wheel;
  if (wheel && !wheel.isOpen && typeof wheel.open === 'function') {
    wheel.open();
    setTimeout(then, 320);
    return;
  }
  then();
}

export function maybeShowPocketTutorial() {
  if (running || state.getFlag(POCKET_FLAG)) return;
  if (!visible(document.getElementById('pocket-handle'))) return;
  ensurePocketBarOpen(() => start(POCKET_STEPS, POCKET_FLAG));
}

export function maybeShowMapTutorial() {
  if (running || state.getFlag(MAP_FLAG)) return;
  if (!visible(document.getElementById('pocket-handle'))) return;
  ensurePocketBarOpen(() => start(MAP_STEPS, MAP_FLAG, 1));
}

// 본문에서 지도가 해금되면 주머니의 지도 탭을 바로 열고 사용법을 짚어 준다.
export function maybeShowMapPanelTutorial(openMap) {
  if (running || state.getFlag(MAP_FLAG)) return;
  openMap?.();
  start(MAP_STEPS.slice(2), MAP_FLAG);
}

// 주머니에서 지도 탭이 열릴 때 부른다. 입학 준비에서 지도 안내가 아직이면
// (주머니를 먼저 열었거나 안내가 늦게 떴더라도) 바로 지도 사용법 단계부터 이어 보여준다.
export function onMapPanelOpened() {
  if (state.getFlag(MAP_FLAG)) return;
  if ((state.getCurrentEpisodeId?.() || '') !== 'prologue2') return;
  // 주머니가 실제로 열려 있을 때만 (닫힌 상태에서 화면만 새로 그릴 때는 무시)
  const modal = document.getElementById('pocket-drawer-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (running && current?.flag === MAP_FLAG) {
    if ((current.index ?? 0) >= 2) return;
    document.querySelector('.inv-tutorial')?.remove();
    current.steps = MAP_STEPS;
    setTimeout(() => showStep(2), 400);
    return;
  }
  if (running) return;
  running = true;
  current = { steps: MAP_STEPS, flag: MAP_FLAG, index: 2 };
  setTimeout(() => showStep(2), 400);
}

// 상태창 안내: 포랫과 계약한 뒤 스탯(상태창)이 열리면 주머니 → 스탯 → 설명 순서로 짚어 준다.
const STATS_FLAG = 'tutorial_stats_done';
const STATS_STEPS = [
  {
    target: () => document.getElementById('pocket-handle'),
    text: '<b>상태창</b>이 생겼어요.<br>먼저 <b>주머니</b>를 열어보세요.',
    passThrough: true
  },
  {
    target: () => document.querySelector('.wheel-item[data-id="stats"]'),
    text: '<b>스탯</b>을 눌러 상태창을 열어 보세요.',
    passThrough: true,
    wait: true
  },
  {
    target: () => document.getElementById('player-stats-content'),
    text: '레이든의 <b>능력치</b>예요.<br>선택에 따라 오르내리고,<br>어떤 선택지는 능력치가 있어야 고를 수 있어요.',
    wait: true
  },
  {
    target: () => document.querySelector('.wheel-item[data-id="inventory"]'),
    text: '<b>인벤토리</b>에는<br>포털로 보관한 아이템이 들어가요.'
  },
  {
    target: () => document.getElementById('pocket-handle'),
    text: '다 봤으면 <b>주머니</b>를 눌러 닫아요.',
    passThrough: true
  }
];

export function maybeShowStatsTutorial() {
  if (running || state.getFlag(STATS_FLAG)) return;
  if (!visible(document.getElementById('pocket-handle'))) return;
  ensurePocketBarOpen(() => start(STATS_STEPS, STATS_FLAG, 1));
}

// 주머니에서 스탯 탭이 열릴 때: 안내가 아직이면 설명 단계부터 이어 보여준다.
export function onStatsPanelOpened() {
  if (state.getFlag(STATS_FLAG)) return;
  if ((state.getCurrentEpisodeId?.() || '') !== 'ep_portal') return;
  const modal = document.getElementById('pocket-drawer-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (running && current?.flag === STATS_FLAG) {
    if ((current.index ?? 0) >= 2) return;
    document.querySelector('.inv-tutorial')?.remove();
    setTimeout(() => showStep(2), 400);
    return;
  }
  if (running) return;
  running = true;
  current = { steps: STATS_STEPS, flag: STATS_FLAG, index: 2 };
  setTimeout(() => showStep(2), 400);
}

export function maybeShowMemoTutorial() {
  if (running || state.getFlag(MEMO_FLAG)) return;
  ensurePocketBarOpen(() => start(MEMO_STEPS, MEMO_FLAG));
}

function start(steps, flag, startIndex = 0) {
  running = true;
  current = { steps, flag };
  showStep(startIndex);
}

function showStep(index, tries = 0) {
  document.querySelector('.inv-tutorial')?.remove();
  if (!current) return;
  const STEPS = current.steps;
  if (index >= STEPS.length) return finish();

  current.index = index;
  const step = STEPS[index];
  const target = visible(step.target());
  if (!target) {
    // 화면이 막 열리는 중이면 잠깐 기다렸다가 다시 찾는다.
    if (step.wait && tries < 8) return setTimeout(() => showStep(index, tries + 1), 150);
    return showStep(index + 1);
  }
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
      if (!document.body.contains(overlay)) return;
      overlay.remove();
      // 다음 단계가 있으면 (주머니가 열리는 동작을 기다렸다가) 이어서 짚어 줍니다.
      if (index + 1 < STEPS.length) setTimeout(() => showStep(index + 1), 550);
      else finish();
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
