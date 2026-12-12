/**
 * 지도 세트 (어떤 지도를 쓸지 회차별로 고르기)
 *
 * - academy : 노바리스 아카데미 (기본값)
 * - market  : 마법도시 노바리스 (브루크 베이커리 · 상점 골목 · 마도구 상점 · 변두리 광장)
 *
 * 회차에서 쓰려면 storyData.js 의 회차 정보에 "mapSet": "market" 을 넣으면 됩니다.
 * (넣지 않은 회차는 아카데미 지도를 씁니다.)
 * 지도 타일·장소 자체는 회차별 데이터(mapData.js 의 EPISODE_DATA)에 들어 있습니다.
 *
 * 미니맵 zones 의 x 는 560x64 미니맵 그림 안에서 그 건물의 가로 중앙 위치(px)입니다.
 */
import { state } from '../state.js?v=20261212_prologue';
import { STORY_EPISODES } from './storyData.js?v=20261212_scroll2';

export const MAP_SETS = {
  academy: {
    id: 'academy',
    title: '노바리스 아카데미',
    subtitle: 'NOVARIS ACADEMY',
    // 조사 화면 좌우 화살표로 오가는 순서 (없으면 미니맵 zones 순서)
    navOrder: ['loc_main', 'loc_library', 'loc_clocktower', 'loc_garden', 'loc_lab', 'loc_nebula', 'loc_annex', 'loc_dormitory'],
    minimap: {
      image: 'images/minimap_bg_bar_560x64.png',
      alt: '노바리스 아카데미 미니맵',
      zoneWidth: 76,
      zones: [
        { id: 'loc_main', name: '본관', x: 40 },
        { id: 'loc_library', name: '도서관', x: 120 },
        { id: 'loc_clocktower', name: '시계탑 테라스', x: 200 },
        { id: 'loc_garden', name: '정원', x: 280 },
        { id: 'loc_lab', name: '연구관', x: 360 },
        { id: 'loc_nebula', name: '네블라 홀', x: 440 },
        { id: 'loc_annex', name: '별관', x: 520 }
      ],
      // 세부 구역 → 미니맵에서 가리킬 건물 위치
      coordMap: {
        loc_main_classroom: 40,
        loc_main_hallway: 40,
        loc_main_stairs: 40,
        loc_nebula_hall: 440,
        loc_nebula_hall_ep2: 440,
        loc_annex_hallway: 520,
        loc_private_lab: 520,
        loc_dormitory: 520,
        loc_dormitory_hallway: 520,
        loc_dormitory_204: 520
      }
    }
  },
  market: {
    id: 'market',
    title: '마법도시 노바리스',
    subtitle: 'MAGIC CITY NOVARIS',
    // 지도 화면에서 보이는 범위 (타일이 4개뿐이라 아카데미보다 가깝게 봅니다)
    viewBox: '-170 -100 340 240',
    minimap: {
      image: 'images/minimap_market_bar_560x64.png',
      alt: '마법도시 노바리스 미니맵',
      zoneWidth: 110,
      zones: [
        { id: 'loc_market_bakery', name: '브루크 베이커리', x: 72 },
        { id: 'loc_market_alley', name: '상점 골목', x: 213 },
        { id: 'loc_market_shop', name: '마도구 상점', x: 355 },
        { id: 'loc_market_plaza', name: '변두리 광장', x: 497 }
      ],
      coordMap: {}
    }
  }
};

export function getMapSetIdForEpisode(episodeId) {
  const id = STORY_EPISODES[episodeId]?.mapSet;
  return MAP_SETS[id] ? id : 'academy';
}

/** 지금 진행 중인 회차가 쓰는 지도 세트 */
export function getActiveMapSet() {
  const episodeId = state.getCurrentEpisodeId?.() || 'ep1';
  return MAP_SETS[getMapSetIdForEpisode(episodeId)];
}

/** 장소 id → 미니맵 x 위치 (없으면 null) */
export function getMinimapX(mapSet, locationId) {
  const zone = mapSet.minimap.zones.find((z) => z.id === locationId);
  if (zone) return zone.x;
  const mapped = mapSet.minimap.coordMap?.[locationId];
  return typeof mapped === 'number' ? mapped : null;
}
