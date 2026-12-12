import { getActiveMapSet } from './data/mapSets.js?v=20261212_prologue';

const SVG_NS = 'http://www.w3.org/2000/svg';
const R_SPACE = 49;
const R_DRAW = 47;
const ISO_Y = 0.74;
const DEPTH = 14;
const MAP_OFFSET_Y = 24;

// Unified 312x360 Pointy-Top hex tile PNG geometry (bottom-center anchored)
const TILE_IMAGE_RATIO = 312 / 360;
const TILE_IMAGE_WIDTH = 91;
const TILE_IMAGE_HEIGHT = Number((TILE_IMAGE_WIDTH / TILE_IMAGE_RATIO).toFixed(2)); // 105.00
const TILE_BASE_BOTTOM_Y = 48;

// All 14 final tiles share the exact 290/312 stone base; keep per-tile overrides optional
const DEFAULT_TILE_ADJUSTMENTS = {};

const DEFAULT_TILE_IMAGES = {
  dormitory: 'images/tiles/loc_annex.png',
  loc_dormitory: 'images/tiles/loc_annex.png',
  loc_main: 'images/tiles/loc_main.png',
  loc_library: 'images/tiles/loc_library.png',
  loc_clocktower: 'images/tiles/loc_clocktower.png',
  loc_garden: 'images/tiles/loc_garden.png',
  loc_lab: 'images/tiles/loc_lab.png',
  loc_nebula: 'images/tiles/loc_nebula.png',
  loc_nebula_hall: 'images/tiles/loc_nebula.png',
  loc_nebula_hall_ep2: 'images/tiles/loc_nebula.png',
  loc_annex: 'images/tiles/loc_annex.png',
  loc_main_classroom: 'images/tiles/loc_main_classroom.png',
  loc_main_hallway: 'images/tiles/loc_main_hallway.png',
  loc_main_stairs: 'images/tiles/loc_main_stairs.png',
  loc_annex_hallway: 'images/tiles/loc_annex_hallway.png',
  loc_private_lab: 'images/tiles/loc_private_lab.png',
  loc_dormitory_hallway: 'images/tiles/loc_annex_hallway.png',
  loc_dormitory_204: 'images/tiles/loc_private_lab.png',
  // 변두리 마을 지도 (data/mapSets.js 의 market)
  loc_market_bakery: 'images/tiles/loc_market_bakery.png',
  loc_market_plaza: 'images/tiles/loc_market_plaza.png',
  loc_market_alley: 'images/tiles/loc_market_alley.png',
  loc_market_shop: 'images/tiles/loc_market_shop.png'
};

function resolveTileImage(locationId, explicitImage) {
  return explicitImage || DEFAULT_TILE_IMAGES[locationId] || null;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const MAP_TILES = [
  {
    "key": "dormitory",
    "name": "기숙사",
    "q": -1,
    "r": 0,
    "building": "dormitory",
    "description": "아카데미 구성원들이 생활하는 기숙사입니다.",
    "visualOnly": true
  },
  {
    "key": "archive-tower",
    "name": "도서관",
    "q": 0,
    "r": -1,
    "building": "tower",
    "description": "아카데미의 오래된 기록을 보관하는 탑입니다.",
    "locationId": "loc_library",
    "alwaysVisible": true
  },
  {
    "key": "academic-wing",
    "name": "연구관",
    "q": 1,
    "r": -1,
    "building": "annex",
    "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
    "locationId": "loc_lab",
    "alwaysVisible": true
  },
  {
    "key": "garden",
    "locationId": "loc_garden",
    "name": "정원",
    "q": -1,
    "r": -1,
    "building": "garden",
    "alwaysVisible": true
  },
  {
    "key": "main-building",
    "locationId": "loc_main",
    "name": "본관",
    "q": 0,
    "r": 0,
    "building": "main",
    "alwaysVisible": true
  },
  {
    "key": "annex",
    "name": "별관",
    "q": 1,
    "r": 0,
    "building": "annex",
    "description": "아카데미 외곽의 별관 건물입니다.",
    "locationId": "loc_annex",
    "alwaysVisible": true
  },
  {
    "key": "clocktower",
    "locationId": "loc_clocktower",
    "name": "시계탑 테라스",
    "q": 2,
    "r": -1,
    "building": "tower"
  },
  {
    "key": "nebula-hall",
    "locationId": "loc_nebula_hall",
    "name": "네블라 홀",
    "q": 2,
    "r": 0,
    "building": "dome",
    "description": "아카데미 외곽에 자리한 돔형 강당입니다.",
    "visualOnly": false,
    "alwaysVisible": true
  },
  {
    "key": "north-expansion",
    "name": "새 장소",
    "q": 1,
    "r": -2,
    "description": "아카데미 북쪽에 남아 있는 빈 터입니다.",
    "locationId": "loc_custom_1795174793503",
    "building": "annex"
  },
  {
    "key": "west-expansion",
    "name": "서쪽 빈 터",
    "q": -2,
    "r": 0,
    "description": "아카데미 서쪽의 빈 부지입니다."
  },
  {
    "key": "southwest-expansion",
    "name": "남서쪽 빈 터",
    "q": -2,
    "r": 1,
    "description": "아카데미 남서쪽의 빈 부지입니다."
  },
  {
    "key": "southwest-courtyard",
    "name": "남쪽 안뜰",
    "q": -1,
    "r": 1,
    "description": "아직 건물이 들어서지 않은 남쪽 안뜰입니다."
  },
  {
    "key": "south-courtyard",
    "name": "중앙 남쪽 터",
    "q": 0,
    "r": 1,
    "description": "중앙 건물 남쪽에 남아 있는 빈 터입니다."
  },
  {
    "key": "southeast-courtyard",
    "name": "남동쪽 빈 터",
    "q": 1,
    "r": 1,
    "description": "아카데미 남동쪽의 빈 부지입니다."
  }
];

function isoXY(q, r) {
  return {
    x: R_SPACE * Math.sqrt(3) * (q + r / 2),
    y: R_SPACE * 1.5 * r * ISO_Y
  };
}

function hexVerts(cx, cy, radius) {
  const vertices = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i + 30);
    vertices.push({
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle) * ISO_Y
    });
  }
  return vertices;
}

function ptsStr(points) {
  return points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
}

function sideFacesSVG(vertices) {
  return [
    {
      className: 'side-left',
      points: ptsStr([
        vertices[2],
        vertices[3],
        { x: vertices[3].x, y: vertices[3].y + DEPTH },
        { x: vertices[2].x, y: vertices[2].y + DEPTH }
      ])
    },
    {
      className: 'side-mid',
      points: ptsStr([
        vertices[1],
        vertices[2],
        { x: vertices[2].x, y: vertices[2].y + DEPTH },
        { x: vertices[1].x, y: vertices[1].y + DEPTH }
      ])
    },
    {
      className: 'side-right',
      points: ptsStr([
        vertices[0],
        vertices[1],
        { x: vertices[1].x, y: vertices[1].y + DEPTH },
        { x: vertices[0].x, y: vertices[0].y + DEPTH }
      ])
    }
  ];
}

function svgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
  return element;
}

function appendShape(parent, name, attributes) {
  const shape = svgElement(name, attributes);
  parent.appendChild(shape);
  return shape;
}

function drawImageHitHex(parent) {
  const vertices = hexVerts(0, 0, R_DRAW);
  appendShape(parent, 'polygon', {
    class: 'iso-image-hit-hex',
    points: ptsStr(vertices),
    fill: 'transparent',
    stroke: 'none'
  });
}

function appendTileImage(parent, tile) {
  const scale = Number(tile.scale ?? 1) || 1;
  const offsetY = Number(tile.offsetY ?? 0) || 0;
  const width = Number((TILE_IMAGE_WIDTH * scale).toFixed(2));
  const height = Number((TILE_IMAGE_HEIGHT * scale).toFixed(2));
  const x = Number((-width / 2).toFixed(2));
  const y = Number((TILE_BASE_BOTTOM_Y - height + offsetY).toFixed(2));

  appendShape(parent, 'image', {
    class: 'iso-building-image',
    href: tile.image,
    x,
    y,
    width,
    height,
    preserveAspectRatio: 'xMidYMax meet'
  });
}

function drawRaisedTile(parent, isCurrent) {
  const vertices = hexVerts(0, 0, R_DRAW);
  const sideFills = isCurrent
    ? { 'side-left': '#757575', 'side-mid': '#5E5E5E', 'side-right': '#484848' }
    : { 'side-left': '#E5E5E5', 'side-mid': '#D0D0D0', 'side-right': '#BDBDBD' };

  sideFacesSVG(vertices).forEach(({ className, points }) => {
    appendShape(parent, 'polygon', {
      class: `iso-tile-side ${className}`,
      points,
      fill: sideFills[className],
      stroke: '#111111',
      'stroke-width': '1.4',
      'stroke-linejoin': 'round'
    });
  });

  appendShape(parent, 'polygon', {
    class: 'iso-tile-top',
    points: ptsStr(vertices),
    fill: isCurrent ? '#9E9E9E' : '#FFFFFF',
    stroke: '#111111',
    'stroke-width': '1.6',
    'stroke-linejoin': 'round'
  });

  [0, 1, 2, 3].forEach((index) => {
    const vertex = vertices[index];
    appendShape(parent, 'line', {
      class: 'iso-tile-edge',
      x1: vertex.x,
      y1: vertex.y,
      x2: vertex.x,
      y2: vertex.y + DEPTH,
      stroke: '#111111',
      'stroke-width': '1.4'
    });
  });
}

function resolveEmptyTerrainImage(tile) {
  const q = Number(tile.q ?? 0);
  const r = Number(tile.r ?? 0);
  const hexDist = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));

  // Outer western/garden & outer rim tiles use grass; inner paths & courtyards use stone
  if (q <= -2 || (q === 1 && r === -2) || (q === 1 && r === 1)) {
    return 'images/tiles/tile_grass.png';
  }
  if (hexDist <= 1 || r === 1 || (q === 2 && r === -1)) {
    return 'images/tiles/tile_stone.png';
  }
  return 'images/tiles/tile_grass.png';
}

function drawLockedSlot(parent, tile) {
  const terrainImage = resolveEmptyTerrainImage(tile);
  appendTileImage(parent, {
    ...tile,
    image: terrainImage,
    scale: 1,
    offsetY: 0
  });
}

function drawBuilding(parent, type) {
  const group = svgElement('g', {
    class: `iso-building iso-building-${type}`,
    transform: 'scale(0.55)',
    fill: '#FAFAFA',
    stroke: '#111111',
    'stroke-width': '1.8',
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round'
  });
  parent.appendChild(group);

  if (type === 'main') {
    appendShape(group, 'polygon', { points: '-43,-53 0,-81 43,-53', fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -34, y: -53, width: 68, height: 55, fill: '#FFFFFF' });
    appendShape(group, 'line', { x1: -41, y1: -52, x2: 41, y2: -52 });
    appendShape(group, 'rect', { x: -8, y: -27, width: 16, height: 29, fill: '#E8E8E8' });
    [-23, 23].forEach((x) => {
      appendShape(group, 'rect', { x: x - 5, y: -42, width: 10, height: 12, fill: '#FFFFFF' });
      appendShape(group, 'line', { x1: x, y1: -42, x2: x, y2: -30 });
      appendShape(group, 'line', { x1: x - 5, y1: -36, x2: x + 5, y2: -36 });
    });
    appendShape(group, 'line', { x1: -34, y1: 2, x2: 34, y2: 2 });
  } else if (type === 'annex') {
    appendShape(group, 'polygon', { points: '-36,-43 0,-66 36,-43', fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -28, y: -43, width: 56, height: 45, fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -7, y: -24, width: 14, height: 26, fill: '#E8E8E8' });
    [-18, 18].forEach((x) => {
      appendShape(group, 'rect', { x: x - 4, y: -34, width: 8, height: 10, fill: '#FFFFFF' });
      appendShape(group, 'line', { x1: x, y1: -34, x2: x, y2: -24 });
    });
    appendShape(group, 'line', { x1: -30, y1: 2, x2: 30, y2: 2 });
  } else if (type === 'dormitory') {
    appendShape(group, 'polygon', { points: '-35,-42 0,-64 35,-42', fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -29, y: -42, width: 58, height: 44, fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -6, y: -22, width: 12, height: 24, fill: '#E8E8E8' });
    [-18, 18].forEach((x) => {
      appendShape(group, 'rect', { x: x - 4, y: -33, width: 8, height: 9, fill: '#FFFFFF' });
      appendShape(group, 'line', { x1: x, y1: -33, x2: x, y2: -24 });
    });
    appendShape(group, 'line', { x1: -30, y1: 2, x2: 30, y2: 2 });
  } else if (type === 'garden') {
    appendShape(group, 'path', {
      d: 'M-39,2 L-39,-25 Q0,-75 39,-25 L39,2 Z',
      fill: '#FFFFFF'
    });
    appendShape(group, 'path', { d: 'M-28,2 L-28,-25 Q0,-61 28,-25 L28,2', fill: 'none' });
    appendShape(group, 'line', { x1: 0, y1: -52, x2: 0, y2: 2 });
    appendShape(group, 'line', { x1: -27, y1: -24, x2: 27, y2: -24 });
    appendShape(group, 'path', { d: 'M-20,-3 Q-15,-22 -8,-29 M20,-3 Q15,-22 8,-29', fill: 'none' });
    appendShape(group, 'path', { d: 'M-19,-16 Q-10,-21 -11,-28 M19,-15 Q10,-21 11,-28', fill: 'none' });
    appendShape(group, 'line', { x1: -39, y1: 2, x2: 39, y2: 2 });
  } else if (type === 'tower') {
    appendShape(group, 'polygon', { points: '-26,-38 0,-62 26,-38', fill: '#FFFFFF' });
    appendShape(group, 'rect', { x: -20, y: -38, width: 40, height: 40, fill: '#FFFFFF' });
    appendShape(group, 'circle', { cx: 0, cy: -25, r: 8, fill: '#FFFFFF' });
    appendShape(group, 'line', { x1: 0, y1: -25, x2: 0, y2: -31 });
    appendShape(group, 'line', { x1: 0, y1: -25, x2: 5, y2: -22 });
    appendShape(group, 'line', { x1: -22, y1: 2, x2: 22, y2: 2 });
  } else if (type === 'dome') {
    appendShape(group, 'path', {
      d: 'M-39,2 L-39,-27 C-39,-49 -20,-65 0,-65 C20,-65 39,-49 39,-27 L39,2 Z',
      fill: '#FFFFFF'
    });
    appendShape(group, 'path', { d: 'M-27,2 L-27,-27 C-27,-43 -14,-54 0,-54 C14,-54 27,-43 27,-27 L27,2', fill: 'none' });
    appendShape(group, 'line', { x1: 0, y1: -65, x2: 0, y2: 2 });
    appendShape(group, 'line', { x1: -39, y1: -27, x2: 39, y2: -27 });
    appendShape(group, 'line', { x1: -39, y1: 2, x2: 39, y2: 2 });
  }
}

export class IsometricMap {
  constructor({ layerEl, isLocationUnlocked, onTravelToLocation, onCannotTravel, onSetCurrentTile, playAudio }) {
    this.layer = layerEl;
    this.svg = layerEl?.ownerSVGElement || document.getElementById('academy-map-svg');
    this.isLocationUnlocked = isLocationUnlocked;
    this.onTravelToLocation = onTravelToLocation;
    this.onCannotTravel = onCannotTravel;
    this.onSetCurrentTile = onSetCurrentTile;
    this.playAudio = playAudio || null;
    this.selectedKey = null;
    this.tilesByKey = new Map();
    this.subTilesByKey = new Map();
    this.currentLevel = 'world'; // 'world' | 'subregion'
    this.activeParentTile = null;
    this.rawLocations = [];

    // Top-left Return button
    const backBtn = document.getElementById('map-back-to-world-btn');
    if (backBtn && !backBtn.dataset.boundClick) {
      backBtn.dataset.boundClick = 'true';
      backBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.collapseSubRegion();
      });
    }

    // Background click on map SVG to collapse sub-region back to world map
    const svgEl = document.getElementById('academy-map-svg');
    if (svgEl && !svgEl.dataset.boundBgClick) {
      svgEl.dataset.boundBgClick = 'true';
      svgEl.addEventListener('click', (e) => {
        if (this.currentLevel !== 'subregion') return;
        if (Date.now() < (this._suppressClickUntil || 0)) return;
        // Do not collapse if clicking on an active built sub-region tile or UI buttons
        if (e.target.closest('.iso-subregion-tile.is-built')) return;
        if (e.target.closest('.academy-map-action-btn') || e.target.closest('#map-back-to-world-btn')) return;
        this.collapseSubRegion();
      });
    }

    const descBox = document.getElementById('academy-map-description');
    if (descBox && !descBox.dataset.boundKeyboard) {
      descBox.dataset.boundKeyboard = 'true';
      descBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const currentTile = (this.currentLevel === 'subregion')
            ? this.subTilesByKey.get(this.selectedKey)
            : this.tilesByKey.get(this.selectedKey);

          if (this.currentLevel === 'world' && currentTile?.hasSubLocations) {
            this.expandSubRegion(currentTile);
          } else if (currentTile?.canTravel && !currentTile.isCurrent) {
            this.onTravelToLocation(currentTile.location);
          } else if (currentTile) {
            this.onCannotTravel?.(currentTile);
          }
        }
      });
    }
  }

  render(locations, currentLocationId = null, currentMapTileKey = null) {
    this.rawLocations = locations || [];
    this.currentLocationId = (currentLocationId !== undefined && currentLocationId !== null)
      ? currentLocationId
      : this.currentLocationId;
    this.currentMapTileKey = currentMapTileKey;

    if (this.currentLevel === 'subregion') {
      this.collapseSubRegion(true);
    }

    // 회차별 지도 세트 제목 (노바리스 아카데미 / 변두리 마을 …)
    const activeMapSet = getActiveMapSet();
    const headingTitleEl = document.getElementById('academy-map-heading-title');
    const headingSubtitleEl = document.getElementById('academy-map-heading-subtitle');
    if (headingTitleEl) headingTitleEl.textContent = activeMapSet.title;
    if (headingSubtitleEl) headingSubtitleEl.textContent = activeMapSet.subtitle || '';
    this.svg?.setAttribute?.('aria-label', `${activeMapSet.title}의 등각 지도`);

    const locationById = new Map(this.rawLocations.map((location) => [location.id, location]));
    const validCurrentTileKey = MAP_TILES.some((tile) => tile.key === currentMapTileKey)
      ? currentMapTileKey
      : null;

    const tiles = MAP_TILES.map((tile) => {
      const location = tile.locationId ? locationById.get(tile.locationId) : null;
      const locationUnlocked = Boolean(location && this.isLocationUnlocked(location));
      const isBuilt = Boolean(tile.visualOnly || tile.alwaysVisible || locationUnlocked);
      const isEmpty = !isBuilt;

      // Check for sub-locations
      const locId = location && typeof location.id === 'string' && location.id ? location.id : null;
      const subLocIds = (location && Array.isArray(location.subLocations)) ? location.subLocations : [];
      const subLocations = locId
        ? this.rawLocations.filter((l) =>
            (Boolean(l.parentLocationId) && l.parentLocationId === locId) ||
            subLocIds.includes(l.id) ||
            subLocIds.some((s) => typeof s === 'object' && s && s.id === l.id)
          )
        : [];
      const hasSubLocations = subLocations.length > 0;

      // Determine isCurrent strictly by player's actual location
      let isCurrent = false;
      if (this.currentLocationId) {
        const isDirect = Boolean(
          (location && location.id === this.currentLocationId) ||
          (tile.locationId && tile.locationId === this.currentLocationId) ||
          (tile.key && tile.key === this.currentLocationId) ||
          (this.currentLocationId === 'loc_dormitory' && tile.key === 'dormitory') ||
          (this.currentLocationId === 'dormitory' && (tile.key === 'dormitory' || tile.locationId === 'loc_dormitory'))
        );
        const isSub = Boolean(
          hasSubLocations && subLocations.some((s) => s.id === this.currentLocationId || s.key === this.currentLocationId)
        );
        isCurrent = isDirect || isSub;
      } else if (validCurrentTileKey) {
        isCurrent = tile.key === validCurrentTileKey;
      }

      const position = isoXY(tile.q, tile.r);

      return {
        ...tile,
        location,
        isBuilt,
        isEmpty,
        canTravel: locationUnlocked,
        isCurrent,
        hasSubLocations,
        subLocations,
        name: isEmpty ? '?' : (location?.name || tile.name),
        displayName: isEmpty ? '?' : (location?.name || tile.name),
        description: isEmpty ? '미해금 지역' : (location ? location.description : tile.description),
        building: location?.building || tile.building,
        image: resolveTileImage(location?.id || tile.locationId || tile.key, location?.image || tile.image),
        scale: isEmpty ? 1 : (Number(location?.scale ?? tile.scale ?? DEFAULT_TILE_ADJUSTMENTS[location?.id || tile.locationId || tile.key]?.scale ?? 1) || 1),
        offsetY: isEmpty ? 0 : (Number(location?.offsetY ?? tile.offsetY ?? DEFAULT_TILE_ADJUSTMENTS[location?.id || tile.locationId || tile.key]?.offsetY ?? 0) || 0),
        centerX: position.x,
        centerY: position.y + MAP_OFFSET_Y
      };
    }).sort((a, b) => (a.centerY - b.centerY) || (a.centerX - b.centerX));

    const currentTile = tiles.find((tile) => tile.isCurrent);
    this.selectedKey = currentTile?.key || tiles.find((tile) => tile.isBuilt)?.key || tiles[0]?.key || null;
    this.tilesByKey = new Map(tiles.map((tile) => [tile.key, tile]));
    // 지도 세트마다 보이는 범위가 다를 수 있음 (타일이 적은 지도는 더 가깝게)
    this.svg?.setAttribute('viewBox', activeMapSet.viewBox || '-290 -210 580 410');
    this.layer.replaceChildren();

    tiles.forEach((tile) => this.renderTile(tile));

    const initialTile = this.tilesByKey.get(this.selectedKey) || currentTile || tiles[0];
    if (initialTile) {
      this.showDescription(initialTile);
    }
  }

  renderTile(tile) {
    const tileGroup = svgElement('g', {
      class: `iso-tile${tile.isEmpty ? ' is-empty' : ' is-built'}${tile.image ? ' has-image' : ''}${tile.isCurrent ? ' is-current' : ''}${tile.hasSubLocations ? ' has-sublocations' : ''}`,
      transform: `translate(${tile.centerX} ${tile.centerY})`,
      role: 'button',
      tabindex: '0',
      'data-tile-key': tile.key,
      'aria-label': `${tile.displayName}. ${tile.description}`
    });
    const tileArt = svgElement('g', { class: 'iso-tile-art' });

    if (!tile.isEmpty) {
      if (tile.image) {
        appendTileImage(tileArt, tile);
      } else {
        drawRaisedTile(tileArt, tile.isCurrent);
        if (tile.building) {
          drawBuilding(tileArt, tile.building);
        }
      }
    } else {
      drawLockedSlot(tileArt, tile);
    }

    // Stationary hit-target outside tileArt so lifting tileArt (-13px) never causes hover jitter
    drawImageHitHex(tileGroup);
    tileGroup.appendChild(tileArt);
    this.layer.appendChild(tileGroup);

    tileGroup.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      if (this.currentLevel === 'world') {
        this.setActiveTile(tile);
      }
    });
    tileGroup.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      if (this.currentLevel === 'world') {
        this.restoreSelectedTile();
      }
    });
    tileGroup.addEventListener('focus', () => {
      if (this.currentLevel === 'world') {
        this.setActiveTile(tile);
      }
    });
    tileGroup.addEventListener('blur', () => {
      if (this.currentLevel === 'world') {
        this.restoreSelectedTile();
      }
    });

    const handleWorldTap = () => {
      if (this.currentLevel !== 'world') return;
      const now = Date.now();
      if (this._lastWorldHandledKey === tile.key && (now - (this._lastWorldHandledAt || 0)) < 120) {
        return; // Deduplicate pointerup + synthesized click on touch devices
      }
      this._lastWorldHandledKey = tile.key;
      this._lastWorldHandledAt = now;

      const wasAlreadySelected = this.selectedKey === tile.key;
      const isFastSecondTap = this._lastWorldTapKey === tile.key && (now - (this._lastWorldTapTime || 0)) < 650;
      this._lastWorldTapKey = tile.key;
      this._lastWorldTapTime = now;

      this.selectedKey = tile.key;
      this.setActiveTile(tile);

      if (wasAlreadySelected || isFastSecondTap) {
        this._lastWorldTapKey = null;
        if (tile.hasSubLocations) {
          this.expandSubRegion(tile);
        } else if (tile.canTravel && !tile.isCurrent) {
          this.onTravelToLocation(tile.location);
        } else {
          this.onCannotTravel?.(tile);
        }
      }
    };

    let worldDownX = 0;
    let worldDownY = 0;
    tileGroup.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        worldDownX = e.clientX;
        worldDownY = e.clientY;
      }
    });
    tileGroup.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') {
        const dist = Math.hypot(e.clientX - worldDownX, e.clientY - worldDownY);
        if (dist < 16) {
          e.preventDefault();
          // 터치 뒤 늦게 따라오는 클릭(기기마다 0~300ms+)이 두 번째 탭으로 처리되지 않게 막는다.
          this._suppressClickUntil = Date.now() + 700;
          handleWorldTap();
        }
      }
    });

    tileGroup.addEventListener('click', (e) => {
      e.stopPropagation();
      if (Date.now() < (this._suppressClickUntil || 0)) return;
      handleWorldTap();
    });

    // Double click: expand sub-region if subLocations exist, else travel
    tileGroup.addEventListener('dblclick', (event) => {
      event.preventDefault();
      if (this.currentLevel !== 'world') return;
      if (tile.hasSubLocations) {
        this.expandSubRegion(tile);
      } else if (tile.canTravel && !tile.isCurrent) {
        this.onTravelToLocation(tile.location);
      } else {
        this.onCannotTravel?.(tile);
      }
    });

    tileGroup.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (this.currentLevel !== 'world') return;
        this.selectedKey = tile.key;
        this.setActiveTile(tile);
        if (event.key === 'Enter') {
          if (tile.hasSubLocations) {
            this.expandSubRegion(tile);
          } else if (tile.canTravel && !tile.isCurrent) {
            this.onTravelToLocation(tile.location);
          } else {
            this.onCannotTravel?.(tile);
          }
        }
      }
    });
  }

  expandSubRegion(parentTile) {
    if (!parentTile || !parentTile.hasSubLocations) return;
    this.currentLevel = 'subregion';
    this.activeParentTile = parentTile;
    this.playAudio?.('wheelTick');

    this.subTilesByKey.clear();

    const subLocations = parentTile.subLocations || [];

    // Map sublocations and empty slots on the exact same hex grid (MAP_TILES)
    const subMapTiles = MAP_TILES.map((tile) => {
      const position = isoXY(tile.q, tile.r);
      const centerX = position.x;
      const centerY = position.y + MAP_OFFSET_Y;

      // Center tile (0, 0) is the parent building
      if (tile.key === 'main-building' || (tile.q === 0 && tile.r === 0)) {
        const isCenterCurrent = Boolean(
          this.currentLocationId === 'loc_main' ||
          this.currentLocationId === parentTile.locationId ||
          this.currentLocationId === parentTile.key
        );
        const canTravelCenter = Boolean(parentTile.location?.hasInvestigation && parentTile.locationId !== 'loc_main');
        return {
          ...tile,
          key: `sub_parent_${parentTile.key}`,
          location: parentTile.location,
          locationId: parentTile.locationId,
          isParent: true,
          isBuilt: true,
          isEmpty: false,
          canTravel: canTravelCenter,
          isCurrent: isCenterCurrent,
          name: parentTile.displayName,
          displayName: parentTile.displayName,
          description: parentTile.location?.description || `${parentTile.displayName} 중앙 홀입니다.`,
          building: parentTile.building || 'main',
          image: parentTile.image,
          scale: parentTile.scale ?? 1,
          offsetY: parentTile.offsetY ?? 0,
          centerX,
          centerY
        };
      }

      // Match sub-location by (q, r) or fallback ID
      const subLoc = subLocations.find((l) => l.q === tile.q && l.r === tile.r)
        || (tile.q === 1 && tile.r === -1 ? subLocations.find((l) => l.id?.includes('classroom'))
        : (tile.q === 0 && tile.r === 1 ? subLocations.find((l) => l.id?.includes('hallway'))
        : (tile.q === -1 && tile.r === 0 ? subLocations.find((l) => l.id?.includes('stairs'))
        : null)));

      if (subLoc) {
        const isCurrent = subLoc.id === this.currentLocationId;
        const isUnlocked = subLoc.requiresFlag ? Boolean(window.state?.getFlag?.(subLoc.requiresFlag)) : (subLoc.unlocked !== false);
        const subTileObj = {
          key: `sub_${subLoc.id}`,
          location: subLoc,
          locationId: subLoc.id,
          name: subLoc.name,
          displayName: subLoc.name,
          description: isUnlocked
            ? (subLoc.description || '세부 조사 구역입니다.')
            : '잠겨 있습니다. 별관 복도에서 개인 실험실 문을 열어야 합니다.',
          building: subLoc.building || 'annex',
          image: resolveTileImage(subLoc.id, subLoc.image),
          scale: Number(subLoc.scale ?? 1) || 1,
          offsetY: Number(subLoc.offsetY ?? 0) || 0,
          isBuilt: isUnlocked,
          isEmpty: false,
          canTravel: isUnlocked,
          isCurrent,
          centerX,
          centerY,
          isSubRegion: true
        };
        this.subTilesByKey.set(subTileObj.key, subTileObj);
        return subTileObj;
      }

      // Empty slots matching the world map layout
      return {
        ...tile,
        key: `sub_empty_${tile.key}`,
        isEmpty: true,
        isBuilt: false,
        name: '?',
        displayName: '?',
        description: '미건설 구역',
        centerX,
        centerY
      };
    }).sort((a, b) => (a.centerY - b.centerY) || (a.centerX - b.centerX));

    // Replace layer contents with sub-region grid (only parent + sub-region tiles, no empty slots)
    this.layer.replaceChildren();

    const visibleSubTiles = subMapTiles.filter((t) => !t.isEmpty);
    visibleSubTiles.forEach((t) => this.renderSubRegionTile(t));

    // Zoom viewBox tightly around visible sub-region tiles without clipping outside the frame
    if (this.svg && visibleSubTiles.length > 0) {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      visibleSubTiles.forEach((t) => {
        const s = Number(t.scale ?? 1) || 1;
        const halfW = (TILE_IMAGE_WIDTH * s) / 2;
        const topY = TILE_BASE_BOTTOM_Y - TILE_IMAGE_HEIGHT * s + (Number(t.offsetY ?? 0) || 0);
        const botY = TILE_BASE_BOTTOM_Y + (Number(t.offsetY ?? 0) || 0);
        minX = Math.min(minX, t.centerX - halfW);
        maxX = Math.max(maxX, t.centerX + halfW);
        minY = Math.min(minY, t.centerY + topY);
        maxY = Math.max(maxY, t.centerY + botY);
      });

      const padX = 36;
      const padTop = 52;
      const padBottom = 26;
      const rawW = (maxX - minX) + padX * 2;
      const rawH = (maxY - minY) + padTop + padBottom;
      const vbW = Math.max(300, rawW);
      const vbH = Math.max(230, rawH);
      const cx = (minX + maxX) / 2;
      const cy = (minY - padTop + maxY + padBottom) / 2;
      this.svg.setAttribute('viewBox', `${(cx - vbW / 2).toFixed(1)} ${(cy - vbH / 2).toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`);
    }

    // Update Header and controls
    const backBtn = document.getElementById('map-back-to-world-btn');
    if (backBtn) backBtn.classList.remove('hidden');

    const titleEl = document.getElementById('academy-map-heading-title');
    const subtitleEl = document.getElementById('academy-map-heading-subtitle');
    if (titleEl) titleEl.textContent = `${parentTile.displayName} 세부 구역`;
    if (subtitleEl) subtitleEl.textContent = 'SUB-REGIONS';

    // Select first built sub-tile
    const builtSubs = Array.from(this.subTilesByKey.values());
    if (builtSubs.length > 0) {
      const targetSub = builtSubs.find((t) => t.isCurrent) || builtSubs[0];
      this.selectedKey = targetSub.key;
      this.setActiveTile(targetSub);
      this.showDescription(targetSub);
    }
  }

  renderSubRegionTile(tile) {
    const tileGroup = svgElement('g', {
      class: `iso-tile iso-subregion-tile${tile.isEmpty ? ' is-empty' : ' is-built'}${tile.image ? ' has-image' : ''}${tile.isCurrent ? ' is-current' : ''}${tile.isParent ? ' is-subregion-parent' : ''}`,
      role: 'button',
      tabindex: '0',
      'data-tile-key': tile.key,
      'aria-label': tile.isEmpty ? '빈 터' : `[세부 구역] ${tile.displayName}. ${tile.description}`
    });

    tileGroup.setAttribute('transform', `translate(${tile.centerX} ${tile.centerY})`);

    const tileArt = svgElement('g', { class: 'iso-tile-art' });
    if (!tile.isEmpty) {
      if (tile.image) {
        appendTileImage(tileArt, tile);
      } else {
        drawRaisedTile(tileArt, tile.isCurrent);
        if (tile.building) {
          drawBuilding(tileArt, tile.building);
        }
      }
    } else {
      drawLockedSlot(tileArt, tile);
    }
    drawImageHitHex(tileGroup);
    tileGroup.appendChild(tileArt);
    this.layer.appendChild(tileGroup);

    if (!tile.isEmpty && !tile.isParent) {
      // Gentle spring-in animation from center
      tileGroup.style.opacity = '0';
      tileGroup.style.transform = 'translate(0px, 35px) scale(0)';
      requestAnimationFrame(() => {
        setTimeout(() => {
          tileGroup.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease-out';
          tileGroup.style.transform = `translate(${tile.centerX}px, ${tile.centerY}px) scale(1)`;
          tileGroup.style.opacity = '1';
        }, 30);
      });

      tileGroup.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        if (this.currentLevel === 'subregion') this.setActiveTile(tile);
      });
      tileGroup.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch') return;
        if (this.currentLevel === 'subregion') this.restoreSelectedTile();
      });
      tileGroup.addEventListener('focus', () => {
        if (this.currentLevel === 'subregion') this.setActiveTile(tile);
      });
      tileGroup.addEventListener('blur', () => {
        if (this.currentLevel === 'subregion') this.restoreSelectedTile();
      });

      const handleSubTap = () => {
        if (this.currentLevel !== 'subregion') return;
        const now = Date.now();
        if (this._lastSubHandledKey === tile.key && (now - (this._lastSubHandledAt || 0)) < 120) {
          return;
        }
        this._lastSubHandledKey = tile.key;
        this._lastSubHandledAt = now;

        const wasAlreadySelected = this.selectedKey === tile.key;
        const isFastSecondTap = this._lastSubTapKey === tile.key && (now - (this._lastSubTapTime || 0)) < 650;
        this._lastSubTapKey = tile.key;
        this._lastSubTapTime = now;

        this.selectedKey = tile.key;
        this.setActiveTile(tile);

        if (wasAlreadySelected || isFastSecondTap) {
          this._lastSubTapKey = null;
          if (tile.canTravel && !tile.isCurrent) {
            this.onTravelToLocation(tile.location);
          } else {
            this.onCannotTravel?.(tile);
          }
        }
      };

      let subDownX = 0;
      let subDownY = 0;
      tileGroup.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') {
          subDownX = e.clientX;
          subDownY = e.clientY;
        }
      });
      tileGroup.addEventListener('pointerup', (e) => {
        if (e.pointerType === 'touch') {
          const dist = Math.hypot(e.clientX - subDownX, e.clientY - subDownY);
          if (dist < 16) {
            e.preventDefault();
            e.stopPropagation();
            this._suppressClickUntil = Date.now() + 700;
            handleSubTap();
          }
        }
      });

      tileGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        if (Date.now() < (this._suppressClickUntil || 0)) return;
        handleSubTap();
      });

      tileGroup.addEventListener('dblclick', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (this.currentLevel !== 'subregion') return;
        if (tile.canTravel && !tile.isCurrent) {
          this.onTravelToLocation(tile.location);
        } else {
          this.onCannotTravel?.(tile);
        }
      });

      tileGroup.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          if (this.currentLevel !== 'subregion') return;
          this.selectedKey = tile.key;
          this.setActiveTile(tile);
          if (e.key === 'Enter') {
            if (tile.canTravel && !tile.isCurrent) {
              this.onTravelToLocation(tile.location);
            } else {
              this.onCannotTravel?.(tile);
            }
          }
        }
      });
    } else {
      // Empty slot or Parent tile: clicking collapses back to world map
      tileGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.currentLevel !== 'subregion') return;
        if (Date.now() < (this._suppressClickUntil || 0)) return;
        this.collapseSubRegion();
      });
    }
  }

  collapseSubRegion(immediate = false) {
    if (this.currentLevel !== 'subregion' && !immediate) return;
    this.currentLevel = 'world';
    this.playAudio?.('wheelTick');

    const backBtn = document.getElementById('map-back-to-world-btn');
    if (backBtn) backBtn.classList.add('hidden');

    const titleEl = document.getElementById('academy-map-heading-title');
    const subtitleEl = document.getElementById('academy-map-heading-subtitle');
    const mapSet = getActiveMapSet();
    if (titleEl) titleEl.textContent = mapSet.title;
    if (subtitleEl) subtitleEl.textContent = mapSet.subtitle || 'CAMPUS MAP';

    if (immediate) {
      this.render(this.rawLocations, this.currentLocationId, this.currentMapTileKey);
      return;
    }

    // Animate built sub-region tiles back into center
    const builtEls = this.layer.querySelectorAll('.iso-subregion-tile.is-built:not(.is-subregion-parent)');
    builtEls.forEach((el) => {
      el.style.transition = 'transform 0.22s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease-in';
      el.style.transform = 'translate(0px, 35px) scale(0)';
      el.style.opacity = '0';
    });

    setTimeout(() => {
      this.render(this.rawLocations, this.currentLocationId, this.currentMapTileKey);
    }, 220);
  }

  setCurrentTile(tile) {
    this.selectedKey = tile.key;
    this.onSetCurrentTile(tile.key);
  }

  setActiveTile(tile) {
    const selector = this.currentLevel === 'subregion' ? '.iso-subregion-tile' : '.iso-tile:not(.iso-subregion-tile)';
    this.layer.querySelectorAll(selector).forEach((element) => {
      const isTarget = !tile.isEmpty && element.dataset.tileKey === tile.key;
      // 현위치 타일은 띄우지 않고, 회색 타일로만 표시
      const shouldLift = isTarget && !tile.isCurrent && !element.classList.contains('is-current');
      element.classList.toggle('is-lifted', shouldLift);
    });
    this.showDescription(tile);
  }

  restoreSelectedTile() {
    const selector = this.currentLevel === 'subregion' ? '.iso-subregion-tile' : '.iso-tile:not(.iso-subregion-tile)';
    const elements = this.layer.querySelectorAll(selector);
    elements.forEach((element) => {
      element.classList.remove('is-lifted');
    });
    const map = this.currentLevel === 'subregion' ? this.subTilesByKey : this.tilesByKey;
    const selectedTile = map.get(this.selectedKey);
    const selectedElement = Array.from(elements).find(
      (element) => element.dataset.tileKey === this.selectedKey
    );
    if (selectedElement && selectedTile && !selectedTile.isEmpty && !selectedTile.isCurrent && !selectedElement.classList.contains('is-current')) {
      selectedElement.classList.add('is-lifted');
    }
    this.showDescriptionForSelected();
  }

  showDescriptionForSelected() {
    const map = this.currentLevel === 'subregion' ? this.subTilesByKey : this.tilesByKey;
    const tile = map.get(this.selectedKey);
    if (tile) this.showDescription(tile);
  }

  showDescription(tile) {
    if (tile) {
      this.updateDescription(tile);
    }
  }

  updateDescription(tile) {
    const titleEl = document.getElementById('academy-map-location-title');
    const descriptionEl = document.getElementById('academy-map-location-description');
    const descBox = document.getElementById('academy-map-description');

    if (titleEl) {
      if (this.currentLevel === 'subregion' && this.activeParentTile) {
        titleEl.textContent = `${this.activeParentTile.displayName} > ${tile.displayName || ''}`;
      } else {
        titleEl.textContent = tile.displayName || '';
      }
    }
    if (descriptionEl) {
      if (this.currentLevel === 'world' && tile.hasSubLocations) {
        descriptionEl.textContent = `${tile.description || ''} (더블 클릭하거나 아래 버튼을 눌러 세부 구역을 탐색하세요)`;
      } else {
        descriptionEl.textContent = tile.description || '';
      }
    }

    if (descBox) {
      const actionWrap = descBox.querySelector('.academy-map-action-wrap');

      // 1. World level with sub-locations: Explore sub-regions
      if (this.currentLevel === 'world' && tile.hasSubLocations) {
        descBox.classList.add('can-travel');
        descBox.classList.remove('is-locked', 'is-current');

        if (actionWrap) {
          actionWrap.innerHTML = `
            <button type="button" class="academy-map-action-btn is-primary has-sublocations" data-map-action="expand-subregion" title="${escapeHtml(tile.displayName)} 세부 구역 둘러보기">
              <span>세부 구역 탐색</span>
              <span class="academy-map-arrow" aria-hidden="true">→</span>
            </button>
          `;

          const expandBtn = actionWrap.querySelector('.academy-map-action-btn');
          if (expandBtn) {
            expandBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              this.expandSubRegion(tile);
            });
          }
        }
      }
      // 2. Sub-region tile: enter investigation scene
      else if (this.currentLevel === 'subregion') {
        if (tile.isParent) {
          descBox.classList.toggle('can-travel', Boolean(tile.canTravel && tile.location));
          descBox.classList.remove('is-current', 'is-locked');
          if (actionWrap) {
            actionWrap.innerHTML = `
              ${(tile.canTravel && tile.location) ? `
                <button type="button" class="academy-map-action-btn is-investigation" data-map-action="travel" title="${escapeHtml(tile.displayName)} 조사하기" style="margin-right: 6px;">
                  <span>조사하기</span>
                  <span class="academy-map-arrow" aria-hidden="true">→</span>
                </button>
              ` : ''}
              <button type="button" class="academy-map-action-btn" data-map-action="collapse-subregion" title="상위 지도로 돌아가기">
                <span>상위 지도로</span>
                <span class="academy-map-arrow" aria-hidden="true">↖</span>
              </button>
            `;
            const travelBtn = actionWrap.querySelector('[data-map-action="travel"]');
            if (travelBtn) {
              travelBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.onTravelToLocation(tile.location);
              });
            }
            const collapseBtn = actionWrap.querySelector('[data-map-action="collapse-subregion"]');
            if (collapseBtn) {
              collapseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.collapseSubRegion();
              });
            }
          }
        } else if (tile.isEmpty) {
          descBox.classList.add('is-locked');
          descBox.classList.remove('can-travel', 'is-current');
          if (actionWrap) {
            actionWrap.innerHTML = `<span class="academy-map-status-chip is-locked">🔒 빈 슬롯</span>`;
          }
        } else if (tile.isCurrent) {
          descBox.classList.add('is-current');
          descBox.classList.remove('can-travel', 'is-locked');
          if (actionWrap) {
            actionWrap.innerHTML = `<span class="academy-map-status-chip is-current">📍 현재 위치</span>`;
          }
        } else if (tile.canTravel) {
          descBox.classList.add('can-travel');
          descBox.classList.remove('is-locked', 'is-current');

          if (actionWrap) {
            actionWrap.innerHTML = `
              <button type="button" class="academy-map-action-btn is-investigation" data-map-action="travel" title="${escapeHtml(tile.displayName)} 조사하기">
                <span>조사하기</span>
                <span class="academy-map-arrow" aria-hidden="true">→</span>
              </button>
            `;

            const travelBtn = actionWrap.querySelector('.academy-map-action-btn');
            if (travelBtn) {
              travelBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.onTravelToLocation(tile.location);
              });
            }
          }
        } else {
          descBox.classList.remove('can-travel', 'is-locked', 'is-current');
          if (actionWrap) {
            actionWrap.innerHTML = '';
          }
        }
      }
      // 3. Normal World tile: travel
      else if (tile.canTravel && !tile.isCurrent) {
        descBox.classList.add('can-travel');
        descBox.classList.remove('is-locked', 'is-current');

        const isInv = Boolean(tile.location?.hasInvestigation);
        const actionLabel = isInv ? '조사하기' : '이동하기';

        if (actionWrap) {
          actionWrap.innerHTML = `
            <button type="button" class="academy-map-action-btn is-primary" data-map-action="travel" title="${escapeHtml(tile.displayName || '장소')}(으)로 이동">
              <span>${actionLabel}</span>
              <span class="academy-map-arrow" aria-hidden="true">→</span>
            </button>
          `;

          const travelBtn = actionWrap.querySelector('.academy-map-action-btn');
          if (travelBtn) {
            travelBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              this.onTravelToLocation(tile.location);
            });
          }
        }
      } else if (tile.isCurrent) {
        descBox.classList.add('is-current');
        descBox.classList.remove('can-travel', 'is-locked');
        if (actionWrap) {
          actionWrap.innerHTML = `<span class="academy-map-status-chip is-current">📍 현재 위치</span>`;
        }
      } else if (tile.isEmpty) {
        descBox.classList.add('is-locked');
        descBox.classList.remove('can-travel', 'is-current');
        if (actionWrap) {
          actionWrap.innerHTML = `<span class="academy-map-status-chip is-locked">🔒 미해금</span>`;
        }
      } else {
        descBox.classList.remove('can-travel', 'is-locked', 'is-current');
        if (actionWrap) {
          actionWrap.innerHTML = '';
        }
      }
    }
  }
}
