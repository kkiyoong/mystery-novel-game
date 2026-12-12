/**
 * Herb Card Codex & Hexagonal Memory Card Game (Solo & VS NPC)
 */

import { state } from './state.js?v=20261212_prologue';

export const HERB_CARDS = [
  {
    id: 'mandragora',
    num: '01',
    name: '만드라고라',
    image: 'assets/herbs/01_mandragora.png',
    tag: '뿌리 식물 · 특수 채집',
    description:
      '사람의 형상을 닮은 뿌리 식물로, 자연 상태에서는 쉽게 발견되지 않아 주로 마법으로 환경을 조성해 재배한다. 널따란 잎이 특징이며 뿌리가 다 자랄 즈음 꽃봉오리를 터뜨린다. 뿌리를 한 번에 뽑으면 치명적인 울음소리를 내기 때문에 각별한 주의가 필요하다.'
  },
  {
    id: 'dragonscale',
    num: '02',
    name: '용비늘풀',
    image: 'assets/herbs/02_dragonscale.png',
    tag: '비늘잎 식물 · 발광',
    description:
      '풀잎이 용의 비늘과 닮아 용비늘풀이라는 이름이 붙었다. 비늘이 돋은 듯한 잎 때문에 꽃으로 착각하기 쉽지만 실제로는 꽃이 없는 식물이다. 뱀비늘풀과 비슷하나 여러 겹이 층을 이루어 하나의 비늘 더미처럼 보이며, 푸르고 하얀 빛을 받아 은은하게 반짝인다.'
  },
  {
    id: 'moonflower',
    num: '03',
    name: '문플라워',
    image: 'assets/herbs/03_moonflower.png',
    tag: '야간 개화 · 발광',
    description:
      '밤이 되어 달빛을 받아야만 비로소 꽃을 피우는 신비한 식물이다. 낮 동안에는 굵은 녹색 줄기와 뾰족한 잎만 보여 그냥 지나치기 쉽다. 달빛 아래서 피어나는 상아색 꽃은 9장의 꽃잎이 둥글게 말려 보름달처럼 보이며 은은한 빛을 낸다.'
  },
  {
    id: 'starbell',
    num: '04',
    name: '별방울꽃',
    image: 'assets/herbs/04_starbell.png',
    tag: '관상 · 조경용',
    description:
      '작은 별들이 줄지어 방울처럼 매달려 있는 듯한 모습을 한 꽃이다. 줄기에 꽃들이 연달아 피어나 그 무게 때문에 줄기가 축 처져 보이는 것이 특징이다. 길고 두꺼운 잎 사이로 별 모양 꽃과 둥근 방울 형태의 꽃끝이 어우러져 아카데미 조경용으로도 널리 쓰인다.'
  },
  {
    id: 'hungervine',
    num: '05',
    name: '허기덩굴',
    image: 'assets/herbs/05_hungervine.png',
    tag: '덩굴 식물 · 음지',
    description:
      '마른 껍질을 엮어 늘어놓은 것처럼 보이는 음지성 덩굴 식물이다. 줄기가 잿빛이라 어두운 그늘 속에서는 눈에 잘 띄지 않지만, 근처에 다가가면 특유의 강렬하고 독특한 냄새가 풍겨 존재를 쉽게 알아차릴 수 있다.'
  }
];

export const CARD_BACK_IMAGE = 'assets/herbs/card_back.png';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class HerbCardPanel {
  constructor({ onClose, playAudio, showToast } = {}) {
    this.onClose = onClose || (() => {});
    this.playAudio = playAudio || (() => {});
    this.showToast = showToast || (() => {});

    this.mode = 'codex'; // 'codex' | 'solo'
    this.selectedHerbId = HERB_CARDS[0].id;
    this.soloCards = [];
    this.flippedIndices = [];
    this.isLocked = false;
    this.matchedCount = 0;
    this.timerInterval = null;
    this.startTime = null;
    this.elapsedSeconds = 0;
    this.isCleared = false;
  }

  getContainer() {
    return document.getElementById('panel-cards');
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  formatBestTime() {
    const best = state.getBestCardTime();
    return best !== null ? `${best.toFixed(1)}초` : '--.-초';
  }

  render() {
    const container = this.getContainer();
    if (!container) return;

    if (this.mode === 'solo') {
      this.renderSoloMode(container);
    } else {
      this.renderCodexMode(container);
    }
  }

  renderCodexMode(container) {
    this.stopTimer();
    const unlockedIds = state.getUnlockedHerbs();
    const collected = HERB_CARDS.filter((h) => unlockedIds.includes(h.id));
    if (!collected.some((h) => h.id === this.selectedHerbId)) {
      this.selectedHerbId = collected[0]?.id || HERB_CARDS[0].id;
    }
    const activeHerb = HERB_CARDS.find((h) => h.id === this.selectedHerbId) || HERB_CARDS[0];

    // Build 12 total slots (collected herbs + uncollected ? slots) in 2 interlocking rows
    const totalSlots = Math.max(12, HERB_CARDS.length + 7);
    const slots = [];
    for (let i = 0; i < totalSlots; i += 1) {
      const herb = HERB_CARDS[i];
      const isUnlocked = Boolean(herb && unlockedIds.includes(herb.id));
      slots.push({ index: i, herb: isUnlocked ? herb : null, isUnlocked });
    }

    const row1 = slots.filter((_, idx) => idx % 2 === 0);
    const row2 = slots.filter((_, idx) => idx % 2 === 1);

    const renderSlot = (slot) => {
      if (slot.isUnlocked && slot.herb) {
        const isSelected = slot.herb.id === this.selectedHerbId;
        return `
          <button type="button"
                  class="herb-hex-card is-unlocked ${isSelected ? 'is-selected' : ''}"
                  data-herb-id="${escapeHtml(slot.herb.id)}"
                  title="${escapeHtml(slot.herb.name)}">
            <img src="${escapeHtml(slot.herb.image)}" alt="${escapeHtml(slot.herb.name)}" class="herb-hex-img">
          </button>
        `;
      }
      return `
        <div class="herb-hex-card is-locked" aria-label="미수집 약초 카드">
          <div class="herb-hex-placeholder">
            <span>?</span>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="herb-cards-layout">
        <header class="herb-cards-header">
          <div class="herb-cards-title-group">
            <h3 class="herb-cards-title">약초 카드 도감</h3>
            <span class="herb-best-badge" id="herb-best-time-badge">🏆 최고 기록: ${this.formatBestTime()}</span>
          </div>
          <div class="herb-cards-actions">
            <button type="button" id="btn-herb-solo-start" class="herb-btn is-primary">혼자서 하기</button>
            <button type="button" id="btn-herb-panel-close" class="herb-btn is-close">닫기</button>
          </div>
        </header>

        <div class="herb-honeycomb-viewport" aria-label="약초 카드 벌집 목록">
          <div class="herb-honeycomb-grid">
            <div class="herb-honeycomb-row is-row-1">
              ${row1.map(renderSlot).join('')}
            </div>
            <div class="herb-honeycomb-row is-row-2">
              ${row2.map(renderSlot).join('')}
            </div>
          </div>
        </div>

        <div class="herb-detail-box" id="herb-codex-detail-box">
          <div class="herb-detail-top">
            <span class="herb-detail-badge">${escapeHtml(activeHerb.num)} · ${escapeHtml(activeHerb.name)}</span>
            <span class="herb-detail-tag">${escapeHtml(activeHerb.tag)}</span>
          </div>
          <p class="herb-detail-desc">${escapeHtml(activeHerb.description)}</p>
        </div>
      </div>
    `;

    container.querySelector('#btn-herb-solo-start')?.addEventListener('click', () => {
      this.playAudio('click');
      this.startSoloGame();
    });

    container.querySelector('#btn-herb-panel-close')?.addEventListener('click', () => {
      this.playAudio('click');
      this.onClose();
    });

    container.querySelectorAll('.herb-hex-card.is-unlocked').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.playAudio('click');
        this.selectedHerbId = btn.dataset.herbId;
        this.renderCodexMode(container);
      });
    });
  }

  startSoloGame() {
    this.mode = 'solo';
    this.initSoloDeck();
    this.render();
  }

  initSoloDeck() {
    this.stopTimer();
    const pairs = [...HERB_CARDS, ...HERB_CARDS].map((herb, idx) => ({
      uid: idx,
      herbId: herb.id,
      herb,
      isFlipped: false,
      isMatched: false
    }));
    this.soloCards = shuffleArray(pairs);
    this.flippedIndices = [];
    this.isLocked = false;
    this.matchedCount = 0;
    this.startTime = null;
    this.elapsedSeconds = 0;
    this.isCleared = false;
    this.lastMatchedHerb = null;
  }

  startTimerIfNeeded() {
    if (this.startTime !== null || this.isCleared) return;
    this.startTime = performance.now();
    this.timerInterval = setInterval(() => {
      if (this.isCleared) {
        this.stopTimer();
        return;
      }
      this.elapsedSeconds = (performance.now() - this.startTime) / 1000;
      const timerEl = document.getElementById('herb-solo-timer');
      if (timerEl) {
        timerEl.textContent = `${this.elapsedSeconds.toFixed(1)}초`;
      }
    }, 100);
  }

  renderSoloMode(container) {
    const row1 = this.soloCards.slice(0, 3);
    const row2 = this.soloCards.slice(3, 7);
    const row3 = this.soloCards.slice(7, 10);

    const renderGameCard = (card, globalIdx) => {
      const flipped = card.isFlipped || card.isMatched;
      return `
        <button type="button"
                class="herb-hex-card is-game-card ${flipped ? 'is-flipped' : ''} ${card.isMatched ? 'is-matched' : ''}"
                data-card-index="${globalIdx}"
                ${flipped || this.isLocked ? 'aria-pressed="true"' : 'aria-pressed="false"'}
                aria-label="${flipped ? escapeHtml(card.herb.name) : '뒤집히지 않은 약초 카드'}">
          <div class="herb-hex-flipper">
            <div class="herb-hex-face is-back">
              <img src="${CARD_BACK_IMAGE}" alt="카드 뒷면" class="herb-hex-img">
            </div>
            <div class="herb-hex-face is-front">
              <img src="${escapeHtml(card.herb.image)}" alt="${escapeHtml(card.herb.name)}" class="herb-hex-img">
            </div>
          </div>
        </button>
      `;
    };

    const infoHerb = this.lastMatchedHerb;

    container.innerHTML = `
      <div class="herb-cards-layout is-solo-mode">
        <header class="herb-cards-header">
          <div class="herb-cards-title-group">
            <h3 class="herb-cards-title">약초 카드 짝 맞추기</h3>
            <span class="herb-timer-badge" id="herb-solo-timer">${this.elapsedSeconds.toFixed(1)}초</span>
            <span class="herb-best-badge">🏆 최고: ${this.formatBestTime()}</span>
          </div>
          <div class="herb-cards-actions">
            <button type="button" id="btn-herb-solo-shuffle" class="herb-btn">다시 섞기</button>
            <button type="button" id="btn-herb-solo-back" class="herb-btn">도감으로</button>
            <button type="button" id="btn-herb-panel-close" class="herb-btn is-close">닫기</button>
          </div>
        </header>

        <div class="herb-honeycomb-viewport is-game-board" aria-label="약초 카드 메모리 게임판">
          <div class="herb-honeycomb-grid is-game-grid">
            <div class="herb-honeycomb-row is-cluster-row">
              ${row1.map((c, idx) => renderGameCard(c, idx)).join('')}
            </div>
            <div class="herb-honeycomb-row is-cluster-row is-cluster-overlap">
              ${row2.map((c, idx) => renderGameCard(c, idx + 3)).join('')}
            </div>
            <div class="herb-honeycomb-row is-cluster-row is-cluster-overlap">
              ${row3.map((c, idx) => renderGameCard(c, idx + 7)).join('')}
            </div>
          </div>
        </div>

        <div class="herb-detail-box" id="herb-solo-detail-box">
          ${this.isCleared ? `
            <div class="herb-detail-top">
              <span class="herb-detail-badge is-clear">🎉 모두 맞췄습니다!</span>
              <span class="herb-detail-tag">클리어 기록: ${this.elapsedSeconds.toFixed(1)}초</span>
            </div>
            <p class="herb-detail-desc">${infoHerb ? `[${escapeHtml(infoHerb.name)}] ${escapeHtml(infoHerb.description)}` : '5쌍의 약초 카드를 모두 맞췄습니다! 다시 섞기를 눌러 최고 기록에 도전해 보세요.'}</p>
          ` : infoHerb ? `
            <div class="herb-detail-top">
              <span class="herb-detail-badge">✓ ${escapeHtml(infoHerb.num)} · ${escapeHtml(infoHerb.name)}</span>
              <span class="herb-detail-tag">${escapeHtml(infoHerb.tag)} (${this.matchedCount}/5)</span>
            </div>
            <p class="herb-detail-desc">${escapeHtml(infoHerb.description)}</p>
          ` : `
            <div class="herb-detail-top">
              <span class="herb-detail-badge">🃏 짝 맞추기 진행 중 (${this.matchedCount}/5)</span>
              <span class="herb-detail-tag">카드를 2장씩 뒤집어 같은 약초를 찾으세요</span>
            </div>
            <p class="herb-detail-desc">카드를 뒤집으면 타이머가 시작됩니다. 같은 약초 카드 짝을 맞추면 아래에 해당 약초의 상세 설명이 표시됩니다.</p>
          `}
        </div>
      </div>
    `;

    container.querySelector('#btn-herb-solo-shuffle')?.addEventListener('click', () => {
      this.playAudio('click');
      this.initSoloDeck();
      this.renderSoloMode(container);
    });

    container.querySelector('#btn-herb-solo-back')?.addEventListener('click', () => {
      this.playAudio('click');
      this.stopTimer();
      this.mode = 'codex';
      this.renderCodexMode(container);
    });

    container.querySelector('#btn-herb-panel-close')?.addEventListener('click', () => {
      this.playAudio('click');
      this.stopTimer();
      this.onClose();
    });

    container.querySelectorAll('.herb-hex-card.is-game-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cardIndex);
        this.handleSoloCardClick(idx);
      });
    });
  }

  handleSoloCardClick(idx) {
    if (this.isLocked || this.isCleared) return;
    const card = this.soloCards[idx];
    if (!card || card.isFlipped || card.isMatched) return;

    this.startTimerIfNeeded();
    this.playAudio('click');
    card.isFlipped = true;
    this.flippedIndices.push(idx);

    const container = this.getContainer();
    this.renderSoloMode(container);

    if (this.flippedIndices.length === 2) {
      const [firstIdx, secondIdx] = this.flippedIndices;
      const firstCard = this.soloCards[firstIdx];
      const secondCard = this.soloCards[secondIdx];

      if (firstCard.herbId === secondCard.herbId) {
        firstCard.isMatched = true;
        secondCard.isMatched = true;
        this.matchedCount += 1;
        this.lastMatchedHerb = firstCard.herb;
        this.flippedIndices = [];
        this.playAudio('codexUnlock');

        if (this.matchedCount >= 5) {
          this.isCleared = true;
          this.stopTimer();
          this.elapsedSeconds = this.startTime ? Math.max(0.1, (performance.now() - this.startTime) / 1000) : 0.1;
          const isNewBest = state.updateBestCardTime(this.elapsedSeconds);
          this.showToast(
            isNewBest
              ? `🏆 신기록 달성! ${this.elapsedSeconds.toFixed(1)}초 만에 클리어했습니다!`
              : `🎉 클리어! (${this.elapsedSeconds.toFixed(1)}초)`,
            'success',
            '🃏'
          );
        }
        this.renderSoloMode(container);
      } else {
        this.isLocked = true;
        setTimeout(() => {
          firstCard.isFlipped = false;
          secondCard.isFlipped = false;
          this.flippedIndices = [];
          this.isLocked = false;
          if (this.mode === 'solo') {
            this.renderSoloMode(this.getContainer());
          }
        }, 650);
      }
    }
  }
}

export class MemoryCardMatchModal {
  constructor({ playAudio, showToast } = {}) {
    this.playAudio = playAudio || (() => {});
    this.showToast = showToast || (() => {});
    this.modalEl = document.getElementById('memory-game-modal');

    this.cards = [];
    this.flippedIndices = [];
    this.isLocked = false;
    this.isPlayerTurn = true;
    this.playerScore = 0;
    this.npcScore = 0;
    this.npcName = '상대';
    this.lastHerb = null;
    this.statusMessage = '내 차례입니다. 카드 2장을 뒤집어 짝을 맞춰보세요!';
    this.seenCards = new Map(); // idx -> herbId (NPC memory)
    this.callbacks = null;
    this.isClosed = true;
    this.npcTimers = [];
  }

  open({ npcName = '상대', onWin, onLose } = {}) {
    if (!this.modalEl) {
      this.modalEl = document.getElementById('memory-game-modal');
    }
    if (!this.modalEl) return;

    this.clearTimers();
    this.npcName = npcName || '상대';
    this.callbacks = { onWin, onLose };
    this.isClosed = false;

    const pairs = [...HERB_CARDS, ...HERB_CARDS].map((herb, idx) => ({
      uid: idx,
      herbId: herb.id,
      herb,
      isFlipped: false,
      isMatched: false
    }));
    this.cards = shuffleArray(pairs);
    this.flippedIndices = [];
    this.isLocked = false;
    this.isPlayerTurn = true;
    this.playerScore = 0;
    this.npcScore = 0;
    this.lastHerb = null;
    this.seenCards.clear();
    this.statusMessage = `내 차례입니다! ${this.npcName}보다 먼저 더 많은 짝을 맞추세요.`;

    this.modalEl.classList.remove('hidden');
    this.modalEl.setAttribute('aria-hidden', 'false');
    this.render();
  }

  clearTimers() {
    this.npcTimers.forEach((t) => clearTimeout(t));
    this.npcTimers = [];
  }

  close(triggerResult = null) {
    this.clearTimers();
    this.isClosed = true;
    if (this.modalEl) {
      this.modalEl.classList.add('hidden');
      this.modalEl.setAttribute('aria-hidden', 'true');
    }
    if (triggerResult === 'win' && typeof this.callbacks?.onWin === 'function') {
      this.callbacks.onWin();
    } else if (triggerResult === 'lose' && typeof this.callbacks?.onLose === 'function') {
      this.callbacks.onLose();
    }
  }

  render() {
    if (!this.modalEl) return;
    const row1 = this.cards.slice(0, 3);
    const row2 = this.cards.slice(3, 7);
    const row3 = this.cards.slice(7, 10);
    const isFinished = this.playerScore + this.npcScore >= 5;
    const playerWon = this.playerScore > this.npcScore;

    const renderCard = (card, idx) => {
      const flipped = card.isFlipped || card.isMatched;
      return `
        <button type="button"
                class="herb-hex-card is-game-card ${flipped ? 'is-flipped' : ''} ${card.isMatched ? 'is-matched' : ''}"
                data-vs-card-index="${idx}"
                ${!this.isPlayerTurn || this.isLocked || flipped || isFinished ? 'disabled' : ''}
                aria-label="${flipped ? escapeHtml(card.herb.name) : '뒤집히지 않은 카드'}">
          <div class="herb-hex-flipper">
            <div class="herb-hex-face is-back">
              <img src="${CARD_BACK_IMAGE}" alt="카드 뒷면" class="herb-hex-img">
            </div>
            <div class="herb-hex-face is-front">
              <img src="${escapeHtml(card.herb.image)}" alt="${escapeHtml(card.herb.name)}" class="herb-hex-img">
            </div>
          </div>
        </button>
      `;
    };

    this.modalEl.innerHTML = `
      <div class="memory-modal-backdrop"></div>
      <div class="memory-modal-dialog" role="document">
        <header class="memory-modal-header">
          <div class="memory-modal-title-wrap">
            <span class="memory-modal-eyebrow">🃏 약초 카드 대결</span>
            <h3 class="memory-modal-title">나 vs ${escapeHtml(this.npcName)}</h3>
          </div>
          <div class="memory-score-board">
            <span class="score-pill ${this.isPlayerTurn && !isFinished ? 'is-active-turn' : ''}">나 <strong>${this.playerScore}</strong></span>
            <span class="score-vs">VS</span>
            <span class="score-pill ${!this.isPlayerTurn && !isFinished ? 'is-active-turn' : ''}">${escapeHtml(this.npcName)} <strong>${this.npcScore}</strong></span>
          </div>
          <button type="button" class="memory-modal-close" id="btn-memory-vs-close" aria-label="대결 포기">✕</button>
        </header>

        <div class="memory-turn-banner ${this.isPlayerTurn ? 'is-player' : 'is-npc'}">
          <span>${isFinished ? (playerWon ? '🏆 승리했습니다!' : `😅 ${escapeHtml(this.npcName)}의 승리!`) : escapeHtml(this.statusMessage)}</span>
        </div>

        <div class="herb-honeycomb-viewport is-game-board">
          <div class="herb-honeycomb-grid is-game-grid">
            <div class="herb-honeycomb-row is-cluster-row">
              ${row1.map((c, i) => renderCard(c, i)).join('')}
            </div>
            <div class="herb-honeycomb-row is-cluster-row is-cluster-overlap">
              ${row2.map((c, i) => renderCard(c, i + 3)).join('')}
            </div>
            <div class="herb-honeycomb-row is-cluster-row is-cluster-overlap">
              ${row3.map((c, i) => renderCard(c, i + 7)).join('')}
            </div>
          </div>
        </div>

        <div class="herb-detail-box">
          ${isFinished ? `
            <div class="herb-detail-top">
              <span class="herb-detail-badge">${playerWon ? '🎉 대결 승리!' : '💧 대결 패배'}</span>
              <span class="herb-detail-tag">최종 점수 — 나 ${this.playerScore} : ${this.npcScore} ${escapeHtml(this.npcName)}</span>
            </div>
            <p class="herb-detail-desc">${playerWon ? `${escapeHtml(this.npcName)}보다 더 많은 약초 짝을 맞췄습니다!` : `${escapeHtml(this.npcName)}이(가) 더 많은 짝을 맞췄습니다.`}</p>
            <div style="margin-top: 10px; display: flex; justify-content: flex-end;">
              <button type="button" id="btn-memory-vs-finish" class="herb-btn is-primary">결과 확인하고 대화 이어가기 →</button>
            </div>
          ` : this.lastHerb ? `
            <div class="herb-detail-top">
              <span class="herb-detail-badge">${escapeHtml(this.lastHerb.num)} · ${escapeHtml(this.lastHerb.name)}</span>
              <span class="herb-detail-tag">${escapeHtml(this.lastHerb.tag)}</span>
            </div>
            <p class="herb-detail-desc">${escapeHtml(this.lastHerb.description)}</p>
          ` : `
            <div class="herb-detail-top">
              <span class="herb-detail-badge">규칙 안내</span>
              <span class="herb-detail-tag">짝을 맞추면 +1점 &amp; 한 번 더 뒤집기!</span>
            </div>
            <p class="herb-detail-desc">총 5쌍의 약초 카드 중 더 많은 짝을 맞추는 쪽이 승리합니다.</p>
          `}
        </div>
      </div>
    `;

    this.modalEl.querySelector('#btn-memory-vs-close')?.addEventListener('click', () => {
      this.playAudio('click');
      this.close('lose');
    });

    this.modalEl.querySelector('#btn-memory-vs-finish')?.addEventListener('click', () => {
      this.playAudio('click');
      this.close(playerWon ? 'win' : 'lose');
    });

    this.modalEl.querySelectorAll('[data-vs-card-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.vsCardIndex);
        this.handlePlayerFlip(idx);
      });
    });
  }

  handlePlayerFlip(idx) {
    if (this.isClosed || !this.isPlayerTurn || this.isLocked) return;
    const card = this.cards[idx];
    if (!card || card.isFlipped || card.isMatched) return;

    this.playAudio('click');
    card.isFlipped = true;
    this.seenCards.set(idx, card.herbId);
    this.flippedIndices.push(idx);
    this.render();

    if (this.flippedIndices.length === 2) {
      this.resolveFlippedPair(true);
    }
  }

  resolveFlippedPair(wasPlayer) {
    const [firstIdx, secondIdx] = this.flippedIndices;
    const firstCard = this.cards[firstIdx];
    const secondCard = this.cards[secondIdx];

    if (firstCard.herbId === secondCard.herbId) {
      firstCard.isMatched = true;
      secondCard.isMatched = true;
      this.seenCards.delete(firstIdx);
      this.seenCards.delete(secondIdx);
      this.lastHerb = firstCard.herb;
      this.flippedIndices = [];
      this.playAudio('codexUnlock');

      if (wasPlayer) {
        this.playerScore += 1;
        this.statusMessage = `✨ [${firstCard.herb.name}] 짝을 맞췄습니다! 한 번 더 내 차례입니다!`;
      } else {
        this.npcScore += 1;
        this.statusMessage = `${this.npcName}이(가) [${firstCard.herb.name}] 짝을 맞췄습니다! 한 번 더 진행합니다.`;
      }

      this.render();

      const isFinished = this.playerScore + this.npcScore >= 5;
      if (!isFinished && !wasPlayer) {
        this.npcTimers.push(setTimeout(() => this.runNpcTurn(), 750));
      }
    } else {
      this.isLocked = true;
      this.statusMessage = wasPlayer
        ? `아쉽네요! ${this.npcName}의 차례로 넘어갑니다.`
        : `${this.npcName}이(가) 틀렸습니다. 내 차례입니다!`;
      this.render();

      this.npcTimers.push(setTimeout(() => {
        if (this.isClosed) return;
        firstCard.isFlipped = false;
        secondCard.isFlipped = false;
        this.flippedIndices = [];
        this.isLocked = false;
        this.isPlayerTurn = !wasPlayer;
        this.statusMessage = this.isPlayerTurn
          ? '내 차례입니다. 카드 2장을 뒤집어 보세요!'
          : `${this.npcName}이(가) 카드를 고르고 있습니다...`;
        this.render();

        if (!this.isPlayerTurn) {
          this.npcTimers.push(setTimeout(() => this.runNpcTurn(), 600));
        }
      }, 750));
    }
  }

  runNpcTurn() {
    if (this.isClosed || this.isPlayerTurn || this.playerScore + this.npcScore >= 5) return;

    const available = this.cards
      .map((c, idx) => ({ c, idx }))
      .filter(({ c }) => !c.isMatched && !c.isFlipped)
      .map(({ idx }) => idx);

    if (available.length < 2) return;

    // Check if NPC remembers a matching pair (~75% chance to use memory)
    let pick1 = null;
    let pick2 = null;
    if (Math.random() < 0.75) {
      const byHerb = new Map();
      for (const idx of available) {
        const hid = this.seenCards.get(idx);
        if (hid) {
          if (!byHerb.has(hid)) byHerb.set(hid, []);
          byHerb.get(hid).push(idx);
        }
      }
      for (const list of byHerb.values()) {
        if (list.length >= 2) {
          pick1 = list[0];
          pick2 = list[1];
          break;
        }
      }
    }

    if (pick1 === null) {
      pick1 = available[Math.floor(Math.random() * available.length)];
    }

    // Flip first card
    this.playAudio('click');
    this.cards[pick1].isFlipped = true;
    this.seenCards.set(pick1, this.cards[pick1].herbId);
    this.flippedIndices = [pick1];
    this.render();

    this.npcTimers.push(setTimeout(() => {
      if (this.isClosed) return;
      if (pick2 === null) {
        const remaining = available.filter((i) => i !== pick1);
        // Check if NPC remembers match for pick1
        const remembered = remaining.find((i) => this.seenCards.get(i) === this.cards[pick1].herbId && Math.random() < 0.75);
        pick2 = remembered !== undefined ? remembered : remaining[Math.floor(Math.random() * remaining.length)];
      }
      this.playAudio('click');
      this.cards[pick2].isFlipped = true;
      this.seenCards.set(pick2, this.cards[pick2].herbId);
      this.flippedIndices.push(pick2);
      this.render();

      this.resolveFlippedPair(false);
    }, 550));
  }
}
