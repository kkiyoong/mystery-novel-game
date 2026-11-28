/**
 * Hotel Dusk-Style Monochrome Sliding Block Puzzle Mini-Game (Rush Hour 6x6)
 * Pure Vanilla JavaScript & CSS Module
 */

export const PUZZLE_DEFINITIONS = {
  puzzle_sample_1: {
    id: 'puzzle_sample_1',
    title: '가득찬 짐상자',
    subtitle: '짐상자들을 밀어내어 상자 속에 갇힌 선배를 오른쪽 출구(EXIT)로 빼내자!',
    gridSize: 6,
    exitRow: 2,
    blocks: [
      { id: 'target', x: 1, y: 2, w: 2, h: 1, type: 'target', label: '갇힌 선배' },
      { id: 'b1', x: 3, y: 1, w: 1, h: 2, type: 'vert', label: '짐상자 1' },
      { id: 'b2', x: 0, y: 0, w: 2, h: 1, type: 'horiz', label: '큰 상자' },
      { id: 'b3', x: 0, y: 1, w: 1, h: 2, type: 'vert', label: '짐상자 2' },
      { id: 'b4', x: 1, y: 3, w: 2, h: 1, type: 'horiz', label: '책 상자' },
      { id: 'b5', x: 3, y: 3, w: 1, h: 2, type: 'vert', label: '짐상자 3' },
      { id: 'b6', x: 4, y: 1, w: 1, h: 3, type: 'vert', label: '옷장 상자' },
      { id: 'b7', x: 0, y: 4, w: 2, h: 1, type: 'horiz', label: '이불 보따리' }
    ]
  },
  puzzle_nebula_box: {
    id: 'puzzle_nebula_box',
    title: '고대 보관함의 잠금장치',
    subtitle: '걸쇠들을 밀어내어 중앙의 열쇠 블록을 오른쪽 출구(EXIT)로 빼내세요.',
    gridSize: 6,
    exitRow: 2,
    blocks: [
      { id: 'target', x: 1, y: 2, w: 2, h: 1, type: 'target', label: '열쇠' },
      { id: 'b1', x: 3, y: 1, w: 1, h: 2, type: 'vert', label: '걸쇠 1' },
      { id: 'b2', x: 0, y: 0, w: 2, h: 1, type: 'horiz', label: '차단목' },
      { id: 'b3', x: 0, y: 1, w: 1, h: 2, type: 'vert', label: '걸쇠 2' },
      { id: 'b4', x: 1, y: 3, w: 2, h: 1, type: 'horiz', label: '고정목' },
      { id: 'b5', x: 3, y: 3, w: 1, h: 2, type: 'vert', label: '걸쇠 3' },
      { id: 'b6', x: 4, y: 1, w: 1, h: 3, type: 'vert', label: '빗장' },
      { id: 'b7', x: 0, y: 4, w: 2, h: 1, type: 'horiz', label: '받침목' }
    ]
  },
  puzzle_secret_drawer: {
    id: 'puzzle_secret_drawer',
    title: '비밀 서랍의 이중 빗장',
    subtitle: '얽혀 있는 수직·수평 걸쇠들을 순서대로 밀어내어 탈출로를 확보하세요.',
    gridSize: 6,
    exitRow: 2,
    blocks: [
      { id: 'target', x: 0, y: 2, w: 2, h: 1, type: 'target', label: '열쇠' },
      { id: 'b1', x: 2, y: 1, w: 1, h: 3, type: 'vert', label: '중앙 빗장' },
      { id: 'b2', x: 0, y: 0, w: 2, h: 1, type: 'horiz', label: '상단목' },
      { id: 'b3', x: 0, y: 3, w: 1, h: 2, type: 'vert', label: '측면 걸쇠' },
      { id: 'b4', x: 1, y: 4, w: 2, h: 1, type: 'horiz', label: '하단 받침목' },
      { id: 'b5', x: 3, y: 2, w: 1, h: 2, type: 'vert', label: '우측 걸쇠' },
      { id: 'b6', x: 3, y: 4, w: 1, h: 2, type: 'vert', label: '우하단 빗장' },
      { id: 'b7', x: 4, y: 1, w: 2, h: 1, type: 'horiz', label: '외곽 가로목' },
      { id: 'b8', x: 5, y: 2, w: 1, h: 3, type: 'vert', label: '출구 빗장' }
    ]
  }
};

const clone = (data) => JSON.parse(JSON.stringify(data));

export class SlidingBlockPuzzle {
  constructor(options = {}) {
    this.playAudio = options.playAudio || null;
    this.modalEl = null;
    this.boardEl = null;
    this.blocksContainer = null;
    this.titleEl = null;
    this.subtitleEl = null;
    this.moveCountEl = null;
    this.completeBanner = null;

    this.currentPuzzleDef = null;
    this.currentBlocks = [];
    this.moveCount = 0;
    this.isSolved = false;
    this.callbacks = { onSuccess: null, onSkip: null };

    this.activeDrag = null;

    this.init();
  }

  init() {
    this.modalEl = document.getElementById('puzzle-modal');
    if (!this.modalEl) return;

    this.boardEl = document.getElementById('puzzle-board');
    this.blocksContainer = document.getElementById('puzzle-blocks-container');
    this.titleEl = document.getElementById('puzzle-title');
    this.subtitleEl = document.getElementById('puzzle-subtitle');
    this.moveCountEl = document.getElementById('puzzle-move-count');
    this.completeBanner = document.getElementById('puzzle-complete-banner');

    const closeBtn = document.getElementById('puzzle-close-btn');
    const resetBtn = document.getElementById('puzzle-reset-btn');
    const skipBtn = document.getElementById('puzzle-skip-btn');
    const confirmBtn = document.getElementById('puzzle-complete-confirm-btn');
    const backdrop = this.modalEl.querySelector('.puzzle-backdrop');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.playAudio?.('click');
        this.close();
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => {
        this.playAudio?.('click');
        this.close();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.playAudio?.('click');
        this.reset();
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        this.playAudio?.('click');
        if (confirm('퍼즐을 건너뛰고 대화를 계속 진행하시겠습니까?')) {
          this.skip();
        }
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        this.playAudio?.('click');
        this.handleCompleteConfirm();
      });
    }

    // Attach pointer event listeners for dragging
    window.addEventListener('pointermove', (e) => this.handlePointerMove(e));
    window.addEventListener('pointerup', (e) => this.handlePointerUp(e));
    window.addEventListener('pointercancel', (e) => this.handlePointerUp(e));

    // Keyboard support (Escape to close)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });

    this.renderGridCells();
  }

  renderGridCells() {
    const gridCellsEl = this.modalEl?.querySelector('.puzzle-grid-cells');
    if (!gridCellsEl || gridCellsEl.children.length > 0) return;
    gridCellsEl.innerHTML = '';
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const cell = document.createElement('div');
        cell.className = 'puzzle-grid-cell';
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        gridCellsEl.appendChild(cell);
      }
    }
  }

  isOpen() {
    return this.modalEl && !this.modalEl.classList.contains('hidden');
  }

  open(puzzleId, callbacks = {}) {
    const def = PUZZLE_DEFINITIONS[puzzleId] || PUZZLE_DEFINITIONS.puzzle_nebula_box;
    if (!def) {
      console.error(`Unknown puzzle ID: ${puzzleId}`);
      return;
    }

    this.currentPuzzleDef = def;
    this.currentBlocks = clone(def.blocks);
    this.moveCount = 0;
    this.isSolved = false;
    this.callbacks = callbacks;
    this.activeDrag = null;

    if (this.titleEl) this.titleEl.textContent = def.title;
    if (this.subtitleEl) this.subtitleEl.textContent = def.subtitle;
    if (this.moveCountEl) this.moveCountEl.textContent = '0';
    if (this.completeBanner) this.completeBanner.classList.add('hidden');

    this.renderBlocks();

    if (this.modalEl) {
      this.modalEl.classList.remove('hidden');
      this.playAudio?.('drawerOpen');
    }
  }

  close() {
    if (this.modalEl) {
      this.modalEl.classList.add('hidden');
    }
    this.activeDrag = null;
  }

  reset() {
    if (!this.currentPuzzleDef) return;
    this.currentBlocks = clone(this.currentPuzzleDef.blocks);
    this.moveCount = 0;
    this.isSolved = false;
    if (this.moveCountEl) this.moveCountEl.textContent = '0';
    if (this.completeBanner) this.completeBanner.classList.add('hidden');
    this.activeDrag = null;
    this.renderBlocks();
  }

  skip() {
    this.close();
    if (typeof this.callbacks.onSkip === 'function') {
      this.callbacks.onSkip();
    }
  }

  handleCompleteConfirm() {
    this.close();
    if (typeof this.callbacks.onSuccess === 'function') {
      this.callbacks.onSuccess();
    }
  }

  renderBlocks() {
    if (!this.blocksContainer) return;
    this.blocksContainer.innerHTML = '';

    this.currentBlocks.forEach((block) => {
      const el = document.createElement('div');
      el.id = `puzzle-block-${block.id}`;
      el.className = `puzzle-block ${block.type === 'target' ? 'is-target' : ''} ${block.w > block.h ? 'is-horiz' : 'is-vert'}`;
      el.dataset.id = block.id;
      el.tabIndex = 0;

      // Position using percentage
      this.applyBlockLayout(el, block.x, block.y, block.w, block.h);

      el.innerHTML = `
        <div class="block-inner">
          <div class="block-grip">
            <span class="grip-groove"></span>
            <span class="grip-groove"></span>
          </div>
          <span class="block-label">${block.type === 'target' ? (block.label === '갇힌 선배' ? '📦 갇힌 선배' : `🔑 ${block.label || '열쇠'}`) : (block.label || '걸쇠')}</span>
        </div>
      `;

      el.addEventListener('pointerdown', (e) => this.handlePointerDown(e, block, el));

      this.blocksContainer.appendChild(el);
    });
  }

  applyBlockLayout(el, x, y, w, h) {
    el.style.left = `${(x / 6) * 100}%`;
    el.style.top = `${(y / 6) * 100}%`;
    el.style.width = `${(w / 6) * 100}%`;
    el.style.height = `${(h / 6) * 100}%`;
    el.style.transform = 'translate3d(0, 0, 0)';
  }

  calcHorizontalRange(block) {
    let minX = 0;
    let maxX = 6 - block.w;
    this.currentBlocks.forEach((other) => {
      if (other.id === block.id) return;
      // Must overlap vertically
      const rowOverlap = (other.y < block.y + block.h) && (other.y + other.h > block.y);
      if (rowOverlap) {
        if (other.x + other.w <= block.x) {
          minX = Math.max(minX, other.x + other.w);
        } else if (other.x >= block.x + block.w) {
          maxX = Math.min(maxX, other.x - block.w);
        }
      }
    });
    return { minX, maxX };
  }

  calcVerticalRange(block) {
    let minY = 0;
    let maxY = 6 - block.h;
    this.currentBlocks.forEach((other) => {
      if (other.id === block.id) return;
      // Must overlap horizontally
      const colOverlap = (other.x < block.x + block.w) && (other.x + other.w > block.x);
      if (colOverlap) {
        if (other.y + other.h <= block.y) {
          minY = Math.max(minY, other.y + other.h);
        } else if (other.y >= block.y + block.h) {
          maxY = Math.min(maxY, other.y - block.h);
        }
      }
    });
    return { minY, maxY };
  }

  handlePointerDown(e, block, el) {
    if (this.isSolved) return;
    if (e.button !== 0) return; // Left mouse click or touch only

    e.preventDefault();
    el.setPointerCapture?.(e.pointerId);

    const { minX, maxX } = this.calcHorizontalRange(block);
    const { minY, maxY } = this.calcVerticalRange(block);

    const boardRect = this.boardEl.getBoundingClientRect();
    const cellSize = boardRect.width / 6;

    this.activeDrag = {
      pointerId: e.pointerId,
      block,
      el,
      minX,
      maxX,
      minY,
      maxY,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      startX: block.x,
      startY: block.y,
      currentX: block.x,
      currentY: block.y,
      currentAxis: null,
      cellSize
    };

    el.classList.add('is-dragging');
  }

  handlePointerMove(e) {
    if (!this.activeDrag || e.pointerId !== this.activeDrag.pointerId) return;

    const drag = this.activeDrag;
    const { startX, startY, minX, maxX, minY, maxY, cellSize, el, block } = drag;
    const deltaPxX = e.clientX - drag.startPointerX;
    const deltaPxY = e.clientY - drag.startPointerY;

    const canMoveX = maxX > minX;
    const canMoveY = maxY > minY;

    // Dynamically choose axis based on user drag direction and available movement space
    if (!drag.currentAxis || (Math.abs(deltaPxX) < 12 && Math.abs(deltaPxY) < 12)) {
      if (canMoveX && canMoveY) {
        drag.currentAxis = Math.abs(deltaPxX) >= Math.abs(deltaPxY) ? 'x' : 'y';
      } else if (canMoveX) {
        drag.currentAxis = 'x';
      } else if (canMoveY) {
        drag.currentAxis = 'y';
      } else {
        drag.currentAxis = Math.abs(deltaPxX) >= Math.abs(deltaPxY) ? 'x' : 'y';
      }
    }

    if (drag.currentAxis === 'x') {
      const deltaGrid = deltaPxX / cellSize;
      const targetPos = startX + deltaGrid;

      // Allow target block to slightly nudge into the exit notch when clear
      const isTargetAtExitEdge = block.type === 'target' && block.y === (this.currentPuzzleDef?.exitRow ?? 2) && maxX === 4;
      const effectiveMax = isTargetAtExitEdge ? 4.7 : maxX;

      const clampedX = Math.max(minX, Math.min(effectiveMax, targetPos));
      drag.currentX = clampedX;
      drag.currentY = startY;

      const offsetPx = (clampedX - startX) * cellSize;
      el.style.transform = `translate3d(${offsetPx}px, 0, 0)`;
    } else {
      const deltaGrid = deltaPxY / cellSize;
      const targetPos = startY + deltaGrid;

      const clampedY = Math.max(minY, Math.min(maxY, targetPos));
      drag.currentX = startX;
      drag.currentY = clampedY;

      const offsetPx = (clampedY - startY) * cellSize;
      el.style.transform = `translate3d(0, ${offsetPx}px, 0)`;
    }
  }

  handlePointerUp(e) {
    if (!this.activeDrag || e.pointerId !== this.activeDrag.pointerId) return;

    const drag = this.activeDrag;
    this.activeDrag = null;

    drag.el.classList.remove('is-dragging');
    try {
      drag.el.releasePointerCapture?.(e.pointerId);
    } catch (_) {}

    const { currentAxis, block, startX, startY, minX, maxX, minY, maxY } = drag;
    let moved = false;

    if (currentAxis === 'x') {
      let finalCell = Math.round(drag.currentX);
      finalCell = Math.max(minX, Math.min(maxX, finalCell));
      if (finalCell !== startX) {
        block.x = finalCell;
        moved = true;
      }
    } else if (currentAxis === 'y') {
      let finalCell = Math.round(drag.currentY);
      finalCell = Math.max(minY, Math.min(maxY, finalCell));
      if (finalCell !== startY) {
        block.y = finalCell;
        moved = true;
      }
    }

    // Smoothly snap to final cell
    this.applyBlockLayout(drag.el, block.x, block.y, block.w, block.h);

    if (moved) {
      this.moveCount++;
      if (this.moveCountEl) {
        this.moveCountEl.textContent = String(this.moveCount);
      }
      this.playAudio?.('puzzleSlide');
    }

    // Check Win Condition:
    // If target block reached x = 4 (or exit notch at exitRow), it wins!
    const exitRow = this.currentPuzzleDef?.exitRow ?? 2;
    if (block.type === 'target' && block.y === exitRow && block.x >= 4) {
      this.triggerWin(drag.el);
    }
  }

  triggerWin(targetEl) {
    if (this.isSolved) return;
    this.isSolved = true;

    // Victory animation: slide target out completely through the exit notch
    targetEl.classList.add('is-exiting');
    targetEl.style.transform = 'translate3d(120%, 0, 0)';

    this.playAudio?.('puzzleSolve');

    setTimeout(() => {
      if (this.completeBanner) {
        this.completeBanner.classList.remove('hidden');
      }
    }, 600);
  }
}
