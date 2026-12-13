/**
 * 기능 잠금(미해금) 설정
 *
 * - true  : 잠김. 플레이어 화면에 아예 보이지 않습니다. (코드는 그대로 남아 있음)
 * - false : 처음부터 열려 있음.
 *
 * 튜토리얼에서 해금할 때는 게임 코드에서
 *     state.unlockFeature('pocket');
 * 를 호출하거나, 본문에 한 줄로 [기능해금: 주머니] 를 넣으면 됩니다.
 * 메뉴별로는 [기능해금: 지도], [기능해금: 메모], [기능해금: 스탯], [기능해금: 카드].
 * (해금 여부는 진행 데이터에 저장되고, "새로 시작하기"를 하면 다시 잠깁니다.)
 *
 * 개발 중 잠깐 열어 보고 싶을 때는 주소 뒤에 ?unlock=pocket 을 붙이세요.
 * 잠금을 완전히 끄려면 아래 값을 false 로 바꾸면 됩니다.
 */
export const FEATURE_LOCKS = {
  pocket: true,        // 주머니 자체 (손잡이·하단 메뉴). 프롤로그 부루크 베이커리에서 해금
  // 주머니 안 메뉴별 잠금. 주머니를 열어도 아래가 잠겨 있으면 그 메뉴는 보이지 않습니다.
  // (소지품 = '주머니' 메뉴는 잠금 없음: 주머니가 열리면 바로 보임)
  pocket_codex: true,  // 메모 (단서·인물 도감)
  pocket_map: true,    // 지도
  pocket_stats: true,  // 스탯
  pocket_cards: true,  // 약초 카드
  inventory_portal: true // '주머니' 메뉴 이름이 '인벤토리'로 바뀜 (입학식 뒤 포랫과 계약)
};

/** 본문 태그에서 쓰는 한글 이름 → 기능 키 */
export const FEATURE_ALIASES = {
  '주머니': 'pocket',
  pocket: 'pocket',
  '메모': 'pocket_codex',
  '지도': 'pocket_map',
  '스탯': 'pocket_stats',
  '카드': 'pocket_cards',
  '인벤토리': 'inventory_portal',
  '주머니 인벤토리': 'inventory_portal'
};

/** 회차 진행 순서 및 각 회차에서 해금되는 기능 목록 (회차 점프 시 이전 회차 해금 자동 반영) */
export const EPISODE_UNLOCK_ORDER = [
  { id: 'prologue', features: ['pocket'] },
  { id: 'prologue2', features: ['pocket_map', 'pocket_codex'] },
  { id: 'ep_entrance', features: [] },
  { id: 'ep_portal', features: ['inventory_portal', 'pocket_stats'] },
  { id: 'ep1', features: [] },
  { id: 'ep2', features: [] },
  { id: 'ep3', features: [] }
];

export function getFeaturesUnlockedBeforeEpisode(episodeId) {
  const idx = EPISODE_UNLOCK_ORDER.findIndex((ep) => ep.id === episodeId);
  if (idx <= 0) return [];
  const unlocked = [];
  for (let i = 0; i < idx; i += 1) {
    unlocked.push(...EPISODE_UNLOCK_ORDER[i].features);
  }
  return unlocked;
}
