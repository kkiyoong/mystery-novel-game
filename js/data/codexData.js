/**
 * Codex / Encyclopedia Data
 * Updated via Author Editor
 */

export const CODEX_CATEGORIES = [
  {
    "id": "clue",
    "label": "단서",
    "icon": "🔍"
  },
  {
    "id": "character",
    "label": "인물",
    "icon": "👤"
  },
  {
    "id": "magic",
    "label": "마법",
    "icon": "✨"
  },
  {
    "id": "incident",
    "label": "사건",
    "icon": "🗂️"
  }
];

export const CODEX_DATA = [
  {
    "id": "clue_topic_novaris",
    "category": "clue",
    "role": "keyword",
    "title": "노바리스 아카데미",
    "icon": "🏰",
    "summary": "입학 추천장을 받았다. 이게 도대체 무슨 일이람.",
    "description": "입학 추천장을 받았다. 이게 도대체 무슨 일이람.",
    "keywords": [
      "노바리스 아카데미"
    ],
    "relatedEpisode": "prologue2",
    "unlockedByDefault": false,
    "subClues": [],
    "subItems": [
      {
        "id": "clue_topic_novaris_sub_admission",
        "label": "입학",
        "sub": "세부 타일",
        "desc": "입학 추천장을 받았다. 이게 도대체 무슨 일이람.",
        "records": [
          {
            "id": "rec_novaris_admission",
            "title": "발견",
            "text": "입학 추천장을 받았다. 이게 도대체 무슨 일이람."
          }
        ],
        "unlockedByDefault": true
      }
    ]
  },
  {
    "id": "clue_herb_quiz",
    "category": "clue",
    "role": "keyword",
    "title": "약초 퀴즈",
    "icon": "🌿",
    "summary": "아카데미에서 발견한 식물 중 정답을 가려내야 한다.",
    "description": "현장 조사와 대화를 통해 수집한 조건들을 바탕으로, 올바른 정답을 추론해내자.\n진회색 조건 타일에 세부 타일을 붙여 부합 여부를 검증할 수 있다.",
    "keywords": [
      "약초 퀴즈"
    ],
    "relatedEpisode": "ep1",
    "unlockedByDefault": false,
    "subClues": [
      {
        "id": "sc_herb_not_poison",
        "label": "독초 X",
        "sub": "단서",
        "desc": "독성이 없는 식물이어야 한다.",
        "validTargets": [
          "만드라고라",
          "허기덩굴",
          "별방울꽃",
          "문플라워",
          "용비늘풀"
        ],
        "invalidTargets": [
          "칠리카도",
          "뱀비늘풀",
          "망각초"
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_sc_1795181452003",
        "label": "꽃 X",
        "sub": "단서",
        "desc": "꽃이 아니다.",
        "validTargets": [
          "만드라고라",
          "허기덩굴",
          "칠리카도",
          "뱀비늘풀",
          "용비늘풀",
          "망각초"
        ],
        "invalidTargets": [
          "별방울꽃",
          "문플라워"
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_sc_1795181869078",
        "label": "반짝임",
        "sub": "단서",
        "desc": "반짝여야 한다.",
        "validTargets": [
          "별방울꽃",
          "문플라워",
          "용비늘풀"
        ],
        "invalidTargets": [
          "만드라고라",
          "허기덩굴",
          "칠리카도",
          "뱀비늘풀",
          "망각초"
        ],
        "unlockedByDefault": false
      }
    ],
    "subItems": [
      {
        "id": "clue_herb_quiz_keyword_1",
        "label": "만드라고라",
        "sub": "키워드",
        "desc": "만드라고라",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_1_rec_1",
            "text": "뿌리 식물. 사람 모양의 뿌리르 뽑으면 '우는 소리'를 낸다.",
            "source": "book:loc_library:0",
            "targetClueId": "",
            "determination": "none",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_1_rec_2",
            "text": "못생겼다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181869078",
            "determination": "invalid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_2",
        "label": "허기덩굴",
        "sub": "키워드",
        "desc": "허기덩굴",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_2_rec_1",
            "text": "덩굴 식물이다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "valid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_2_rec_2",
            "text": "딱히 반짝이지는 않는다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181869078",
            "determination": "invalid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_2_rec_3",
            "text": "허기덩굴 볶음은 아카데미의 인기 메뉴다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "valid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_3",
        "label": "칠리카도",
        "sub": "키워드",
        "desc": "칠리카도",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_3_rec_1",
            "text": "독성이 있다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "invalid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_3_rec_2",
            "text": "매콤한 냄새가 난다.",
            "source": "",
            "targetClueId": "",
            "determination": "none",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_4",
        "label": "별방울꽃",
        "sub": "키워드",
        "desc": "별방울꽃",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_4_rec_1",
            "text": "별모양 꽃이다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "invalid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_5",
        "label": "문플라워",
        "sub": "키워드",
        "desc": "문플라워",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_5_rec_1",
            "text": "은은하게 빛을 낸다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181869078",
            "determination": "valid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_5_rec_2",
            "text": "밤에 달빛을 받고 피는 꽃이다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "invalid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_5_rec_3",
            "text": "수면 효과와 미약한 독성이 있다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "invalid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_6",
        "label": "뱀비늘풀",
        "sub": "키워드",
        "desc": "뱀비늘풀",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_6_rec_1",
            "text": "독성이 있다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "invalid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_6_rec_2",
            "text": "예쁘지만, 꽃은 아니다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "valid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_6_rec_3",
            "text": "은은하게 반짝인다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181869078",
            "determination": "valid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_7",
        "label": "용비늘풀",
        "sub": "키워드",
        "desc": "용비늘풀",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_7_rec_1",
            "text": "빛을 받으면 반짝인다.",
            "source": "book:loc_library:0",
            "targetClueId": "clue_herb_quiz_sc_1795181869078",
            "determination": "valid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_7_rec_2",
            "text": "독성이 없다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "valid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_7_rec_3",
            "text": "꽃이 아니다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "valid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      },
      {
        "id": "clue_herb_quiz_keyword_8",
        "label": "망각초",
        "sub": "키워드",
        "desc": "망각초",
        "records": [
          {
            "id": "clue_herb_quiz_keyword_8_rec_1",
            "text": "독성이 있다.",
            "source": "",
            "targetClueId": "sc_herb_not_poison",
            "determination": "invalid",
            "unlockedByDefault": false
          },
          {
            "id": "clue_herb_quiz_keyword_8_rec_2",
            "text": "사실 버섯이다.",
            "source": "",
            "targetClueId": "clue_herb_quiz_sc_1795181452003",
            "determination": "invalid",
            "unlockedByDefault": false
          }
        ],
        "unlockedByDefault": false
      }
    ],
    "answers": [
      "용비늘풀",
      "용비늘"
    ]
  },
  {
    "id": "clue_topic_1795254079199",
    "category": "clue",
    "role": "keyword",
    "title": "주머니...쥐?",
    "icon": "🐭",
    "summary": "주머니에서 쥐가 튀어나왔다. 상태창? 아이템? 이게 다 뭐지.",
    "description": "상세 설명을 입력하세요.",
    "keywords": [],
    "subItems": [
      {
        "id": "clue_topic_1795254079199_sub_1795254131590",
        "label": "포랫",
        "sub": "세부 타일",
        "desc": "주머니에서 튀어나온 말하는 쥐.",
        "records": [
          {
            "id": "rec_1795254131590",
            "title": "발견",
            "text": "기록 내용"
          }
        ],
        "unlockedByDefault": true
      },
      {
        "id": "clue_topic_1795254079199_sub_1795254150073",
        "label": "상태창",
        "sub": "세부 타일",
        "desc": "파란 창이 허공에 뜬다. 홀로...그램?",
        "records": [
          {
            "id": "rec_1795254150073",
            "title": "발견",
            "text": "기록 내용"
          }
        ],
        "unlockedByDefault": true
      },
      {
        "id": "clue_topic_1795254079199_sub_1795254198762",
        "label": "손전등",
        "sub": "세부 타일",
        "desc": "빛이 나는 막대. 이게 마법이 아니라니.",
        "records": [
          {
            "id": "rec_1795254198762",
            "title": "발견",
            "text": "기록 내용"
          }
        ],
        "unlockedByDefault": true
      }
    ],
    "subClues": [],
    "unlockedByDefault": true
  },
  {
    "id": "clue_topic_1795837777429",
    "category": "clue",
    "role": "keyword",
    "title": "열쇠",
    "icon": "🔍",
    "summary": "약초 퀴즈를 맞추고 교수에게서 열쇠를 받았다. 어디를 여는 열쇠일까?",
    "description": "상세 설명을 입력하세요.",
    "keywords": [],
    "subItems": [],
    "subClues": [],
    "unlockedByDefault": true
  },
  {
    "id": "clue_topic_black_magic",
    "category": "clue",
    "role": "keyword",
    "title": "흑마법?",
    "icon": "🌑",
    "summary": "쥴리아가 보라색 불길에 휩싸였다. 포랫은 학교 안에 흑마법사가 있다고 했다.",
    "description": "쥴리아가 보라색 불길에 휩싸였다. 포랫은 학교 안에 흑마법사가 있다고 했다.",
    "keywords": [
      "흑마법"
    ],
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "subClues": [],
    "subItems": [
      {
        "id": "clue_burnt_cloth",
        "label": "그을린 천 조각",
        "sub": "세부 타일",
        "desc": "식당 뒤편에서 주운 검게 그을린 천 조각. 처음 보는 문양이 희미하게 새겨져 있다.",
        "records": [
          {
            "id": "rec_burnt_cloth",
            "title": "발견",
            "text": "식당 뒤편에서 주운 검게 그을린 천 조각. 처음 보는 문양이 희미하게 새겨져 있다."
          }
        ],
        "unlockedByDefault": true
      }
    ]
  },
  {
    "id": "char_laiden",
    "category": "character",
    "title": "프라마",
    "icon": "👨🏻‍🦰",
    "summary": "공간 마법학 교수.",
    "description": "빨간 머리 마법사가 교수였다니.",
    "relatedEpisode": "",
    "unlockedByDefault": true,
    "keywords": [
      "프라마"
    ]
  },
  {
    "id": "char_칼릭스",
    "category": "character",
    "title": "칼릭스",
    "icon": "🙎🏼‍♂️",
    "summary": "수석 입학생",
    "description": "수석 입학생.\n나의 룸메이트다.",
    "relatedEpisode": "ep1",
    "unlockedByDefault": false,
    "keywords": [
      "칼릭스"
    ]
  },
  {
    "id": "char_elena",
    "category": "character",
    "title": "에밀리",
    "icon": "images/elena_avatar.png",
    "image": "images/elena.png",
    "summary": "네블라 홀에서 만난 선배.",
    "description": "네블라 홀에서 마주쳤다.",
    "relatedEpisode": "ep1",
    "unlockedByDefault": false,
    "keywords": [
      "엘레나",
      "사서",
      "도서관"
    ]
  },
  {
    "id": "char_warden",
    "category": "character",
    "title": "사감",
    "icon": "🧐",
    "summary": "기숙사 사감",
    "description": "기숙사를 관리하는 사감. 8층에 대한 이야기가 나오면 단호하게 부정한다.",
    "relatedEpisode": "ep2",
    "unlockedByDefault": false,
    "keywords": [
      "사감",
      "기숙사"
    ]
  },
  {
    "id": "char_lyla",
    "category": "character",
    "title": "라일라",
    "icon": "🌿",
    "summary": "약초학 연구생",
    "description": "약초학 강의실에서 만난 학생. 직접 만든 약초 카드로 복습 게임을 즐긴다.",
    "relatedEpisode": "ep2",
    "unlockedByDefault": false,
    "keywords": [
      "라일라",
      "약초학"
    ]
  },
  {
    "id": "char_julia",
    "category": "character",
    "title": "쥴리아",
    "icon": "assets/images/portraits/portrait_julia.png",
    "image": "assets/images/portraits/portrait_julia.png",
    "summary": "먼저 밥 먹자고 다가온 신입생.",
    "description": "어깨까지 오는 검은 머리에 호박색 눈. 약초학 수업을 같이 들었다. 붙임성 좋고 수다스럽다.",
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "keywords": [
      "쥴리아",
      "줄리아"
    ]
  },
  {
    "id": "char_teo",
    "category": "character",
    "title": "테오",
    "icon": "assets/images/portraits/portrait_theo.png",
    "image": "assets/images/portraits/portrait_theo.png",
    "summary": "운동을 했다는 신입생.",
    "description": "단정한 검은 머리와 검은 눈, 햇빛에 그을린 피부. 짧게 승마를 배웠다고 한다. 부잣집 아이인 듯.",
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "keywords": [
      "테오"
    ]
  },
  {
    "id": "char_nora",
    "category": "character",
    "title": "노라",
    "icon": "assets/images/portraits/portrait_nora.png",
    "image": "assets/images/portraits/portrait_nora.png",
    "summary": "취미가 공부인 신입생.",
    "description": "양갈래로 땋은 주황 머리, 녹색 눈, 뿔테 안경과 주근깨. 예습하려고 기숙사에 책을 수십 권 들여놓았다.",
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "keywords": [
      "노라"
    ]
  },
  {
    "id": "char_sian",
    "category": "character",
    "title": "시안 아르젠티스",
    "icon": "assets/images/portraits/portrait_sian.png",
    "image": "assets/images/portraits/portrait_sian.png",
    "summary": "마법 명문가 출신 신입생.",
    "description": "곱슬거리는 청색 머리와 하얀 눈동자. 마법으로 유명한 아르젠티스 가문 사람이다. 궁금한 건 나중에 뜯어내 볼까.",
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "keywords": [
      "시안",
      "아르젠티스"
    ]
  },
  {
    "id": "char_luka",
    "category": "character",
    "title": "루카",
    "icon": "assets/images/portraits/portrait_luka.png",
    "image": "assets/images/portraits/portrait_luka.png",
    "summary": "연금술에 관심 많은 신입생.",
    "description": "하얀 머리에 붉은 눈. 부모님이 작은 물약 제작 공방을 한다.",
    "relatedEpisode": "ep3",
    "unlockedByDefault": false,
    "keywords": [
      "루카"
    ]
  },
  {
    "id": "char_paul",
    "category": "character",
    "title": "폴",
    "icon": "assets/images/portraits/portrait_paul.png",
    "image": "assets/images/portraits/portrait_paul.png",
    "summary": "마도구 상점 주인",
    "description": "마도구 상점의 주인.",
    "relatedEpisode": "prologue2",
    "unlockedByDefault": false,
    "keywords": [
      "폴"
    ]
  },
  {
    "id": "char_mother",
    "category": "character",
    "title": "어머니",
    "icon": "assets/images/portraits/portrait_mother.png",
    "image": "assets/images/portraits/portrait_mother.png",
    "summary": "레이든의 어머니",
    "description": "브루크 베이커리를 운영하는 레이든의 어머니.",
    "relatedEpisode": "prologue2",
    "unlockedByDefault": false,
    "keywords": [
      "어머니"
    ]
  },
  {
    "id": "char_porat",
    "category": "character",
    "title": "포랫",
    "icon": "assets/images/home/home_possum.png",
    "image": "assets/images/home/home_possum.png",
    "summary": "아공간의 주인.",
    "description": "로브에 봉인되어 있다는 쥐처럼 생긴 존재. 이곳과 □□를 잇는 아공간의 주인이라고 한다. 에너지를 받는 대신 오파츠를 빌려주기로 계약했다.",
    "relatedEpisode": "ep_portal",
    "unlockedByDefault": false,
    "keywords": [
      "포랫",
      "주머니쥐",
      "쥐"
    ]
  }
];

export const CLUE_RECIPES = {};

export const INVENTORY_ITEMS = [
  {
    "id": "item_inquisitor_badge",
    "name": "손전등",
    "icon": "🔦",
    "category": "tool",
    "type": "key",
    "desc": "빛이 나는 막대.",
    "source": "inventory"
  },
  {
    "id": "item_종이_조각",
    "name": "종이 조각",
    "icon": "📜",
    "category": "clue",
    "type": "clue_item",
    "desc": "퀴즈의 정답을 적으라는 걸까?",
    "quantity": 1,
    "source": "story",
    "sourceNodeId": "ep1_return_from_investigation",
    "sourceNodeTitle": "식물이 낸 퀴즈?"
  },
  {
    "id": "item_custom_1795189625104",
    "name": "반딧물 포션",
    "icon": "🧪",
    "category": "material",
    "type": "item",
    "desc": "먹으면 어두운 곳도 잘 볼 수 있다.",
    "source": "story",
    "sourceNodeId": "story_1795185391071",
    "sourceNodeTitle": "반딧물 포션?",
    "sourceSceneId": "loc_nebula",
    "sourceSceneTitle": "네블라 홀"
  },
  {
    "id": "item_private_lab_key",
    "name": "개인 실험실 열쇠",
    "icon": "🗝️",
    "category": "key",
    "type": "key_item",
    "desc": "교수(?)가 준 열쇠. 어디에 쓰는 걸까?",
    "quantity": 1,
    "source": "investigation"
  },
  {
    "id": "item_firefly_potion",
    "name": "반딧물 포션",
    "icon": "🧪",
    "category": "material",
    "type": "item",
    "desc": "문플라워와 용비늘풀을 조합해 만든 포션. 어두운 곳에서도 앞을 환하게 볼 수 있다.",
    "quantity": 1,
    "source": "alchemy"
  },
  {
    "id": "item_열쇠",
    "name": "열쇠",
    "icon": "🗝️",
    "category": "clue",
    "type": "clue_item",
    "desc": "교수(?)가 준 열쇠. 어디에 쓰는 걸까?",
    "quantity": 1,
    "source": "story",
    "sourceNodeId": "story_1795265012263",
    "sourceNodeTitle": "정답!"
  },
  {
    "id": "item_stone_bread",
    "name": "딱딱한 돌빵",
    "icon": "🍞",
    "category": "misc",
    "type": "item",
    "desc": "만든 지 일주일은 된 것 같은 딱딱한 빵.",
    "quantity": 1,
    "source": "investigation",
    "sourceLocationId": "loc_market_bakery",
    "sourceSceneId": "loc_market_bakery",
    "sourceSceneTitle": "브루크 베이커리"
  },
  {
    "id": "item_admission_letter",
    "name": "입학 추천장",
    "icon": "📜",
    "category": "key",
    "type": "item",
    "desc": "노인이 쥐여 준 두루마리. 노바리스 아카데미의 입학 추천장이다.",
    "quantity": 1,
    "source": "story",
    "sourceLocationId": "loc_market_alley",
    "sourceNodeId": "prologue_alley_dive",
    "sourceNodeTitle": "몸을 날리다"
  }
];
