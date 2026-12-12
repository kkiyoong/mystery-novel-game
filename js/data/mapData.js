/**
 * Map and Investigation Scene Data
 * Updated via Author Editor
 */

export const MAP_LOCATIONS = [
  {
    "id": "loc_library",
    "name": "도서관",
    "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
    "icon": "📚",
    "coords": {
      "x": 42,
      "y": 55
    },
    "unlocked": true,
    "hasInvestigation": true,
    "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
    "targetStoryNode": "story_1795179565179",
    "travelMode": "story",
    "destinationType": "story"
  },
  {
    "id": "loc_clocktower",
    "name": "시계탑 테라스",
    "subtitle": "아카데미 최고층 첨탑",
    "icon": "🕰️",
    "coords": {
      "x": 74,
      "y": 28
    },
    "unlocked": false,
    "requiredFlag": "elena_clue_clocktower",
    "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
    "hasInvestigation": false,
    "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
  },
  {
    "id": "loc_garden",
    "name": "정원",
    "subtitle": "서쪽 온실 외곽",
    "icon": "🌿",
    "coords": {
      "x": 20,
      "y": 36
    },
    "unlocked": true,
    "hasInvestigation": true,
    "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
    "destinationType": "story",
    "travelMode": "story",
    "targetStoryNode": "story_1795179345197"
  },
  {
    "id": "loc_lab",
    "name": "연구관",
    "subtitle": "약초학 연구실",
    "icon": "🧪",
    "coords": {
      "x": 26,
      "y": 80
    },
    "unlocked": true,
    "hasInvestigation": true,
    "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
    "destinationType": "story",
    "travelMode": "story",
    "targetStoryNode": "story_1795202607078"
  },
  {
    "id": "loc_nebula",
    "name": "네블라 홀",
    "subtitle": "별의 운행을 관측하던 돔형 강당",
    "icon": "🔭",
    "coords": {
      "x": 88,
      "y": 58
    },
    "unlocked": true,
    "hasInvestigation": true,
    "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
    "destinationType": "story",
    "travelMode": "story",
    "targetStoryNode": "story_1795180010121"
  },
  {
    "id": "loc_main",
    "name": "본관",
    "subtitle": "아카데미 중앙 본관",
    "icon": "🏛️",
    "coords": {
      "x": 50,
      "y": 55
    },
    "unlocked": true,
    "hasInvestigation": false,
    "targetStoryNode": "story_1795161633215",
    "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
    "subLocations": [
      "loc_main_classroom",
      "loc_main_hallway",
      "loc_main_stairs"
    ]
  },
  {
    "id": "loc_main_classroom",
    "parentLocationId": "loc_main",
    "name": "약초학 강의실",
    "subtitle": "1층 동편 실습 강의실",
    "icon": "🌿",
    "building": "garden",
    "q": 1,
    "r": -1,
    "coords": {
      "x": 48,
      "y": 52
    },
    "unlocked": true,
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다."
  },
  {
    "id": "loc_main_hallway",
    "parentLocationId": "loc_main",
    "name": "본관 복도",
    "subtitle": "본관 1층 메인 홀",
    "icon": "🏛️",
    "building": "main",
    "q": 0,
    "r": 1,
    "coords": {
      "x": 50,
      "y": 58
    },
    "unlocked": true,
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다."
  },
  {
    "id": "loc_main_stairs",
    "parentLocationId": "loc_main",
    "name": "중앙 계단",
    "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
    "icon": "🪜",
    "building": "tower",
    "q": -1,
    "r": 0,
    "coords": {
      "x": 52,
      "y": 50
    },
    "unlocked": true,
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다."
  },
  {
    "id": "loc_custom_1795174793503",
    "name": "새 장소",
    "subtitle": "새로운 조사 장소",
    "icon": "📍",
    "coords": {
      "x": 50,
      "y": 50
    },
    "unlocked": false,
    "hasInvestigation": false,
    "description": "장소 설명을 입력하세요."
  },
  {
    "id": "loc_annex",
    "name": "별관",
    "subtitle": "아카데미 외곽의 별관 건물",
    "icon": "🏛️",
    "building": "annex",
    "coords": {
      "x": 65,
      "y": 50
    },
    "unlocked": true,
    "hasInvestigation": false,
    "destinationType": "story",
    "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
    "travelMode": "story",
    "targetStoryNode": "ep2_annex_hallway"
  },
  {
    "id": "loc_annex_hallway",
    "parentLocationId": "loc_annex",
    "name": "별관 복도",
    "subtitle": "개인 실험실로 이어지는 조용한 복도",
    "icon": "🚪",
    "building": "annex",
    "q": 0,
    "r": 1,
    "coords": {
      "x": 66,
      "y": 54
    },
    "unlocked": true,
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
  },
  {
    "id": "loc_private_lab",
    "parentLocationId": "loc_annex",
    "name": "개인 실험실",
    "subtitle": "약초를 조합할 수 있는 개인 실험실",
    "icon": "⚗️",
    "building": "lab",
    "q": 1,
    "r": -1,
    "coords": {
      "x": 70,
      "y": 48
    },
    "unlocked": false,
    "requiresFlag": "unlock_private_lab",
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
  },
  {
    "id": "loc_nebula_hall",
    "name": "네블라 홀",
    "subtitle": "아카데미 외곽에 자리한 돔형 강당",
    "icon": "🔭",
    "building": "dome",
    "coords": {
      "x": 82,
      "y": 52
    },
    "unlocked": true,
    "hasInvestigation": false,
    "destinationType": "story",
    "targetStoryNode": "ep1_nebula_entrance",
    "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
  },
  {
    "id": "loc_nebula_hall_ep2",
    "name": "네블라 홀 조사 장면",
    "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
    "icon": "🔭",
    "building": "dome",
    "coords": {
      "x": 82,
      "y": 52
    },
    "unlocked": true,
    "hasInvestigation": true,
    "destinationType": "investigation",
    "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
  }
];

export const INVESTIGATION_SCENES = {
  "loc_main": {
    "id": "loc_main",
    "title": "본관 정문",
    "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
    "layout": "library",
    "bgImage": "assets/images/scenes/bg_main_gate.webp",
    "exitStoryNode": "story_1795192473432",
    "hotspots": []
  },
  "loc_library": {
    "id": "loc_library",
    "title": "도서관",
    "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
    "layout": "library",
    "exitStoryNode": "story_1795192473432",
    "hotspots": [
      {
        "id": "hotspot_1795178580065",
        "title": "기초 식물 도감",
        "type": "book",
        "coords": {
          "x": 22,
          "y": 38
        },
        "icon": "📖",
        "monologue": "",
        "pages": [
          {
            "indexTitle": "ㅁ",
            "pageTitle": "ㅁ",
            "content": "[세부타일: 약초 퀴즈 | 만드라고라 | 만드라고라]\n\n뿌리 식물로 알려진 만드라고라는 자연에서 쉽게 발견할 수 없어 주로 인위적으로 환경을 조정한다.\n널따란 잎이 특징이며, 뿌리가 다 자랄 즈음에 꽃봉오리를 터뜨린다.\n사람 모양의 뿌리를 한 번에 뽑으면 치명적인 ‘우는 소리’를 낸다. \n\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_1 | 뿌리 식물. 사람 모양의 뿌리르 뽑으면 '우는 소리'를 낸다.]\n\n[세부타일: 약초 퀴즈 | 망각초 | 망각초]\n\n주로 그늘진 곳에 있다.\n‘초’라고 불리지만 실제로는 버섯이다.\n잎처럼 보이는 초록색의 얇은 포자 여럿이 다발처럼 한 곳에서 이어져 나온다.\n\n[기록: 망각초 | clue_herb_quiz_keyword_8_rec_2 | 사실 버섯이다.]\n\n\n[세부타일: 약초 퀴즈 | 문플라워 | 문플라워]\n\n달이 뜰 때 개화하는 꽃.\n곳곳에 있지만 달빛을 받아야 그 모습을 보이기에 모르고 놓치기 십상이다.\n낮에는 녹색의 줄기가 잎만 보이며, 줄기는 굵고 잎은 뾰족하다.\n달빛을 받을 때 피어나는 꽃은 상아색에 가깝다. 은은한 빛을 낸다.\n꽃잎은 총 9장으로 동그랗게 말려있는 모양새로 마치 만월의 보름달 같다.\n\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_2 | 밤에 달빛을 받고 피는 꽃이다.]\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_1 | 은은하게 빛을 낸다.]\n\n"
          },
          {
            "indexTitle": "ㅂ",
            "pageTitle": "ㅂ",
            "content": "[세부타일: 약초 퀴즈 | 뱀비늘풀 | 뱀비늘풀]\n\n주로 늪의 주변, 안개가 서리고 음기진 곳에 있다.\n길게 쭉 뻗은 모습을 하고 있는 이 풀은, 자세히 보면 뱀의 비늘과 흡사하게 보인다.\n빛 아래 있으면 비늘이 반사되어 빛이 나는 것처럼 느껴진다.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_3 | 은은하게 반짝인다.]\n\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n\n별이 방울진다는 뜻의 별방울꽃은 꽃이 연결된 것처럼 줄지어 있으며, 그 무게로 인해서 줄기가 축 처진 것처럼 보인다.\n길고 두꺼운 잎 사이에서 보이는 꽃은 별의 모양을 하고 있다.\n멀리서 보면 종으로 보이기도 하는 꽃의 끝에 방울 같은 원형이 맺혀 있어 조경용으로도 쓰인다.\n\n[기록: 별방울꽃 | clue_herb_quiz_keyword_4_rec_1 | 별모양 꽃이다.]\n"
          },
          {
            "indexTitle": "ㅇ",
            "pageTitle": "ㅇ",
            "content": "\n[세부타일: 약초 퀴즈 | 용비늘풀 | 용비늘풀]\n\n풀잎이 용의 비늘과 닮아 용비늘풀이라는 이름이 붙여졌다.\n비늘이 돋은 듯 보이는 잎을 보고 꽃이라고 착각할 수도 있다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_3 | 꽃이 아니다.]\n뱀비늘풀과 구조는 흡사하다.\n다른 점이라면 용비늘풀은 여러 겹이 층을 이루듯 겹쳐져 있어 하나의 비늘 더미로 보인다는 것이다.\n푸르고도 하얀 빛이 감돌고 있으며, 빛을 받으면 반짝인다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_1 | 빛을 받으면 반짝인다.]\n종종 ‘역린’이라고 부르는 작은 잎 하나가 거꾸로 자란다."
          },
          {
            "indexTitle": "ㅊ",
            "pageTitle": "ㅊ",
            "content": "[칠리카도]\n열매의 일종.\n붉은 가넷처럼 보이는 이 열매는 색뿐만 아니라 다 익었을 때 빛이 나는 것처럼 윤기가 흐른다.\n타원형의 열매는 가운데가 약간은 오목하게 들어갔으며, 아랫부분이 윗부분보다 더욱 볼록하게 튀어나와 있다.\n근처에 가도 코끝을 찌르는 듯한 알싸한 냄새가 나기에 보통은 마스크를 착용하고 수확한다.\n\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n\n"
          },
          {
            "indexTitle": "ㅎ",
            "pageTitle": "ㅎ",
            "content": "[세부타일: 약초 퀴즈 | 허기덩굴 | 허기덩굴]\n\n마른 껍질을 엮어서 늘어놓은 것처럼 보이는 이 식물은 그늘 같은 음지에서 자란다.\n줄기의 색이 잿빛이기에 눈에 잘 띄지 않으나, 근처에 가면 특유의 냄새가 나 찾을 수 있다.\n\n[기록: 허기덩굴 | clue_herb_quiz_keyword_2_rec_1 | 덩굴 식물이다.]\n"
          }
        ],
        "dialogueTree": {
          "start": {
            "speaker": "기초 식물 도감",
            "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 (강당의 선배 이름)이야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”\n",
            "options": [
              {
                "text": "새로운 질문 1",
                "nextNode": "q_1795254288939"
              },
              {
                "text": "새로운 질문 2",
                "nextNode": "q_1795254290264"
              },
              {
                "text": "새로운 질문 3",
                "nextNode": "q_1795254296730"
              },
              {
                "text": "새로운 질문 4",
                "nextNode": "q_1795254297197"
              },
              {
                "text": "새로운 질문 5",
                "nextNode": "q_1795254297547"
              },
              {
                "text": "새로운 질문 6",
                "nextNode": "q_1795254309647"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254288939": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254290264": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254296730": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254297197": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254297547": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          },
          "q_1795254309647": {
            "speaker": "기초 식물 도감",
            "text": "답변 내용을 입력하세요.",
            "options": [
              {
                "text": "다른 질문을 한다.",
                "nextNode": "start"
              },
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          }
        }
      }
    ],
    "bgImage": "assets/images/scenes/bg_library.webp"
  },
  "loc_garden": {
    "id": "loc_garden",
    "title": "정원",
    "subtitle": "싱그러운 정원.",
    "layout": "garden",
    "exitStoryNode": "story_1795192473432",
    "hotspots": [
      {
        "id": "hotspot_garden_clay",
        "title": "텃밭",
        "type": "inspect",
        "coords": {
          "x": 41,
          "y": 61
        },
        "icon": "🪴",
        "flag": "found_clay_source",
        "toast": "붉은 점토의 흔적을 확인했습니다.",
        "inspectText": "열매는 둥글고 통통했으며, 표면에는 매끄러운 윤기가 흘렀다.\n들여다보는데 매콤한 냄새가 나는 것도 같았다.\n표지판에 이름이 적혀 있었다.\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n[기록: 칠리카도 | clue_herb_quiz_keyword_3_rec_2 | 매콤한 냄새가 난다.]",
        "monologue": "이름도 생김새도 묘하네. 매콤한 냄새도 나.",
        "memoId": "",
        "grantsSubItemId": "clue_herb_quiz_keyword_3"
      },
      {
        "id": "hotspot_1795184600662",
        "title": "화단",
        "type": "inspect",
        "coords": {
          "x": 90,
          "y": 76
        },
        "icon": "🔍",
        "monologue": "별별 꽃이 다 있네.",
        "inspectText": "작은 종처럼 생긴 꽃들이 눈에 들어왔다.\n가느다란 줄기 끝에 매달린 꽃들은 아래를 향해 고개를 숙이고 있었다. \n꽃잎은 둥글게 벌어져 있었고, 그 안쪽에는 맑은 물방울 같은 것이 맺혀 있었다.\n무엇보다 인상적인 건 꽃잎의 색이었다.\n희미한 푸른빛이 감도는 흰 꽃잎은 햇빛을 받을 때마다 은은하게 반짝였다. \n바람이 불 때마다 꽃들이 흔들리자 작은 종들이 일제히 고개를 끄덕이는 것 같았다.\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n",
        "memoId": "",
        "grantsSubItemId": "clue_herb_quiz_keyword_4",
        "grantsRecordId": "clue_herb_quiz_keyword_4_rec_1"
      },
      {
        "id": "hotspot_1795184634558",
        "title": "수풀",
        "type": "inspect",
        "coords": {
          "x": 8,
          "y": 79
        },
        "icon": "🔍",
        "monologue": "이름이 꽤 잘 어울리네.",
        "inspectText": "길쭉하게 뻗은 잎사귀가 여러 겹으로 겹쳐져 있었는데, 그 모양이 마치 작은 비늘을 겹쳐 놓은 것 같았다.\n잎의 끝부분은 날카롭게 뾰족했고, 표면에는 푸른빛과 은빛이 뒤섞인 윤기가 흘렀다.\n햇빛이 닿을 때마다 잎맥을 따라 빛이 반사되어 반짝였다.\n\n[용비늘풀]\n\n이름만큼이나 독특한 생김새였다.\n나는 몸을 조금 숙여 잎사귀를 자세히 살펴보았다.\n잎의 표면은 매끄러워 보였지만, 겹쳐진 부분마다 미세한 굴곡이 있었다. 마치 진짜 용의 비늘을 잘게 잘라 붙여 놓은 듯했다.\n바람이 불자 잎사귀들이 서로 스치며 사각거리는 소리를 냈다.\n나는 잠시 그 모습을 바라보다가 몸을 일으켰다.",
        "grantsSubItemId": "clue_herb_quiz_keyword_7",
        "grantsRecordId": "clue_herb_quiz_keyword_7_rec_1"
      },
      {
        "id": "hotspot_1795194671044",
        "title": "뽑고 싶게 생긴 풀",
        "type": "inspect",
        "coords": {
          "x": 64,
          "y": 83
        },
        "icon": "🌱",
        "monologue": "정말 못생겼다. 소리도 시끄러워.",
        "inspectText": "넓적한 잎사귀들이 땅 위로 풍성하게 펼쳐져 있었다. \n잎은 짙은 녹색을 띠고 있었고, 가장자리에는 자잘한 굴곡이 있었다. \n얼핏 보면 흔히 볼 수 있는 평범한 식물과 다를 바 없었다.\n그런데 왠지 뽑고 싶게 생겼다....\n호기심이 생긴 나는 줄기 아랫부분을 잡고 살짝 당겨 보았다.\n“끼이이이이익!”\n“으아악!”\n갑작스러운 비명에 나도 모르게 손을 놓았다.\n귀가 아팠다.\n\n[스탯: 체력 -1 | 만드라고라의 울음 소리에 귀가 다쳤습니다.]\n\n흙이 우수수 쏟아지며 식물 하나가 통째로 뽑혀 나왔다. \n그리고 그 아래로 드러난 것은 놀랍게도 사람의 형상을 닮은 뿌리였다.\n굵은 몸통에 짧은 팔다리까지. 마치 작은 사람이 풀에 매달려 있는 듯한 모습이었다.\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_2 | 못생겼다.]",
        "grantsSubItemId": "clue_herb_quiz_keyword_1",
        "grantsRecordId": "clue_herb_quiz_keyword_1_rec_2"
      }
    ],
    "bgImage": "assets/images/scenes/bg_garden.webp"
  },
  "loc_lab": {
    "id": "loc_lab",
    "title": "지하 연금술 연구실",
    "subtitle": "실험대와 연구 기록을 살펴보세요.",
    "layout": "laboratory",
    "exitStoryNode": "story_1795192473432",
    "hotspots": [
      {
        "id": "hotspot_lab_notes",
        "title": "실험대 위의 연구 기록",
        "type": "inspect",
        "coords": {
          "x": 74,
          "y": 78
        },
        "icon": "📜",
        "flag": "inspected_lab_notes",
        "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
        "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
        "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
      },
      {
        "id": "hotspot_1795198892580",
        "title": "보라색 병",
        "type": "inspect",
        "coords": {
          "x": 32,
          "y": 55
        },
        "icon": "🧫",
        "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
        "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
        "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
      },
      {
        "id": "hotspot_1795198929934",
        "title": "초록색 병",
        "type": "inspect",
        "coords": {
          "x": 65,
          "y": 66
        },
        "icon": "🧪",
        "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
        "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
        "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
      }
    ],
    "bgImage": "assets/images/scenes/bg_lab.webp"
  },
  "loc_nebula": {
    "id": "loc_nebula",
    "title": "네블라 홀",
    "subtitle": "불 꺼진 네블라 홀.",
    "layout": "library",
    "bgImage": "assets/images/scenes/bg_nebula.webp",
    "exitStoryNode": "story_1795192473432",
    "hotspots": [
      {
        "id": "hotspot_1795188613657",
        "title": "에밀리",
        "type": "character",
        "coords": {
          "x": 21,
          "y": 80
        },
        "icon": "images/elena_avatar.png",
        "monologue": "",
        "characterName": "에밀리",
        "characterRole": "네블라 홀에서 만난 선배.",
        "hideIfFlags": [
          "chose_forward_in_nebula"
        ],
        "dialogueTree": {
          "start": {
            "speaker": "에밀리",
            "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 에밀리야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”",
            "options": [
              {
                "text": "잠깐만요!",
                "nextNode": "q_1795259236049",
                "condition": {
                  "stat": {
                    "social": 4
                  }
                }
              }
            ]
          },
          "q_1795259236049": {
            "speaker": "에밀리",
            "text": "\"뭐야, 바빠 죽겠는데.\"\n\"그러지 말고, 이 퀴즈 한 번만 봐주시면 안될까요?\"\n\"아, 허비스 교수님이 낸 퀴즈야? 입학식 첫 날의 악몽이 떠오르네.... 정답을 못 맞추면....\"\n\"못 맞추면?\"\n\"그건 말해줄 수 없지만 힌트는 줄게. 독초는 아니고, 반짝이는 식물일 거야. 교수님은 발광 식물을 제일 좋아하시거든.\"\n\n[단서: 독초 X | 약초 퀴즈 | 독성이 없는 식물이어야 한다.]\n[단서: 반짝임 | 약초 퀴즈 | 반짝여야 한다.]\n\n\"이제 됐지? 너무 간절해 보여서 특별히 알려주는 거야.\"\n\"감사합니다!\"\n\"그래, 나는 이만 가볼게.\"",
            "options": []
          }
        },
        "memoId": "char_elena",
        "characterId": "char_elena",
        "image": "images/elena.png",
        "hideAfterDialogue": true
      },
      {
        "id": "hotspot_1795194907673",
        "title": "바닥에 떨어진 쪽지",
        "type": "inspect",
        "coords": {
          "x": 68,
          "y": 87
        },
        "icon": "📜",
        "monologue": "아름다움이나 허기를 위해서 존재하지 않는다니.\n아름다움...식물...꽃?\n꽃이 아니라는 거 아닐까?\n\n[스탯: 관찰력 +1 | 스스로 생각해냈습니다.]\n\n[단서: 꽃 X | 약초 퀴즈 | 꽃이 아니다.]\n",
        "inspectText": "여긴 지옥이야. 얼른 도망쳐! 신입생에게. \n*추신. 약초학 퀴즈 받았지? 퀴즈 문장에 정답이 다 들어 있을 거야.*\n나는 메모해 둔 퀴즈를 다시 읽었다.\n"
      }
    ]
  },
  "loc_main_classroom": {
    "id": "loc_main_classroom",
    "title": "약초학 강의실",
    "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
    "layout": "garden",
    "exitStoryNode": "story_1795161633215",
    "hotspots": []
  },
  "loc_main_hallway": {
    "id": "loc_main_hallway",
    "title": "본관 복도",
    "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
    "layout": "library",
    "exitStoryNode": "story_1795161633215",
    "hotspots": [
      {
        "id": "hotspot_main_hallway_notice",
        "title": "아카데미 중앙 게시판",
        "type": "board",
        "coords": {
          "x": 75,
          "y": 45
        },
        "icon": "📌",
        "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
        "boardBgImage": "assets/board/00_board_bg.jpg",
        "monologue": "",
        "notes": [
          {
            "id": "notice_01_welcome",
            "title": "《전체 공지》 신입생 여러분을 환영합니다!",
            "coords": {
              "x": 13,
              "y": 29,
              "left": 13,
              "top": 29,
              "width": 33
            },
            "noteImage": "assets/board/01_notice_welcome.webp",
            "detailImage": "assets/board/01_notice_welcome.webp",
            "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
            "memoId": ""
          },
          {
            "id": "notice_02_club_relic",
            "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
            "coords": {
              "x": 52,
              "y": 5.5,
              "left": 52,
              "top": 5.5,
              "width": 35
            },
            "noteImage": "assets/board/02_club_relic_research.webp",
            "detailImage": "assets/board/02_club_relic_research.webp",
            "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
            "memoId": ""
          },
          {
            "id": "notice_04_no_pranks",
            "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
            "coords": {
              "x": 13,
              "y": 10,
              "left": 13,
              "top": 10,
              "width": 34
            },
            "noteImage": "assets/board/04_warning_no_pranks.webp",
            "detailImage": "assets/board/04_warning_no_pranks.webp",
            "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
            "memoId": ""
          },
          {
            "id": "notice_08_academic_warning",
            "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
            "coords": {
              "x": 61,
              "y": 54,
              "left": 61,
              "top": 54,
              "width": 26
            },
            "noteImage": "assets/board/08_academic_warning.webp",
            "detailImage": "assets/board/08_academic_warning.webp",
            "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
            "memoId": ""
          },
          {
            "id": "notice_10_novaris_newsletter",
            "title": "《노바리스 소식지》 아카데미 소식지",
            "coords": {
              "x": 58,
              "y": 75,
              "left": 58,
              "top": 75,
              "width": 30
            },
            "noteImage": "assets/board/10_novaris_newsletter.webp",
            "detailImage": "assets/board/10_novaris_newsletter.webp",
            "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 제 666회 입학식 개최: 입학을 환영합니다!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"규칙적인 생활과 끊임없는 연습이 비결입니다. \"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
            "memoId": ""
          },
          {
            "id": "notice_1795834736307",
            "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
            "coords": {
              "x": 13,
              "y": 59,
              "left": 13,
              "top": 59,
              "width": 28
            },
            "noteImage": "assets/board/06_anonymous_mirror.webp",
            "detailImage": "",
            "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
            "memoId": ""
          }
        ]
      }
    ]
  },
  "loc_main_stairs": {
    "id": "loc_main_stairs",
    "title": "중앙 계단",
    "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
    "layout": "library",
    "exitStoryNode": "story_1795161633215",
    "hotspots": []
  },
  "loc_annex_hallway": {
    "id": "loc_annex_hallway",
    "title": "별관 복도",
    "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
    "layout": "library",
    "hotspots": [
      {
        "id": "hotspot_private_lab_door",
        "title": "개인 실험실 문",
        "type": "interactive",
        "coords": {
          "x": 54,
          "y": 58
        },
        "icon": "🚪",
        "requiresItem": "item_private_lab_key",
        "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
        "unlockFlag": "unlock_private_lab",
        "unlockLocationId": "loc_private_lab",
        "enterLocationId": "loc_private_lab",
        "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
        "toast": "개인 실험실이 해금되었습니다!"
      }
    ]
  },
  "loc_private_lab": {
    "id": "loc_private_lab",
    "title": "개인 실험실",
    "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
    "layout": "lab",
    "hotspots": []
  },
  "loc_nebula_hall_ep2": {
    "id": "loc_nebula_hall_ep2",
    "title": "네블라 홀 조사 장면",
    "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
    "layout": "library",
    "bgImage": "assets/images/scenes/bg_nebula.webp",
    "exitStoryNode": "ep2_hub",
    "hotspots": [
      {
        "id": "hotspot_nebula_senior",
        "title": "선배",
        "type": "character",
        "coords": {
          "x": 52,
          "y": 62
        },
        "icon": "🧑🏼‍🎓",
        "characterName": "선배",
        "characterRole": "아카데미 선배",
        "characterId": "char_nebula_senior",
        "memoId": "char_nebula_senior",
        "monologue": "",
        "dialogueTree": {
          "start": {
            "speaker": "선배",
            "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
            "options": [
              {
                "text": "대화를 마친다.",
                "nextNode": "exit"
              }
            ]
          }
        },
        "assetKey": "unknown"
      }
    ]
  }
};

export const EPISODE_DATA = {
  "prologue": {
    "mapTiles": [
      {
        "key": "market-bakery",
        "locationId": "loc_market_bakery",
        "name": "브루크 베이커리",
        "q": -1,
        "r": 0,
        "building": "main",
        "description": "레이든네 빵집. 특제 돌빵이 은근히 인기 있다.",
        "alwaysVisible": true
      },
      {
        "key": "market-alley",
        "locationId": "loc_market_alley",
        "name": "상점 골목",
        "q": 0,
        "r": 0,
        "building": "annex",
        "description": "도시 변두리의 상점가.",
        "alwaysVisible": true
      },
      {
        "key": "market-shop",
        "locationId": "loc_market_shop",
        "name": "마도구 상점",
        "q": 1,
        "r": -1,
        "building": "tower",
        "description": "오래된 마도구와 중고 물건을 파는 상점입니다.",
        "alwaysVisible": true
      },
      {
        "key": "market-plaza",
        "locationId": "loc_market_plaza",
        "name": "변두리 광장",
        "q": 1,
        "r": 0,
        "building": "garden",
        "description": "도시 변두리의 작은 광장.",
        "alwaysVisible": true
      },
      {
        "key": "market-north",
        "name": "북쪽 빈 터",
        "q": 0,
        "r": -1,
        "description": "아직 아무것도 없는 빈 터입니다."
      },
      {
        "key": "market-south",
        "name": "남쪽 빈 터",
        "q": 0,
        "r": 1,
        "description": "아직 아무것도 없는 빈 터입니다."
      },
      {
        "key": "market-southwest",
        "name": "남서쪽 빈 터",
        "q": -1,
        "r": 1,
        "description": "아직 아무것도 없는 빈 터입니다."
      }
    ],
    "mapLocations": [
      {
        "id": "loc_market_bakery",
        "name": "브루크 베이커리",
        "subtitle": "변두리 마을의 빵집",
        "icon": "🥖",
        "coords": {
          "x": 20,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "레이든네 빵집. 특제 돌빵이 은근히 인기 있다."
      },
      {
        "id": "loc_market_alley",
        "name": "상점 골목",
        "subtitle": "작은 가게들이 늘어선 골목",
        "icon": "🏘️",
        "coords": {
          "x": 45,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "도시 변두리의 상점가."
      },
      {
        "id": "loc_market_shop",
        "name": "마도구 상점",
        "subtitle": "오래된 마도구와 중고 물건",
        "icon": "🔮",
        "coords": {
          "x": 70,
          "y": 35
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "낡은 마도구와 쓸 만한 중고 물건이 가득한 상점.",
        "blockedUntilNode": "prologue_alley_fight",
        "blockedMessage": "아직은 못 가."
      },
      {
        "id": "loc_market_plaza",
        "name": "변두리 광장",
        "subtitle": "분수가 있는 작은 광장",
        "icon": "⛲",
        "coords": {
          "x": 75,
          "y": 60
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "도시 변두리의 작은 광장.",
        "blockedUntilNode": "prologue_alley_fight",
        "blockedMessage": "아직은 못 가."
      }
    ],
    "investigationScenes": {
      "loc_market_bakery": {
        "id": "loc_market_bakery",
        "title": "브루크 베이커리",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_bakery.webp",
        "exitStoryNode": "prologue_bakery",
        "hotspots": [
          {
            "id": "hotspot_stone_bread",
            "title": "딱딱한 돌빵",
            "type": "item",
            "coords": {
              "x": 55,
              "y": 62
            },
            "icon": "🍞",
            "itemId": "item_stone_bread",
            "toast": "딱딱한 돌빵을 주머니에 넣었습니다.",
            "inspectText": "[이미지: 🍞 | 딱딱한 돌빵]",
            "monologue": "딱딱한 돌빵이다. 만든지 일주일은 된 것 같은데. 손님 눈에 안 보이게 얼른 치워야겠다."
          }
        ],
        "quest": "무슨 일이 있나 보기"
      },
      "loc_market_alley": {
        "id": "loc_market_alley",
        "title": "상점 골목",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_alley.webp",
        "exitStoryNode": "prologue_bakery",
        "hotspots": [
          {
            "id": "hotspot_alley_men",
            "title": "아저씨들",
            "type": "character",
            "coords": {
              "x": 33,
              "y": 80
            },
            "icon": "🧔",
            "characterName": "아저씨들",
            "characterRole": "구경꾼",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "아저씨 1",
                "text": "레이든: “무슨 일이에요?”\n아저씨 1: “싸움 났어. 마법사 둘인 것 같은데.”\n아저씨 2: “떼잉, 마법사 놈들. 허구한 날 골목을 부쉈다가 고쳤다가. 난리야, 난리.”",
                "options": [
                  {
                    "text": "사람들 사이로 들어가 본다.",
                    "nextNode": "exit",
                    "goToStoryNode": "prologue_alley_fight"
                  }
                ]
              }
            },
            "spriteCount": 2
          }
        ],
        "quest": "무슨 일이 있나 보기",
        "spriteScale": 0.85
      },
      "loc_market_shop": {
        "id": "loc_market_shop",
        "title": "마도구 상점",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_shop.webp",
        "exitStoryNode": "prologue_bakery",
        "hotspots": [],
        "quest": "무슨 일이 있나 보기"
      },
      "loc_market_plaza": {
        "id": "loc_market_plaza",
        "title": "변두리 광장",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_plaza.webp",
        "exitStoryNode": "prologue_bakery",
        "hotspots": [],
        "quest": "무슨 일이 있나 보기",
        "spriteScale": 0.7
      }
    },
    "characters": []
  },
  "prologue2": {
    "mapTiles": [
      {
        "key": "market-bakery",
        "locationId": "loc_market_bakery",
        "name": "브루크 베이커리",
        "q": -1,
        "r": 0,
        "building": "main",
        "description": "레이든네 빵집. 특제 돌빵이 은근히 인기 있다.",
        "alwaysVisible": true
      },
      {
        "key": "market-alley",
        "locationId": "loc_market_alley",
        "name": "상점 골목",
        "q": 0,
        "r": 0,
        "building": "annex",
        "description": "도시 변두리의 상점가.",
        "alwaysVisible": true
      },
      {
        "key": "market-shop",
        "locationId": "loc_market_shop",
        "name": "마도구 상점",
        "q": 1,
        "r": -1,
        "building": "tower",
        "description": "오래된 마도구와 중고 물건을 파는 상점입니다.",
        "alwaysVisible": true
      },
      {
        "key": "market-plaza",
        "locationId": "loc_market_plaza",
        "name": "변두리 광장",
        "q": 1,
        "r": 0,
        "building": "garden",
        "description": "도시 변두리의 작은 광장.",
        "alwaysVisible": true
      },
      {
        "key": "market-north",
        "name": "북쪽 빈 터",
        "q": 0,
        "r": -1,
        "description": "아직 아무것도 없는 빈 터입니다."
      },
      {
        "key": "market-south",
        "name": "남쪽 빈 터",
        "q": 0,
        "r": 1,
        "description": "아직 아무것도 없는 빈 터입니다."
      },
      {
        "key": "market-southwest",
        "name": "남서쪽 빈 터",
        "q": -1,
        "r": 1,
        "description": "아직 아무것도 없는 빈 터입니다."
      }
    ],
    "mapLocations": [
      {
        "id": "loc_market_bakery",
        "name": "브루크 베이커리",
        "subtitle": "변두리 마을의 빵집",
        "icon": "🥖",
        "coords": {
          "x": 20,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "레이든네 빵집. 특제 돌빵이 은근히 인기 있다."
      },
      {
        "id": "loc_market_alley",
        "name": "상점 골목",
        "subtitle": "작은 가게들이 늘어선 골목",
        "icon": "🏘️",
        "coords": {
          "x": 45,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "도시 변두리의 상점가."
      },
      {
        "id": "loc_market_shop",
        "name": "마도구 상점",
        "subtitle": "오래된 마도구와 중고 물건",
        "icon": "🔮",
        "coords": {
          "x": 70,
          "y": 35
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "낡은 마도구와 쓸 만한 중고 물건이 가득한 상점."
      },
      {
        "id": "loc_market_plaza",
        "name": "변두리 광장",
        "subtitle": "분수가 있는 작은 광장",
        "icon": "⛲",
        "coords": {
          "x": 75,
          "y": 60
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "도시 변두리의 작은 광장."
      }
    ],
    "investigationScenes": {
      "loc_market_bakery": {
        "id": "loc_market_bakery",
        "title": "브루크 베이커리",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_bakery.webp",
        "exitStoryNode": "prologue2_start",
        "hotspots": [
          {
            "id": "hotspot_bakery_mother",
            "title": "어머니",
            "type": "character",
            "coords": {
              "x": 82,
              "y": 80
            },
            "icon": "assets/images/portraits/portrait_mother.png",
            "image": "assets/images/portraits/portrait_mother.png",
            "sprite": "assets/images/sprites/sprite_mother.png",
            "characterName": "어머니",
            "characterRole": "레이든의 어머니",
            "characterId": "char_mother",
            "memoId": "char_mother",
            "monologue": "",
            "randomLines": [
              "“우리 아들이 마법사라니. 정말 기뻐.”",
              "“배는 안 고프니? 돌빵 좀 줄까?”",
              "“마도구 상점에 가 보렴.”"
            ],
            "dialogueTree": {
              "start": {
                "speaker": "어머니",
                "text": "“마도구 상점에 가 보렴.”",
                "options": []
              }
            },
            "spriteScale": 1.45
          }
        ]
      },
      "loc_market_alley": {
        "id": "loc_market_alley",
        "title": "상점 골목",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_alley.webp",
        "exitStoryNode": "prologue2_start",
        "hotspots": [
          {
            "id": "hotspot_alley_kid",
            "title": "옆집 꼬마",
            "type": "character",
            "coords": {
              "x": 47,
              "y": 82
            },
            "icon": "🧒",
            "characterName": "옆집 꼬마",
            "characterRole": "이웃집 아이",
            "monologue": "",
            "hideAfterDialogue": true,
            "dialogueTree": {
              "start": {
                "speaker": "옆집 꼬마",
                "text": "“레이든, 안녕! 마도구 상점 할인하던데. 나는 움직이는 지렁이 샀어.”\n레이든: “그걸로 뭐 하게?”\n옆집 꼬마: “흐흐, 비밀이야.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ],
        "spriteScale": 0.85
      },
      "loc_market_shop": {
        "id": "loc_market_shop",
        "title": "마도구 상점",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_shop.webp",
        "exitStoryNode": "prologue2_start",
        "hotspots": [
          {
            "id": "hotspot_shop_paul",
            "title": "폴",
            "type": "character",
            "coords": {
              "x": 72,
              "y": 86
            },
            "icon": "assets/images/portraits/portrait_paul.png",
            "image": "assets/images/portraits/portrait_paul.png",
            "sprite": "assets/images/sprites/sprite_paul.png",
            "characterName": "폴",
            "characterRole": "마도구 상점 주인",
            "characterId": "char_paul",
            "memoId": "char_paul",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "폴",
                "text": "“이봐, 뭘 살 거냐.”",
                "options": [
                  {
                    "text": "아카데미 교복 로브를 구하고 있어요.",
                    "nextNode": "robe"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "robe": {
                "speaker": "폴",
                "text": "폴: “흐음. 노바리스 아카데미 말이지. 마법사로는 안 보이는데 말이야.”\n레이든: “저도 얼떨결에 들어간 거라…. 가격은 어느정도 하나요?”\n폴: “450실.”\n레이든: “네? 교복이 그만큼이나 한다고요?” (전재산 보다 비싸네….)\n폴: “…비싸다면 중고 물품도 있다.”\n레이든: “…! 그건 얼마 정도 하나요?”\n폴: “흐음…” (레이든의 주머니를 유심히 쳐다본다.) “250실.”\n레이든: “네? 중고도 그만큼이나 비싸요?” (용돈 전부잖아!)\n폴: “여기 근처에서 제일 쌀 거다. 마법 관련 물품은 뭐든 비싸다고.”\n레이든: “…어쩔 수 없지. 살게요.”\n폴: “후회하지 않을 거다.”\n폴: “덤으로 이것도 가져가라. 마법사의 필수품, 메모장이다. 보고 들은 건 죄다 여기 적어 두라고.”",
                "options": [
                  {
                    "text": "메모장을 펼쳐 본다.",
                    "nextNode": "thanks",
                    "moneyDelta": {
                      "gold": -250
                    },
                    "unlockFeature": "메모",
                    "openPocketPanel": "codex",
                    "silentPrompt": true,
                    "unlockCodexId": "clue_topic_novaris"
                  }
                ]
              },
              "thanks": {
                "speaker": "레이든",
                "text": "레이든: “감사합니다!”",
                "options": [
                  {
                    "text": "→ 다음: 입학식",
                    "nextNode": "exit",
                    "goToEpisode": "ep_entrance"
                  }
                ]
              }
            },
            "spriteScale": 1.45
          }
        ]
      },
      "loc_market_plaza": {
        "id": "loc_market_plaza",
        "title": "변두리 광장",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_market_plaza.webp",
        "exitStoryNode": "prologue2_start",
        "hotspots": [
          {
            "id": "hotspot_plaza_coin",
            "title": "동전 던지는 사람",
            "type": "character",
            "coords": {
              "x": 35,
              "y": 91
            },
            "icon": "🪙",
            "characterName": "동전 던지는 사람",
            "characterRole": "광장의 행인",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "동전 던지는 사람",
                "text": "(소원을 빌고 있다.)",
                "options": []
              }
            }
          },
          {
            "id": "hotspot_plaza_aunt",
            "title": "아주머니",
            "type": "character",
            "coords": {
              "x": 86,
              "y": 87
            },
            "icon": "👩",
            "characterName": "아주머니",
            "characterRole": "동네 아주머니",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "아주머니",
                "text": "아주머니: “어머, 너는 빵집 레이든 아니니?”\n레이든: “네, 맞아요.”\n아주머니: “얘기 들었다. 정말 축하해.”\n레이든: “감사합니다.”\n아주머니: “노바리스 아카데미에는 별난 학생들이 참 많다더라. 조심해.”",
                "options": []
              }
            }
          }
        ],
        "spriteScale": 0.7
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "coords": {
              "x": 75,
              "y": 45
            },
            "notes": []
          }
        ]
      }
    },
    "characters": [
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
      }
    ]
  },
  "ep_entrance": {
    "mapTiles": [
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
    ],
    "mapLocations": [
      {
        "id": "loc_library",
        "name": "도서관",
        "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
        "icon": "📚",
        "coords": {
          "x": 42,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
        "targetStoryNode": "story_1795179565179",
        "travelMode": "story",
        "destinationType": "story"
      },
      {
        "id": "loc_clocktower",
        "name": "시계탑 테라스",
        "subtitle": "아카데미 최고층 첨탑",
        "icon": "🕰️",
        "coords": {
          "x": 74,
          "y": 28
        },
        "unlocked": false,
        "requiredFlag": "elena_clue_clocktower",
        "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
        "hasInvestigation": false,
        "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
      },
      {
        "id": "loc_garden",
        "name": "정원",
        "subtitle": "서쪽 온실 외곽",
        "icon": "🌿",
        "coords": {
          "x": 20,
          "y": 36
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795179345197"
      },
      {
        "id": "loc_lab",
        "name": "연구관",
        "subtitle": "약초학 연구실",
        "icon": "🧪",
        "coords": {
          "x": 26,
          "y": 80
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795202607078"
      },
      {
        "id": "loc_nebula",
        "name": "네블라 홀",
        "subtitle": "별의 운행을 관측하던 돔형 강당",
        "icon": "🔭",
        "coords": {
          "x": 88,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795180010121"
      },
      {
        "id": "loc_main",
        "name": "본관",
        "subtitle": "아카데미 중앙 본관",
        "icon": "🏛️",
        "coords": {
          "x": 50,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": false,
        "targetStoryNode": "story_1795161633215",
        "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
        "subLocations": [
          "loc_main_classroom",
          "loc_main_hallway",
          "loc_main_stairs"
        ]
      },
      {
        "id": "loc_main_classroom",
        "parentLocationId": "loc_main",
        "name": "약초학 강의실",
        "subtitle": "1층 동편 실습 강의실",
        "icon": "🌿",
        "building": "garden",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 48,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다."
      },
      {
        "id": "loc_main_hallway",
        "parentLocationId": "loc_main",
        "name": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "icon": "🏛️",
        "building": "main",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 50,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다."
      },
      {
        "id": "loc_main_stairs",
        "parentLocationId": "loc_main",
        "name": "중앙 계단",
        "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
        "icon": "🪜",
        "building": "tower",
        "q": -1,
        "r": 0,
        "coords": {
          "x": 52,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다."
      },
      {
        "id": "loc_custom_1795174793503",
        "name": "새 장소",
        "subtitle": "새로운 조사 장소",
        "icon": "📍",
        "coords": {
          "x": 50,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "description": "장소 설명을 입력하세요."
      },
      {
        "id": "loc_annex",
        "name": "별관",
        "subtitle": "아카데미 외곽의 별관 건물",
        "icon": "🏛️",
        "building": "annex",
        "coords": {
          "x": 65,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
        "travelMode": "story",
        "targetStoryNode": "ep2_annex_hallway"
      },
      {
        "id": "loc_annex_hallway",
        "parentLocationId": "loc_annex",
        "name": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 복도",
        "icon": "🚪",
        "building": "annex",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 66,
          "y": 54
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
      },
      {
        "id": "loc_private_lab",
        "parentLocationId": "loc_annex",
        "name": "개인 실험실",
        "subtitle": "약초를 조합할 수 있는 개인 실험실",
        "icon": "⚗️",
        "building": "lab",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 70,
          "y": 48
        },
        "unlocked": false,
        "requiresFlag": "unlock_private_lab",
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
      },
      {
        "id": "loc_nebula_hall",
        "name": "네블라 홀",
        "subtitle": "아카데미 외곽에 자리한 돔형 강당",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "targetStoryNode": "ep1_nebula_entrance",
        "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
      },
      {
        "id": "loc_nebula_hall_ep2",
        "name": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
      }
    ],
    "investigationScenes": {
      "loc_main": {
        "id": "loc_main",
        "title": "본관 정문",
        "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_main_gate.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": []
      },
      "loc_library": {
        "id": "loc_library",
        "title": "도서관",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795178580065",
            "title": "기초 식물 도감",
            "type": "book",
            "coords": {
              "x": 22,
              "y": 38
            },
            "icon": "📖",
            "monologue": "",
            "pages": [
              {
                "indexTitle": "ㅁ",
                "pageTitle": "ㅁ",
                "content": "[세부타일: 약초 퀴즈 | 만드라고라 | 만드라고라]\n\n뿌리 식물로 알려진 만드라고라는 자연에서 쉽게 발견할 수 없어 주로 인위적으로 환경을 조정한다.\n널따란 잎이 특징이며, 뿌리가 다 자랄 즈음에 꽃봉오리를 터뜨린다.\n사람 모양의 뿌리를 한 번에 뽑으면 치명적인 ‘우는 소리’를 낸다. \n\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_1 | 뿌리 식물. 사람 모양의 뿌리르 뽑으면 '우는 소리'를 낸다.]\n\n[세부타일: 약초 퀴즈 | 망각초 | 망각초]\n\n주로 그늘진 곳에 있다.\n‘초’라고 불리지만 실제로는 버섯이다.\n잎처럼 보이는 초록색의 얇은 포자 여럿이 다발처럼 한 곳에서 이어져 나온다.\n\n[기록: 망각초 | clue_herb_quiz_keyword_8_rec_2 | 사실 버섯이다.]\n\n\n[세부타일: 약초 퀴즈 | 문플라워 | 문플라워]\n\n달이 뜰 때 개화하는 꽃.\n곳곳에 있지만 달빛을 받아야 그 모습을 보이기에 모르고 놓치기 십상이다.\n낮에는 녹색의 줄기가 잎만 보이며, 줄기는 굵고 잎은 뾰족하다.\n달빛을 받을 때 피어나는 꽃은 상아색에 가깝다. 은은한 빛을 낸다.\n꽃잎은 총 9장으로 동그랗게 말려있는 모양새로 마치 만월의 보름달 같다.\n\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_2 | 밤에 달빛을 받고 피는 꽃이다.]\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_1 | 은은하게 빛을 낸다.]\n\n"
              },
              {
                "indexTitle": "ㅂ",
                "pageTitle": "ㅂ",
                "content": "[세부타일: 약초 퀴즈 | 뱀비늘풀 | 뱀비늘풀]\n\n주로 늪의 주변, 안개가 서리고 음기진 곳에 있다.\n길게 쭉 뻗은 모습을 하고 있는 이 풀은, 자세히 보면 뱀의 비늘과 흡사하게 보인다.\n빛 아래 있으면 비늘이 반사되어 빛이 나는 것처럼 느껴진다.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_3 | 은은하게 반짝인다.]\n\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n\n별이 방울진다는 뜻의 별방울꽃은 꽃이 연결된 것처럼 줄지어 있으며, 그 무게로 인해서 줄기가 축 처진 것처럼 보인다.\n길고 두꺼운 잎 사이에서 보이는 꽃은 별의 모양을 하고 있다.\n멀리서 보면 종으로 보이기도 하는 꽃의 끝에 방울 같은 원형이 맺혀 있어 조경용으로도 쓰인다.\n\n[기록: 별방울꽃 | clue_herb_quiz_keyword_4_rec_1 | 별모양 꽃이다.]\n"
              },
              {
                "indexTitle": "ㅇ",
                "pageTitle": "ㅇ",
                "content": "\n[세부타일: 약초 퀴즈 | 용비늘풀 | 용비늘풀]\n\n풀잎이 용의 비늘과 닮아 용비늘풀이라는 이름이 붙여졌다.\n비늘이 돋은 듯 보이는 잎을 보고 꽃이라고 착각할 수도 있다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_3 | 꽃이 아니다.]\n뱀비늘풀과 구조는 흡사하다.\n다른 점이라면 용비늘풀은 여러 겹이 층을 이루듯 겹쳐져 있어 하나의 비늘 더미로 보인다는 것이다.\n푸르고도 하얀 빛이 감돌고 있으며, 빛을 받으면 반짝인다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_1 | 빛을 받으면 반짝인다.]\n종종 ‘역린’이라고 부르는 작은 잎 하나가 거꾸로 자란다."
              },
              {
                "indexTitle": "ㅊ",
                "pageTitle": "ㅊ",
                "content": "[칠리카도]\n열매의 일종.\n붉은 가넷처럼 보이는 이 열매는 색뿐만 아니라 다 익었을 때 빛이 나는 것처럼 윤기가 흐른다.\n타원형의 열매는 가운데가 약간은 오목하게 들어갔으며, 아랫부분이 윗부분보다 더욱 볼록하게 튀어나와 있다.\n근처에 가도 코끝을 찌르는 듯한 알싸한 냄새가 나기에 보통은 마스크를 착용하고 수확한다.\n\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n\n"
              },
              {
                "indexTitle": "ㅎ",
                "pageTitle": "ㅎ",
                "content": "[세부타일: 약초 퀴즈 | 허기덩굴 | 허기덩굴]\n\n마른 껍질을 엮어서 늘어놓은 것처럼 보이는 이 식물은 그늘 같은 음지에서 자란다.\n줄기의 색이 잿빛이기에 눈에 잘 띄지 않으나, 근처에 가면 특유의 냄새가 나 찾을 수 있다.\n\n[기록: 허기덩굴 | clue_herb_quiz_keyword_2_rec_1 | 덩굴 식물이다.]\n"
              }
            ],
            "dialogueTree": {
              "start": {
                "speaker": "기초 식물 도감",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 (강당의 선배 이름)이야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”\n",
                "options": [
                  {
                    "text": "새로운 질문 1",
                    "nextNode": "q_1795254288939"
                  },
                  {
                    "text": "새로운 질문 2",
                    "nextNode": "q_1795254290264"
                  },
                  {
                    "text": "새로운 질문 3",
                    "nextNode": "q_1795254296730"
                  },
                  {
                    "text": "새로운 질문 4",
                    "nextNode": "q_1795254297197"
                  },
                  {
                    "text": "새로운 질문 5",
                    "nextNode": "q_1795254297547"
                  },
                  {
                    "text": "새로운 질문 6",
                    "nextNode": "q_1795254309647"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254288939": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254290264": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254296730": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297197": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297547": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254309647": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ],
        "bgImage": "assets/images/scenes/bg_library.webp"
      },
      "loc_garden": {
        "id": "loc_garden",
        "title": "정원",
        "subtitle": "싱그러운 정원.",
        "layout": "garden",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_garden_clay",
            "title": "텃밭",
            "type": "inspect",
            "coords": {
              "x": 41,
              "y": 61
            },
            "icon": "🪴",
            "flag": "found_clay_source",
            "toast": "붉은 점토의 흔적을 확인했습니다.",
            "inspectText": "열매는 둥글고 통통했으며, 표면에는 매끄러운 윤기가 흘렀다.\n들여다보는데 매콤한 냄새가 나는 것도 같았다.\n표지판에 이름이 적혀 있었다.\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n[기록: 칠리카도 | clue_herb_quiz_keyword_3_rec_2 | 매콤한 냄새가 난다.]",
            "monologue": "이름도 생김새도 묘하네. 매콤한 냄새도 나.",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_3"
          },
          {
            "id": "hotspot_1795184600662",
            "title": "화단",
            "type": "inspect",
            "coords": {
              "x": 90,
              "y": 76
            },
            "icon": "🔍",
            "monologue": "별별 꽃이 다 있네.",
            "inspectText": "작은 종처럼 생긴 꽃들이 눈에 들어왔다.\n가느다란 줄기 끝에 매달린 꽃들은 아래를 향해 고개를 숙이고 있었다. \n꽃잎은 둥글게 벌어져 있었고, 그 안쪽에는 맑은 물방울 같은 것이 맺혀 있었다.\n무엇보다 인상적인 건 꽃잎의 색이었다.\n희미한 푸른빛이 감도는 흰 꽃잎은 햇빛을 받을 때마다 은은하게 반짝였다. \n바람이 불 때마다 꽃들이 흔들리자 작은 종들이 일제히 고개를 끄덕이는 것 같았다.\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_4",
            "grantsRecordId": "clue_herb_quiz_keyword_4_rec_1"
          },
          {
            "id": "hotspot_1795184634558",
            "title": "수풀",
            "type": "inspect",
            "coords": {
              "x": 8,
              "y": 79
            },
            "icon": "🔍",
            "monologue": "이름이 꽤 잘 어울리네.",
            "inspectText": "길쭉하게 뻗은 잎사귀가 여러 겹으로 겹쳐져 있었는데, 그 모양이 마치 작은 비늘을 겹쳐 놓은 것 같았다.\n잎의 끝부분은 날카롭게 뾰족했고, 표면에는 푸른빛과 은빛이 뒤섞인 윤기가 흘렀다.\n햇빛이 닿을 때마다 잎맥을 따라 빛이 반사되어 반짝였다.\n\n[용비늘풀]\n\n이름만큼이나 독특한 생김새였다.\n나는 몸을 조금 숙여 잎사귀를 자세히 살펴보았다.\n잎의 표면은 매끄러워 보였지만, 겹쳐진 부분마다 미세한 굴곡이 있었다. 마치 진짜 용의 비늘을 잘게 잘라 붙여 놓은 듯했다.\n바람이 불자 잎사귀들이 서로 스치며 사각거리는 소리를 냈다.\n나는 잠시 그 모습을 바라보다가 몸을 일으켰다.",
            "grantsSubItemId": "clue_herb_quiz_keyword_7",
            "grantsRecordId": "clue_herb_quiz_keyword_7_rec_1"
          },
          {
            "id": "hotspot_1795194671044",
            "title": "뽑고 싶게 생긴 풀",
            "type": "inspect",
            "coords": {
              "x": 64,
              "y": 83
            },
            "icon": "🌱",
            "monologue": "정말 못생겼다. 소리도 시끄러워.",
            "inspectText": "넓적한 잎사귀들이 땅 위로 풍성하게 펼쳐져 있었다. \n잎은 짙은 녹색을 띠고 있었고, 가장자리에는 자잘한 굴곡이 있었다. \n얼핏 보면 흔히 볼 수 있는 평범한 식물과 다를 바 없었다.\n그런데 왠지 뽑고 싶게 생겼다....\n호기심이 생긴 나는 줄기 아랫부분을 잡고 살짝 당겨 보았다.\n“끼이이이이익!”\n“으아악!”\n갑작스러운 비명에 나도 모르게 손을 놓았다.\n귀가 아팠다.\n\n[스탯: 체력 -1 | 만드라고라의 울음 소리에 귀가 다쳤습니다.]\n\n흙이 우수수 쏟아지며 식물 하나가 통째로 뽑혀 나왔다. \n그리고 그 아래로 드러난 것은 놀랍게도 사람의 형상을 닮은 뿌리였다.\n굵은 몸통에 짧은 팔다리까지. 마치 작은 사람이 풀에 매달려 있는 듯한 모습이었다.\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_2 | 못생겼다.]",
            "grantsSubItemId": "clue_herb_quiz_keyword_1",
            "grantsRecordId": "clue_herb_quiz_keyword_1_rec_2"
          }
        ],
        "bgImage": "assets/images/scenes/bg_garden.webp"
      },
      "loc_lab": {
        "id": "loc_lab",
        "title": "지하 연금술 연구실",
        "subtitle": "실험대와 연구 기록을 살펴보세요.",
        "layout": "laboratory",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_lab_notes",
            "title": "실험대 위의 연구 기록",
            "type": "inspect",
            "coords": {
              "x": 74,
              "y": 78
            },
            "icon": "📜",
            "flag": "inspected_lab_notes",
            "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
            "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
            "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
          },
          {
            "id": "hotspot_1795198892580",
            "title": "보라색 병",
            "type": "inspect",
            "coords": {
              "x": 32,
              "y": 55
            },
            "icon": "🧫",
            "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
          },
          {
            "id": "hotspot_1795198929934",
            "title": "초록색 병",
            "type": "inspect",
            "coords": {
              "x": 65,
              "y": 66
            },
            "icon": "🧪",
            "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
          }
        ],
        "bgImage": "assets/images/scenes/bg_lab.webp"
      },
      "loc_nebula": {
        "id": "loc_nebula",
        "title": "네블라 홀",
        "subtitle": "불 꺼진 네블라 홀.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795188613657",
            "title": "에밀리",
            "type": "character",
            "coords": {
              "x": 21,
              "y": 80
            },
            "icon": "images/elena_avatar.png",
            "monologue": "",
            "characterName": "에밀리",
            "characterRole": "네블라 홀에서 만난 선배.",
            "hideIfFlags": [
              "chose_forward_in_nebula"
            ],
            "dialogueTree": {
              "start": {
                "speaker": "에밀리",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 에밀리야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”",
                "options": [
                  {
                    "text": "잠깐만요!",
                    "nextNode": "q_1795259236049",
                    "condition": {
                      "stat": {
                        "social": 4
                      }
                    }
                  }
                ]
              },
              "q_1795259236049": {
                "speaker": "에밀리",
                "text": "\"뭐야, 바빠 죽겠는데.\"\n\"그러지 말고, 이 퀴즈 한 번만 봐주시면 안될까요?\"\n\"아, 허비스 교수님이 낸 퀴즈야? 입학식 첫 날의 악몽이 떠오르네.... 정답을 못 맞추면....\"\n\"못 맞추면?\"\n\"그건 말해줄 수 없지만 힌트는 줄게. 독초는 아니고, 반짝이는 식물일 거야. 교수님은 발광 식물을 제일 좋아하시거든.\"\n\n[단서: 독초 X | 약초 퀴즈 | 독성이 없는 식물이어야 한다.]\n[단서: 반짝임 | 약초 퀴즈 | 반짝여야 한다.]\n\n\"이제 됐지? 너무 간절해 보여서 특별히 알려주는 거야.\"\n\"감사합니다!\"\n\"그래, 나는 이만 가볼게.\"",
                "options": []
              }
            },
            "memoId": "char_elena",
            "characterId": "char_elena",
            "image": "images/elena.png",
            "hideAfterDialogue": true
          },
          {
            "id": "hotspot_1795194907673",
            "title": "바닥에 떨어진 쪽지",
            "type": "inspect",
            "coords": {
              "x": 68,
              "y": 87
            },
            "icon": "📜",
            "monologue": "아름다움이나 허기를 위해서 존재하지 않는다니.\n아름다움...식물...꽃?\n꽃이 아니라는 거 아닐까?\n\n[스탯: 관찰력 +1 | 스스로 생각해냈습니다.]\n\n[단서: 꽃 X | 약초 퀴즈 | 꽃이 아니다.]\n",
            "inspectText": "여긴 지옥이야. 얼른 도망쳐! 신입생에게. \n*추신. 약초학 퀴즈 받았지? 퀴즈 문장에 정답이 다 들어 있을 거야.*\n나는 메모해 둔 퀴즈를 다시 읽었다.\n"
          }
        ]
      },
      "loc_main_classroom": {
        "id": "loc_main_classroom",
        "title": "약초학 강의실",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "garden",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "coords": {
              "x": 75,
              "y": 45
            },
            "icon": "📌",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "monologue": "",
            "notes": [
              {
                "id": "notice_01_welcome",
                "title": "《전체 공지》 신입생 여러분을 환영합니다!",
                "coords": {
                  "x": 13,
                  "y": 29,
                  "left": 13,
                  "top": 29,
                  "width": 33
                },
                "noteImage": "assets/board/01_notice_welcome.webp",
                "detailImage": "assets/board/01_notice_welcome.webp",
                "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
                "memoId": ""
              },
              {
                "id": "notice_02_club_relic",
                "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
                "coords": {
                  "x": 52,
                  "y": 5.5,
                  "left": 52,
                  "top": 5.5,
                  "width": 35
                },
                "noteImage": "assets/board/02_club_relic_research.webp",
                "detailImage": "assets/board/02_club_relic_research.webp",
                "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
                "memoId": ""
              },
              {
                "id": "notice_04_no_pranks",
                "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
                "coords": {
                  "x": 13,
                  "y": 10,
                  "left": 13,
                  "top": 10,
                  "width": 34
                },
                "noteImage": "assets/board/04_warning_no_pranks.webp",
                "detailImage": "assets/board/04_warning_no_pranks.webp",
                "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
                "memoId": ""
              },
              {
                "id": "notice_08_academic_warning",
                "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
                "coords": {
                  "x": 61,
                  "y": 54,
                  "left": 61,
                  "top": 54,
                  "width": 26
                },
                "noteImage": "assets/board/08_academic_warning.webp",
                "detailImage": "assets/board/08_academic_warning.webp",
                "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
                "memoId": ""
              },
              {
                "id": "notice_10_novaris_newsletter",
                "title": "《노바리스 소식지》 아카데미 소식지",
                "coords": {
                  "x": 58,
                  "y": 75,
                  "left": 58,
                  "top": 75,
                  "width": 30
                },
                "noteImage": "assets/board/10_novaris_newsletter.webp",
                "detailImage": "assets/board/10_novaris_newsletter.webp",
                "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 제 666회 입학식 개최: 입학을 환영합니다!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"규칙적인 생활과 끊임없는 연습이 비결입니다. \"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
                "memoId": ""
              },
              {
                "id": "notice_1795834736307",
                "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
                "coords": {
                  "x": 13,
                  "y": 59,
                  "left": 13,
                  "top": 59,
                  "width": 28
                },
                "noteImage": "assets/board/06_anonymous_mirror.webp",
                "detailImage": "",
                "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
                "memoId": ""
              }
            ]
          }
        ]
      },
      "loc_main_stairs": {
        "id": "loc_main_stairs",
        "title": "중앙 계단",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_annex_hallway": {
        "id": "loc_annex_hallway",
        "title": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_private_lab_door",
            "title": "개인 실험실 문",
            "type": "interactive",
            "coords": {
              "x": 54,
              "y": 58
            },
            "icon": "🚪",
            "requiresItem": "item_private_lab_key",
            "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
            "unlockFlag": "unlock_private_lab",
            "unlockLocationId": "loc_private_lab",
            "enterLocationId": "loc_private_lab",
            "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
            "toast": "개인 실험실이 해금되었습니다!"
          }
        ]
      },
      "loc_private_lab": {
        "id": "loc_private_lab",
        "title": "개인 실험실",
        "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
        "layout": "lab",
        "hotspots": []
      },
      "loc_nebula_hall_ep2": {
        "id": "loc_nebula_hall_ep2",
        "title": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 52,
              "y": 62
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      }
    },
    "characters": [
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
      }
    ]
  },
  "ep1": {
    "mapTiles": [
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
    ],
    "mapLocations": [
      {
        "id": "loc_library",
        "name": "도서관",
        "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
        "icon": "📚",
        "coords": {
          "x": 42,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
        "targetStoryNode": "story_1795179565179",
        "travelMode": "story",
        "destinationType": "story"
      },
      {
        "id": "loc_clocktower",
        "name": "시계탑 테라스",
        "subtitle": "아카데미 최고층 첨탑",
        "icon": "🕰️",
        "coords": {
          "x": 74,
          "y": 28
        },
        "unlocked": false,
        "requiredFlag": "elena_clue_clocktower",
        "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
        "hasInvestigation": false,
        "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
      },
      {
        "id": "loc_garden",
        "name": "정원",
        "subtitle": "서쪽 온실 외곽",
        "icon": "🌿",
        "coords": {
          "x": 20,
          "y": 36
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795179345197"
      },
      {
        "id": "loc_lab",
        "name": "연구관",
        "subtitle": "약초학 연구실",
        "icon": "🧪",
        "coords": {
          "x": 26,
          "y": 80
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795202607078"
      },
      {
        "id": "loc_nebula",
        "name": "네블라 홀",
        "subtitle": "별의 운행을 관측하던 돔형 강당",
        "icon": "🔭",
        "coords": {
          "x": 88,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795180010121"
      },
      {
        "id": "loc_main",
        "name": "본관",
        "subtitle": "아카데미 중앙 본관",
        "icon": "🏛️",
        "coords": {
          "x": 50,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": false,
        "targetStoryNode": "story_1795161633215",
        "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
        "subLocations": [
          "loc_main_classroom",
          "loc_main_hallway",
          "loc_main_stairs"
        ]
      },
      {
        "id": "loc_main_classroom",
        "parentLocationId": "loc_main",
        "name": "약초학 강의실",
        "subtitle": "1층 동편 실습 강의실",
        "icon": "🌿",
        "building": "garden",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 48,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다."
      },
      {
        "id": "loc_main_hallway",
        "parentLocationId": "loc_main",
        "name": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "icon": "🏛️",
        "building": "main",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 50,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다."
      },
      {
        "id": "loc_main_stairs",
        "parentLocationId": "loc_main",
        "name": "중앙 계단",
        "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
        "icon": "🪜",
        "building": "tower",
        "q": -1,
        "r": 0,
        "coords": {
          "x": 52,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다."
      },
      {
        "id": "loc_custom_1795174793503",
        "name": "새 장소",
        "subtitle": "새로운 조사 장소",
        "icon": "📍",
        "coords": {
          "x": 50,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "description": "장소 설명을 입력하세요."
      },
      {
        "id": "loc_annex",
        "name": "별관",
        "subtitle": "아카데미 외곽의 별관 건물",
        "icon": "🏛️",
        "building": "annex",
        "coords": {
          "x": 65,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
        "travelMode": "story",
        "targetStoryNode": "ep2_annex_hallway"
      },
      {
        "id": "loc_annex_hallway",
        "parentLocationId": "loc_annex",
        "name": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 복도",
        "icon": "🚪",
        "building": "annex",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 66,
          "y": 54
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
      },
      {
        "id": "loc_private_lab",
        "parentLocationId": "loc_annex",
        "name": "개인 실험실",
        "subtitle": "약초를 조합할 수 있는 개인 실험실",
        "icon": "⚗️",
        "building": "lab",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 70,
          "y": 48
        },
        "unlocked": false,
        "requiresFlag": "unlock_private_lab",
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
      },
      {
        "id": "loc_nebula_hall",
        "name": "네블라 홀",
        "subtitle": "아카데미 외곽에 자리한 돔형 강당",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "targetStoryNode": "ep1_nebula_entrance",
        "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
      },
      {
        "id": "loc_nebula_hall_ep2",
        "name": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
      }
    ],
    "investigationScenes": {
      "loc_main": {
        "id": "loc_main",
        "title": "본관 정문",
        "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_main_gate.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": []
      },
      "loc_library": {
        "id": "loc_library",
        "title": "도서관",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795178580065",
            "title": "기초 식물 도감",
            "type": "book",
            "coords": {
              "x": 22,
              "y": 38
            },
            "icon": "📖",
            "monologue": "",
            "pages": [
              {
                "indexTitle": "ㅁ",
                "pageTitle": "ㅁ",
                "content": "[세부타일: 약초 퀴즈 | 만드라고라 | 만드라고라]\n\n뿌리 식물로 알려진 만드라고라는 자연에서 쉽게 발견할 수 없어 주로 인위적으로 환경을 조정한다.\n널따란 잎이 특징이며, 뿌리가 다 자랄 즈음에 꽃봉오리를 터뜨린다.\n사람 모양의 뿌리를 한 번에 뽑으면 치명적인 ‘우는 소리’를 낸다. \n\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_1 | 뿌리 식물. 사람 모양의 뿌리르 뽑으면 '우는 소리'를 낸다.]\n\n[세부타일: 약초 퀴즈 | 망각초 | 망각초]\n\n주로 그늘진 곳에 있다.\n‘초’라고 불리지만 실제로는 버섯이다.\n잎처럼 보이는 초록색의 얇은 포자 여럿이 다발처럼 한 곳에서 이어져 나온다.\n\n[기록: 망각초 | clue_herb_quiz_keyword_8_rec_2 | 사실 버섯이다.]\n\n\n[세부타일: 약초 퀴즈 | 문플라워 | 문플라워]\n\n달이 뜰 때 개화하는 꽃.\n곳곳에 있지만 달빛을 받아야 그 모습을 보이기에 모르고 놓치기 십상이다.\n낮에는 녹색의 줄기가 잎만 보이며, 줄기는 굵고 잎은 뾰족하다.\n달빛을 받을 때 피어나는 꽃은 상아색에 가깝다. 은은한 빛을 낸다.\n꽃잎은 총 9장으로 동그랗게 말려있는 모양새로 마치 만월의 보름달 같다.\n\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_2 | 밤에 달빛을 받고 피는 꽃이다.]\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_1 | 은은하게 빛을 낸다.]\n\n"
              },
              {
                "indexTitle": "ㅂ",
                "pageTitle": "ㅂ",
                "content": "[세부타일: 약초 퀴즈 | 뱀비늘풀 | 뱀비늘풀]\n\n주로 늪의 주변, 안개가 서리고 음기진 곳에 있다.\n길게 쭉 뻗은 모습을 하고 있는 이 풀은, 자세히 보면 뱀의 비늘과 흡사하게 보인다.\n빛 아래 있으면 비늘이 반사되어 빛이 나는 것처럼 느껴진다.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_3 | 은은하게 반짝인다.]\n\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n\n별이 방울진다는 뜻의 별방울꽃은 꽃이 연결된 것처럼 줄지어 있으며, 그 무게로 인해서 줄기가 축 처진 것처럼 보인다.\n길고 두꺼운 잎 사이에서 보이는 꽃은 별의 모양을 하고 있다.\n멀리서 보면 종으로 보이기도 하는 꽃의 끝에 방울 같은 원형이 맺혀 있어 조경용으로도 쓰인다.\n\n[기록: 별방울꽃 | clue_herb_quiz_keyword_4_rec_1 | 별모양 꽃이다.]\n"
              },
              {
                "indexTitle": "ㅇ",
                "pageTitle": "ㅇ",
                "content": "\n[세부타일: 약초 퀴즈 | 용비늘풀 | 용비늘풀]\n\n풀잎이 용의 비늘과 닮아 용비늘풀이라는 이름이 붙여졌다.\n비늘이 돋은 듯 보이는 잎을 보고 꽃이라고 착각할 수도 있다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_3 | 꽃이 아니다.]\n뱀비늘풀과 구조는 흡사하다.\n다른 점이라면 용비늘풀은 여러 겹이 층을 이루듯 겹쳐져 있어 하나의 비늘 더미로 보인다는 것이다.\n푸르고도 하얀 빛이 감돌고 있으며, 빛을 받으면 반짝인다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_1 | 빛을 받으면 반짝인다.]\n종종 ‘역린’이라고 부르는 작은 잎 하나가 거꾸로 자란다."
              },
              {
                "indexTitle": "ㅊ",
                "pageTitle": "ㅊ",
                "content": "[칠리카도]\n열매의 일종.\n붉은 가넷처럼 보이는 이 열매는 색뿐만 아니라 다 익었을 때 빛이 나는 것처럼 윤기가 흐른다.\n타원형의 열매는 가운데가 약간은 오목하게 들어갔으며, 아랫부분이 윗부분보다 더욱 볼록하게 튀어나와 있다.\n근처에 가도 코끝을 찌르는 듯한 알싸한 냄새가 나기에 보통은 마스크를 착용하고 수확한다.\n\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n\n"
              },
              {
                "indexTitle": "ㅎ",
                "pageTitle": "ㅎ",
                "content": "[세부타일: 약초 퀴즈 | 허기덩굴 | 허기덩굴]\n\n마른 껍질을 엮어서 늘어놓은 것처럼 보이는 이 식물은 그늘 같은 음지에서 자란다.\n줄기의 색이 잿빛이기에 눈에 잘 띄지 않으나, 근처에 가면 특유의 냄새가 나 찾을 수 있다.\n\n[기록: 허기덩굴 | clue_herb_quiz_keyword_2_rec_1 | 덩굴 식물이다.]\n"
              }
            ],
            "dialogueTree": {
              "start": {
                "speaker": "기초 식물 도감",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 (강당의 선배 이름)이야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”\n",
                "options": [
                  {
                    "text": "새로운 질문 1",
                    "nextNode": "q_1795254288939"
                  },
                  {
                    "text": "새로운 질문 2",
                    "nextNode": "q_1795254290264"
                  },
                  {
                    "text": "새로운 질문 3",
                    "nextNode": "q_1795254296730"
                  },
                  {
                    "text": "새로운 질문 4",
                    "nextNode": "q_1795254297197"
                  },
                  {
                    "text": "새로운 질문 5",
                    "nextNode": "q_1795254297547"
                  },
                  {
                    "text": "새로운 질문 6",
                    "nextNode": "q_1795254309647"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254288939": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254290264": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254296730": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297197": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297547": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254309647": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ],
        "bgImage": "assets/images/scenes/bg_library.webp"
      },
      "loc_garden": {
        "id": "loc_garden",
        "title": "정원",
        "subtitle": "싱그러운 정원.",
        "layout": "garden",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_garden_clay",
            "title": "텃밭",
            "type": "inspect",
            "coords": {
              "x": 41,
              "y": 61
            },
            "icon": "🪴",
            "flag": "found_clay_source",
            "toast": "붉은 점토의 흔적을 확인했습니다.",
            "inspectText": "열매는 둥글고 통통했으며, 표면에는 매끄러운 윤기가 흘렀다.\n들여다보는데 매콤한 냄새가 나는 것도 같았다.\n표지판에 이름이 적혀 있었다.\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n[기록: 칠리카도 | clue_herb_quiz_keyword_3_rec_2 | 매콤한 냄새가 난다.]",
            "monologue": "이름도 생김새도 묘하네. 매콤한 냄새도 나.",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_3"
          },
          {
            "id": "hotspot_1795184600662",
            "title": "화단",
            "type": "inspect",
            "coords": {
              "x": 90,
              "y": 76
            },
            "icon": "🔍",
            "monologue": "별별 꽃이 다 있네.",
            "inspectText": "작은 종처럼 생긴 꽃들이 눈에 들어왔다.\n가느다란 줄기 끝에 매달린 꽃들은 아래를 향해 고개를 숙이고 있었다. \n꽃잎은 둥글게 벌어져 있었고, 그 안쪽에는 맑은 물방울 같은 것이 맺혀 있었다.\n무엇보다 인상적인 건 꽃잎의 색이었다.\n희미한 푸른빛이 감도는 흰 꽃잎은 햇빛을 받을 때마다 은은하게 반짝였다. \n바람이 불 때마다 꽃들이 흔들리자 작은 종들이 일제히 고개를 끄덕이는 것 같았다.\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_4",
            "grantsRecordId": "clue_herb_quiz_keyword_4_rec_1"
          },
          {
            "id": "hotspot_1795184634558",
            "title": "수풀",
            "type": "inspect",
            "coords": {
              "x": 8,
              "y": 79
            },
            "icon": "🔍",
            "monologue": "이름이 꽤 잘 어울리네.",
            "inspectText": "길쭉하게 뻗은 잎사귀가 여러 겹으로 겹쳐져 있었는데, 그 모양이 마치 작은 비늘을 겹쳐 놓은 것 같았다.\n잎의 끝부분은 날카롭게 뾰족했고, 표면에는 푸른빛과 은빛이 뒤섞인 윤기가 흘렀다.\n햇빛이 닿을 때마다 잎맥을 따라 빛이 반사되어 반짝였다.\n\n[용비늘풀]\n\n이름만큼이나 독특한 생김새였다.\n나는 몸을 조금 숙여 잎사귀를 자세히 살펴보았다.\n잎의 표면은 매끄러워 보였지만, 겹쳐진 부분마다 미세한 굴곡이 있었다. 마치 진짜 용의 비늘을 잘게 잘라 붙여 놓은 듯했다.\n바람이 불자 잎사귀들이 서로 스치며 사각거리는 소리를 냈다.\n나는 잠시 그 모습을 바라보다가 몸을 일으켰다.",
            "grantsSubItemId": "clue_herb_quiz_keyword_7",
            "grantsRecordId": "clue_herb_quiz_keyword_7_rec_1"
          },
          {
            "id": "hotspot_1795194671044",
            "title": "뽑고 싶게 생긴 풀",
            "type": "inspect",
            "coords": {
              "x": 64,
              "y": 83
            },
            "icon": "🌱",
            "monologue": "정말 못생겼다. 소리도 시끄러워.",
            "inspectText": "넓적한 잎사귀들이 땅 위로 풍성하게 펼쳐져 있었다. \n잎은 짙은 녹색을 띠고 있었고, 가장자리에는 자잘한 굴곡이 있었다. \n얼핏 보면 흔히 볼 수 있는 평범한 식물과 다를 바 없었다.\n그런데 왠지 뽑고 싶게 생겼다....\n호기심이 생긴 나는 줄기 아랫부분을 잡고 살짝 당겨 보았다.\n“끼이이이이익!”\n“으아악!”\n갑작스러운 비명에 나도 모르게 손을 놓았다.\n귀가 아팠다.\n\n[스탯: 체력 -1 | 만드라고라의 울음 소리에 귀가 다쳤습니다.]\n\n흙이 우수수 쏟아지며 식물 하나가 통째로 뽑혀 나왔다. \n그리고 그 아래로 드러난 것은 놀랍게도 사람의 형상을 닮은 뿌리였다.\n굵은 몸통에 짧은 팔다리까지. 마치 작은 사람이 풀에 매달려 있는 듯한 모습이었다.\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_2 | 못생겼다.]",
            "grantsSubItemId": "clue_herb_quiz_keyword_1",
            "grantsRecordId": "clue_herb_quiz_keyword_1_rec_2"
          }
        ],
        "bgImage": "assets/images/scenes/bg_garden.webp"
      },
      "loc_lab": {
        "id": "loc_lab",
        "title": "지하 연금술 연구실",
        "subtitle": "실험대와 연구 기록을 살펴보세요.",
        "layout": "laboratory",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_lab_notes",
            "title": "실험대 위의 연구 기록",
            "type": "inspect",
            "coords": {
              "x": 74,
              "y": 78
            },
            "icon": "📜",
            "flag": "inspected_lab_notes",
            "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
            "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
            "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
          },
          {
            "id": "hotspot_1795198892580",
            "title": "보라색 병",
            "type": "inspect",
            "coords": {
              "x": 32,
              "y": 55
            },
            "icon": "🧫",
            "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
          },
          {
            "id": "hotspot_1795198929934",
            "title": "초록색 병",
            "type": "inspect",
            "coords": {
              "x": 65,
              "y": 66
            },
            "icon": "🧪",
            "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
          }
        ],
        "bgImage": "assets/images/scenes/bg_lab.webp"
      },
      "loc_nebula": {
        "id": "loc_nebula",
        "title": "네블라 홀",
        "subtitle": "불 꺼진 네블라 홀.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795188613657",
            "title": "에밀리",
            "type": "character",
            "coords": {
              "x": 21,
              "y": 80
            },
            "icon": "images/elena_avatar.png",
            "monologue": "",
            "characterName": "에밀리",
            "characterRole": "네블라 홀에서 만난 선배.",
            "hideIfFlags": [
              "chose_forward_in_nebula"
            ],
            "dialogueTree": {
              "start": {
                "speaker": "에밀리",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 에밀리야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”",
                "options": [
                  {
                    "text": "잠깐만요!",
                    "nextNode": "q_1795259236049",
                    "condition": {
                      "stat": {
                        "social": 4
                      }
                    }
                  }
                ]
              },
              "q_1795259236049": {
                "speaker": "에밀리",
                "text": "\"뭐야, 바빠 죽겠는데.\"\n\"그러지 말고, 이 퀴즈 한 번만 봐주시면 안될까요?\"\n\"아, 허비스 교수님이 낸 퀴즈야? 입학식 첫 날의 악몽이 떠오르네.... 정답을 못 맞추면....\"\n\"못 맞추면?\"\n\"그건 말해줄 수 없지만 힌트는 줄게. 독초는 아니고, 반짝이는 식물일 거야. 교수님은 발광 식물을 제일 좋아하시거든.\"\n\n[단서: 독초 X | 약초 퀴즈 | 독성이 없는 식물이어야 한다.]\n[단서: 반짝임 | 약초 퀴즈 | 반짝여야 한다.]\n\n\"이제 됐지? 너무 간절해 보여서 특별히 알려주는 거야.\"\n\"감사합니다!\"\n\"그래, 나는 이만 가볼게.\"",
                "options": []
              }
            },
            "memoId": "char_elena",
            "characterId": "char_elena",
            "image": "images/elena.png",
            "hideAfterDialogue": true
          },
          {
            "id": "hotspot_1795194907673",
            "title": "바닥에 떨어진 쪽지",
            "type": "inspect",
            "coords": {
              "x": 68,
              "y": 87
            },
            "icon": "📜",
            "monologue": "아름다움이나 허기를 위해서 존재하지 않는다니.\n아름다움...식물...꽃?\n꽃이 아니라는 거 아닐까?\n\n[스탯: 관찰력 +1 | 스스로 생각해냈습니다.]\n\n[단서: 꽃 X | 약초 퀴즈 | 꽃이 아니다.]\n",
            "inspectText": "여긴 지옥이야. 얼른 도망쳐! 신입생에게. \n*추신. 약초학 퀴즈 받았지? 퀴즈 문장에 정답이 다 들어 있을 거야.*\n나는 메모해 둔 퀴즈를 다시 읽었다.\n"
          }
        ]
      },
      "loc_main_classroom": {
        "id": "loc_main_classroom",
        "title": "약초학 강의실",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "garden",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "coords": {
              "x": 75,
              "y": 45
            },
            "icon": "📌",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "monologue": "",
            "notes": [
              {
                "id": "notice_01_welcome",
                "title": "《전체 공지》 신입생 여러분을 환영합니다!",
                "coords": {
                  "x": 13,
                  "y": 29,
                  "left": 13,
                  "top": 29,
                  "width": 33
                },
                "noteImage": "assets/board/01_notice_welcome.webp",
                "detailImage": "assets/board/01_notice_welcome.webp",
                "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
                "memoId": ""
              },
              {
                "id": "notice_02_club_relic",
                "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
                "coords": {
                  "x": 52,
                  "y": 5.5,
                  "left": 52,
                  "top": 5.5,
                  "width": 35
                },
                "noteImage": "assets/board/02_club_relic_research.webp",
                "detailImage": "assets/board/02_club_relic_research.webp",
                "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
                "memoId": ""
              },
              {
                "id": "notice_04_no_pranks",
                "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
                "coords": {
                  "x": 13,
                  "y": 10,
                  "left": 13,
                  "top": 10,
                  "width": 34
                },
                "noteImage": "assets/board/04_warning_no_pranks.webp",
                "detailImage": "assets/board/04_warning_no_pranks.webp",
                "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
                "memoId": ""
              },
              {
                "id": "notice_08_academic_warning",
                "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
                "coords": {
                  "x": 61,
                  "y": 54,
                  "left": 61,
                  "top": 54,
                  "width": 26
                },
                "noteImage": "assets/board/08_academic_warning.webp",
                "detailImage": "assets/board/08_academic_warning.webp",
                "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
                "memoId": ""
              },
              {
                "id": "notice_10_novaris_newsletter",
                "title": "《노바리스 소식지》 아카데미 소식지",
                "coords": {
                  "x": 58,
                  "y": 75,
                  "left": 58,
                  "top": 75,
                  "width": 30
                },
                "noteImage": "assets/board/10_novaris_newsletter.webp",
                "detailImage": "assets/board/10_novaris_newsletter.webp",
                "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 제 666회 입학식 개최: 입학을 환영합니다!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"규칙적인 생활과 끊임없는 연습이 비결입니다. \"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
                "memoId": ""
              },
              {
                "id": "notice_1795834736307",
                "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
                "coords": {
                  "x": 13,
                  "y": 59,
                  "left": 13,
                  "top": 59,
                  "width": 28
                },
                "noteImage": "assets/board/06_anonymous_mirror.webp",
                "detailImage": "",
                "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
                "memoId": ""
              }
            ]
          }
        ]
      },
      "loc_main_stairs": {
        "id": "loc_main_stairs",
        "title": "중앙 계단",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_annex_hallway": {
        "id": "loc_annex_hallway",
        "title": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_private_lab_door",
            "title": "개인 실험실 문",
            "type": "interactive",
            "coords": {
              "x": 54,
              "y": 58
            },
            "icon": "🚪",
            "requiresItem": "item_private_lab_key",
            "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
            "unlockFlag": "unlock_private_lab",
            "unlockLocationId": "loc_private_lab",
            "enterLocationId": "loc_private_lab",
            "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
            "toast": "개인 실험실이 해금되었습니다!"
          }
        ]
      },
      "loc_private_lab": {
        "id": "loc_private_lab",
        "title": "개인 실험실",
        "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
        "layout": "lab",
        "hotspots": []
      },
      "loc_nebula_hall_ep2": {
        "id": "loc_nebula_hall_ep2",
        "title": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 52,
              "y": 62
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      }
    },
    "characters": [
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
    ]
  },
  "ep2": {
    "mapTiles": [
      {
        "key": "dormitory",
        "name": "기숙사",
        "q": -1,
        "r": 0,
        "building": "dormitory",
        "description": "아카데미 구성원들이 생활하는 기숙사입니다.",
        "locationId": "loc_dormitory",
        "alwaysVisible": true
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
        "locationId": "loc_annex"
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
    ],
    "mapLocations": [
      {
        "id": "loc_dormitory",
        "name": "기숙사",
        "subtitle": "아카데미 학생 기숙사",
        "icon": "🛏️",
        "coords": {
          "x": 30,
          "y": 45
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 학생들이 생활하는 기숙사 건물입니다.",
        "travelMode": "investigation",
        "subLocations": [
          "loc_dormitory_hallway",
          "loc_dormitory_204"
        ]
      },
      {
        "id": "loc_dormitory_hallway",
        "parentLocationId": "loc_dormitory",
        "name": "기숙사 복도",
        "subtitle": "학생들의 방이 이어지는 기숙사 복도",
        "icon": "🚪",
        "building": "dormitory",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 35,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "기숙사 방들이 나란히 이어진 복도입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_dormitory_204",
        "parentLocationId": "loc_dormitory",
        "name": "204호",
        "subtitle": "레이든과 칼릭스의 기숙사 방",
        "icon": "🛏️",
        "building": "dormitory",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 32,
          "y": 42
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "travelMode": "investigation",
        "description": "레이든과 칼릭스가 함께 배정받은 기숙사 204호입니다."
      },
      {
        "id": "loc_library",
        "name": "도서관",
        "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
        "icon": "📚",
        "coords": {
          "x": 42,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
        "travelMode": "investigation",
        "destinationType": "investigation"
      },
      {
        "id": "loc_clocktower",
        "name": "시계탑 테라스",
        "subtitle": "아카데미 최고층 첨탑",
        "icon": "🕰️",
        "coords": {
          "x": 74,
          "y": 28
        },
        "unlocked": false,
        "requiredFlag": "elena_clue_clocktower",
        "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
        "hasInvestigation": false,
        "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
      },
      {
        "id": "loc_garden",
        "name": "정원",
        "subtitle": "서쪽 온실 외곽",
        "icon": "🌿",
        "coords": {
          "x": 20,
          "y": 36
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_lab",
        "name": "연구관",
        "subtitle": "약초학 연구실",
        "icon": "🧪",
        "coords": {
          "x": 26,
          "y": 80
        },
        "unlocked": true,
        "hasInvestigation": false,
        "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "ep2_lab_entrance"
      },
      {
        "id": "loc_nebula",
        "name": "네블라 홀",
        "subtitle": "별의 운행을 관측하던 돔형 강당",
        "icon": "🔭",
        "coords": {
          "x": 88,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main",
        "name": "본관",
        "subtitle": "아카데미 중앙 본관",
        "icon": "🏛️",
        "coords": {
          "x": 50,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
        "subLocations": [
          "loc_main_classroom",
          "loc_main_hallway",
          "loc_main_stairs"
        ],
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_classroom",
        "parentLocationId": "loc_main",
        "name": "약초학 강의실",
        "subtitle": "1층 동편 실습 강의실",
        "icon": "🌿",
        "building": "garden",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 48,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_hallway",
        "parentLocationId": "loc_main",
        "name": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "icon": "🏛️",
        "building": "main",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 50,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_stairs",
        "parentLocationId": "loc_main",
        "name": "중앙 계단",
        "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
        "icon": "🪜",
        "building": "tower",
        "q": -1,
        "r": 0,
        "coords": {
          "x": 52,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_custom_1795174793503",
        "name": "새 장소",
        "subtitle": "새로운 조사 장소",
        "icon": "📍",
        "coords": {
          "x": 50,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "description": "장소 설명을 입력하세요."
      },
      {
        "id": "loc_annex",
        "name": "별관",
        "subtitle": "아카데미 외곽의 별관 건물",
        "icon": "🏛️",
        "building": "annex",
        "coords": {
          "x": 65,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "destinationType": "story",
        "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
        "travelMode": "story",
        "targetStoryNode": "ep2_annex_hallway"
      },
      {
        "id": "loc_annex_hallway",
        "parentLocationId": "loc_annex",
        "name": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 복도",
        "icon": "🚪",
        "building": "annex",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 66,
          "y": 54
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
      },
      {
        "id": "loc_private_lab",
        "parentLocationId": "loc_annex",
        "name": "개인 실험실",
        "subtitle": "약초를 조합할 수 있는 개인 실험실",
        "icon": "⚗️",
        "building": "lab",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 70,
          "y": 48
        },
        "unlocked": false,
        "requiresFlag": "unlock_private_lab",
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
      },
      {
        "id": "loc_nebula_hall",
        "name": "네블라 홀",
        "subtitle": "아카데미 외곽에 자리한 돔형 강당",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "targetStoryNode": "ep1_nebula_entrance",
        "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
      },
      {
        "id": "loc_nebula_hall_ep2",
        "name": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
      }
    ],
    "investigationScenes": {
      "loc_main": {
        "id": "loc_main",
        "title": "본관 정문",
        "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_main_gate.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": []
      },
      "loc_library": {
        "id": "loc_library",
        "title": "도서관",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795874919626",
            "title": "허름한 노트.",
            "type": "book",
            "coords": {
              "x": 35,
              "y": 42
            },
            "icon": "📖",
            "monologue": "책 틈에 이상한 노트가 끼여 있네.",
            "pages": [
              {
                "indexTitle": "투명짱드래곤!",
                "pageTitle": "투명짱드래곤, 만드라고라를 만나다.",
                "content": "\"크와와와왕.\"\n투명해서 짱짱 센 드래곤이 울부짖었다.\n\"그롸롸롸롸.\"\n세상에서 제일 잘생긴 만드라고라가 비웃었다.\n\"너는 투명해서 얼굴도 없구나. 그러니 잘생긴 나의 얼굴을 부러워하며 울부짖어라. 그롸롸롸롸!\"\n\"내가 진실을 알려주지. 만드라고라는, 잘생겨봤자...만드라고라일 뿐이다!\"\n투명짱드래곤이 답했다. 만드라고라가 깜짝 놀라며 대답했다.\n\"뭐라고라?\"\n\n\n-대작가 라즈베리: 도서관에 연재할 테니 다음 화도 기대해줘!"
              }
            ]
          }
        ],
        "bgImage": "assets/images/scenes/bg_library.webp"
      },
      "loc_garden": {
        "id": "loc_garden",
        "title": "정원",
        "subtitle": "싱그러운 정원.",
        "layout": "garden",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [],
        "bgImage": "assets/images/scenes/bg_garden.webp"
      },
      "loc_lab": {
        "id": "loc_lab",
        "title": "지하 연금술 연구실",
        "subtitle": "실험대와 연구 기록을 살펴보세요.",
        "layout": "laboratory",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_lab_notes",
            "title": "실험대 위의 연구 기록",
            "type": "inspect",
            "coords": {
              "x": 74,
              "y": 78
            },
            "icon": "📜",
            "flag": "inspected_lab_notes",
            "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
            "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
            "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
          },
          {
            "id": "hotspot_1795198892580",
            "title": "보라색 병",
            "type": "inspect",
            "coords": {
              "x": 32,
              "y": 55
            },
            "icon": "🧫",
            "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
          },
          {
            "id": "hotspot_1795198929934",
            "title": "초록색 병",
            "type": "inspect",
            "coords": {
              "x": 65,
              "y": 66
            },
            "icon": "🧪",
            "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
          }
        ],
        "bgImage": "assets/images/scenes/bg_lab.webp"
      },
      "loc_nebula": {
        "id": "loc_nebula",
        "title": "네블라 홀",
        "subtitle": "불 꺼진 네블라 홀.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 52,
              "y": 62
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      },
      "loc_main_classroom": {
        "id": "loc_main_classroom",
        "title": "약초학 강의실",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "garden",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_lyla",
            "title": "라일라",
            "type": "character",
            "coords": {
              "x": 46,
              "y": 65
            },
            "icon": "🌿",
            "characterName": "라일라",
            "characterRole": "약초학 연구생",
            "characterId": "char_lyla",
            "memoId": "char_lyla",
            "monologue": "",
            "repeatStartNode": "rematch",
            "repeatIfCardTab": true,
            "dialogueTree": {
              "start": {
                "speaker": "라일라",
                "text": "“안녕, 나는 라일라야. 약초 전문가지. 네가 제일 먼저 썼지? 용비늘풀.”\n“맞아. 나는 레이든…”\n“이름은 알고 있어, 입학식에서 엄청나게 빛나더라.”\n“아, 그건…”\n“아무튼, 너한테서 약초 냄새가 나. 열심히 찾았나 보네?”\n“어. 그런데 너는 약초 전문가라고…?”\n“맞아. 사실 처음부터 정답 알고 있었어.”\n“그런데 왜 정답을 안 썼어?”\n“너무 시시했거든. 사실 오답을 쓰면 나오는 덩굴이 더 재미있었어.”\n“뭐?”\n“일부러 계속 오답을 썼는데. 네가 정답을 쓰니까 더는 안 나오더라. 그 덩굴, 멋있었는데…”\n“…!”\n“아무튼, 네가 약초를 까먹지 않게 도와줄게. 나랑 게임 안 할래?”",
                "options": [
                  {
                    "text": "좋아, 약초 카드 대결을 해보자!",
                    "nextNode": "win",
                    "memoryGameId": "herb_match_vs_npc",
                    "unlockCardTab": true,
                    "onWinNode": "win",
                    "onLoseNode": "lose"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit",
                    "unlockCardTab": true
                  }
                ]
              },
              "rematch": {
                "speaker": "라일라",
                "text": "“또 왔네! 한 판 더할래?”",
                "options": [
                  {
                    "text": "좋아, 한 판 더 하자!",
                    "nextNode": "win",
                    "memoryGameId": "herb_match_vs_npc",
                    "onWinNode": "win",
                    "onLoseNode": "lose"
                  },
                  {
                    "text": "다음에 할게.",
                    "nextNode": "exit"
                  }
                ]
              },
              "win": {
                "speaker": "라일라",
                "unlockCardTab": true,
                "text": "“방금 가지고 논 카드는 네 주머니에 넣어놨어. 언제든지 꺼내서 놀아 봐. 같이 하고 싶으면 약초학 강의실로 와.”",
                "options": [
                  {
                    "text": "고마워, 잘 쓸게!",
                    "nextNode": "exit"
                  }
                ]
              },
              "lose": {
                "speaker": "라일라",
                "unlockCardTab": true,
                "text": "“방금 가지고 논 카드는 네 주머니에 넣어놨어. 언제든지 꺼내서 놀아 봐. 같이 하고 싶으면 약초학 강의실로 와.”",
                "options": [
                  {
                    "text": "고마워, 다음에 또 하자!",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          },
          {
            "id": "hotspot_spedowag",
            "title": "스페도와그",
            "type": "character",
            "coords": {
              "x": 68,
              "y": 65
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "스페도와그",
            "characterRole": "아카데미 학생",
            "characterId": "char_spedowag",
            "memoId": "char_spedowag",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "스페도와그",
                "text": "“본관 복도에 학교 게시판이 있던데, 봤어?”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "coords": {
              "x": 75,
              "y": 45
            },
            "icon": "📌",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "monologue": "",
            "notes": [
              {
                "id": "notice_01_welcome",
                "title": "《전체 공지》 신입생 여러분을 환영합니다!",
                "coords": {
                  "x": 13,
                  "y": 28,
                  "left": 13,
                  "top": 28,
                  "width": 29
                },
                "noteImage": "assets/board/01_notice_welcome.webp",
                "detailImage": "assets/board/01_notice_welcome.webp",
                "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
                "memoId": ""
              },
              {
                "id": "notice_02_club_relic",
                "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
                "coords": {
                  "x": 52,
                  "y": 5.5,
                  "left": 52,
                  "top": 5.5,
                  "width": 35
                },
                "noteImage": "assets/board/02_club_relic_research.webp",
                "detailImage": "assets/board/02_club_relic_research.webp",
                "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
                "memoId": ""
              },
              {
                "id": "notice_04_no_pranks",
                "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
                "coords": {
                  "x": 13,
                  "y": 10,
                  "left": 13,
                  "top": 10,
                  "width": 34
                },
                "noteImage": "assets/board/04_warning_no_pranks.webp",
                "detailImage": "assets/board/04_warning_no_pranks.webp",
                "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
                "memoId": ""
              },
              {
                "id": "notice_08_academic_warning",
                "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
                "coords": {
                  "x": 61,
                  "y": 54,
                  "left": 61,
                  "top": 54,
                  "width": 26
                },
                "noteImage": "assets/board/08_academic_warning.webp",
                "detailImage": "assets/board/08_academic_warning.webp",
                "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
                "memoId": ""
              },
              {
                "id": "notice_10_novaris_newsletter",
                "title": "《노바리스 소식지》 아카데미 소식지",
                "coords": {
                  "x": 58,
                  "y": 75,
                  "left": 58,
                  "top": 75,
                  "width": 30
                },
                "noteImage": "assets/board/10_novaris_newsletter.webp",
                "detailImage": "assets/board/10_novaris_newsletter.webp",
                "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 허비스 교수님의 약초학 퀴즈: 올해의 정답은 용비늘풀이었다. 맞춘 학생은 추천 입학생 레이든 부르크로 밝혀져. 그는 누구인가? 곧 취재 예정!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"...지금 좀 심란하니 비켜주시죠.\"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
                "memoId": ""
              },
              {
                "id": "notice_1795834736307",
                "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
                "coords": {
                  "x": 13,
                  "y": 59,
                  "left": 13,
                  "top": 59,
                  "width": 28
                },
                "noteImage": "assets/board/06_anonymous_mirror.webp",
                "detailImage": "",
                "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
                "memoId": ""
              },
              {
                "id": "notice_1795835070099",
                "title": "<허위사실 유포에 대한 건>",
                "coords": {
                  "x": 18.8,
                  "y": 69.2,
                  "left": 18.8,
                  "top": 69.2,
                  "width": 16
                },
                "noteImage": "assets/board/07_warning_rumor.webp",
                "detailImage": "",
                "text": "기숙사 8층은 없습니다. 다들 공부하느라 지쳤나 봐요. ^^\n\np.s. 이 쪽지 붙인 사람은 기숙사 사감실로 와라.",
                "memoId": ""
              },
              {
                "id": "notice_1795835176457",
                "title": "《새 공고》 제목을 입력하세요",
                "coords": {
                  "x": 59,
                  "y": 38,
                  "left": 59,
                  "top": 38,
                  "width": 17
                },
                "noteImage": "assets/board/09_sell_magic_books.webp",
                "detailImage": "",
                "text": "- 판매 물품: 『기초 마법학 개론』 외 4권\n- 가격: 12실 (일괄 구매 시)\n1학년 때 사용한 교재 정리하려 합니다.\n필기, 밑줄 조금씩 있지만 내용 확인에는 지장 X\n거래 희망자는 네블라 홀 가장 으슥한 구석으로 와 주시길.",
                "memoId": ""
              }
            ]
          }
        ]
      },
      "loc_main_stairs": {
        "id": "loc_main_stairs",
        "title": "중앙 계단",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_dormitory": {
        "id": "loc_dormitory",
        "title": "기숙사 정문",
        "subtitle": "아카데미 학생들이 머무는 기숙사 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_dorm_entrance.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": []
      },
      "loc_dormitory_hallway": {
        "id": "loc_dormitory_hallway",
        "title": "기숙사 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_ep2_warden",
            "title": "사감",
            "type": "character",
            "coords": {
              "x": 48,
              "y": 66
            },
            "icon": "🧐",
            "characterName": "사감",
            "characterRole": "기숙사 사감",
            "characterId": "char_warden",
            "memoId": "char_warden",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "사감",
                "text": "“기숙사 8층은 없다니까 그러네!”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_dormitory_204": {
        "id": "loc_dormitory_204",
        "title": "204호",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_ep2_calyx",
            "title": "칼릭스",
            "type": "character",
            "coords": {
              "x": 32,
              "y": 65
            },
            "icon": "🙎🏼‍♂️",
            "characterName": "칼릭스",
            "characterRole": "수석 입학생 · 룸메이트",
            "characterId": "char_칼릭스",
            "memoId": "char_칼릭스",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "칼릭스",
                "effects": {
                  "setFlag": "talked_calyx_204"
                },
                "text": "“하…”\n“무슨 일이야? 기숙사에 저 상자는 다 뭐고?”\n“방을 쓰던 선배가…”\n“…?”\n“아직도 짐을 안 뺀 모양이더군.”\n“그게 가능해?”\n“이 학교에서는 가능한 모양이다. 다들 제멋대로 구니까. 자기 말로는 짐에 갇혀서 나갈 수 없다는데…”\n“교수님을 불러올까?”\n“아니, 됐다. 교수님이 알게 되면 퇴학이라고 사정을 하더군.”\n“(의외로 너그럽네.)”\n“아무튼, 너는 어떻게 할 거지?”\n“나도 좀 쉬고 싶은데… 우선 선배가 어쩌고 있나 한 번 볼게.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          },
          {
            "id": "hotspot_ep2_closed_box",
            "title": "가득찬 짐상자",
            "type": "inspect",
            "requiresFlags": [
              "talked_calyx_204"
            ],
            "coords": {
              "x": 68,
              "y": 74
            },
            "icon": "📦",
            "characterName": "선배",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "“여기야, 여기! 짐상자에 막혀서 못 나가겠어!”\n가득 쌓인 짐상자 너머에서 선배의 다급한 목소리가 들려온다.\n상자들을 이리저리 밀어 정리해야 선배가 빠져나올 수 있을 것 같다.",
                "options": [
                  {
                    "text": "상자를 정리하여 선배를 빼내자.",
                    "puzzleId": "puzzle_sample_1",
                    "onSuccessNode": "opened",
                    "onSkipNode": "skipped"
                  },
                  {
                    "text": "잠시 물러선다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "opened": {
                "speaker": "선배",
                "text": "드르륵! 짐상자들이 말끔히 정리되며 통로가 열렸다.\n“휴, 살았다! 덕분에 빠져나왔어, 후배님!”\n선배: “민폐끼쳐서 미안! 금방 치워 놓을 테니까 조금만 기다려 줘.”\n쥴리아: “저기 레이든!”",
                "options": [],
                "goToEpisode": "ep3",
                "episodeTransition": "footsteps"
              },
              "skipped": {
                "speaker": "선배",
                "text": "“으악, 아직 안 열렸어! 조금만 더 힘내서 풀어줘!”",
                "options": [
                  {
                    "text": "다시 시도해본다.",
                    "puzzleId": "puzzle_sample_1",
                    "onSuccessNode": "opened",
                    "onSkipNode": "skipped"
                  },
                  {
                    "text": "나중에 다시 와서 연다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_annex_hallway": {
        "id": "loc_annex_hallway",
        "title": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_private_lab_door",
            "title": "개인 실험실 문",
            "type": "interactive",
            "coords": {
              "x": 54,
              "y": 58
            },
            "icon": "🚪",
            "requiresItem": "item_private_lab_key",
            "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
            "unlockFlag": "unlock_private_lab",
            "unlockLocationId": "loc_private_lab",
            "enterLocationId": "loc_private_lab",
            "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
            "toast": "개인 실험실이 해금되었습니다!"
          }
        ]
      },
      "loc_private_lab": {
        "id": "loc_private_lab",
        "title": "개인 실험실",
        "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
        "layout": "lab",
        "hotspots": []
      },
      "loc_nebula_hall_ep2": {
        "id": "loc_nebula_hall_ep2",
        "title": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 41,
              "y": 86
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      }
    },
    "characters": [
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
    ]
  },
  "ep_portal": {
    "mapTiles": [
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
    ],
    "mapLocations": [
      {
        "id": "loc_library",
        "name": "도서관",
        "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
        "icon": "📚",
        "coords": {
          "x": 42,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
        "targetStoryNode": "story_1795179565179",
        "travelMode": "story",
        "destinationType": "story"
      },
      {
        "id": "loc_clocktower",
        "name": "시계탑 테라스",
        "subtitle": "아카데미 최고층 첨탑",
        "icon": "🕰️",
        "coords": {
          "x": 74,
          "y": 28
        },
        "unlocked": false,
        "requiredFlag": "elena_clue_clocktower",
        "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
        "hasInvestigation": false,
        "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
      },
      {
        "id": "loc_garden",
        "name": "정원",
        "subtitle": "서쪽 온실 외곽",
        "icon": "🌿",
        "coords": {
          "x": 20,
          "y": 36
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795179345197"
      },
      {
        "id": "loc_lab",
        "name": "연구관",
        "subtitle": "약초학 연구실",
        "icon": "🧪",
        "coords": {
          "x": 26,
          "y": 80
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795202607078"
      },
      {
        "id": "loc_nebula",
        "name": "네블라 홀",
        "subtitle": "별의 운행을 관측하던 돔형 강당",
        "icon": "🔭",
        "coords": {
          "x": 88,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "story_1795180010121"
      },
      {
        "id": "loc_main",
        "name": "본관",
        "subtitle": "아카데미 중앙 본관",
        "icon": "🏛️",
        "coords": {
          "x": 50,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": false,
        "targetStoryNode": "story_1795161633215",
        "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
        "subLocations": [
          "loc_main_classroom",
          "loc_main_hallway",
          "loc_main_stairs"
        ]
      },
      {
        "id": "loc_main_classroom",
        "parentLocationId": "loc_main",
        "name": "약초학 강의실",
        "subtitle": "1층 동편 실습 강의실",
        "icon": "🌿",
        "building": "garden",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 48,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다."
      },
      {
        "id": "loc_main_hallway",
        "parentLocationId": "loc_main",
        "name": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "icon": "🏛️",
        "building": "main",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 50,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다."
      },
      {
        "id": "loc_main_stairs",
        "parentLocationId": "loc_main",
        "name": "중앙 계단",
        "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
        "icon": "🪜",
        "building": "tower",
        "q": -1,
        "r": 0,
        "coords": {
          "x": 52,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다."
      },
      {
        "id": "loc_custom_1795174793503",
        "name": "새 장소",
        "subtitle": "새로운 조사 장소",
        "icon": "📍",
        "coords": {
          "x": 50,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "description": "장소 설명을 입력하세요."
      },
      {
        "id": "loc_annex",
        "name": "별관",
        "subtitle": "아카데미 외곽의 별관 건물",
        "icon": "🏛️",
        "building": "annex",
        "coords": {
          "x": 65,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
        "travelMode": "story",
        "targetStoryNode": "ep2_annex_hallway"
      },
      {
        "id": "loc_annex_hallway",
        "parentLocationId": "loc_annex",
        "name": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 복도",
        "icon": "🚪",
        "building": "annex",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 66,
          "y": 54
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
      },
      {
        "id": "loc_private_lab",
        "parentLocationId": "loc_annex",
        "name": "개인 실험실",
        "subtitle": "약초를 조합할 수 있는 개인 실험실",
        "icon": "⚗️",
        "building": "lab",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 70,
          "y": 48
        },
        "unlocked": false,
        "requiresFlag": "unlock_private_lab",
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
      },
      {
        "id": "loc_nebula_hall",
        "name": "네블라 홀",
        "subtitle": "아카데미 외곽에 자리한 돔형 강당",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "targetStoryNode": "ep1_nebula_entrance",
        "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
      },
      {
        "id": "loc_nebula_hall_ep2",
        "name": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
      }
    ],
    "investigationScenes": {
      "loc_main": {
        "id": "loc_main",
        "title": "본관 정문",
        "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_main_gate.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": []
      },
      "loc_library": {
        "id": "loc_library",
        "title": "도서관",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795178580065",
            "title": "기초 식물 도감",
            "type": "book",
            "coords": {
              "x": 22,
              "y": 38
            },
            "icon": "📖",
            "monologue": "",
            "pages": [
              {
                "indexTitle": "ㅁ",
                "pageTitle": "ㅁ",
                "content": "[세부타일: 약초 퀴즈 | 만드라고라 | 만드라고라]\n\n뿌리 식물로 알려진 만드라고라는 자연에서 쉽게 발견할 수 없어 주로 인위적으로 환경을 조정한다.\n널따란 잎이 특징이며, 뿌리가 다 자랄 즈음에 꽃봉오리를 터뜨린다.\n사람 모양의 뿌리를 한 번에 뽑으면 치명적인 ‘우는 소리’를 낸다. \n\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_1 | 뿌리 식물. 사람 모양의 뿌리르 뽑으면 '우는 소리'를 낸다.]\n\n[세부타일: 약초 퀴즈 | 망각초 | 망각초]\n\n주로 그늘진 곳에 있다.\n‘초’라고 불리지만 실제로는 버섯이다.\n잎처럼 보이는 초록색의 얇은 포자 여럿이 다발처럼 한 곳에서 이어져 나온다.\n\n[기록: 망각초 | clue_herb_quiz_keyword_8_rec_2 | 사실 버섯이다.]\n\n\n[세부타일: 약초 퀴즈 | 문플라워 | 문플라워]\n\n달이 뜰 때 개화하는 꽃.\n곳곳에 있지만 달빛을 받아야 그 모습을 보이기에 모르고 놓치기 십상이다.\n낮에는 녹색의 줄기가 잎만 보이며, 줄기는 굵고 잎은 뾰족하다.\n달빛을 받을 때 피어나는 꽃은 상아색에 가깝다. 은은한 빛을 낸다.\n꽃잎은 총 9장으로 동그랗게 말려있는 모양새로 마치 만월의 보름달 같다.\n\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_2 | 밤에 달빛을 받고 피는 꽃이다.]\n[기록: 문플라워 | clue_herb_quiz_keyword_5_rec_1 | 은은하게 빛을 낸다.]\n\n"
              },
              {
                "indexTitle": "ㅂ",
                "pageTitle": "ㅂ",
                "content": "[세부타일: 약초 퀴즈 | 뱀비늘풀 | 뱀비늘풀]\n\n주로 늪의 주변, 안개가 서리고 음기진 곳에 있다.\n길게 쭉 뻗은 모습을 하고 있는 이 풀은, 자세히 보면 뱀의 비늘과 흡사하게 보인다.\n빛 아래 있으면 비늘이 반사되어 빛이 나는 것처럼 느껴진다.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_3 | 은은하게 반짝인다.]\n\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n\n별이 방울진다는 뜻의 별방울꽃은 꽃이 연결된 것처럼 줄지어 있으며, 그 무게로 인해서 줄기가 축 처진 것처럼 보인다.\n길고 두꺼운 잎 사이에서 보이는 꽃은 별의 모양을 하고 있다.\n멀리서 보면 종으로 보이기도 하는 꽃의 끝에 방울 같은 원형이 맺혀 있어 조경용으로도 쓰인다.\n\n[기록: 별방울꽃 | clue_herb_quiz_keyword_4_rec_1 | 별모양 꽃이다.]\n"
              },
              {
                "indexTitle": "ㅇ",
                "pageTitle": "ㅇ",
                "content": "\n[세부타일: 약초 퀴즈 | 용비늘풀 | 용비늘풀]\n\n풀잎이 용의 비늘과 닮아 용비늘풀이라는 이름이 붙여졌다.\n비늘이 돋은 듯 보이는 잎을 보고 꽃이라고 착각할 수도 있다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_3 | 꽃이 아니다.]\n뱀비늘풀과 구조는 흡사하다.\n다른 점이라면 용비늘풀은 여러 겹이 층을 이루듯 겹쳐져 있어 하나의 비늘 더미로 보인다는 것이다.\n푸르고도 하얀 빛이 감돌고 있으며, 빛을 받으면 반짝인다.\n[기록: 용비늘풀 | clue_herb_quiz_keyword_7_rec_1 | 빛을 받으면 반짝인다.]\n종종 ‘역린’이라고 부르는 작은 잎 하나가 거꾸로 자란다."
              },
              {
                "indexTitle": "ㅊ",
                "pageTitle": "ㅊ",
                "content": "[칠리카도]\n열매의 일종.\n붉은 가넷처럼 보이는 이 열매는 색뿐만 아니라 다 익었을 때 빛이 나는 것처럼 윤기가 흐른다.\n타원형의 열매는 가운데가 약간은 오목하게 들어갔으며, 아랫부분이 윗부분보다 더욱 볼록하게 튀어나와 있다.\n근처에 가도 코끝을 찌르는 듯한 알싸한 냄새가 나기에 보통은 마스크를 착용하고 수확한다.\n\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n\n"
              },
              {
                "indexTitle": "ㅎ",
                "pageTitle": "ㅎ",
                "content": "[세부타일: 약초 퀴즈 | 허기덩굴 | 허기덩굴]\n\n마른 껍질을 엮어서 늘어놓은 것처럼 보이는 이 식물은 그늘 같은 음지에서 자란다.\n줄기의 색이 잿빛이기에 눈에 잘 띄지 않으나, 근처에 가면 특유의 냄새가 나 찾을 수 있다.\n\n[기록: 허기덩굴 | clue_herb_quiz_keyword_2_rec_1 | 덩굴 식물이다.]\n"
              }
            ],
            "dialogueTree": {
              "start": {
                "speaker": "기초 식물 도감",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 (강당의 선배 이름)이야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”\n",
                "options": [
                  {
                    "text": "새로운 질문 1",
                    "nextNode": "q_1795254288939"
                  },
                  {
                    "text": "새로운 질문 2",
                    "nextNode": "q_1795254290264"
                  },
                  {
                    "text": "새로운 질문 3",
                    "nextNode": "q_1795254296730"
                  },
                  {
                    "text": "새로운 질문 4",
                    "nextNode": "q_1795254297197"
                  },
                  {
                    "text": "새로운 질문 5",
                    "nextNode": "q_1795254297547"
                  },
                  {
                    "text": "새로운 질문 6",
                    "nextNode": "q_1795254309647"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254288939": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254290264": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254296730": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297197": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254297547": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "q_1795254309647": {
                "speaker": "기초 식물 도감",
                "text": "답변 내용을 입력하세요.",
                "options": [
                  {
                    "text": "다른 질문을 한다.",
                    "nextNode": "start"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ],
        "bgImage": "assets/images/scenes/bg_library.webp"
      },
      "loc_garden": {
        "id": "loc_garden",
        "title": "정원",
        "subtitle": "싱그러운 정원.",
        "layout": "garden",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_garden_clay",
            "title": "텃밭",
            "type": "inspect",
            "coords": {
              "x": 41,
              "y": 61
            },
            "icon": "🪴",
            "flag": "found_clay_source",
            "toast": "붉은 점토의 흔적을 확인했습니다.",
            "inspectText": "열매는 둥글고 통통했으며, 표면에는 매끄러운 윤기가 흘렀다.\n들여다보는데 매콤한 냄새가 나는 것도 같았다.\n표지판에 이름이 적혀 있었다.\n\n[세부타일: 약초 퀴즈 | 칠리카도 | 칠리카도]\n[기록: 칠리카도 | clue_herb_quiz_keyword_3_rec_2 | 매콤한 냄새가 난다.]",
            "monologue": "이름도 생김새도 묘하네. 매콤한 냄새도 나.",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_3"
          },
          {
            "id": "hotspot_1795184600662",
            "title": "화단",
            "type": "inspect",
            "coords": {
              "x": 90,
              "y": 76
            },
            "icon": "🔍",
            "monologue": "별별 꽃이 다 있네.",
            "inspectText": "작은 종처럼 생긴 꽃들이 눈에 들어왔다.\n가느다란 줄기 끝에 매달린 꽃들은 아래를 향해 고개를 숙이고 있었다. \n꽃잎은 둥글게 벌어져 있었고, 그 안쪽에는 맑은 물방울 같은 것이 맺혀 있었다.\n무엇보다 인상적인 건 꽃잎의 색이었다.\n희미한 푸른빛이 감도는 흰 꽃잎은 햇빛을 받을 때마다 은은하게 반짝였다. \n바람이 불 때마다 꽃들이 흔들리자 작은 종들이 일제히 고개를 끄덕이는 것 같았다.\n\n[세부타일: 약초 퀴즈 | 별방울꽃 | 별방울꽃]\n",
            "memoId": "",
            "grantsSubItemId": "clue_herb_quiz_keyword_4",
            "grantsRecordId": "clue_herb_quiz_keyword_4_rec_1"
          },
          {
            "id": "hotspot_1795184634558",
            "title": "수풀",
            "type": "inspect",
            "coords": {
              "x": 8,
              "y": 79
            },
            "icon": "🔍",
            "monologue": "이름이 꽤 잘 어울리네.",
            "inspectText": "길쭉하게 뻗은 잎사귀가 여러 겹으로 겹쳐져 있었는데, 그 모양이 마치 작은 비늘을 겹쳐 놓은 것 같았다.\n잎의 끝부분은 날카롭게 뾰족했고, 표면에는 푸른빛과 은빛이 뒤섞인 윤기가 흘렀다.\n햇빛이 닿을 때마다 잎맥을 따라 빛이 반사되어 반짝였다.\n\n[용비늘풀]\n\n이름만큼이나 독특한 생김새였다.\n나는 몸을 조금 숙여 잎사귀를 자세히 살펴보았다.\n잎의 표면은 매끄러워 보였지만, 겹쳐진 부분마다 미세한 굴곡이 있었다. 마치 진짜 용의 비늘을 잘게 잘라 붙여 놓은 듯했다.\n바람이 불자 잎사귀들이 서로 스치며 사각거리는 소리를 냈다.\n나는 잠시 그 모습을 바라보다가 몸을 일으켰다.",
            "grantsSubItemId": "clue_herb_quiz_keyword_7",
            "grantsRecordId": "clue_herb_quiz_keyword_7_rec_1"
          },
          {
            "id": "hotspot_1795194671044",
            "title": "뽑고 싶게 생긴 풀",
            "type": "inspect",
            "coords": {
              "x": 64,
              "y": 83
            },
            "icon": "🌱",
            "monologue": "정말 못생겼다. 소리도 시끄러워.",
            "inspectText": "넓적한 잎사귀들이 땅 위로 풍성하게 펼쳐져 있었다. \n잎은 짙은 녹색을 띠고 있었고, 가장자리에는 자잘한 굴곡이 있었다. \n얼핏 보면 흔히 볼 수 있는 평범한 식물과 다를 바 없었다.\n그런데 왠지 뽑고 싶게 생겼다....\n호기심이 생긴 나는 줄기 아랫부분을 잡고 살짝 당겨 보았다.\n“끼이이이이익!”\n“으아악!”\n갑작스러운 비명에 나도 모르게 손을 놓았다.\n귀가 아팠다.\n\n[스탯: 체력 -1 | 만드라고라의 울음 소리에 귀가 다쳤습니다.]\n\n흙이 우수수 쏟아지며 식물 하나가 통째로 뽑혀 나왔다. \n그리고 그 아래로 드러난 것은 놀랍게도 사람의 형상을 닮은 뿌리였다.\n굵은 몸통에 짧은 팔다리까지. 마치 작은 사람이 풀에 매달려 있는 듯한 모습이었다.\n[기록: 만드라고라 | clue_herb_quiz_keyword_1_rec_2 | 못생겼다.]",
            "grantsSubItemId": "clue_herb_quiz_keyword_1",
            "grantsRecordId": "clue_herb_quiz_keyword_1_rec_2"
          }
        ],
        "bgImage": "assets/images/scenes/bg_garden.webp"
      },
      "loc_lab": {
        "id": "loc_lab",
        "title": "지하 연금술 연구실",
        "subtitle": "실험대와 연구 기록을 살펴보세요.",
        "layout": "laboratory",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_lab_notes",
            "title": "실험대 위의 연구 기록",
            "type": "inspect",
            "coords": {
              "x": 74,
              "y": 78
            },
            "icon": "📜",
            "flag": "inspected_lab_notes",
            "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
            "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
            "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
          },
          {
            "id": "hotspot_1795198892580",
            "title": "보라색 병",
            "type": "inspect",
            "coords": {
              "x": 32,
              "y": 55
            },
            "icon": "🧫",
            "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
          },
          {
            "id": "hotspot_1795198929934",
            "title": "초록색 병",
            "type": "inspect",
            "coords": {
              "x": 65,
              "y": 66
            },
            "icon": "🧪",
            "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
          }
        ],
        "bgImage": "assets/images/scenes/bg_lab.webp"
      },
      "loc_nebula": {
        "id": "loc_nebula",
        "title": "네블라 홀",
        "subtitle": "불 꺼진 네블라 홀.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795188613657",
            "title": "에밀리",
            "type": "character",
            "coords": {
              "x": 21,
              "y": 80
            },
            "icon": "images/elena_avatar.png",
            "monologue": "",
            "characterName": "에밀리",
            "characterRole": "네블라 홀에서 만난 선배.",
            "hideIfFlags": [
              "chose_forward_in_nebula"
            ],
            "dialogueTree": {
              "start": {
                "speaker": "에밀리",
                "text": "“너 뭐야. 여기서는 빛 마법 금지인 거 몰라?”\n“네? 입학식에서는….”\n“그건 입학식에서만 그런 거고. 보통은 다들 숨을 곳이 필요할 때 여기 와서 할 일을 한다고. 가만 보니 너, 신입생이구나?”\n“네.”\n“이름이 뭐야? 난 에밀리야.”\n“레이든 부르크입니다.”\n“그래, 레이든. 이제 그 빛 좀 꺼줄래? 다들 여기를 쳐다보잖아.”\n“아, 네…! 그런데 불을 끄면 하나도 안 보이는데요.”\n“에휴, 그러니까. 안 보여서 다들 숨어 있는 거라고.”\n“왜 숨나요?”\n“그건 과제를 못해서… 아니, 아니다. 자, 이거 얼른 받아서 마셔. 시선 끌리니까.”\n\n[아이템: 반딧물 포션 | 먹으면 어두운 곳도 잘 볼 수 있다. | 🧪]\n\n[아이템사용: 반딧물 포션 | 반딧물 포션을(를) 사용하여 상호작용했습니다. | 🧪]\n\"신입생이니까 특별히 줄게. 원래는 비싸게 파는 건데….”\n\"우와, 빛을 꺼도 앞이 보이네요? 감사합니다!”\n“그래, 이제 빨리 가 봐. 이목이 끌려서 곤란하다고.”\n“어, 저기, 물어볼 게….”",
                "options": [
                  {
                    "text": "잠깐만요!",
                    "nextNode": "q_1795259236049",
                    "condition": {
                      "stat": {
                        "social": 4
                      }
                    }
                  }
                ]
              },
              "q_1795259236049": {
                "speaker": "에밀리",
                "text": "\"뭐야, 바빠 죽겠는데.\"\n\"그러지 말고, 이 퀴즈 한 번만 봐주시면 안될까요?\"\n\"아, 허비스 교수님이 낸 퀴즈야? 입학식 첫 날의 악몽이 떠오르네.... 정답을 못 맞추면....\"\n\"못 맞추면?\"\n\"그건 말해줄 수 없지만 힌트는 줄게. 독초는 아니고, 반짝이는 식물일 거야. 교수님은 발광 식물을 제일 좋아하시거든.\"\n\n[단서: 독초 X | 약초 퀴즈 | 독성이 없는 식물이어야 한다.]\n[단서: 반짝임 | 약초 퀴즈 | 반짝여야 한다.]\n\n\"이제 됐지? 너무 간절해 보여서 특별히 알려주는 거야.\"\n\"감사합니다!\"\n\"그래, 나는 이만 가볼게.\"",
                "options": []
              }
            },
            "memoId": "char_elena",
            "characterId": "char_elena",
            "image": "images/elena.png",
            "hideAfterDialogue": true
          },
          {
            "id": "hotspot_1795194907673",
            "title": "바닥에 떨어진 쪽지",
            "type": "inspect",
            "coords": {
              "x": 68,
              "y": 87
            },
            "icon": "📜",
            "monologue": "아름다움이나 허기를 위해서 존재하지 않는다니.\n아름다움...식물...꽃?\n꽃이 아니라는 거 아닐까?\n\n[스탯: 관찰력 +1 | 스스로 생각해냈습니다.]\n\n[단서: 꽃 X | 약초 퀴즈 | 꽃이 아니다.]\n",
            "inspectText": "여긴 지옥이야. 얼른 도망쳐! 신입생에게. \n*추신. 약초학 퀴즈 받았지? 퀴즈 문장에 정답이 다 들어 있을 거야.*\n나는 메모해 둔 퀴즈를 다시 읽었다.\n"
          }
        ]
      },
      "loc_main_classroom": {
        "id": "loc_main_classroom",
        "title": "약초학 강의실",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "garden",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "coords": {
              "x": 75,
              "y": 45
            },
            "icon": "📌",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "monologue": "",
            "notes": [
              {
                "id": "notice_01_welcome",
                "title": "《전체 공지》 신입생 여러분을 환영합니다!",
                "coords": {
                  "x": 13,
                  "y": 29,
                  "left": 13,
                  "top": 29,
                  "width": 33
                },
                "noteImage": "assets/board/01_notice_welcome.webp",
                "detailImage": "assets/board/01_notice_welcome.webp",
                "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
                "memoId": ""
              },
              {
                "id": "notice_02_club_relic",
                "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
                "coords": {
                  "x": 52,
                  "y": 5.5,
                  "left": 52,
                  "top": 5.5,
                  "width": 35
                },
                "noteImage": "assets/board/02_club_relic_research.webp",
                "detailImage": "assets/board/02_club_relic_research.webp",
                "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
                "memoId": ""
              },
              {
                "id": "notice_04_no_pranks",
                "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
                "coords": {
                  "x": 13,
                  "y": 10,
                  "left": 13,
                  "top": 10,
                  "width": 34
                },
                "noteImage": "assets/board/04_warning_no_pranks.webp",
                "detailImage": "assets/board/04_warning_no_pranks.webp",
                "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
                "memoId": ""
              },
              {
                "id": "notice_08_academic_warning",
                "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
                "coords": {
                  "x": 61,
                  "y": 54,
                  "left": 61,
                  "top": 54,
                  "width": 26
                },
                "noteImage": "assets/board/08_academic_warning.webp",
                "detailImage": "assets/board/08_academic_warning.webp",
                "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
                "memoId": ""
              },
              {
                "id": "notice_10_novaris_newsletter",
                "title": "《노바리스 소식지》 아카데미 소식지",
                "coords": {
                  "x": 58,
                  "y": 75,
                  "left": 58,
                  "top": 75,
                  "width": 30
                },
                "noteImage": "assets/board/10_novaris_newsletter.webp",
                "detailImage": "assets/board/10_novaris_newsletter.webp",
                "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 제 666회 입학식 개최: 입학을 환영합니다!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"규칙적인 생활과 끊임없는 연습이 비결입니다. \"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
                "memoId": ""
              },
              {
                "id": "notice_1795834736307",
                "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
                "coords": {
                  "x": 13,
                  "y": 59,
                  "left": 13,
                  "top": 59,
                  "width": 28
                },
                "noteImage": "assets/board/06_anonymous_mirror.webp",
                "detailImage": "",
                "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
                "memoId": ""
              }
            ]
          }
        ]
      },
      "loc_main_stairs": {
        "id": "loc_main_stairs",
        "title": "중앙 계단",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_annex_hallway": {
        "id": "loc_annex_hallway",
        "title": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_private_lab_door",
            "title": "개인 실험실 문",
            "type": "interactive",
            "coords": {
              "x": 54,
              "y": 58
            },
            "icon": "🚪",
            "requiresItem": "item_private_lab_key",
            "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
            "unlockFlag": "unlock_private_lab",
            "unlockLocationId": "loc_private_lab",
            "enterLocationId": "loc_private_lab",
            "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
            "toast": "개인 실험실이 해금되었습니다!"
          }
        ]
      },
      "loc_private_lab": {
        "id": "loc_private_lab",
        "title": "개인 실험실",
        "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
        "layout": "lab",
        "hotspots": []
      },
      "loc_nebula_hall_ep2": {
        "id": "loc_nebula_hall_ep2",
        "title": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 52,
              "y": 62
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      }
    },
    "characters": [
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
    ]
  },
  "ep3": {
    "mapTiles": [
      {
        "key": "dormitory",
        "name": "기숙사",
        "q": -1,
        "r": 0,
        "building": "dormitory",
        "description": "아카데미 구성원들이 생활하는 기숙사입니다.",
        "locationId": "loc_dormitory",
        "alwaysVisible": true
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
        "locationId": "loc_annex"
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
    ],
    "mapLocations": [
      {
        "id": "loc_dormitory",
        "name": "기숙사",
        "subtitle": "아카데미 학생 기숙사",
        "icon": "🛏️",
        "coords": {
          "x": 30,
          "y": 45
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 학생들이 생활하는 기숙사 건물입니다.",
        "travelMode": "investigation",
        "subLocations": [
          "loc_dormitory_hallway",
          "loc_dormitory_204"
        ]
      },
      {
        "id": "loc_dormitory_hallway",
        "parentLocationId": "loc_dormitory",
        "name": "기숙사 복도",
        "subtitle": "학생들의 방이 이어지는 기숙사 복도",
        "icon": "🚪",
        "building": "dormitory",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 35,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "기숙사 방들이 나란히 이어진 복도입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_dormitory_204",
        "parentLocationId": "loc_dormitory",
        "name": "204호",
        "subtitle": "레이든과 칼릭스의 기숙사 방",
        "icon": "🛏️",
        "building": "dormitory",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 32,
          "y": 42
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "travelMode": "investigation",
        "description": "레이든과 칼릭스가 함께 배정받은 기숙사 204호입니다."
      },
      {
        "id": "loc_library",
        "name": "도서관",
        "subtitle": "아카데미 중앙부에 자리한 오래된 서고",
        "icon": "📚",
        "coords": {
          "x": 42,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "수만 권의 고서와 마법 봉인 구역이 자리 잡은 웅장한 도서관. ",
        "travelMode": "investigation",
        "destinationType": "investigation"
      },
      {
        "id": "loc_clocktower",
        "name": "시계탑 테라스",
        "subtitle": "아카데미 최고층 첨탑",
        "icon": "🕰️",
        "coords": {
          "x": 74,
          "y": 28
        },
        "unlocked": false,
        "requiredFlag": "elena_clue_clocktower",
        "unlockHint": "엘레나에게 침입자의 행방을 물어보면 이동할 수 있습니다.",
        "hasInvestigation": false,
        "description": "12시 정각에 멈춰선 아카데미의 대시계탑. 짙은 안개 속에서 수상한 불빛이 목격되었습니다."
      },
      {
        "id": "loc_garden",
        "name": "정원",
        "subtitle": "서쪽 온실 외곽",
        "icon": "🌿",
        "coords": {
          "x": 20,
          "y": 36
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "특유의 붉은 점토와 희귀 약초들이 자라는 정원입니다.",
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_lab",
        "name": "연구관",
        "subtitle": "약초학 연구실",
        "icon": "🧪",
        "coords": {
          "x": 26,
          "y": 80
        },
        "unlocked": true,
        "hasInvestigation": false,
        "description": "아카데미의 연구와 강의가 이루어지는 연구관입니다.",
        "destinationType": "story",
        "travelMode": "story",
        "targetStoryNode": "ep2_lab_entrance"
      },
      {
        "id": "loc_nebula",
        "name": "네블라 홀",
        "subtitle": "별의 운행을 관측하던 돔형 강당",
        "icon": "🔭",
        "coords": {
          "x": 88,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 외곽에 자리한 돔형 강당. 제국의 첫 마법사가 지었다고 한다. 천장에는 빛 마법에 반응하는 조명이 달려 있다.",
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main",
        "name": "본관",
        "subtitle": "아카데미 중앙 본관",
        "icon": "🏛️",
        "coords": {
          "x": 50,
          "y": 55
        },
        "unlocked": true,
        "hasInvestigation": true,
        "description": "아카데미 중앙 본관. 강의실, 중앙 복도, 교수 연구실 등 주요 세부 구역으로 연결됩니다.",
        "subLocations": [
          "loc_main_classroom",
          "loc_main_hallway",
          "loc_main_stairs"
        ],
        "destinationType": "investigation",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_classroom",
        "parentLocationId": "loc_main",
        "name": "약초학 강의실",
        "subtitle": "1층 동편 실습 강의실",
        "icon": "🌿",
        "building": "garden",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 48,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "다양한 약초 표본과 포션 조제대가 놓인 1층 강의실입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_hallway",
        "parentLocationId": "loc_main",
        "name": "본관 복도",
        "subtitle": "본관 1층 메인 홀",
        "icon": "🏛️",
        "building": "main",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 50,
          "y": 58
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "아카데미 수석 학생들의 초상화와 안내 게시판이 자리한 복도입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_main_stairs",
        "parentLocationId": "loc_main",
        "name": "중앙 계단",
        "subtitle": "본관 1층과 2층을 잇는 중앙 석조 계단",
        "icon": "🪜",
        "building": "tower",
        "q": -1,
        "r": 0,
        "coords": {
          "x": 52,
          "y": 50
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "본관 상층부로 이어지는 고풍스러운 나선형 중앙 계단입니다.",
        "travelMode": "investigation"
      },
      {
        "id": "loc_custom_1795174793503",
        "name": "새 장소",
        "subtitle": "새로운 조사 장소",
        "icon": "📍",
        "coords": {
          "x": 50,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "description": "장소 설명을 입력하세요."
      },
      {
        "id": "loc_annex",
        "name": "별관",
        "subtitle": "아카데미 외곽의 별관 건물",
        "icon": "🏛️",
        "building": "annex",
        "coords": {
          "x": 65,
          "y": 50
        },
        "unlocked": false,
        "hasInvestigation": false,
        "destinationType": "story",
        "description": "조용한 복도와 개인 실험실이 자리한 별관입니다.",
        "travelMode": "story",
        "targetStoryNode": "ep2_annex_hallway"
      },
      {
        "id": "loc_annex_hallway",
        "parentLocationId": "loc_annex",
        "name": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 복도",
        "icon": "🚪",
        "building": "annex",
        "q": 0,
        "r": 1,
        "coords": {
          "x": 66,
          "y": 54
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "먼지가 내려앉은 별관 복도입니다. 안쪽에 개인 실험실 문이 보입니다."
      },
      {
        "id": "loc_private_lab",
        "parentLocationId": "loc_annex",
        "name": "개인 실험실",
        "subtitle": "약초를 조합할 수 있는 개인 실험실",
        "icon": "⚗️",
        "building": "lab",
        "q": 1,
        "r": -1,
        "coords": {
          "x": 70,
          "y": 48
        },
        "unlocked": false,
        "requiresFlag": "unlock_private_lab",
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "약초 조합용 육각 연금술 보드가 놓인 아담한 개인 실험실입니다."
      },
      {
        "id": "loc_nebula_hall",
        "name": "네블라 홀",
        "subtitle": "아카데미 외곽에 자리한 돔형 강당",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": false,
        "destinationType": "story",
        "targetStoryNode": "ep1_nebula_entrance",
        "description": "어두운 밤하늘이 비치는 거대한 돔형 강당입니다."
      },
      {
        "id": "loc_nebula_hall_ep2",
        "name": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부",
        "icon": "🔭",
        "building": "dome",
        "coords": {
          "x": 82,
          "y": 52
        },
        "unlocked": true,
        "hasInvestigation": true,
        "destinationType": "investigation",
        "description": "반딧물 포션의 빛으로 밝혀진 네블라 홀 내부입니다."
      }
    ],
    "investigationScenes": {
      "loc_main": {
        "id": "loc_main",
        "title": "본관 정문",
        "subtitle": "아카데미 중앙 본관으로 이어지는 웅장한 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_main_gate.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": []
      },
      "loc_library": {
        "id": "loc_library",
        "title": "도서관",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_1795874919626",
            "title": "허름한 노트.",
            "type": "book",
            "coords": {
              "x": 35,
              "y": 42
            },
            "icon": "📖",
            "monologue": "책 틈에 이상한 노트가 끼여 있네.",
            "pages": [
              {
                "indexTitle": "투명짱드래곤!",
                "pageTitle": "투명짱드래곤, 만드라고라를 만나다.",
                "content": "\"크와와와왕.\"\n투명해서 짱짱 센 드래곤이 울부짖었다.\n\"그롸롸롸롸.\"\n세상에서 제일 잘생긴 만드라고라가 비웃었다.\n\"너는 투명해서 얼굴도 없구나. 그러니 잘생긴 나의 얼굴을 부러워하며 울부짖어라. 그롸롸롸롸!\"\n\"내가 진실을 알려주지. 만드라고라는, 잘생겨봤자...만드라고라일 뿐이다!\"\n투명짱드래곤이 답했다. 만드라고라가 깜짝 놀라며 대답했다.\n\"뭐라고라?\"\n\n\n-대작가 라즈베리: 도서관에 연재할 테니 다음 화도 기대해줘!"
              }
            ]
          }
        ],
        "bgImage": "assets/images/scenes/bg_library.webp"
      },
      "loc_garden": {
        "id": "loc_garden",
        "title": "정원",
        "subtitle": "싱그러운 정원.",
        "layout": "garden",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [],
        "bgImage": "assets/images/scenes/bg_garden.webp"
      },
      "loc_lab": {
        "id": "loc_lab",
        "title": "지하 연금술 연구실",
        "subtitle": "실험대와 연구 기록을 살펴보세요.",
        "layout": "laboratory",
        "exitStoryNode": "story_1795192473432",
        "hotspots": [
          {
            "id": "hotspot_lab_notes",
            "title": "실험대 위의 연구 기록",
            "type": "inspect",
            "coords": {
              "x": 74,
              "y": 78
            },
            "icon": "📜",
            "flag": "inspected_lab_notes",
            "toast": "연구 기록에서 의식의 흔적을 찾았습니다.",
            "inspectText": "뱀비늘풀 – 주의! 용비늘풀과 헷갈리지 말 것. 충분히 독성 휘발시켜 사용할 것.\n\n[기록: 뱀비늘풀 | clue_herb_quiz_keyword_6_rec_1 | 독성이 있다.]\n",
            "monologue": "풀 끝부분을 특히 조심하라고도 적혀 있었다. 겉보기에 위험해 보이진 않는데. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 습득했다.]\n"
          },
          {
            "id": "hotspot_1795198892580",
            "title": "보라색 병",
            "type": "inspect",
            "coords": {
              "x": 32,
              "y": 55
            },
            "icon": "🧫",
            "monologue": "수면제로 쓰이는 건가?\n\n[스탯: 지식+1 | 새로운 정보를 얻었습니다.]\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **꽃가루에 수면 유도 성분. (학생 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_5_rec_3"
          },
          {
            "id": "hotspot_1795198929934",
            "title": "초록색 병",
            "type": "inspect",
            "coords": {
              "x": 65,
              "y": 66
            },
            "icon": "🧪",
            "monologue": "살벌하네. 알아서 다행이다.\n\n[스탯: 지식 +1 | 새로운 정보를 얻었습니다.]\n\n",
            "inspectText": "라벨에 이렇게 적혀 있다.\n\n[가운데: **용량에 따라 1~24시간 이내의 기억 말소. (학생 절대 취급 금지)**]\n\n",
            "grantsRecordId": "clue_herb_quiz_keyword_8_rec_1"
          }
        ],
        "bgImage": "assets/images/scenes/bg_lab.webp"
      },
      "loc_nebula": {
        "id": "loc_nebula",
        "title": "네블라 홀",
        "subtitle": "불 꺼진 네블라 홀.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 52,
              "y": 62
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      },
      "loc_main_classroom": {
        "id": "loc_main_classroom",
        "title": "약초학 강의실",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "garden",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_lyla",
            "title": "라일라",
            "type": "character",
            "coords": {
              "x": 46,
              "y": 65
            },
            "icon": "🌿",
            "characterName": "라일라",
            "characterRole": "약초학 연구생",
            "characterId": "char_lyla",
            "memoId": "char_lyla",
            "monologue": "",
            "repeatStartNode": "rematch",
            "repeatIfCardTab": true,
            "dialogueTree": {
              "start": {
                "speaker": "라일라",
                "text": "“안녕, 나는 라일라야. 약초 전문가지. 네가 제일 먼저 썼지? 용비늘풀.”\n“맞아. 나는 레이든…”\n“이름은 알고 있어, 입학식에서 엄청나게 빛나더라.”\n“아, 그건…”\n“아무튼, 너한테서 약초 냄새가 나. 열심히 찾았나 보네?”\n“어. 그런데 너는 약초 전문가라고…?”\n“맞아. 사실 처음부터 정답 알고 있었어.”\n“그런데 왜 정답을 안 썼어?”\n“너무 시시했거든. 사실 오답을 쓰면 나오는 덩굴이 더 재미있었어.”\n“뭐?”\n“일부러 계속 오답을 썼는데. 네가 정답을 쓰니까 더는 안 나오더라. 그 덩굴, 멋있었는데…”\n“…!”\n“아무튼, 네가 약초를 까먹지 않게 도와줄게. 나랑 게임 안 할래?”",
                "options": [
                  {
                    "text": "좋아, 약초 카드 대결을 해보자!",
                    "nextNode": "win",
                    "memoryGameId": "herb_match_vs_npc",
                    "unlockCardTab": true,
                    "onWinNode": "win",
                    "onLoseNode": "lose"
                  },
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit",
                    "unlockCardTab": true
                  }
                ]
              },
              "rematch": {
                "speaker": "라일라",
                "text": "“또 왔네! 한 판 더할래?”",
                "options": [
                  {
                    "text": "좋아, 한 판 더 하자!",
                    "nextNode": "win",
                    "memoryGameId": "herb_match_vs_npc",
                    "onWinNode": "win",
                    "onLoseNode": "lose"
                  },
                  {
                    "text": "다음에 할게.",
                    "nextNode": "exit"
                  }
                ]
              },
              "win": {
                "speaker": "라일라",
                "unlockCardTab": true,
                "text": "“방금 가지고 논 카드는 네 주머니에 넣어놨어. 언제든지 꺼내서 놀아 봐. 같이 하고 싶으면 약초학 강의실로 와.”",
                "options": [
                  {
                    "text": "고마워, 잘 쓸게!",
                    "nextNode": "exit"
                  }
                ]
              },
              "lose": {
                "speaker": "라일라",
                "unlockCardTab": true,
                "text": "“방금 가지고 논 카드는 네 주머니에 넣어놨어. 언제든지 꺼내서 놀아 봐. 같이 하고 싶으면 약초학 강의실로 와.”",
                "options": [
                  {
                    "text": "고마워, 다음에 또 하자!",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          },
          {
            "id": "hotspot_spedowag",
            "title": "스페도와그",
            "type": "character",
            "coords": {
              "x": 68,
              "y": 65
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "스페도와그",
            "characterRole": "아카데미 학생",
            "characterId": "char_spedowag",
            "memoId": "char_spedowag",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "스페도와그",
                "text": "“본관 복도에 학교 게시판이 있던데, 봤어?”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_main_hallway": {
        "id": "loc_main_hallway",
        "title": "본관 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": [
          {
            "id": "hotspot_main_hallway_notice",
            "title": "아카데미 중앙 게시판",
            "type": "board",
            "coords": {
              "x": 75,
              "y": 45
            },
            "icon": "📌",
            "boardSubtitle": "부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.",
            "boardBgImage": "assets/board/00_board_bg.jpg",
            "monologue": "",
            "notes": [
              {
                "id": "notice_01_welcome",
                "title": "《전체 공지》 신입생 여러분을 환영합니다!",
                "coords": {
                  "x": 13,
                  "y": 28,
                  "left": 13,
                  "top": 28,
                  "width": 29
                },
                "noteImage": "assets/board/01_notice_welcome.webp",
                "detailImage": "assets/board/01_notice_welcome.webp",
                "text": "[노바리스 아카데미 학사 행정처]\n\n노바리스 아카데미에 입학하신 모든 신입생 여러분을 진심으로 환영합니다!\n",
                "memoId": ""
              },
              {
                "id": "notice_02_club_relic",
                "title": "《동아리 홍보》 고대 유물 연구회 신입 부원 모집",
                "coords": {
                  "x": 52,
                  "y": 5.5,
                  "left": 52,
                  "top": 5.5,
                  "width": 35
                },
                "noteImage": "assets/board/02_club_relic_research.webp",
                "detailImage": "assets/board/02_club_relic_research.webp",
                "text": "[중앙 동아리 '고대 유물 연구회' 신입 부원 대모집]\n\n오래된 유물과 정체불명의 마도구에 관심이 있는 학생을 모집합니다. 작동 여부는 보장하지 않습니다.\n\n관심 있는 분은 아래 부엉이 주소를 떼어가세요.",
                "memoId": ""
              },
              {
                "id": "notice_04_no_pranks",
                "title": "《주의》 기숙사 복도에서 마법을 이용한 장난 금지",
                "coords": {
                  "x": 13,
                  "y": 10,
                  "left": 13,
                  "top": 10,
                  "width": 34
                },
                "noteImage": "assets/board/04_warning_no_pranks.webp",
                "detailImage": "assets/board/04_warning_no_pranks.webp",
                "text": "[기숙사 공지]\n\n최근 기숙사 복도에서 학생들의 신발이 개구리로 변하는 사건이 발생했습니다. \n마법을 이용한 장난 행위를 엄격히 금지합니다.",
                "memoId": ""
              },
              {
                "id": "notice_08_academic_warning",
                "title": "《학사 경고》 지난 학기 학사 경고 대상자 통보",
                "coords": {
                  "x": 61,
                  "y": 54,
                  "left": 61,
                  "top": 54,
                  "width": 26
                },
                "noteImage": "assets/board/08_academic_warning.webp",
                "detailImage": "assets/board/08_academic_warning.webp",
                "text": "발신: 학사관리처\n대상: 지난 학기 학사 경고 기준에 해당하는 재학생\n \n이번 학기 성적 평가 결과, 학사 경고 기준에 해당하는 학생들에게 개별 통보를 진행합니다. 다음 중 하나 이상의 항목에 해당하는 학생은 학사 경고 대상자로 분류됩니다.\n \n- 전체 평점이 다음 학기 진학 기준에 미달한 경우\n- 필수 마법학 과목에서 낙제한 경우\n- 실습 수업의 무단 결석 횟수가 기준을 초과한 경우\n- 마력 제어 실습 평가에서 반복적으로 불합격한 경우\n \n학사 경고를 받은 학생은 다음 학기 수강 신청 시 학사관리처의 별도 승인을 받아야 합니다. 또한 학업 상담 및 지정 보충 수업에 반드시 참여해야 합니다.\n \n※ 유의 사항\n학사 경고가 누적될 경우 일정 기간 수강 학점이 제한될 수 있습니다.\n3회 누적 시 학칙에 따라 제적 심의 대상이 됩니다.\n실습 과목의 성적 미달로 경고를 받은 학생은 별도의 교육을 이수해야 합니다.\n \n학사 관리처는 학생 여러분의 성실한 학업 이수를 바랍니다.\n \n이상.\n",
                "memoId": ""
              },
              {
                "id": "notice_10_novaris_newsletter",
                "title": "《노바리스 소식지》 아카데미 소식지",
                "coords": {
                  "x": 58,
                  "y": 75,
                  "left": 58,
                  "top": 75,
                  "width": 30
                },
                "noteImage": "assets/board/10_novaris_newsletter.webp",
                "detailImage": "assets/board/10_novaris_newsletter.webp",
                "text": "[노바리스 아카데미 소식지]\n\n■ 최근의 주요 소식\n- 허비스 교수님의 약초학 퀴즈: 올해의 정답은 용비늘풀이었다. 맞춘 학생은 추천 입학생 레이든 부르크로 밝혀져. 그는 누구인가? 곧 취재 예정!\n\n■ 아카데미 인터뷰: 수석 입학생 칼릭스 모티머 군\n\"...지금 좀 심란하니 비켜주시죠.\"\n\n■ 편집부의 말\n학생 여러분의 다양한 투고와 소식을 기다립니다. 본관 2층 학생 신문부실로 원고를 보내주세요!\n게재 주기는 편집부 마음대로!",
                "memoId": ""
              },
              {
                "id": "notice_1795834736307",
                "title": "《익명 제보》 남자 화장실 거울에 관한 이야기",
                "coords": {
                  "x": 13,
                  "y": 59,
                  "left": 13,
                  "top": 59,
                  "width": 28
                },
                "noteImage": "assets/board/06_anonymous_mirror.webp",
                "detailImage": "",
                "text": "새벽 4시 정각, 기숙사 8층 남자 화장실 거울을 6번 두드리면 거울 속의 자신이 먼저 웃는다는 이야기를 들었습니다. 혹시 확인해 보신 분 있나요?",
                "memoId": ""
              },
              {
                "id": "notice_1795835070099",
                "title": "<허위사실 유포에 대한 건>",
                "coords": {
                  "x": 18.8,
                  "y": 69.2,
                  "left": 18.8,
                  "top": 69.2,
                  "width": 16
                },
                "noteImage": "assets/board/07_warning_rumor.webp",
                "detailImage": "",
                "text": "기숙사 8층은 없습니다. 다들 공부하느라 지쳤나 봐요. ^^\n\np.s. 이 쪽지 붙인 사람은 기숙사 사감실로 와라.",
                "memoId": ""
              },
              {
                "id": "notice_1795835176457",
                "title": "《새 공고》 제목을 입력하세요",
                "coords": {
                  "x": 59,
                  "y": 38,
                  "left": 59,
                  "top": 38,
                  "width": 17
                },
                "noteImage": "assets/board/09_sell_magic_books.webp",
                "detailImage": "",
                "text": "- 판매 물품: 『기초 마법학 개론』 외 4권\n- 가격: 12실 (일괄 구매 시)\n1학년 때 사용한 교재 정리하려 합니다.\n필기, 밑줄 조금씩 있지만 내용 확인에는 지장 X\n거래 희망자는 네블라 홀 가장 으슥한 구석으로 와 주시길.",
                "memoId": ""
              }
            ]
          }
        ]
      },
      "loc_main_stairs": {
        "id": "loc_main_stairs",
        "title": "중앙 계단",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "story_1795161633215",
        "hotspots": []
      },
      "loc_dormitory": {
        "id": "loc_dormitory",
        "title": "기숙사 정문",
        "subtitle": "아카데미 학생들이 머무는 기숙사 정문입니다.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_dorm_entrance.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": []
      },
      "loc_dormitory_hallway": {
        "id": "loc_dormitory_hallway",
        "title": "기숙사 복도",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_ep2_warden",
            "title": "사감",
            "type": "character",
            "coords": {
              "x": 48,
              "y": 66
            },
            "icon": "🧐",
            "characterName": "사감",
            "characterRole": "기숙사 사감",
            "characterId": "char_warden",
            "memoId": "char_warden",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "사감",
                "text": "“기숙사 8층은 없다니까 그러네!”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_dormitory_204": {
        "id": "loc_dormitory_204",
        "title": "204호",
        "subtitle": "조사 지점을 눌러 단서를 찾거나 인물과 대화해 보세요.",
        "layout": "library",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_ep2_calyx",
            "title": "칼릭스",
            "type": "character",
            "coords": {
              "x": 32,
              "y": 65
            },
            "icon": "🙎🏼‍♂️",
            "characterName": "칼릭스",
            "characterRole": "수석 입학생 · 룸메이트",
            "characterId": "char_칼릭스",
            "memoId": "char_칼릭스",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "칼릭스",
                "effects": {
                  "setFlag": "talked_calyx_204"
                },
                "text": "“하…”\n“무슨 일이야? 기숙사에 저 상자는 다 뭐고?”\n“방을 쓰던 선배가…”\n“…?”\n“아직도 짐을 안 뺀 모양이더군.”\n“그게 가능해?”\n“이 학교에서는 가능한 모양이다. 다들 제멋대로 구니까. 자기 말로는 짐에 갇혀서 나갈 수 없다는데…”\n“교수님을 불러올까?”\n“아니, 됐다. 교수님이 알게 되면 퇴학이라고 사정을 하더군.”\n“(의외로 너그럽네.)”\n“아무튼, 너는 어떻게 할 거지?”\n“나도 좀 쉬고 싶은데… 우선 선배가 어쩌고 있나 한 번 볼게.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          },
          {
            "id": "hotspot_ep2_closed_box",
            "title": "가득찬 짐상자",
            "type": "inspect",
            "requiresFlags": [
              "talked_calyx_204"
            ],
            "coords": {
              "x": 68,
              "y": 74
            },
            "icon": "📦",
            "characterName": "선배",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "“여기야, 여기! 짐상자에 막혀서 못 나가겠어!”\n가득 쌓인 짐상자 너머에서 선배의 다급한 목소리가 들려온다.\n상자들을 이리저리 밀어 정리해야 선배가 빠져나올 수 있을 것 같다.",
                "options": [
                  {
                    "text": "상자를 정리하여 선배를 빼내자.",
                    "puzzleId": "puzzle_sample_1",
                    "onSuccessNode": "opened",
                    "onSkipNode": "skipped"
                  },
                  {
                    "text": "잠시 물러선다.",
                    "nextNode": "exit"
                  }
                ]
              },
              "opened": {
                "speaker": "선배",
                "text": "드르륵! 짐상자들이 말끔히 정리되며 통로가 열렸다.\n“휴, 살았다! 덕분에 빠져나왔어, 후배님!”\n선배: “민폐끼쳐서 미안! 금방 치워 놓을 테니까 조금만 기다려 줘.”\n쥴리아: “저기 레이든!”",
                "options": [],
                "goToEpisode": "ep3",
                "episodeTransition": "footsteps"
              },
              "skipped": {
                "speaker": "선배",
                "text": "“으악, 아직 안 열렸어! 조금만 더 힘내서 풀어줘!”",
                "options": [
                  {
                    "text": "다시 시도해본다.",
                    "puzzleId": "puzzle_sample_1",
                    "onSuccessNode": "opened",
                    "onSkipNode": "skipped"
                  },
                  {
                    "text": "나중에 다시 와서 연다.",
                    "nextNode": "exit"
                  }
                ]
              }
            }
          }
        ]
      },
      "loc_annex_hallway": {
        "id": "loc_annex_hallway",
        "title": "별관 복도",
        "subtitle": "개인 실험실로 이어지는 조용한 별관 복도입니다.",
        "layout": "library",
        "hotspots": [
          {
            "id": "hotspot_private_lab_door",
            "title": "개인 실험실 문",
            "type": "interactive",
            "coords": {
              "x": 54,
              "y": 58
            },
            "icon": "🚪",
            "requiresItem": "item_private_lab_key",
            "lockedText": "굳게 잠겨 있다. [개인 실험실 열쇠]가 필요해 보인다.",
            "unlockFlag": "unlock_private_lab",
            "unlockLocationId": "loc_private_lab",
            "enterLocationId": "loc_private_lab",
            "inspectText": "철컥! 개인 실험실 열쇠로 문을 열었다. 안쪽에는 약초 조합용 연금술 보드가 놓여 있다.",
            "toast": "개인 실험실이 해금되었습니다!"
          }
        ]
      },
      "loc_private_lab": {
        "id": "loc_private_lab",
        "title": "개인 실험실",
        "subtitle": "육각 연금술 보드에서 약초를 조합해 포션을 만들어 보세요.",
        "layout": "lab",
        "hotspots": []
      },
      "loc_nebula_hall_ep2": {
        "id": "loc_nebula_hall_ep2",
        "title": "네블라 홀 조사 장면",
        "subtitle": "어둠이 내려앉은 모노크롬 돔 내부.",
        "layout": "library",
        "bgImage": "assets/images/scenes/bg_nebula.webp",
        "exitStoryNode": "ep2_hub",
        "hotspots": [
          {
            "id": "hotspot_nebula_senior",
            "title": "선배",
            "type": "character",
            "coords": {
              "x": 41,
              "y": 86
            },
            "icon": "🧑🏼‍🎓",
            "characterName": "선배",
            "characterRole": "아카데미 선배",
            "characterId": "char_nebula_senior",
            "memoId": "char_nebula_senior",
            "monologue": "",
            "dialogueTree": {
              "start": {
                "speaker": "선배",
                "text": "선배: “교과서 사러 왔어?”\n선배: “뭐야, 너 돈이 한 푼도 없잖아. 돌아가.”",
                "options": [
                  {
                    "text": "대화를 마친다.",
                    "nextNode": "exit"
                  }
                ]
              }
            },
            "assetKey": "unknown"
          }
        ]
      }
    },
    "characters": [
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
        "icon": "assets/images/portraits/portrait_unknown.png",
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
        "icon": "assets/images/portraits/portrait_unknown.png",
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
        "icon": "assets/images/portraits/portrait_unknown.png",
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
        "icon": "assets/images/portraits/portrait_unknown.png",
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
    ]
  }
};
