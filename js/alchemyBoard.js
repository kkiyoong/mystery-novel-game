import { state } from './state.js?v=20261212_prologue';

const SVG_NS = 'http://www.w3.org/2000/svg';

const HEX_DIRS = [
  { dq: 1, dr: 0 }, { dq: 1, dr: -1 }, { dq: 0, dr: -1 },
  { dq: -1, dr: 0 }, { dq: -1, dr: 1 }, { dq: 0, dr: 1 }
];

const ALCHEMY_HERB_TILES = [
  { id: 'moonflower', name: '문플라워', image: 'assets/herbs/03_moonflower.png', q: -2, r: 0 },
  { id: 'dragonscale', name: '용비늘풀', image: 'assets/herbs/02_dragonscale.png', q: 2, r: 0 },
  { id: 'mandragora', name: '만드라고라', image: 'assets/herbs/01_mandragora.png', q: 0, r: -2 },
  { id: 'starbell', name: '별방울꽃', image: 'assets/herbs/04_starbell.png', q: -1, r: 2 },
  { id: 'hungervine', name: '허기덩굴', image: 'assets/herbs/05_hungervine.png', q: 1, r: 1 }
];

export class HexAlchemyBoard {
  constructor({ playAudio, showToast, onClose } = {}) {
    this.playAudio = playAudio || (() => {});
    this.showToast = showToast || (() => {});
    this.onClose = onClose || (() => {});
    this.containerEl = null;
    this.hexRadius = 46;
    this.tiles = [];
    this.craftedCount = 0;
    this.lastCraftedAt = 0;
    this.dragState = null;
  }

  getGridSlots(maxRadius = 2) {
    const slots = [];
    for (let q = -maxRadius; q <= maxRadius; q += 1) {
      const r1 = Math.max(-maxRadius, -q - maxRadius);
      const r2 = Math.min(maxRadius, -q + maxRadius);
      for (let r = r1; r <= r2; r += 1) {
        slots.push({ q, r });
      }
    }
    return slots;
  }

  axialToPixel(q, r) {
    const size = this.hexRadius;
    const x = size * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r);
    const y = size * (1.5 * r);
    return { x, y };
  }

  pixelToAxial(x, y) {
    const size = this.hexRadius;
    const q = ((Math.sqrt(3) / 3) * x - (1 / 3) * y) / size;
    const r = ((2 / 3) * y) / size;
    return this.axialRound(q, r);
  }

  axialRound(q, r) {
    const s = -q - r;
    let rq = Math.round(q);
    let rr = Math.round(r);
    const rs = Math.round(s);
    const qDiff = Math.abs(rq - q);
    const rDiff = Math.abs(rr - r);
    const sDiff = Math.abs(rs - s);
    if (qDiff > rDiff && qDiff > sDiff) {
      rq = -rr - rs;
    } else if (rDiff > sDiff) {
      rr = -rq - rs;
    }
    return { q: rq, r: rr };
  }

  hexPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 6; i += 1) {
      const angle = ((60 * i - 30) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
    }
    return pts.join(' ');
  }

  resetTiles() {
    this.tiles = ALCHEMY_HERB_TILES.map((t) => ({ ...t }));
  }

  mount(parentEl) {
    this.unmount();
    if (!parentEl) return;

    this.resetTiles();

    const wrapper = document.createElement('div');
    wrapper.id = 'alchemy-board-overlay';
    wrapper.className = 'alchemy-board-overlay';
    wrapper.innerHTML = `
      <div class="alchemy-board-card">
        <header class="alchemy-board-header">
          <div>
            <span class="alchemy-eyebrow">⚗️ 개인 실험실 · 연금술 조합</span>
            <h3 class="alchemy-title">레시피로 만들어보자!</h3>
            <p class="alchemy-subtitle">약초 타일을 드래그해 서로 맞닿은 육각 칸에 놓아 포션을 조합하세요.</p>
          </div>
          <div class="alchemy-header-actions">
            <button type="button" id="btn-alchemy-reset" class="alchemy-btn">초기화</button>
            <button type="button" id="btn-alchemy-close" class="alchemy-btn is-close">닫기</button>
          </div>
        </header>

        <div class="alchemy-svg-wrap">
          <svg id="alchemy-hex-svg" viewBox="-230 -185 460 370" class="alchemy-hex-svg" aria-label="개인 실험실 약초 조합 보드"></svg>
        </div>

        <footer class="alchemy-board-footer" id="alchemy-board-status">
          <span class="alchemy-hint-badge">💡 힌트</span>
          <span class="alchemy-status-text">어둠을 밝히는 포션의 재료를 맞닿게 배치해 보세요.</span>
        </footer>
      </div>

      <div class="alchemy-intro-popup" id="alchemy-intro-popup" role="dialog" aria-modal="true" aria-label="개인 실험실 안내">
        <div class="alchemy-popup-card">
          <span class="alchemy-popup-icon">🗝️</span>
          <p class="alchemy-popup-text">아무래도 열쇠는 개인 실험실 열쇠였나 보다.<br>레시피를 조합해서 포션을 만들어보자.</p>
          <button type="button" id="btn-alchemy-popup-ok" class="alchemy-btn is-primary">확인</button>
        </div>
      </div>
    `;

    (parentEl || document.body).appendChild(wrapper);
    this.containerEl = wrapper;

    wrapper.querySelector('#btn-alchemy-popup-ok')?.addEventListener('click', () => {
      this.playAudio('click');
      wrapper.querySelector('#alchemy-intro-popup')?.remove();
    });

    wrapper.querySelector('#btn-alchemy-close')?.addEventListener('click', () => {
      this.playAudio('click');
      this.unmount();
      this.onClose();
    });

    wrapper.querySelector('#btn-alchemy-reset')?.addEventListener('click', () => {
      this.playAudio('click');
      this.resetTiles();
      this.renderSvg();
      this.updateStatus(false);
    });

    this.renderSvg();
  }

  unmount() {
    if (this.containerEl && this.containerEl.parentNode) {
      this.containerEl.parentNode.removeChild(this.containerEl);
    }
    this.containerEl = null;
    this.dragState = null;
  }

  isAdjacent(a, b) {
    if (!a || !b) return false;
    return HEX_DIRS.some((d) => a.q + d.dq === b.q && a.r + d.dr === b.r);
  }

  checkRecipeAndCraft() {
    const moon = this.tiles.find((t) => t.id === 'moonflower');
    const dragon = this.tiles.find((t) => t.id === 'dragonscale');
    if (this.isAdjacent(moon, dragon)) {
      const now = Date.now();
      if (now - this.lastCraftedAt < 400) return true;
      this.lastCraftedAt = now;
      this.craftedCount += 1;

      state.addItem({
        id: 'item_firefly_potion',
        name: '반딧물 포션',
        icon: '🧪',
        quantity: 1,
        type: 'item',
        category: 'material',
        desc: '문플라워와 용비늘풀을 조합해 만든 포션. 어두운 곳에서도 앞을 환하게 볼 수 있다.'
      });
      this.playAudio('codexUnlock');
      this.showToast('🧪 [반딧물 포션]을 조합해 인벤토리에 넣었습니다!', 'success', '🧪');
      this.updateStatus(true);
      return true;
    }
    this.updateStatus(false);
    return false;
  }

  updateStatus(crafted) {
    const footer = this.containerEl?.querySelector('#alchemy-board-status');
    if (!footer) return;
    if (crafted) {
      footer.classList.add('is-crafted');
      footer.innerHTML = `
        <span class="alchemy-hint-badge is-success">✨ 조합 성공!</span>
        <span class="alchemy-status-text"><strong>문플라워 + 용비늘풀</strong> → <strong>🧪 반딧물 포션</strong>을 획득했습니다!</span>
      `;
    } else {
      footer.classList.remove('is-crafted');
      footer.innerHTML = `
        <span class="alchemy-hint-badge">💡 힌트</span>
        <span class="alchemy-status-text">어둠을 밝히는 포션의 재료를 맞닿게 배치해 보세요.</span>
      `;
    }
  }

  renderSvg() {
    const svg = this.containerEl?.querySelector('#alchemy-hex-svg');
    if (!svg) return;
    svg.innerHTML = '';

    const slotsLayer = document.createElementNS(SVG_NS, 'g');
    const tilesLayer = document.createElementNS(SVG_NS, 'g');
    svg.appendChild(slotsLayer);
    svg.appendChild(tilesLayer);

    const slots = this.getGridSlots(2);
    slots.forEach((slot) => {
      const { x, y } = this.axialToPixel(slot.q, slot.r);
      const poly = document.createElementNS(SVG_NS, 'polygon');
      poly.setAttribute('points', this.hexPoints(x, y, this.hexRadius - 2));
      poly.setAttribute('class', 'alchemy-grid-slot');
      poly.dataset.q = String(slot.q);
      poly.dataset.r = String(slot.r);
      slotsLayer.appendChild(poly);
    });

    const moon = this.tiles.find((t) => t.id === 'moonflower');
    const dragon = this.tiles.find((t) => t.id === 'dragonscale');
    const isMatchedPair = this.isAdjacent(moon, dragon);

    this.tiles.forEach((tile) => {
      const { x, y } = this.axialToPixel(tile.q, tile.r);
      const g = document.createElementNS(SVG_NS, 'g');
      const isPairNode = isMatchedPair && (tile.id === 'moonflower' || tile.id === 'dragonscale');
      g.setAttribute('class', `alchemy-herb-tile ${isPairNode ? 'is-paired' : ''}`);
      g.setAttribute('transform', `translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
      g.dataset.tileId = tile.id;

      const hex = document.createElementNS(SVG_NS, 'polygon');
      hex.setAttribute('points', this.hexPoints(0, 0, this.hexRadius - 4));
      hex.setAttribute('class', 'alchemy-tile-bg');
      g.appendChild(hex);

      const img = document.createElementNS(SVG_NS, 'image');
      img.setAttribute('href', tile.image);
      img.setAttribute('x', '-24');
      img.setAttribute('y', '-30');
      img.setAttribute('width', '48');
      img.setAttribute('height', '48');
      img.setAttribute('class', 'alchemy-tile-img');
      g.appendChild(img);

      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('x', '0');
      label.setAttribute('y', '26');
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('class', 'alchemy-tile-label');
      label.textContent = tile.name;
      g.appendChild(label);

      g.addEventListener('pointerdown', (e) => this.startDrag(e, tile, g, svg, tilesLayer));
      tilesLayer.appendChild(g);
    });
  }

  clientToSvgCoords(svg, clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  }

  startDrag(e, tile, gEl, svg, tilesLayer) {
    e.preventDefault();
    e.stopPropagation();

    const startSvg = this.clientToSvgCoords(svg, e.clientX, e.clientY);
    const originPos = this.axialToPixel(tile.q, tile.r);
    tilesLayer.appendChild(gEl);
    gEl.classList.add('is-dragging');
    try {
      gEl.setPointerCapture(e.pointerId);
    } catch {}

    const onMove = (ev) => {
      const curSvg = this.clientToSvgCoords(svg, ev.clientX, ev.clientY);
      const dx = curSvg.x - startSvg.x;
      const dy = curSvg.y - startSvg.y;
      gEl.setAttribute('transform', `translate(${(originPos.x + dx).toFixed(2)}, ${(originPos.y + dy).toFixed(2)})`);
    };

    const onEnd = (ev) => {
      gEl.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      try {
        gEl.releasePointerCapture(ev.pointerId);
      } catch {}

      const endSvg = this.clientToSvgCoords(svg, ev.clientX, ev.clientY);
      const targetX = originPos.x + (endSvg.x - startSvg.x);
      const targetY = originPos.y + (endSvg.y - startSvg.y);
      const snapped = this.pixelToAxial(targetX, targetY);

      const isInsideGrid = Math.abs(snapped.q) <= 2 && Math.abs(snapped.r) <= 2 && Math.abs(-snapped.q - snapped.r) <= 2;
      const occupied = this.tiles.some((other) => other.id !== tile.id && other.q === snapped.q && other.r === snapped.r);

      if (isInsideGrid && !occupied) {
        tile.q = snapped.q;
        tile.r = snapped.r;
        this.playAudio('click');
      }

      this.renderSvg();
      this.checkRecipeAndCraft();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  }
}
