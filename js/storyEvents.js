/**
 * 본문 속 특별 연출 두 가지
 *  1) 오파츠 상점: [오파츠상점: 버튼글] … [/오파츠상점]
 *     - 본문에 버튼이 나오고, 누르면 포털이 열리며 흐려진 식당 화면 위 비눗방울 장막 안에서
 *       블록 안의 줄들을 한 줄씩(탭) 보여 준다.
 *     - [상품: 이름 | 설명 | 아이콘]  → 상태창 카드로 하나씩 놓인다.
 *     - [오파츠고르기: 이름 | 설명 | 아이콘 | 에너지 | 아이템id] → 카드 중 이것을 골라 구매해야 다음으로 넘어간다.
 *     - 끝나면 하얀 섬광 "팟―"과 함께 본문으로 돌아온다.
 *  2) 추격: [추격: 버튼글] … [/추격]
 *     - [장면: 이미지 | 장소 설명]  여러 장을 탭할 때마다 다가가듯 넘긴다. (발자국 소리)
 *     - 마지막 장면에 | 단서: codexId 를 붙이면 "살펴본다" 버튼으로 단서를 얻는다.
 */

const STORY_IMG = 'assets/images/story/';

function resolveImg(src) {
  if (!src) return '';
  return src.includes('/') ? src : `${STORY_IMG}chase/${src}`;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ───────────── 1) 오파츠 상점 ───────────── */
export function openShopSequence({ lines = [], callText = '「인벤타리움!」', onBuy, onDone, playAudio } = {}) {
  document.querySelector('.oparts-shop')?.remove();
  const root = document.createElement('div');
  root.className = 'oparts-shop';
  root.innerHTML = `
    <div class="os-blur"></div>
    <div class="os-portal"><img class="os-swirl" src="assets/images/story/portal_swirl.png" alt="" draggable="false"><div class="os-call">${esc(callText)}</div></div>
    <div class="os-bubble"></div>
    <img class="os-possum" src="assets/images/home/home_possum.png" alt="">
    <div class="os-cards"></div>
    <div class="os-panel"><div class="os-line"></div><div class="os-next">탭해서 계속 ▸</div></div>
    <div class="os-flash"></div>`;
  document.body.appendChild(root);

  const lineEl = root.querySelector('.os-line');
  const cardsEl = root.querySelector('.os-cards');
  const panel = root.querySelector('.os-panel');
  let i = 0;
  let waitingPick = false;
  let busy = true;

  const addCard = ({ name, desc, icon, buy }) => {
    const c = document.createElement('button');
    c.type = 'button';
    c.className = `os-card${buy ? ' is-buy' : ''}`;
    c.innerHTML = `<span class="os-card-icon">${esc(icon || '📦')}</span><span class="os-card-text"><b>${esc(name)}</b><small>${esc(desc)}</small></span>`;
    cardsEl.appendChild(c);
    requestAnimationFrame(() => c.classList.add('is-in'));
    return c;
  };

  const showLine = (raw) => {
    const t = raw.trim();
    const status = t.match(/^\[(.+)\]$/);
    lineEl.className = 'os-line';
    if (status) {
      lineEl.classList.add('is-status');
      lineEl.textContent = status[1];
    } else if (/^[“"‘']/.test(t)) {
      lineEl.classList.add('is-speech');
      lineEl.textContent = t;
    } else {
      lineEl.textContent = t;
    }
    lineEl.classList.remove('is-in');
    void lineEl.offsetWidth;
    lineEl.classList.add('is-in');
  };

  const step = () => {
    if (busy || waitingPick) return;
    if (i >= lines.length) { finish(); return; }
    const raw = lines[i++];
    const t = raw.trim();
    const product = t.match(/^\[상품\s*:\s*(.+)\]$/);
    if (product) {
      const [name, desc, icon] = product[1].split('|').map((s) => s.trim());
      addCard({ name, desc, icon });
      showLine(`[${name}: ${desc}]`);
      return;
    }
    const pick = t.match(/^\[오파츠고르기\s*:\s*(.+)\]$/);
    if (pick) {
      const [name, desc, icon, cost, itemId] = pick[1].split('|').map((s) => s.trim());
      waitingPick = true;
      const buyCard = addCard({ name, desc, icon, buy: true });
      lineEl.className = 'os-line is-hint is-in';
      lineEl.textContent = '지금 필요한 오파츠를 골라 보자.';
      panel.classList.add('is-picking');
      let chosen = false;
      cardsEl.querySelectorAll('.os-card').forEach((c) => {
        c.onclick = (e) => {
          e.stopPropagation();
          if (c !== buyCard) {
            c.classList.remove('is-no'); void c.offsetWidth; c.classList.add('is-no');
            lineEl.textContent = '이걸로는 저 불을 끌 수 없을 것 같아.';
            return;
          }
          if (chosen) return;
          chosen = true;
          cardsEl.querySelectorAll('.os-card').forEach((x) => x.classList.toggle('is-dim', x !== c));
          c.classList.add('is-picked');
          lineEl.textContent = '이거라면 저 불을 끌 수 있어!';
          const buyBtn = document.createElement('button');
          buyBtn.type = 'button';
          buyBtn.className = 'os-buy';
          buyBtn.textContent = `에너지 ${cost || '?'}J로 구매`;
          cardsEl.appendChild(buyBtn);
          buyBtn.onclick = (ev) => {
            ev.stopPropagation();
            buyBtn.remove();
            playAudio?.('itemPickup');
            onBuy?.(itemId, Number(cost) || 0);
            waitingPick = false;
            panel.classList.remove('is-picking');
            cardsEl.classList.add('is-out');
            step();
          };
        };
      });
      return;
    }
    showLine(raw);
  };

  let finished = false;
  const finish = async () => {
    if (finished) return;
    finished = true;
    busy = true;
    root.classList.add('is-leaving');
    playAudio?.('click');
    await sleep(1500);
    root.classList.add('is-gone');
    onDone?.();
    await sleep(700);
    root.remove();
  };

  root.addEventListener('click', () => step());

  (async () => {
    playAudio?.('drawerOpen');
    root.classList.add('is-portal');
    await sleep(1700);
    root.classList.remove('is-portal');
    root.classList.add('is-shop');
    await sleep(500);
    busy = false;
    step();
  })();
}

/* ───────────── 2) 추격 ───────────── */
export function openChaseSequence({ title = '수상한 사람을 쫓아가자!', scenes = [], onClue, onDone, playAudio } = {}) {
  document.querySelector('.chase-view')?.remove();
  const root = document.createElement('div');
  root.className = 'chase-view';
  root.innerHTML = `
    <div class="cv-banner"><span>✦ ${esc(title)} ✦</span></div>
    <div class="cv-frame">
      <div class="cv-imgs"></div>
      <button type="button" class="cv-arrow" aria-label="다가가기"><span>▲</span></button>
    </div>
    <div class="cv-desc"><span class="cv-desc-badge">현장 설명</span><p class="cv-desc-text"></p><div class="cv-actions"></div></div>`;
  document.body.appendChild(root);
  const imgs = root.querySelector('.cv-imgs');
  const desc = root.querySelector('.cv-desc-text');
  const actions = root.querySelector('.cv-actions');
  const arrow = root.querySelector('.cv-arrow');
  let idx = -1;
  let moving = false;

  const show = (n) => {
    const s = scenes[n];
    const prev = imgs.querySelector('.cv-img.is-on');
    const img = document.createElement('div');
    img.className = 'cv-img';
    img.style.backgroundImage = `url("${resolveImg(s.image)}")`;
    imgs.appendChild(img);
    requestAnimationFrame(() => img.classList.add('is-on'));
    if (prev) {
      prev.classList.remove('is-on');
      prev.classList.add('is-past');
      setTimeout(() => prev.remove(), 900);
    }
    desc.textContent = s.text || '';
    actions.innerHTML = '';
    const last = n === scenes.length - 1;
    arrow.classList.toggle('hidden', last);
    if (last) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cv-look';
      btn.textContent = '🔍 살펴본다';
      btn.onclick = async (e) => {
        e.stopPropagation();
        btn.disabled = true;
        if (s.clue) onClue?.(s.clue);
        await sleep(900);
        root.classList.add('is-gone');
        await sleep(500);
        root.remove();
        onDone?.();
      };
      actions.appendChild(btn);
    }
    idx = n;
  };

  const next = () => {
    if (moving || idx >= scenes.length - 1) return;
    moving = true;
    playAudio?.('footsteps');
    show(idx + 1);
    setTimeout(() => { moving = false; }, 750);
  };

  root.querySelector('.cv-frame').addEventListener('click', next);
  arrow.addEventListener('click', (e) => { e.stopPropagation(); next(); });
  requestAnimationFrame(() => root.classList.add('is-in'));
  playAudio?.('footsteps');
  show(0);
}
