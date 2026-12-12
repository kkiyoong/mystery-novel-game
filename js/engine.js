/**
 * Narrative Branching Engine & Layton-Style Investigation Controller
 */

import { state } from './state.js?v=20261212_sil';
import { STORY_EPISODES, STORY_NODES } from './data/storyData.js?v=20261212_2330';
import { INVESTIGATION_SCENES, MAP_LOCATIONS } from './data/mapData.js?v=20261212_2310';
import { CODEX_DATA, INVENTORY_ITEMS } from './data/codexData.js?v=20261212_2310';
import { loadEpisodeToLive } from './data/episodeStore.js?v=20261212_2330';
import { playChapterTransition, chapterLabelFor } from './chapterTransition.js?v=20261212_possum2';
import { getActiveMapSet } from './data/mapSets.js?v=20261212_prologue';
import { maybeShowInvestigationTutorial, maybeShowPocketTutorial, maybeShowMapTutorial, maybeShowMapPanelTutorial, maybeShowMemoTutorial, maybeShowStatsTutorial } from './investigationTutorial.js?v=20261212_2316';
import { HexAlchemyBoard } from './alchemyBoard.js?v=20261128_2205';
import { playGameStart } from './gameStartSfx.js?v=20261212_quiet';
import { openShopSequence, openChaseSequence } from './storyEvents.js?v=20261212_2216';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[char]);

export class GameEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = true;

    this.storyView = document.getElementById('story-view');
    this.investigationView = document.getElementById('investigation-view');
    this.sceneCanvas = document.getElementById('investigation-scene-canvas');
    this.hotspotsLayer = document.getElementById('investigation-hotspots');
    this.dialogueModal = document.getElementById('npc-dialogue-overlay');
    this.toastContainer = document.getElementById('toast-container');

    this.currentDialogueTree = null;
    this.currentDialogueNodeKey = null;
    this.isLeavingInvestigation = false;
    this.leaveTimeoutId = null;
    this.isRestoringHistory = false;
    this.historyDepth = 0;

    this.initAudio();
    this.initExplanationModal();
    this.initBookReader();
    this.initBulletinBoard();
  }

  updateBackButtonState() {
    const backBtn = document.getElementById('btn-reader-back');
    if (backBtn) {
      backBtn.disabled = this.historyDepth <= 0;
    }
  }

  pushHistoryState({ mode, nodeId = null, locationId = null, episodeId = null } = {}) {
    if (this.isRestoringHistory || typeof window === 'undefined' || !window.history?.pushState) return;
    const epId = episodeId || state.getCurrentEpisodeId();
    const nId = nodeId || state.getCurrentNodeId();
    const lId = locationId || state.getCurrentLocationId();
    const cur = window.history.state;
    if (cur && cur.mode === mode && cur.nodeId === nId && cur.locationId === lId && cur.episodeId === epId) {
      return;
    }
    const hash = mode === 'investigation'
      ? `#inv_${lId || 'scene'}`
      : (mode === 'home' ? '#home' : `#${nId || 'story'}`);
    window.history.pushState(
      { mode, nodeId: nId, locationId: lId, episodeId: epId },
      '',
      hash
    );
    this.historyDepth += 1;
    this.updateBackButtonState();
  }

  initExplanationModal() {
    const modal = document.getElementById('story-explanation-modal');
    if (!modal) return;
    const closeBtn = document.getElementById('btn-close-explanation');
    const closeXBtn = document.getElementById('btn-close-explanation-x');
    const backdrop = modal.querySelector('.explanation-modal-backdrop');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeExplanationModal());
    }
    if (closeXBtn) {
      closeXBtn.addEventListener('click', () => this.closeExplanationModal());
    }
    if (backdrop) {
      backdrop.addEventListener('click', () => this.closeExplanationModal());
    }
  }

  openExplanationModal({ title, content, icon } = {}) {
    const modal = document.getElementById('story-explanation-modal');
    if (!modal) return;
    const titleEl = document.getElementById('explanation-modal-title');
    const iconEl = document.getElementById('explanation-modal-icon');
    const textEl = document.getElementById('explanation-modal-text');

    if (titleEl) titleEl.textContent = title || '상세 설명';
    if (iconEl) iconEl.textContent = icon || '💡';
    if (textEl) {
      const raw = String(content || '');
      const paragraphs = raw.split('\n').map(p => p.trim()).filter(Boolean);
      if (paragraphs.length > 0) {
        textEl.innerHTML = paragraphs.map(p => `<p class="explanation-paragraph">${escapeHtml(p)}</p>`).join('');
      } else {
        textEl.innerHTML = `<p class="explanation-paragraph">${escapeHtml(raw)}</p>`;
      }
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    this.playAudio('click');
  }

  closeExplanationModal() {
    const modal = document.getElementById('story-explanation-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    this.playAudio('click');
  }

  initStoryExplanationWidgets(container) {
    // 팝업 없이 본문 인라인 박스만 표시하도록 처리됨
  }

  initAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
    }
  }

  ensureAudioContext() {
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume()?.catch?.(() => {});
    }
  }

  playAudio(type) {
    if (!this.soundEnabled || !this.audioCtx) return;
    this.ensureAudioContext();

    const now = this.audioCtx.currentTime;

    try {
      if (type === 'click' || type === 'wheelTick') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(type === 'wheelTick' ? 640 : 480, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.05);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'itemPickup' || type === 'codexUnlock') {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);

          gain.gain.setValueAtTime(0.12, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);

          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.2);
        });
      } else if (type === 'drawerOpen') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.12);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'drawerClose') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.1);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'puzzleSlide') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.05);

        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'puzzleSolve') {
        const notes = [440, 554.37, 659.25, 880];
        notes.forEach((freq, idx) => {
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0.12, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);

          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.3);
        });
      } else if (type === 'footsteps') {
        this.playFootsteps(now);
      } else if (type === 'gameStart') {
        playGameStart(this, now);
      }
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  }

  // 장소 이동 발자국 소리 (나무 마루, 3걸음, 간격 0.24초, 음량 25%)
  playFootsteps(now) {
    const ctx = this.audioCtx;
    if (!this.footstepNoise) {
      const len = Math.floor(ctx.sampleRate * 0.5);
      this.footstepNoise = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.footstepNoise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = { thudF: 600, thudD: 0.09, thudG: 0.8, bodyF: 140, bodyD: 0.09, bodyG: 0.5, scF: 1800, scQ: 1, scD: 0.04, scG: 0.15, echo: 0.08 };
    const steps = 3, gap = 0.24, vol = 0.5 * 0.25;
    const r = (a) => 1 + (Math.random() * 2 - 1) * a;
    const env = (g, t, peak, a, dec) => {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
    };

    const master = ctx.createGain();
    master.connect(ctx.destination);
    const dl = ctx.createDelay();
    dl.delayTime.value = 0.085;
    const fb = ctx.createGain();
    fb.gain.value = s.echo;
    const elp = ctx.createBiquadFilter();
    elp.type = 'lowpass';
    elp.frequency.value = 2500;
    master.connect(dl);
    dl.connect(elp).connect(fb).connect(dl);
    fb.connect(ctx.destination);

    const t0 = now + 0.03;
    for (let i = 0; i < steps; i++) {
      const t = t0 + i * gap * r(0.05);
      const v = vol * (i === steps - 1 ? 0.8 : 1);
      let out = master;
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = i % 2 ? 0.15 : -0.15;
        pan.connect(master);
        out = pan;
      }
      const src = ctx.createBufferSource();
      src.buffer = this.footstepNoise;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = s.thudF * r(0.15);
      const tg = ctx.createGain();
      env(tg, t, s.thudG * v * r(0.15), 0.004, s.thudD * r(0.2));
      src.connect(lp).connect(tg).connect(out);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = s.scF * r(0.2);
      bp.Q.value = s.scQ;
      const sg = ctx.createGain();
      env(sg, t + 0.01, s.scG * v * r(0.2), 0.002, s.scD * r(0.25));
      src.connect(bp).connect(sg).connect(out);
      src.start(t, Math.random() * 0.3, 0.4);
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(s.bodyF * r(0.1), t);
      o.frequency.exponentialRampToValueAtTime(s.bodyF * 0.6, t + s.bodyD);
      const og = ctx.createGain();
      env(og, t, s.bodyG * v, 0.003, s.bodyD);
      o.connect(og).connect(out);
      o.start(t);
      o.stop(t + s.bodyD + 0.05);
    }
  }

  showToast(message, type = 'info', icon = '💡') {
    if (!this.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `game-toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${escapeHtml(icon)}</span>
      <span class="toast-message">${escapeHtml(message)}</span>
    `;

    this.toastContainer.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 3200);
  }

  isNebulaChoiceCompleted() {
    return Boolean(
      state.getFlag('nebula_hall_choice_selected') ||
      state.getFlag('chosen_choice_story_1795180010121_0') ||
      state.getFlag('chosen_choice_story_1795180010121_1') ||
      state.getFlag('chosen_text_story_1795180010121_손전등을 꺼낸다.') ||
      state.getFlag('chosen_text_story_1795180010121_일단 앞으로 전진한다.') ||
      state.getFlag('chose_forward_in_nebula') ||
      state.getFlag('visited_target_story_1795180210502') ||
      (state.hasVisitedNode && (
        state.hasVisitedNode('story_1795180210502') ||
        state.hasVisitedNode('story_1795180361145') ||
        state.hasVisitedNode('story_1795180742741') ||
        state.hasVisitedNode('story_1795185391071')
      ))
    );
  }

  hasChosenMoveForwardInNebula() {
    return Boolean(
      state.getFlag('chose_forward_in_nebula') ||
      state.getFlag('chosen_choice_story_1795180010121_1') ||
      state.getFlag('chosen_text_story_1795180010121_일단 앞으로 전진한다.') ||
      state.getFlag('visited_target_story_1795180210502') ||
      (state.hasVisitedNode && (
        state.hasVisitedNode('story_1795180210502') ||
        state.hasVisitedNode('story_1795180361145') ||
        state.hasVisitedNode('story_1795180742741') ||
        state.hasVisitedNode('story_1795185391071')
      ))
    );
  }

  isHotspotVisible(hs, scene = null) {
    if (!hs) return false;

    // 네블라 홀: 플레이어가 '앞으로 전진한다'를 선택했을 경우 인물 대화(에밀리) 숨김
    const isNebulaScene = (scene?.id === 'loc_nebula') || (scene && scene.title === '네블라 홀');
    const isEmily = hs.id === 'hotspot_1795188613657' || hs.characterName === '에밀리' || hs.title === '에밀리';
    if (isEmily && (isNebulaScene || !scene) && this.hasChosenMoveForwardInNebula()) {
      return false;
    }

    if (hs.hideIfFlags) {
      const hideFlags = Array.isArray(hs.hideIfFlags)
        ? hs.hideIfFlags
        : String(hs.hideIfFlags).split(',').map((s) => s.trim()).filter(Boolean);
      if (hideFlags.some((f) => state.getFlag(f))) return false;
    }

    if (hs.requiresFlags) {
      const reqFlags = Array.isArray(hs.requiresFlags)
        ? hs.requiresFlags
        : String(hs.requiresFlags).split(',').map((s) => s.trim()).filter(Boolean);
      if (!reqFlags.every((f) => state.getFlag(f))) return false;
    }

    return true;
  }

  _getLocationStatus(locId, choiceNode = null) {
    const activeScenes = (typeof INVESTIGATION_SCENES !== 'undefined' ? INVESTIGATION_SCENES : window.INVESTIGATION_SCENES) || {};
    const scene = activeScenes[locId];
    if (scene && Array.isArray(scene.hotspots) && scene.hotspots.length > 0) {
      const visibleHotspots = scene.hotspots.filter(hs => this.isHotspotVisible(hs, scene));
      const total = visibleHotspots.length;
      const collected = visibleHotspots.filter(hs => state.isHotspotCollected(hs.id)).length;
      if (collected >= total && total > 0) {
        return { status: 'complete', label: '조사 완료 ✓', total, collected };
      }
      if (collected > 0) {
        return { status: 'in-progress', label: `조사 중 ${collected}/${total}`, total, collected };
      }
      if (state.isLocationDiscovered && state.isLocationDiscovered(locId)) {
        return { status: 'visited', label: '방문함', total, collected: 0 };
      }
      return { status: 'unvisited', label: '미방문', total, collected: 0 };
    }

    if (choiceNode) {
      const isVisited = state.hasVisitedNode ? state.hasVisitedNode(choiceNode) : false;
      return isVisited ? { status: 'complete', label: '조사 완료 ✓' } : { status: 'unvisited', label: '미방문' };
    }

    if (locId === 'loc_nebula') {
      const isVisited = this.isNebulaChoiceCompleted();
      return isVisited ? { status: 'complete', label: '조사 완료 ✓' } : { status: 'unvisited', label: '미방문' };
    }

    return { status: 'unvisited', label: '미방문' };
  }

  resolveLocationIdForStoryNode(nodeId, node = null) {
    const n = node || (typeof STORY_NODES !== 'undefined' ? STORY_NODES[nodeId] : null);
    if (!n) return null;

    // 1. Explicit location on node
    if (n.locationId) return n.locationId;

    // 2. Direct match with MAP_LOCATIONS targetStoryNode
    if (typeof MAP_LOCATIONS !== 'undefined' && Array.isArray(MAP_LOCATIONS)) {
      const directMatch = MAP_LOCATIONS.find((loc) => loc.targetStoryNode === nodeId || loc.targetStoryNode === n.id);
      if (directMatch) return directMatch.id;
    }

    // 3. Resolve by chapter / title keywords
    const chapter = n.chapter || '';
    const title = n.title || '';
    const text = `${chapter} ${title}`;

    if (text.includes('네블라')) return 'loc_nebula';
    if (text.includes('도서관')) return 'loc_library';
    if (text.includes('정원')) return 'loc_garden';
    if (text.includes('연구실') || text.includes('연구관') || text.includes('연금술')) return 'loc_lab';
    if (text.includes('기숙사 복도')) return 'loc_dormitory_hallway';
    if (text.includes('복도')) return 'loc_main_hallway';
    if (text.includes('계단')) return 'loc_main_stairs';
    if (text.includes('약초학') || text.includes('강의실')) return 'loc_main_classroom';
    if (text.includes('기숙사')) return 'loc_dormitory';
    if (text.includes('시계탑')) return 'loc_clocktower';
    if (text.includes('본관')) return 'loc_main';

    // 4. Fallback based on episode
    const epId = n.episodeId || (typeof state !== 'undefined' && state.getCurrentEpisodeId ? state.getCurrentEpisodeId() : 'ep1');
    if (epId === 'ep2') return 'loc_dormitory';
    return 'loc_main_classroom';
  }

  renderStoryNode(nodeId) {
    if (nodeId === 'story_1795180010121' && this.isNebulaChoiceCompleted() && !window.authorEditor?.panel?.classList.contains('is-visible')) {
      state.setCurrentLocationId('loc_nebula');
      state.setMode('investigation', 'loc_nebula');
      this.startInvestigation('loc_nebula');
      return;
    }

    const node = STORY_NODES[nodeId];
    if (!node) {
      console.error(`Story node not found: ${nodeId}`);
      return;
    }

    const resolvedLocId = this.resolveLocationIdForStoryNode(nodeId, node);
    if (resolvedLocId) {
      this.currentLocationId = resolvedLocId;
      state.setCurrentLocationId(resolvedLocId);
    }

    if (node.grantsPocket) {
      state.setHasPocket(true);
    }

    // 회차 전환: 다른 회차의 장면으로 이동하면 그 회차의 지도/인물 데이터로 교체 (진행 상황은 유지)
    if (node.episodeId && node.episodeId !== state.getCurrentEpisodeId()) {
      state.setCurrentEpisodeId(node.episodeId);
      loadEpisodeToLive(node.episodeId);
    }

    // 회차 완료 장면 도달 시 완료 처리
    if (node.completesEpisode && node.episodeId && !state.isEpisodeCompleted(node.episodeId)) {
      state.setEpisodeCompleted(node.episodeId, true);
      this.showToast(`${STORY_EPISODES[node.episodeId]?.title || '회차'} 완료!`, 'success', '🏁');
    }

    if (this.storyView) {
      this.storyView.classList.remove('hidden');
    }
    if (this.investigationView) {
      this.investigationView.classList.remove('is-leaving');
      this.investigationView.classList.add('hidden');
    }

    this.pushHistoryState({
      mode: 'story',
      nodeId,
      locationId: resolvedLocId || this.currentLocationId,
      episodeId: node.episodeId || state.getCurrentEpisodeId()
    });

    const episode = STORY_EPISODES[node.episodeId];
    const epIndicator = document.getElementById('viewer-episode-title');
    const chIndicator = document.getElementById('viewer-chapter-title');
    // 상단바: 회차 제목 대신 지금 진행 중인 퀘스트 이름 (장면 quest → 회차 quest → 회차 제목)
    if (epIndicator) epIndicator.textContent = this.getQuestName({ node });
    if (chIndicator) chIndicator.textContent = node.chapter;

    const contentContainer = document.getElementById('story-content');
    if (!contentContainer) return;

    if (node.setFlags) {
      const flags = Array.isArray(node.setFlags)
        ? node.setFlags
        : String(node.setFlags).split(',').map((s) => s.trim()).filter(Boolean);
      flags.forEach((f) => state.setFlag(f, true));
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    let html = `
      <header class="story-node-header">
        ${node.chapter && node.chapter !== node.title ? `<span class="chapter-badge">${escapeHtml(node.chapter)}</span>` : ''}
        <h2 class="node-title">${escapeHtml(node.title)}</h2>
      </header>
      <div class="novel-paragraphs">
    `;

    // [장면전환: …] ~ [/장면전환] 사이의 줄은 본문 대신 전환 연출 화면에 차례로 띄운다.
    let sceneSeq = null;
    let storyEv = null;
    node.paragraphs.forEach((p, idx) => {
      const t = String(p ?? '').trim();
      const open = t.match(/^\[(?:장면전환|손전등)\s*:\s*(.+?)\]$/);
      if (open && !sceneSeq) {
        sceneSeq = { opts: open[1].split('|').map((x) => x.trim()), lines: [] };
        return;
      }
      // [오파츠상점: 버튼] ~ [/오파츠상점], [추격: 버튼] ~ [/추격] : 버튼을 누르면 전용 연출 화면에서 보여 준다.
      const evOpen = !sceneSeq && !storyEv && t.match(/^\[(오파츠상점|추격)\s*:\s*(.+?)\]$/);
      if (evOpen) {
        storyEv = { kind: evOpen[1] === '추격' ? 'chase' : 'shop', label: evOpen[2], lines: [], idx };
        return;
      }
      if (storyEv) {
        if (/^\[\/(?:오파츠상점|추격)\]$/.test(t)) {
          const key = `ev_${node.id}_${storyEv.idx}`;
          const done = Boolean(state.getFlag && state.getFlag(key));
          const data = escapeHtml(JSON.stringify({ kind: storyEv.kind, label: storyEv.label, lines: storyEv.lines }));
          const icon = storyEv.kind === 'chase' ? '👣' : '🌀';
          html += `<div class="story-event-marker${done ? ' is-done' : ''}" data-story-event="${storyEv.kind}" data-event-key="${escapeHtml(key)}" data-event-data="${data}">
            <button type="button" class="story-event-btn"><span class="seb-icon">${icon}</span><span class="seb-label">${escapeHtml(storyEv.label)}</span><span class="seb-sub">${done ? '다시 보기' : '탭하기'}</span></button>
          </div>`;
          storyEv = null;
        } else if (t) {
          storyEv.lines.push(t);
        }
        return;
      }
      if (sceneSeq) {
        if (/^\[\/(?:장면전환|손전등)\]$/.test(t)) {
          const data = escapeHtml(JSON.stringify({ lines: sceneSeq.lines, possum: sceneSeq.opts.includes('주머니쥐') }));
          html += `<div class="story-scene-transition-marker" data-scene-transition data-scene-seq="${data}" aria-hidden="true"></div>`;
          sceneSeq = null;
        } else if (t) {
          sceneSeq.lines.push(t);
        }
        return;
      }
      // [엔딩포털] : 여기까지 읽으면 포털 그림과 함께 '재미있게 플레이하셨나요?' 창을 띄운다.
      if (/^\[엔딩포털\]$/.test(t)) {
        html += '<div class="story-ending-portal-marker" data-ending-portal aria-hidden="true"></div>';
        return;
      }
      html += this.parseStoryParagraph(p, idx, node.id);
    });

    html += `</div>`;

    const currentEp = (state.getCurrentEpisodeId && state.getCurrentEpisodeId()) || 'ep1';
    const activeEpisodes = (typeof STORY_EPISODES !== 'undefined' ? STORY_EPISODES : window.STORY_EPISODES) || {};
    const epHubNode = activeEpisodes[currentEp]?.hubNode || 'story_1795192473432';
    const hasInlineBriefing = (node.paragraphs || []).some((p) =>
      /^\s*\[(?:브리핑카드|브리핑 카드|탐사브리핑|탐사 브리핑|탐사허브|BRIEFING)/i.test(String(p ?? ''))
    );
    const isHub = Boolean(
      node.isHubNode ||
      node.id === epHubNode ||
      node.id === 'story_1795192473432' ||
      (node.chapter && node.chapter.includes('탐사 허브'))
    );

    if (!isHub && (node.locationName || node.locationId)) {
      state.recordVisitedLocation(node.locationName || node.locationId);
    }

    const summaryText = state.getHubReturnSummary ? state.getHubReturnSummary() : null;
    if (isHub && summaryText) {
      html += `
        <div class="hub-summary-banner">
          <div class="hub-summary-content">
            <span class="hub-summary-icon">🧭</span>
            <div class="hub-summary-text-group">
              <span class="hub-summary-badge">탐사 상황 브리핑</span>
              <p class="hub-summary-sentence">“${escapeHtml(summaryText)}”</p>
            </div>
          </div>
        </div>
      `;
    }

    if (isHub && !hasInlineBriefing) {
      html += this.renderBriefingCardHtml('', '');
    }

    const totalChoices = node.choices || [];
    const evaluatedChoices = totalChoices.map((choice, index) => {
      const choiceKey = choice.id || `choice_${node.id}_${index}`;
      const isChosen = Boolean(
        state.getFlag(`chosen_${choiceKey}`) ||
        state.getFlag(`chosen_text_${node.id}_${choice.text.trim()}`) ||
        state.getFlag(`chosen_global_${choice.text.trim()}`) ||
        (choice.nextNode && state.getFlag(`visited_target_${choice.nextNode}`))
      );

      // Check requiresFlags
      const reqFlags = choice.requiresFlags || choice.condition?.requiresFlags;
      let flagsMet = true;
      if (reqFlags) {
        const flagList = Array.isArray(reqFlags)
          ? reqFlags
          : String(reqFlags).split(',').map((s) => s.trim()).filter(Boolean);
        if (flagList.length > 0) {
          flagsMet = flagList.every((f) => Boolean(state.getFlag(f)));
        }
      }

      // If lockBehavior is 'hide' and flags are not met, hide completely!
      const isHiddenByLock = (choice.lockBehavior === 'hide' || choice.lockBehavior === 'hidden') && !flagsMet;
      const isHiddenByChosen = isChosen && (choice.hideIfChosen === true);
      const shouldHide = isHiddenByChosen || isHiddenByLock;

      return { choice, index, isChosen, flagsMet, isHiddenByLock, shouldHide };
    });

    const unhiddenChoices = evaluatedChoices.filter((item) => !item.isHiddenByLock);
    const visibleChoices = unhiddenChoices.filter((item) => !item.shouldHide);
    const finalChoices = visibleChoices.length > 0 ? visibleChoices : unhiddenChoices;

    if (finalChoices.length > 0) {
      html += `<section class="story-choices-container"><h3 class="choices-heading">선택지</h3><div class="choices-list">`;

      if (visibleChoices.length === 0 && evaluatedChoices.length > 0) {
        html += `
          <div style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 8px; padding: 4px 10px; background: rgba(0,0,0,0.15); border-radius: 6px; display: inline-block;">
            ✔️ 모든 선택지를 확인했습니다. 선택지를 다시 이용할 수 있습니다.
          </div>
        `;
      }

      finalChoices.forEach(({ choice, index }) => {
        const evaluation = this.evaluateCondition(choice.condition, choice);
        const disabledAttr = evaluation.met ? '' : 'disabled aria-disabled="true"';
        let disabledClass = evaluation.met ? '' : 'is-disabled';
        const reqText = choice.requirementText || this.getConditionStatText(choice.condition);
        const badgeHtml = reqText
          ? `<span class="choice-requirement ${evaluation.met ? 'req-met' : 'req-unmet'}">${escapeHtml(reqText.startsWith('[') && reqText.endsWith(']') ? reqText : `[${reqText}]`)}</span>`
          : '';

        const isMapChoice = Boolean(
          choice.isOpenMapTrigger ||
          choice.action === 'open_map' ||
          choice.nextNode === 'action:open_map' ||
          choice.mapLocationId ||
          (typeof choice.nextNode === 'string' && choice.nextNode.startsWith('map_loc:'))
        );

        const isConclusion = Boolean(choice.isConclusionChoice);
        const isDeductionSolved = Boolean(state.getFlag('deduction_any_solved'));
        if (isConclusion && isDeductionSolved) {
          disabledClass += ' is-conclusion-ready';
        }

        let lockIcon = evaluation.met ? (isMapChoice ? '🗺️' : '➔') : '🔒';
        let choiceText = choice.text;
        let choiceDesc = choice.desc;

        if (isConclusion) {
          if (isDeductionSolved) {
            lockIcon = '✨';
            choiceText = '✨ 알아냈다! 정답을 맞추러 가자 (결론 도출 완료)';
            choiceDesc = '수첩에서 단서들을 모두 맞춰냈습니다! 이제 교실로 가서 정답을 제출하세요.';
          } else {
            lockIcon = '💡';
            choiceDesc = choiceDesc || '(아직 모든 단서를 확실하게 밝혀내지 못했습니다. 수첩에서 단서들을 짜맞춰보세요.)';
          }
        }

        // Location badge for choice
        let locBadgeHtml = '';
        if (choice.locationId) {
          const stat = this._getLocationStatus(choice.locationId);
          locBadgeHtml = `<span class="choice-loc-status is-${stat.status}">[${escapeHtml(stat.label)}]</span>`;
        } else if (choice.text.includes('네블라 홀') || choice.nextNode === 'story_1795180010121') {
          const stat = this._getLocationStatus('loc_nebula', 'story_1795180010121');
          locBadgeHtml = `<span class="choice-loc-status is-${stat.status}">[${escapeHtml(stat.label)}]</span>`;
        } else if (choice.text.includes('도서관')) {
          const stat = this._getLocationStatus('loc_library');
          locBadgeHtml = `<span class="choice-loc-status is-${stat.status}">[${escapeHtml(stat.label)}]</span>`;
        } else if (choice.text.includes('연구관') || choice.text.includes('연구동')) {
          const stat = this._getLocationStatus('loc_lab');
          locBadgeHtml = `<span class="choice-loc-status is-${stat.status}">[${escapeHtml(stat.label)}]</span>`;
        } else if (choice.text.includes('정원')) {
          const stat = this._getLocationStatus('loc_garden');
          locBadgeHtml = `<span class="choice-loc-status is-${stat.status}">[${escapeHtml(stat.label)}]</span>`;
        }

        html += `
          <button type="button" class="story-choice-btn ${disabledClass}" data-choice-index="${index}" ${disabledAttr}>
            <div class="choice-main">
              <span class="choice-marker">${lockIcon}</span>
              <span class="choice-text">${escapeHtml(choiceText)}</span>
              ${locBadgeHtml}
            </div>
            ${choiceDesc ? `
              <div class="choice-desc-subline">
                <span class="choice-desc-icon">💬</span>
                <span class="choice-desc-text">${escapeHtml(choiceDesc)}</span>
              </div>
            ` : ''}
            ${badgeHtml}
            ${!evaluation.met ? `<div class="choice-unmet-reason">${escapeHtml(evaluation.reason)}</div>` : ''}
          </button>
        `;
      });

      html += `</div></section>`;
    } else if (node.returnToHub) {
      html += `
        <section class="story-choices-container hub-return-container">
          <h3 class="choices-heading">탐색 완료</h3>
          <div class="choices-list">
            <button type="button" class="story-choice-btn hub-return-btn is-conclusion-ready" data-hub-action="return-to-hub">
              <div class="choice-main">
                <span class="choice-marker">🧭</span>
                <span class="choice-text">탐색을 마치고 탐사 허브로 복귀한다</span>
              </div>
              <div class="choice-desc-subline">
                <span class="choice-desc-icon">💬</span>
                <span class="choice-desc-text">확보한 정보와 단서를 정리하고 다음 조사 구역을 결정합니다.</span>
              </div>
            </button>
          </div>
        </section>
      `;
    }

    // 같은 회차의 다음 장면으로 바로 이어지기: node.nextNodeId  →  "→ 다음: 장면 제목"
    if (node.nextNodeId && STORY_NODES[node.nextNodeId]) {
      const nextNode = STORY_NODES[node.nextNodeId];
      html += `
        <section class="story-choices-container next-episode-container" style="margin-top: 14px;">
          <div class="choices-list">
            ${this.renderNextButtonHtml(nextNode.title || nextNode.id, `data-hub-action="goto-next-node" data-next-node-id="${escapeHtml(nextNode.id)}"`)}
          </div>
        </section>
      `;
    }

    if (node.nextEpisodeId && STORY_EPISODES[node.nextEpisodeId]) {
      const nextEp = STORY_EPISODES[node.nextEpisodeId];
      html += `
        <section class="story-choices-container next-episode-container" style="margin-top: 14px;">
          <div class="choices-list">
            ${this.renderNextButtonHtml(nextEp.title || nextEp.id, `data-hub-action="goto-next-episode" data-next-episode-id="${escapeHtml(nextEp.id)}"`)}
          </div>
        </section>
      `;
    }

    contentContainer.innerHTML = html;
    this.bindFeatureUnlockMarkers(contentContainer);
    this.bindStoryFx(contentContainer);
    this.bindSceneTransitions(contentContainer);
    this.bindStoryEvents(contentContainer);
    this._endingPortalObs?.disconnect();
    const endingMarker = contentContainer.querySelector('[data-ending-portal]');
    if (endingMarker && 'IntersectionObserver' in window) {
      let endingTriggered = false;
      const triggerEndingPortal = () => {
        if (endingTriggered) return;
        const pendingTw = [...contentContainer.querySelectorAll('[data-typewriter-paragraph="true"]')]
          .filter((el) => el.dataset.twCompleted !== 'true');
        if (pendingTw.length > 0) {
          pendingTw.forEach((el) => {
            if (Array.isArray(el._twOnCompleteCallbacks)) {
              el._twOnCompleteCallbacks.push(triggerEndingPortal);
            }
          });
          return;
        }
        endingTriggered = true;
        this._endingPortalObs?.disconnect();
        setTimeout(() => {
          if (document.querySelector('.oparts-shop, .chase-view')) return;
          window.app?.openPortalConfirm?.({ ending: true });
        }, 1400);
      };
      this._endingPortalObs = new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        if (endingMarker.closest('.is-event-hidden, .is-scene-hidden') || document.querySelector('.oparts-shop, .chase-view')) return;
        triggerEndingPortal();
      }, { threshold: 0 });
      this._endingPortalObs.observe(endingMarker);
    }
    this.bindBlackoutMarkers(contentContainer);

    const hubActionBtns = contentContainer.querySelectorAll('[data-hub-action]');
    hubActionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.hubAction;
        if (action === 'goto-next-node') {
          const nextNodeId = btn.dataset.nextNodeId;
          if (nextNodeId && STORY_NODES[nextNodeId]) {
            this.playAudio?.('click');
            state.setMode('story');
            state.setCurrentNode(nextNodeId);
            this.renderStoryNode(nextNodeId);
          }
        } else if (action === 'goto-next-episode') {
          const nextEpId = btn.dataset.nextEpisodeId;
          const nextEp = STORY_EPISODES[nextEpId];
          if (nextEp) {
            if (node.episodeId && !state.isEpisodeCompleted(node.episodeId)) {
              state.setEpisodeCompleted(node.episodeId, true);
            }
            playChapterTransition({
              label: nextEp.transitionText ? '' : chapterLabelFor(STORY_EPISODES, nextEpId),
              title: nextEp.transitionText || nextEp.title || nextEpId,
              sound: this.soundEnabled,
              onCovered: () => {
                state.setCurrentEpisodeId(nextEpId);
                loadEpisodeToLive(nextEpId);
                const startNodeId = nextEp.startNode || Object.values(STORY_NODES).find((n) => n.episodeId === nextEpId)?.id;
                if (startNodeId && STORY_NODES[startNodeId]) {
                  state.setMode('story');
                  state.setCurrentNode(startNodeId);
                  this.renderStoryNode(startNodeId);
                  window.scrollTo(0, 0);
                }
              }
            });
          }
        } else if (action === 'return-to-hub') {
          this.returnToExplorationHub(node.locationName || node.locationId);
        } else if (action === 'open-deduction') {
          const topic = btn.dataset.deductionTopic || 'clue_herb_quiz';
          if (this.onOpenDeduction) {
            this.onOpenDeduction(topic);
          } else {
            window.app?.openDeductionMode?.(topic);
          }
        } else if (action === 'open-map') {
          if (this.onOpenMap) {
            this.onOpenMap();
          } else {
            window.app?.openPocketModal?.('map');
          }
        } else if (action === 'goto-conclusion') {
          const targetNode = btn.dataset.conclusionNode;
          if (targetNode && STORY_NODES[targetNode]) {
            state.setMode('story');
            state.setCurrentNode(targetNode);
            this.renderStoryNode(targetNode);
          }
        } else if (action === 'goto-location') {
          const locId = btn.dataset.hubLocId;
          const storyNode = btn.dataset.hubStoryNode;
          const locName = btn.querySelector('.hub-loc-name')?.textContent || locId;
          state.recordExplorationBaseline(locName || locId);
          if (locId === 'loc_nebula' && this.isNebulaChoiceCompleted()) {
            state.setCurrentLocationId('loc_nebula');
            state.setMode('investigation', 'loc_nebula');
            this.startInvestigation('loc_nebula');
            return;
          }
          const mapLoc = (MAP_LOCATIONS || []).find((l) => l.id === locId);
          if (mapLoc && mapLoc.destinationType === 'story' && mapLoc.targetStoryNode && STORY_NODES[mapLoc.targetStoryNode]) {
            state.setMode('story');
            state.setCurrentNode(mapLoc.targetStoryNode);
            this.renderStoryNode(mapLoc.targetStoryNode);
          } else if (storyNode && STORY_NODES[storyNode] && (!mapLoc || mapLoc.destinationType !== 'investigation')) {
            state.setMode('story');
            state.setCurrentNode(storyNode);
            this.renderStoryNode(storyNode);
          } else if (locId && INVESTIGATION_SCENES[locId]) {
            this.startInvestigation(locId);
          } else if (mapLoc?.targetStoryNode && STORY_NODES[mapLoc.targetStoryNode]) {
            state.setMode('story');
            state.setCurrentNode(mapLoc.targetStoryNode);
            this.renderStoryNode(mapLoc.targetStoryNode);
          }
        }
      });
    });

    const choiceButtons = contentContainer.querySelectorAll('.story-choice-btn[data-choice-index]');
    choiceButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.choiceIndex, 10);
        this.selectChoice(node, idx, btn);
      });
    });

    // Initialize IntersectionObserver Typewriter effects for novel paragraphs
    this.initNovelTypewriters(contentContainer);

    // Initialize Deferred Story Unlocks (IntersectionObserver reveals toasts only when scrolled into view)
    this.initDeferredStoryUnlocks(contentContainer);

    // Initialize Interactive Topic Quizzes (정답 입력창)
    this.initStoryQuizzes(contentContainer);

    // Initialize Story Explanation Popups & Widgets (설명창 팝업)
    this.initStoryExplanationWidgets(contentContainer);
  }

  initStoryQuizzes(container) {
    if (!container) return;
    const quizWidgets = container.querySelectorAll('.story-quiz-widget');
    if (quizWidgets.length === 0) return;

    quizWidgets.forEach((widget) => {
      const advanceBtn = widget.querySelector('.quiz-advance-btn');
      if (advanceBtn) {
        advanceBtn.addEventListener('click', () => {
          const nextNode = advanceBtn.dataset.advanceNode;
          if (nextNode && STORY_NODES[nextNode]) {
            state.setCurrentNode(nextNode);
            this.renderStoryNode(nextNode);
          }
        });
      }

      if (widget.classList.contains('is-solved')) return;

      const input = widget.querySelector('.quiz-text-input');
      const submitBtn = widget.querySelector('.quiz-submit-btn');
      const feedbackBox = widget.querySelector('.quiz-feedback-box');
      if (!input || !submitBtn) return;

      const quizKey = widget.dataset.quizKey;
      const topicId = widget.dataset.quizTopic;
      const successMsg = widget.dataset.quizSuccess || '✨ 정답입니다!';
      const nextNodeId = widget.dataset.quizNext;
      const currNodeId = state.getCurrentNode?.() || '';
      const currNode = STORY_NODES[currNodeId] || {};
      const successSceneId = widget.dataset.successScene || currNode.successSceneId || nextNodeId;
      const failSceneId = widget.dataset.failScene || currNode.failSceneId || '';

      let acceptedAnswers = [];
      try {
        acceptedAnswers = JSON.parse(widget.dataset.quizAnswers || '[]');
      } catch (e) {
        acceptedAnswers = ['달빛 이끼', '달빛이끼'];
      }

      const handleSubmit = () => {
        const rawVal = input.value.trim();
        if (!rawVal) {
          input.classList.remove('is-invalid');
          void input.offsetWidth;
          input.classList.add('is-invalid');
          if (feedbackBox) {
            feedbackBox.style.display = 'block';
            feedbackBox.className = 'quiz-feedback-box is-error';
            feedbackBox.textContent = '정답을 입력해 주세요.';
          }
          return;
        }

        const normInput = rawVal.toLowerCase().replace(/\s+/g, '');
        const isCorrect = acceptedAnswers.some((ans) => {
          return normInput === String(ans).trim().toLowerCase().replace(/\s+/g, '');
        });

        if (isCorrect) {
          this.playAudio('itemPickup');
          state.setFlag(quizKey, true);
          state.setFlag(`ans_${quizKey}`, rawVal);
          state.setFlag(`quiz_cleared_${topicId}`, true);
          if (topicId) state.unlockCodex(topicId);

          this.showToast('수수께끼의 정답을 맞췄습니다! 정답 분기 장면으로 이동합니다.', 'success', '🎉');

          const quizBody = widget.querySelector('.quiz-body');
          const statusPill = widget.querySelector('.quiz-status-pill');
          widget.classList.add('is-solved');
          if (statusPill) statusPill.textContent = '✔️ 정답 확인 완료';

          const targetSuccess = successSceneId || nextNodeId;
          const nextNode = targetSuccess && STORY_NODES[targetSuccess];

          if (quizBody) {
            quizBody.innerHTML = `
              <div class="quiz-solved-banner">
                <span class="solved-sparkle">🎉</span>
                <div class="solved-info">
                  <strong class="solved-congrats">정답 확인 완료!</strong>
                  <p class="solved-desc">${escapeHtml(successMsg)}</p>
                  <span class="solved-ans-badge">입력했던 정답: <b>${escapeHtml(rawVal)}</b></span>
                </div>
                ${nextNode ? `
                  <button type="button" class="quiz-advance-btn" data-advance-node="${escapeHtml(targetSuccess)}">
                    <span>▶ ${escapeHtml(nextNode.title || '다음 장면으로')}</span>
                  </button>
                ` : ''}
              </div>
            `;
            const newAdvBtn = quizBody.querySelector('.quiz-advance-btn');
            if (newAdvBtn) {
              newAdvBtn.addEventListener('click', () => {
                state.setCurrentNode(targetSuccess);
                this.renderStoryNode(targetSuccess);
              });
            }
          }

          if (targetSuccess && STORY_NODES[targetSuccess]) {
            setTimeout(() => {
              state.setCurrentNode(targetSuccess);
              this.renderStoryNode(targetSuccess);
            }, 600);
          }
        } else {
          this.playAudio('click');
          if (failSceneId && STORY_NODES[failSceneId]) {
            this.showToast('오답입니다! 오답 분기 장면으로 이동합니다.', 'warning', '❌');
            setTimeout(() => {
              state.setCurrentNode(failSceneId);
              this.renderStoryNode(failSceneId);
            }, 650);
            return;
          }
          input.classList.remove('is-invalid');
          void input.offsetWidth;
          input.classList.add('is-invalid');
          if (feedbackBox) {
            feedbackBox.style.display = 'block';
            feedbackBox.className = 'quiz-feedback-box is-error';
            feedbackBox.textContent = '❌ 정답이 아닙니다. 주변 현장에서 수집한 단서를 다시 확인해 보세요.';
          }
          this.showToast('정답이 아닙니다. 다시 시도해 보세요.', 'warning', '❌');
          input.select();
        }
      };

      submitBtn.addEventListener('click', handleSubmit);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSubmit();
        }
      });
    });
  }

  initDeferredStoryUnlocks(container) {
    if (!container) return;
    const pendingWidgets = Array.from(container.querySelectorAll('.story-game-widget[data-pending-unlock="true"]'));
    if (pendingWidgets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      pendingWidgets.forEach((w) => this.executeDeferredUnlock(w));
      return;
    }

    if (!this._unlockObserversByContainer) {
      this._unlockObserversByContainer = new WeakMap();
    }
    const prevObs = this._unlockObserversByContainer.get(container);
    if (prevObs) {
      prevObs.disconnect();
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const widget = entry.target;
          if (widget.dataset.twLockedHidden === 'true' || widget.closest('[data-tw-locked-hidden="true"]')) {
            return;
          }
          this.executeDeferredUnlock(widget);
          obs.unobserve(widget);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    this._unlockObserversByContainer.set(container, observer);
    pendingWidgets.forEach((w) => observer.observe(w));
  }

  checkPendingUnlocksInElement(element) {
    if (!element) return;
    const widgets = [];
    if (element.matches?.('.story-game-widget[data-pending-unlock="true"]')) {
      widgets.push(element);
    }
    if (element.querySelectorAll) {
      element.querySelectorAll('.story-game-widget[data-pending-unlock="true"]').forEach((w) => widgets.push(w));
    }
    widgets.forEach((widget) => {
      const rect = widget.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        this.executeDeferredUnlock(widget);
      }
    });
  }

  flushPendingStoryUnlocks(container = this.storyView) {
    if (!container) return;
    const pending = Array.from(container.querySelectorAll('.story-game-widget[data-pending-unlock="true"]'));
    pending.forEach((w) => {
      this.executeDeferredUnlock(w);
    });
  }

  executeDeferredUnlock(widget) {
    if (!widget || widget.dataset.pendingUnlock !== 'true') return;
    const eventKey = widget.dataset.unlockEvent;
    if (!eventKey || state.getFlag(eventKey)) {
      widget.removeAttribute('data-pending-unlock');
      widget.classList.remove('is-pending-unlock');
      return;
    }

    state.setFlag(eventKey, true);
    widget.removeAttribute('data-pending-unlock');
    widget.classList.remove('is-pending-unlock');

    const type = widget.dataset.unlockType;
    let payload = {};
    try {
      payload = JSON.parse(widget.dataset.unlockPayload || '{}');
    } catch (e) {
      console.warn('Unlock payload parse error:', e);
    }

    const statusEl = widget.querySelector('[data-widget-status="true"]');

    switch (type) {
      case 'item': {
        state.addItem({
          id: payload.itemId,
          name: payload.itemName,
          desc: payload.itemDesc,
          icon: payload.itemIcon,
          quantity: 1,
          type: payload.itemType || 'item'
        });
        this.playAudio('itemPickup');
        this.showToast(`[${payload.itemName}] 소지품을 획득했습니다!`, 'success', (payload.itemIcon || '').includes('/') ? '🎁' : (payload.itemIcon || '🎁'));
        if (statusEl) statusEl.textContent = '✨ 새로운 소지품!';
        break;
      }
      case 'item_use': {
        const removed = state.removeItem(payload.itemId, 1);
        if (!removed && payload.existingId) {
          state.removeItem(payload.existingId, 1);
        }
        this.playAudio('itemPickup');
        this.showToast(`[${payload.itemName}] 아이템을 사용했습니다. (소지품 소모)`, 'info', (payload.itemIcon || '').includes('/') ? '🎒' : (payload.itemIcon || '🎒'));
        if (statusEl) statusEl.textContent = '✨ 소모 완료 (-1)';
        break;
      }
      case 'stat': {
        const currentVal = state.modifyStat(payload.statKey, payload.delta);
        this.playAudio('codexUnlock');
        const sign = payload.delta >= 0 ? `+${payload.delta}` : `${payload.delta}`;
        this.showToast(`[${payload.statLabel} ${sign}] 능력이 변동되었습니다!`, 'info', '⚡');
        if (statusEl) statusEl.textContent = '✨ 스탯 갱신!';
        const descEl = widget.querySelector('.widget-desc');
        if (descEl) descEl.textContent = `${payload.statDesc} (현재: ${currentVal})`;
        break;
      }
      case 'character': {
        state.unlockCodex(payload.charId, {
          title: payload.charName,
          summary: payload.charDesc,
          description: payload.charDesc,
          icon: payload.charIcon,
          category: 'character'
        });
        this.playAudio('codexUnlock');
        this.showToast(`[${payload.charName}] 인물 도감에 새로운 인물이 등록되었습니다!`, 'info', (payload.charIcon || '').includes('/') ? '👤' : (payload.charIcon || '👤'));
        if (statusEl) statusEl.textContent = '✨ 새 인물 등록!';
        break;
      }
      case 'topic': {
        state.unlockCodex(payload.topicId, {
          title: payload.topicTitle,
          summary: payload.topicDesc,
          description: payload.topicDesc,
          icon: payload.topicIcon,
          category: 'clue'
        });
        this.playAudio('codexUnlock');
        this.showToast(`[${payload.topicTitle}] 단서를 확인했습니다!`, 'info', (payload.topicIcon || '').includes('/') ? '🔍' : (payload.topicIcon || '🔍'));
        if (statusEl) statusEl.textContent = '✨ 새 단서 발견!';
        break;
      }
      case 'clue': {
        state.unlockClueCondition(payload.clueId);
        if (payload.clueLabel && payload.clueLabel !== payload.clueId) {
          state.unlockClueCondition(payload.clueLabel);
        }
        if (payload.matchedClueId && payload.matchedClueId !== payload.clueId) {
          state.unlockClueCondition(payload.matchedClueId);
        }
        if (payload.parentCodexId) {
          state.unlockCodex(payload.parentCodexId);
        }
        this.playAudio('codexUnlock');
        this.showToast(`[${payload.clueLabel}] 단서 조건을 수첩에 등록했습니다!`, 'info', '🔘');
        if (statusEl) statusEl.textContent = '✨ 새 단서 획득!';
        break;
      }
      case 'clue_major': {
        state.unlockCodex(payload.topicId);
        this.playAudio('codexUnlock');
        this.showToast(`[${payload.topicTitle}] 단서를 확인했습니다!`, 'info', (payload.topicIcon || '').includes('/') ? '🔍' : (payload.topicIcon || '🔍'));
        if (statusEl) statusEl.textContent = '✨ 새 단서 발견!';
        break;
      }
      case 'record': {
        state.unlockTileRecord(payload.recordId, {
          tileId: payload.tileId,
          text: payload.recordText
        });
        if (payload.tileId) {
          state.setFlag(`unlocked_sub_${payload.tileId}`, true);
          state.unlockCodex(payload.tileId);
        }
        if (payload.targetTileLabel) {
          state.setFlag(`unlocked_sub_${payload.targetTileLabel}`, true);
          state.unlockCodex(payload.targetTileLabel);
        }
        this.playAudio('codexUnlock');
        if (statusEl) statusEl.textContent = '✨ 새 정보 기록!';
        break;
      }
      case 'subitem': {
        state.setFlag(`unlocked_sub_${payload.subId}`, true);
        state.unlockCodex(payload.subId);
        if (payload.finalLabel) {
          state.setFlag(`unlocked_sub_${payload.finalLabel}`, true);
          state.unlockCodex(payload.finalLabel);
        }
        if (payload.parentId) {
          state.unlockCodex(payload.parentId);
        }
        this.playAudio('codexUnlock');
        this.showToast(`[${payload.finalLabel}] 발견! (${payload.parentTitle || '수첩'})`, 'info', '⬜');
        if (statusEl) statusEl.textContent = '✨ 새로 등록됨';
        break;
      }
    }

    widget.classList.add('is-new-anim');
  }

  initNovelTypewriters(container) {
    if (!container) return;

    // 1. Direct children list for sequential blocking after each typewriter paragraph
    const paragraphsParent = container.querySelector('.novel-paragraphs') || container;
    const directBlocks = Array.from(paragraphsParent.children);
    const hasAnyTypewriter = container.querySelector('[data-typewriter-paragraph="true"], [data-inline-typewriter="true"]');
    if (!hasAnyTypewriter) return;

    // Extra sections below .novel-paragraphs (e.g. .hub-dashboard, .story-choices-container)
    const trailingSections = paragraphsParent !== container
      ? Array.from(container.children).filter(
          (ch) => ch !== paragraphsParent && !ch.classList.contains('story-node-header')
        )
      : [];

    const allSequentialBlocks = [...directBlocks, ...trailingSections];

    // Helper: check if a block is or contains a typewriter target
    const getTypewriterTargetsInBlock = (block) => {
      if (!block || block.nodeType !== Node.ELEMENT_NODE) return [];
      const list = [];
      if (block.matches('[data-typewriter-paragraph="true"], [data-inline-typewriter="true"]')) {
        list.push(block);
      }
      block.querySelectorAll('[data-typewriter-paragraph="true"], [data-inline-typewriter="true"]').forEach((el) => {
        if (!list.includes(el)) list.push(el);
      });
      return list;
    };

    // Helper: traverse text nodes and wrap each character in a hidden span
    const wrapCharacters = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text) return;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          const span = document.createElement('span');
          span.className = 'novel-tw-char';
          span.textContent = char;
          span.style.opacity = '0';
          fragment.appendChild(span);
        }
        node.parentNode.replaceChild(fragment, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.classList.contains('novel-typewriter-cursor')) return;
        const children = Array.from(node.childNodes);
        children.forEach((child) => wrapCharacters(child));
      }
    };

    // Prepare every typewriter element first
    const allTwElements = Array.from(
      container.querySelectorAll('[data-typewriter-paragraph="true"], [data-inline-typewriter="true"]')
    );

    allTwElements.forEach((el) => {
      if (el.dataset.twInitialized === 'true') return;
      el.dataset.twInitialized = 'true';
      wrapCharacters(el);

      const allChars = Array.from(el.querySelectorAll('.novel-tw-char'));
      const cursor = document.createElement('span');
      cursor.className = 'novel-typewriter-cursor';
      cursor.textContent = '|';
      cursor.style.opacity = '0';
      el.appendChild(cursor);

      el._twChars = allChars;
      el._twCursor = cursor;
      el._twOnCompleteCallbacks = [];

      el._finishTyping = () => {
        if (el.dataset.twCompleted === 'true') return;
        el.dataset.twCompleted = 'true';
        if (el._twInterval) {
          clearInterval(el._twInterval);
          el._twInterval = null;
        }
        allChars.forEach((c) => { c.style.opacity = '1'; });
        if (cursor) {
          cursor.style.opacity = '0';
          setTimeout(() => cursor.remove(), 350);
        }
        const cbs = el._twOnCompleteCallbacks.splice(0);
        cbs.forEach((cb) => cb());
      };

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el._finishTyping?.();
      });

      el._startTyping = (onDone) => {
        if (onDone) el._twOnCompleteCallbacks.push(onDone);
        if (el.dataset.twCompleted === 'true') {
          const cbs = el._twOnCompleteCallbacks.splice(0);
          cbs.forEach((cb) => cb());
          return;
        }
        if (el._twRunning) return;
        el._twRunning = true;

        if (allChars.length === 0) {
          el._finishTyping();
          return;
        }

        cursor.style.opacity = '1';
        if (allChars[0]) {
          allChars[0].before(cursor);
        }

        let charIdx = 0;
        const speed = 52; // ms per char (natural visual typing)

        el._twInterval = setInterval(() => {
          if (charIdx < allChars.length) {
            const charSpan = allChars[charIdx];
            charSpan.style.opacity = '1';
            charSpan.after(cursor);
            charIdx++;
          } else {
            el._finishTyping();
          }
        }, speed);
      };
    });

    // Find the first block that contains a typewriter
    const firstTwBlockIdx = allSequentialBlocks.findIndex((b) => getTypewriterTargetsInBlock(b).length > 0);
    if (firstTwBlockIdx === -1) return;

    // Smooth layout-preserving hide for subsequent blocks until active typewriter finishes
    for (let i = firstTwBlockIdx + 1; i < allSequentialBlocks.length; i++) {
      const b = allSequentialBlocks[i];
      b.dataset.twLockedHidden = 'true';
      b.style.opacity = '0';
      b.style.pointerEvents = 'none';
      b.style.transform = 'translateY(6px)';
      b.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    }

    const revealBlockWithFade = (block) => {
      if (!block) return;
      if (block.dataset.twLockedHidden === 'true') {
        delete block.dataset.twLockedHidden;
        block.style.pointerEvents = '';
        block.style.opacity = '1';
        block.style.transform = 'translateY(0)';
        this.checkPendingUnlocksInElement(block);
      }
    };

    // Fast-forward on user tap/click anywhere on story text
    const skipAllTypewriters = (e) => {
      if (e && e.target && e.target.closest('button, a, .story-choice-btn, .story-game-widget, input, select, .author-btn')) return;
      allTwElements.forEach((el) => {
        el._finishTyping?.();
      });
      allSequentialBlocks.forEach((b) => {
        revealBlockWithFade(b);
      });
      this.checkPendingUnlocksInElement(container);
    };

    if (container._twSkipHandler) {
      container.removeEventListener('click', container._twSkipHandler);
    }
    container._twSkipHandler = skipAllTypewriters;
    container.addEventListener('click', skipAllTypewriters);

    // Recursively process blocks from `startIndex`
    const runSequenceFrom = (startIndex) => {
      for (let i = startIndex; i < allSequentialBlocks.length; i++) {
        const block = allSequentialBlocks[i];
        revealBlockWithFade(block);

        const twTargets = getTypewriterTargetsInBlock(block).filter((t) => t.dataset.twCompleted !== 'true');
        if (twTargets.length > 0) {
          // Click anywhere in the block to fast-forward active typing
          block.style.cursor = 'pointer';
          block.addEventListener('click', () => {
            const activeTw = twTargets.find((t) => t._twRunning && t.dataset.twCompleted !== 'true');
            if (activeTw) activeTw._finishTyping?.();
          });

          // Wait for all typewriter targets inside this block in order, then continue to i + 1
          const runTargetsInOrder = (tIdx) => {
            if (tIdx >= twTargets.length) {
              setTimeout(() => {
                runSequenceFrom(i + 1);
              }, 180);
              return;
            }
            const targetEl = twTargets[tIdx];
            const triggerTarget = () => {
              if (targetEl._hasTriggered) return;
              targetEl._hasTriggered = true;
              targetEl._startTyping(() => {
                runTargetsInOrder(tIdx + 1);
              });
            };

            if ('IntersectionObserver' in window) {
              const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    obs.unobserve(entry.target);
                    triggerTarget();
                  }
                });
              }, {
                threshold: 0.01,
                rootMargin: '120px 0px 120px 0px'
              });
              observer.observe(targetEl);
              // Safety fallback: if offscreen or observer delayed, auto-trigger after 800ms so story never blocks
              setTimeout(triggerTarget, 250);
            } else {
              triggerTarget();
            }
          };

          runTargetsInOrder(0);
          return; // Pause sequence here until current block's typewriter(s) finish!
        }
      }
    };

    runSequenceFrom(firstTwBlockIdx);
  }

  renderBriefingCardHtml(conclusionNodeId = '', deductionTopicQuery = '') {
    const currentEpId = (state.getCurrentEpisodeId && state.getCurrentEpisodeId()) || 'ep1';
    const currentEp = STORY_EPISODES[currentEpId] || {};
    const hubConfig = currentEp.hubConfig || {};

    const sanitizedTopicArg = (currentEpId !== 'ep1' && (deductionTopicQuery === '약초 퀴즈' || deductionTopicQuery === 'clue_herb_quiz'))
      ? ''
      : deductionTopicQuery;
    const effectiveTopicQuery = sanitizedTopicArg || hubConfig.deductionTopic || (currentEpId === 'ep1' ? 'clue_herb_quiz' : '');
    const existingTopic = effectiveTopicQuery
      ? (CODEX_DATA.find(
          (c) => c.id === effectiveTopicQuery || c.title === effectiveTopicQuery || (c.keywords && c.keywords.includes(effectiveTopicQuery))
        ) || CODEX_DATA.find((c) => c.category === 'clue'))
      : null;
    const topicId = existingTopic ? existingTopic.id : (effectiveTopicQuery || '');

    const sanitizedConclusionArg = (conclusionNodeId && STORY_NODES[conclusionNodeId]?.episodeId && STORY_NODES[conclusionNodeId].episodeId !== currentEpId)
      ? ''
      : conclusionNodeId;
    let targetConclusionNode = sanitizedConclusionArg || hubConfig.conclusionNode || (currentEpId === 'ep1' ? 'story_1795161633215' : '');
    if (targetConclusionNode && !STORY_NODES[targetConclusionNode]) {
      const matchedNode = Object.values(STORY_NODES).find((n) => n.episodeId === currentEpId && (n.title === targetConclusionNode || n.id === targetConclusionNode));
      targetConclusionNode = matchedNode ? matchedNode.id : '';
    }
    if (targetConclusionNode && STORY_NODES[targetConclusionNode]?.episodeId && STORY_NODES[targetConclusionNode].episodeId !== currentEpId) {
      targetConclusionNode = '';
    }

    let hubLocations = [];
    const configuredIds = Array.isArray(hubConfig.locations) && hubConfig.locations.length > 0
      ? hubConfig.locations
      : null;

    if (configuredIds) {
      hubLocations = configuredIds.map((locId) => {
        const found = (MAP_LOCATIONS || []).find((l) => l.id === locId);
        const storyNode = (locId === 'loc_nebula' && currentEpId === 'ep1')
          ? (this.isNebulaChoiceCompleted() ? '' : 'story_1795180010121')
          : (found?.targetStoryNode || '');
        return {
          id: locId,
          name: found?.name || locId,
          icon: found?.icon || '📍',
          storyNode
        };
      });
    } else if (currentEpId === 'ep1') {
      hubLocations = [
        { id: 'loc_nebula', name: '네블라 홀', icon: '🔭', storyNode: this.isNebulaChoiceCompleted() ? '' : 'story_1795180010121' },
        { id: 'loc_library', name: '도서관', icon: '📚' },
        { id: 'loc_lab', name: '연구관', icon: '🧪' },
        { id: 'loc_garden', name: '정원', icon: '🌿' }
      ];
    } else {
      hubLocations = (MAP_LOCATIONS || [])
        .filter((l) => l.unlocked && l.hasInvestigation)
        .map((l) => ({
          id: l.id,
          name: l.name,
          icon: l.icon || '📍',
          storyNode: l.targetStoryNode || ''
        }));
    }

    const cardTitle = hubConfig.title || (currentEpId === 'ep1' ? '아카데미 탐사 상황 브리핑' : `${currentEp.title || '회차'} 탐사 상황 브리핑`);
    const cardDesc = hubConfig.desc || '조사할 구역을 클릭하면 즉시 이동합니다. 단서를 모은 뒤 추론 모드에서 조합하거나 정답을 맞추러 갈 수 있습니다.';
    const conclusionBtnText = hubConfig.conclusionButtonText || '알아냈다! 정답을 맞추러 가자';
    const isDeductionSolved = Boolean(state.getFlag('deduction_any_solved'));

    let html = `
      <section class="hub-dashboard">
        <div class="hub-dashboard-header">
          <span class="hub-dashboard-icon">🧭</span>
          <div class="hub-dashboard-titles">
            <h4 class="hub-dashboard-title">${escapeHtml(cardTitle)}</h4>
            <p class="hub-dashboard-desc">${escapeHtml(cardDesc)}</p>
          </div>
        </div>
        <div class="hub-loc-chips">
    `;

    hubLocations.forEach((loc) => {
      const stat = this._getLocationStatus(loc.id, loc.storyNode);
      html += `
        <button type="button" class="hub-loc-chip is-${stat.status}" data-hub-action="goto-location" data-hub-loc-id="${escapeHtml(loc.id)}" data-hub-story-node="${escapeHtml(loc.storyNode || '')}" title="${escapeHtml(loc.name)}(으)로 이동" style="cursor:pointer;">
          <span class="hub-loc-icon">${loc.icon}</span>
          <span class="hub-loc-name">${escapeHtml(loc.name)}</span>
          <span class="hub-loc-badge is-${stat.status}">${escapeHtml(stat.label)}</span>
          <span class="hub-loc-arrow" style="font-size:11px; opacity:0.75; margin-left:2px;">→</span>
        </button>
      `;
    });

    html += `
        </div>
        <div class="hub-action-row">
          ${topicId ? `
          <button type="button" class="hub-action-btn btn-open-deduction" data-hub-action="open-deduction" data-deduction-topic="${escapeHtml(topicId)}">
            <span aria-hidden="true">🧩</span>
            <span>수첩에서 단서들 짜맞춰보기 (추론 모드)</span>
          </button>
          ` : ''}
          <button type="button" class="hub-action-btn btn-open-map" data-hub-action="open-map">
            <span aria-hidden="true">🗺️</span>
            <span>지도 펼치기</span>
          </button>
        </div>
        ${(targetConclusionNode && STORY_NODES[targetConclusionNode]) ? `
        <div class="hub-conclusion-row" style="margin-top: 10px;">
          <button type="button" class="story-choice-btn hub-conclusion-btn ${isDeductionSolved ? 'is-conclusion-ready' : ''}" data-hub-action="goto-conclusion" data-conclusion-node="${escapeHtml(targetConclusionNode)}" style="width: 100%; margin: 0;">
            <div class="choice-main">
              <span class="choice-marker">${isDeductionSolved ? '✨' : '💡'}</span>
              <span class="choice-text">${isDeductionSolved ? `✨ ${escapeHtml(conclusionBtnText)} (결론 도출 완료)` : escapeHtml(conclusionBtnText)}</span>
            </div>
            <div class="choice-desc-subline">
              <span class="choice-desc-icon">💬</span>
              <span class="choice-desc-text">${isDeductionSolved ? '수첩에서 단서들을 모두 맞춰냈습니다! 이제 정답을 제출하세요.' : '단서들을 종합하여 답을 알아냈다면 정답을 적으러 갈 수 있습니다.'}</span>
            </div>
          </button>
        </div>
        ` : ''}
      </section>
    `;

    return html;
  }

  /** 본문의 [기능해금: …] 줄이 화면에 들어오면 해금 + (주머니는) 안내 말풍선 */
  bindFeatureUnlockMarkers(container) {
    this._featureUnlockObserver?.disconnect();
    const markers = container ? Array.from(container.querySelectorAll('[data-feature-unlock]')) : [];
    if (markers.length === 0) return;

    const fire = (el) => {
      if (el.dataset.fired) return;
      el.dataset.fired = 'true';
      this._featureUnlockObserver?.unobserve(el);
      const featureName = el.dataset.featureUnlock;
      const wasNew = state.unlockFeature(featureName);
      const isPocket = ['주머니', 'pocket'].includes(featureName);
      // 주머니는 '받은 상태'도 함께 켜야 손잡이가 나타납니다.
      if (isPocket) state.setHasPocket(true);
      if (wasNew && ['인벤토리', '주머니 인벤토리'].includes(featureName)) {
        this.showToast?.('주머니가 [인벤토리]가 되었습니다!', 'success', '🎒');
        this.playAudio?.('itemPickup');
      } else if (wasNew) {
        this.showToast?.(`${featureName === '스탯' ? '상태창' : featureName}${this.getKoreanPostposition(featureName === '스탯' ? '상태창' : featureName, '이', '가')} 열렸습니다!`, 'success', '🎒');
        this.playAudio?.('itemPickup');
      }
      if (isPocket) setTimeout(() => maybeShowPocketTutorial(), 500);
      if (['지도', 'pocket_map'].includes(featureName)) setTimeout(() => maybeShowMapTutorial(), 1200);
      if (['스탯', 'pocket_stats'].includes(featureName)) setTimeout(() => maybeShowStatsTutorial(), 1200);
    };

    if (!('IntersectionObserver' in window)) {
      markers.forEach(fire);
      return;
    }
    this._featureUnlockObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) fire(entry.target); });
    }, { rootMargin: '0px 0px -25% 0px' });
    markers.forEach((el) => this._featureUnlockObserver.observe(el));
  }

  /**
   * 본문의 [암전] 줄
   *  1) [암전] 앞의 본문이 타이핑 효과로 한 문단씩 나타납니다. (화면을 탭하면 타이핑을 건너뜁니다)
   *  2) 타이핑이 끝나면 화면이 검게 덮이고, [암전] 바로 뒤의 상태창 줄들만 차례로 뜹니다.
   *  3) 검은 화면을 탭하면 나머지 본문과 선택지가 나타납니다.
   */
  bindBlackoutMarkers(container) {
    this._blackoutTyping?.cancel?.();
    this._blackoutTyping = null;
    const marker = container?.querySelector('[data-blackout]');
    if (!marker) return;

    // 상태창 줄 모으기
    const lines = [];
    let sib = marker.nextElementSibling;
    while (sib && sib.classList.contains('novel-status-line')) {
      lines.push(sib.querySelector('.novel-status-text')?.innerHTML || sib.innerHTML);
      sib = sib.nextElementSibling;
    }

    // [암전] 뒤의 모든 요소(본문 나머지 + 선택지)를 잠시 숨김
    const hidden = [];
    let node = marker;
    while (node && node !== container) {
      let next = node.nextElementSibling;
      while (next) {
        next.classList.add('is-blackout-hidden');
        hidden.push(next);
        next = next.nextElementSibling;
      }
      node = node.parentElement;
    }

    // [암전] 앞 본문: 타이핑 준비
    let before = [];
    let prev = marker.previousElementSibling;
    while (prev) { before.unshift(prev); prev = prev.previousElementSibling; }
    const typeLast = Number(marker.dataset.typeLast) || 0;
    if (typeLast > 0) before = before.slice(-typeLast);
    const jobs = before.map((el) => {
      const plain = el.matches('p.novel-p') && !el.classList.contains('novel-status-line') && el.children.length === 0;
      const job = { el, plain, text: plain ? el.textContent : '' };
      // 글자 자리를 미리 다 잡아두고(보이지 않게) 한 글자씩 드러내서, 타이핑 중 화면 높이가 변하지 않게 합니다.
      if (plain) {
        el.textContent = '';
        job.shown = document.createElement('span');
        job.rest = document.createElement('span');
        job.rest.className = 'typing-rest';
        job.rest.textContent = job.text;
        el.append(job.shown, job.rest);
      }
      el.classList.add('is-typing-pending');
      return job;
    });

    let cancelled = false;
    let skip = false;
    let timer = null;
    const scroller = this.getStoryScroller?.(container) || null;
    // 화면 어디를 탭해도 (위쪽 메뉴 버튼·주머니 제외) 타이핑을 끝까지 채우고 바로 다음으로 넘어갑니다.
    const onTap = (e) => {
      if (e.target?.closest?.('button, a, #pocket-handle, .pocket-wheel, header')) return;
      skip = true;
    };
    document.addEventListener('pointerdown', onTap, true);

    const finishTyping = () => {
      document.removeEventListener('pointerdown', onTap, true);
      jobs.forEach((j) => {
        if (j.plain) j.el.textContent = j.text;
        j.el.classList.remove('is-typing-pending', 'is-typing');
      });
    };
    const reveal = () => {
      hidden.forEach((el) => {
        el.classList.remove('is-blackout-hidden');
        el.classList.add('is-blackout-revealed');
      });
    };
    const afterTyping = () => {
      finishTyping();
      if (cancelled) return;
      timer = setTimeout(() => {
        if (cancelled) return;
        if (lines.length) this.showBlackoutOverlay(lines, reveal);
        else reveal();
      }, skip ? 350 : 1200);
    };

    let ji = 0;
    const typeNext = () => {
      if (cancelled) return;
      if (skip || ji >= jobs.length) { afterTyping(); return; }
      const job = jobs[ji++];
      job.el.classList.remove('is-typing-pending');
      job.el.classList.add('is-typing');
      this.keepInView(job.el, scroller);
      if (!job.plain) {
        timer = setTimeout(() => { job.el.classList.remove('is-typing'); typeNext(); }, 350);
        return;
      }
      const chars = Array.from(job.text);
      let ci = 0;
      const step = () => {
        if (cancelled) return;
        if (skip) { afterTyping(); return; }
        ci += 1;
        job.shown.textContent = chars.slice(0, ci).join('');
        job.rest.textContent = chars.slice(ci).join('');
        if (ci % 12 === 0) this.keepInView(job.el, scroller);
        if (ci < chars.length) {
          timer = setTimeout(step, 48);
        } else {
          job.el.classList.remove('is-typing');
          timer = setTimeout(typeNext, 450);
        }
      };
      step();
    };

    let startObserver = null;
    this._blackoutTyping = {
      cancel: () => {
        cancelled = true;
        clearTimeout(timer);
        startObserver?.disconnect();
        document.removeEventListener('pointerdown', onTap, true);
      }
    };
    // 회차 전환 연출이 끝난 뒤에 시작하고,
    // [암전: N] 처럼 일부만 타이핑할 때는 그 첫 문단이 화면에 들어올 때까지 기다린다. (읽는 중에 화면이 끌려 내려가지 않게)
    const begin = () => {
      if (cancelled) return;
      if (document.querySelector('.chapter-transition.is-visible')) { timer = setTimeout(begin, 300); return; }
      const firstJob = jobs[0]?.el;
      if (typeLast > 0 && firstJob && 'IntersectionObserver' in window) {
        startObserver = new IntersectionObserver((entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            startObserver.disconnect();
            startObserver = null;
            skip = false; // 위에서 본문을 넘기며 탭한 것은 타이핑 건너뛰기로 치지 않음
            timer = setTimeout(typeNext, 300);
          }
        }, { rootMargin: '0px 0px -20% 0px' });
        startObserver.observe(firstJob);
        return;
      }
      timer = setTimeout(typeNext, 400);
    };
    // 장면이 바뀌며 화면이 맨 위로 올라가는 동안에는 시작하지 않는다. (끝부분이 잠깐 보였다고 바로 타이핑·암전이 시작되지 않게)
    timer = setTimeout(begin, typeLast > 0 ? 1200 : 100);
  }

  /** [화면효과: …] 줄: 화면에 들어오면 고정 덧씌움 화면(어둠 · 보라 불꽃 · 연기 후 걷힘)을 바꾼다. */
  bindStoryFx(container) {
    let layer = document.getElementById('story-fx-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'story-fx-layer';
      layer.setAttribute('aria-hidden', 'true');
      layer.innerHTML = '<div class="fx-flash"></div><div class="fx-flames"></div>';
      document.body.appendChild(layer);
    }
    const set = (fx) => {
      layer.className = '';
      void layer.offsetWidth;
      if (fx === '어둠') layer.className = 'is-dark';
      else if (fx === '보라불꽃') layer.className = 'is-purple';
      else if (fx === '끝') layer.className = 'is-clearing';
    };
    set('');
    if (this._storyFxScroll) window.removeEventListener('scroll', this._storyFxScroll);
    const markers = [...(container?.querySelectorAll('[data-story-fx]') || [])];
    if (!markers.length) { this._storyFxScroll = null; return; }
    // 화면 아래 30% 선을 지난 마지막 표시를 기준으로 효과를 정한다. (빠르게 지나쳐도, 숨김이 풀려도 순서대로 맞춰진다)
    let current = '';
    const update = () => {
      const line = window.innerHeight * 0.7;
      let fx = '';
      for (const m of markers) {
        if (!m.offsetParent) continue;
        if (m.getBoundingClientRect().top < line) fx = m.dataset.storyFx;
      }
      if (fx !== current) { current = fx; set(fx); }
    };
    let ticking = false;
    this._storyFxScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    };
    window.addEventListener('scroll', this._storyFxScroll, { passive: true });
    setTimeout(update, 300);
  }

  /** [오파츠상점] · [추격] 버튼: 아직 안 본 첫 버튼 뒤 본문은 숨겨 두고, 연출을 끝내면 이어서 보여 준다. */
  bindStoryEvents(container) {
    const markers = [...(container?.querySelectorAll('[data-story-event]') || [])];
    if (!markers.length) return;
    const gate = markers.find((m) => !m.classList.contains('is-done'));
    const hidden = [];
    if (gate) {
      let node = gate;
      while (node && node !== container) {
        let next = node.nextElementSibling;
        while (next) {
          if (!next.classList.contains('is-event-hidden')) { next.classList.add('is-event-hidden'); hidden.push(next); }
          next = next.nextElementSibling;
        }
        node = node.parentElement;
      }
    }
    const play = (marker) => (this.soundEnabled === false ? undefined : (t) => this.playAudio(t));
    markers.forEach((marker) => {
      const btn = marker.querySelector('.story-event-btn');
      if (!btn || btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        let data = null;
        try { data = JSON.parse(marker.dataset.eventData || '{}'); } catch (e) { data = {}; }
        const finish = () => {
          const first = !marker.classList.contains('is-done');
          state.setFlag(marker.dataset.eventKey, true);
          marker.classList.add('is-done');
          const sub = marker.querySelector('.seb-sub');
          if (sub) sub.textContent = '다시 보기';
          if (first) {
            container.querySelectorAll('.is-event-hidden').forEach((el) => el.classList.remove('is-event-hidden'));
            this.bindStoryEvents(container);
            setTimeout(() => marker.nextElementSibling?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
          }
        };
        if (data.kind === 'chase') {
          const scenes = (data.lines || []).map((l) => l.match(/^\[장면\s*:\s*(.+)\]$/)).filter(Boolean).map((m) => {
            const parts = m[1].split('|').map((x) => x.trim());
            const ci = parts.findIndex((x) => /^단서\s*:/.test(x));
            const clue = ci >= 0 ? { id: parts[ci].replace(/^단서\s*:\s*/, ''), title: parts[ci + 1] || '', summary: parts[ci + 2] || '', icon: parts[ci + 3] || '🧵' } : null;
            return { image: parts[0], text: ci === 1 ? '' : parts[1] || '', clue };
          });
          openChaseSequence({
            scenes,
            playAudio: play(),
            onClue: (clue) => {
              if (!clue?.id) return;
              const known = (CODEX_DATA || []).find((c) => c.id === clue.id);
              state.unlockCodex(clue.id, known ? {} : { title: clue.title, summary: clue.summary, description: clue.summary, icon: clue.icon, category: 'clue', relatedEpisode: state.getCurrentEpisodeId?.() });
              this.playAudio('codexUnlock');
              this.showToast(`[메모] '${clue.title || known?.title}' 단서가 수첩에 등록되었습니다!`, 'success', '🔍');
            },
            onDone: finish
          });
        } else {
          const lines = data.lines || [];
          const pick = lines.map((l) => l.match(/^\[오파츠고르기\s*:\s*(.+)\]$/)).find(Boolean);
          const pp = pick ? pick[1].split('|').map((x) => x.trim()) : [];
          openShopSequence({
            lines,
            callText: data.label,
            playAudio: play(),
            onBuy: (itemId, costArg) => {
              if (!itemId) return;
              const known = (INVENTORY_ITEMS || []).find((it) => it.id === itemId);
              const alreadyHad = Boolean(state.hasItem?.(itemId));
              if (!alreadyHad) {
                state.addItem({ id: itemId, name: known?.name || pp[0], desc: known?.desc || pp[1], icon: known?.icon || pp[2], quantity: 1, type: known?.type || 'item' });
              }
              const cost = Number(costArg ?? pp[3]) || 0;
              if (!alreadyHad && cost > 0 && typeof state.modifyStat === 'function') {
                state.modifyStat('stamina', -cost);
              }
              this.showToast(`[${known?.name || pp[0]}] 오파츠를 획득했습니다!${!alreadyHad && cost > 0 ? ` (줄 -${cost})` : ''}`, 'success', pp[2] || '🎁');
            },
            onDone: finish
          });
        }
      });
    });
  }

  /** [장면전환] 줄: 그 뒤 본문을 숨겨 두었다가, 줄이 화면에 들어오면 전환 연출과 함께 이어서 보여 준다. */
  bindSceneTransitions(container) {
    this._sceneTransitionObservers?.forEach((o) => o.disconnect());
    this._sceneTransitionObservers = [];
    const markers = [...(container?.querySelectorAll('[data-scene-transition]') || [])];
    if (!markers.length) return;
    const marker = markers[0]; // 한 번에 하나씩: 앞의 전환이 끝나야 다음 전환이 보이게 된다
    const hidden = [];
    let node = marker;
    while (node && node !== container) {
      let next = node.nextElementSibling;
      while (next) {
        if (!next.classList.contains('is-scene-hidden')) {
          next.classList.add('is-scene-hidden');
          hidden.push(next);
        }
        next = next.nextElementSibling;
      }
      node = node.parentElement;
    }
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      obs.disconnect();
      marker.removeAttribute('data-scene-transition');
      let seq = null;
      try { seq = marker.dataset.sceneSeq ? JSON.parse(marker.dataset.sceneSeq) : null; } catch (e) { seq = null; }
      const sequence = (seq?.lines || []).map((line) => {
        const st = line.match(/^\[(.+)\]$/);
        return st ? { type: 'status', text: st[1] } : { type: 'text', text: line };
      });
      playChapterTransition({
        sequence,
        possum: Boolean(seq?.possum),
        sound: this.soundEnabled,
        clickVolume: 0.35,
        switchClick: true,
        holdMs: 500,
        onCovered: () => {
          hidden.forEach((el) => el.classList.remove('is-scene-hidden'));
          marker.scrollIntoView({ block: 'start' });
          this.bindSceneTransitions(container);
        }
      });
    };
    const obs = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      if (document.querySelector('.chapter-transition.is-visible')) { setTimeout(() => { obs.unobserve(marker); obs.observe(marker); }, 400); return; }
      setTimeout(play, 250);
    }, { threshold: 0 });
    obs.observe(marker);
    this._sceneTransitionObservers.push(obs);
  }

  getStoryScroller(el) {
    let e = el;
    while (e && e !== document.body) {
      const cs = getComputedStyle(e);
      if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight) return e;
      e = e.parentElement;
    }
    return null;
  }

  keepInView(el, scroller) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const viewBottom = scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight;
    if (r.bottom > viewBottom - 120) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  showBlackoutOverlay(lines = [], onClose = null) {
    document.querySelector('.story-blackout-overlay')?.remove();
    const FIRST_DELAY = 1000;
    const STEP = 1600;
    const overlay = document.createElement('div');
    overlay.className = 'story-blackout-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.innerHTML = `
      <div class="story-blackout-lines">
        ${lines.map((html, i) => `<p class="novel-p novel-status-line story-blackout-line" style="animation-delay:${FIRST_DELAY + i * STEP}ms"><span class="novel-status-text">${html}</span></p>`).join('')}
      </div>
      <div class="story-blackout-hint" style="animation-delay:${FIRST_DELAY + lines.length * STEP + 450}ms">화면을 탭하세요</div>
    `;
    document.body.appendChild(overlay);
    this.playAudio?.('codexUnlock');
    let readyAt = Date.now() + FIRST_DELAY + lines.length * STEP;
    const close = () => {
      // 상태창이 다 뜨기 전에 탭하면: 남은 줄을 바로 모두 띄우고, 한 번 더 탭하면 닫힘
      if (Date.now() < readyAt) {
        overlay.querySelectorAll('.story-blackout-line, .story-blackout-hint').forEach((el) => {
          el.style.animationDelay = '0ms';
        });
        readyAt = Date.now() + 250;
        return;
      }
      if (overlay.classList.contains('is-leaving')) return;
      overlay.classList.add('is-leaving');
      if (typeof onClose === 'function') onClose();
      setTimeout(() => overlay.remove(), 600);
    };
    overlay.addEventListener('click', close);
  }

  /** "→ 다음: 제목" 버튼 (이모지 없이 화살표만) */
  renderNextButtonHtml(title, attrs = '') {
    return `
      <button type="button" class="story-choice-btn next-episode-btn is-conclusion-ready" ${attrs}>
        <div class="choice-main">
          <span class="choice-marker next-arrow" aria-hidden="true">→</span>
          <span class="choice-text">다음: ${escapeHtml(title)}</span>
        </div>
      </button>
    `;
  }

  parseStoryParagraph(p, index, nodeId) {
    let content = String(p ?? '');
    let trimmed = content.trim();
    // 빈 문단 = 장면 사이의 여백
    if (!trimmed) return '<div class="novel-scene-gap" aria-hidden="true"></div>';

    // 0. Check conditional paragraph: [조건: 조건식 | 문단 내용] or [상황: ... | ...]
    const condMatch = trimmed.match(/^\[(?:조건|상황|분기|IF)\s*:\s*([^\|\]]+?)\s*\|\s*([\s\S]+)\]$/i);
    if (condMatch) {
      const conditionExpr = condMatch[1].trim();
      const conditionalContent = condMatch[2].trim();
      const isMet = this.evaluateParagraphCondition(conditionExpr, nodeId);
      if (!isMet) {
        return '';
      }
      p = conditionalContent;
      content = conditionalContent;
      trimmed = content.trim();
    }

    // 0.4. Check inline Next Episode tag: [다음회차: ep2 | 다음 회차로 이동하기]
    const nextEpMatch = trimmed.match(/^\[(?:다음회차|다음 회차|다음화|NEXT_EPISODE)\s*:\s*(.+?)\]$/i);
    if (nextEpMatch) {
      const parts = nextEpMatch[1].split('|').map((s) => s.trim());
      const epId = parts[0] || 'ep2';
      const nextEp = STORY_EPISODES[epId];
      const nextTitle = parts[1] || nextEp?.title || epId;
      return `
        <div class="story-next-episode-inline" style="margin: 18px 0;">
          ${this.renderNextButtonHtml(nextTitle, `data-hub-action="goto-next-episode" data-next-episode-id="${escapeHtml(epId)}" style="width: 100%;"`)}
        </div>
      `;
    }

    // 0.5. Check Exploration Hub Briefing Card tag: [브리핑카드] or [브리핑카드: 정답장면ID | 추론주제]
    const briefingMatch = trimmed.match(/^\[(?:브리핑카드|브리핑 카드|탐사브리핑|탐사 브리핑|탐사허브|BRIEFING)(?:\s*:\s*(.*?))?\]$/i);
    if (briefingMatch) {
      const rawArgs = (briefingMatch[1] || '').trim();
      const parts = rawArgs ? rawArgs.split('|').map((s) => s.trim()) : [];
      const conclusionNodeId = parts[0] || '';
      const deductionTopic = parts[1] || '';
      return this.renderBriefingCardHtml(conclusionNodeId, deductionTopic);
    }

    // Check quiz answer tag: [정답입력: topicQuery | acceptedAnswers | successMsg | nextNodeId | successSceneId | failSceneId]
    const quizMatch = trimmed.match(/^\[(?:정답입력|퀴즈입력|퀴즈|정답판정|QUIZ)\s*:\s*(.+?)\]$/i);
    if (quizMatch) {
      const parts = quizMatch[1].split('|').map(s => s.trim());
      const rawTopic = parts[0] || '약초 퀴즈';
      const customAnswersStr = parts[1] || '';
      const successMsg = parts[2] || '✨ 정답입니다! 수수께끼를 훌륭하게 해결했습니다.';
      let nextNodeId = parts[3] || '';
      let successSceneId = '';
      let failSceneId = '';

      if (parts.length >= 6) {
        nextNodeId = parts[3] || '';
        successSceneId = parts[4] || nextNodeId;
        failSceneId = parts[5] || '';
      } else if (parts.length === 5) {
        successSceneId = parts[3] || '';
        failSceneId = parts[4] || '';
        nextNodeId = successSceneId;
      } else {
        successSceneId = parts[3] || '';
        nextNodeId = successSceneId;
      }

      const parentNode = STORY_NODES[nodeId] || {};
      if (!successSceneId) successSceneId = parentNode.successSceneId || nextNodeId || '';
      if (!failSceneId) failSceneId = parentNode.failSceneId || '';

      const existingTopic = CODEX_DATA.find(c => c.id === rawTopic || c.title === rawTopic || (c.keywords && c.keywords.includes(rawTopic))) ||
                            CODEX_DATA.find(c => c.category === 'clue');
      const topicId = existingTopic ? existingTopic.id : (rawTopic.startsWith('clue_') ? rawTopic : `clue_${rawTopic.replace(/\s+/g, '_')}`);
      const topicTitle = existingTopic ? existingTopic.title : rawTopic;
      const topicIcon = existingTopic ? (existingTopic.icon || '🌿') : '🌿';
      const topicDesc = existingTopic ? (existingTopic.summary || existingTopic.description || '수집한 단서를 바탕으로 올바른 정답을 입력하세요.') : '수집한 단서를 바탕으로 올바른 정답을 입력하세요.';

      let acceptedAnswers = [];
      if (customAnswersStr) {
        acceptedAnswers = customAnswersStr.split(',').map(s => s.trim()).filter(Boolean);
      } else if (existingTopic?.answers && existingTopic.answers.length > 0) {
        acceptedAnswers = [...existingTopic.answers];
      } else {
        acceptedAnswers = ['달빛 이끼', '달빛이끼'];
      }

      const quizKey = `quiz_${nodeId}_${index}_${topicId}`;
      const isSolved = Boolean(state.getFlag(quizKey));
      const solvedAns = state.getFlag(`ans_${quizKey}`) || acceptedAnswers[0];

      const answersJson = escapeHtml(JSON.stringify(acceptedAnswers));

      return `
        <div class="story-quiz-widget ${isSolved ? 'is-solved' : ''}" 
             data-quiz-key="${escapeHtml(quizKey)}" 
             data-quiz-topic="${escapeHtml(topicId)}" 
             data-quiz-answers="${answersJson}" 
             data-quiz-success="${escapeHtml(successMsg)}" 
             data-quiz-next="${escapeHtml(nextNodeId)}"
             data-success-scene="${escapeHtml(successSceneId)}"
             data-fail-scene="${escapeHtml(failSceneId)}">
          <div class="quiz-header">
            <div class="quiz-badge-wrap">
              <span class="quiz-badge-icon">${escapeHtml(topicIcon)}</span>
              <strong class="quiz-badge-title">${escapeHtml(topicTitle)}</strong>
              <span class="quiz-badge-sub">정답 추리</span>
            </div>
            <span class="quiz-status-pill">${isSolved ? '✔️ 정답 확인 완료' : '✍️ 정답 입력'}</span>
          </div>
          <div class="quiz-body">
            <div class="quiz-question-box">
              <span class="quiz-q-marker">Q.</span>
              <p class="quiz-q-text">${escapeHtml(topicDesc)}</p>
            </div>
            ${isSolved ? `
              <div class="quiz-solved-banner">
                <span class="solved-sparkle">🎉</span>
                <div class="solved-info">
                  <strong class="solved-congrats">정답 확인 완료!</strong>
                  <p class="solved-desc">${escapeHtml(successMsg)}</p>
                  <span class="solved-ans-badge">입력했던 정답: <b>${escapeHtml(solvedAns)}</b></span>
                </div>
                ${nextNodeId && STORY_NODES[nextNodeId] ? `
                  <button type="button" class="quiz-advance-btn" data-advance-node="${escapeHtml(nextNodeId)}">
                    <span>▶ ${escapeHtml(STORY_NODES[nextNodeId].title || '다음 장면으로')}</span>
                  </button>
                ` : ''}
              </div>
            ` : `
              <div class="quiz-form-row">
                <input type="text" class="quiz-text-input" placeholder="정답을 입력하세요 (예: 식물 이름)" autocomplete="off" />
                <button type="button" class="quiz-submit-btn">
                  <span>확인</span>
                  <span class="btn-check-icon">✓</span>
                </button>
              </div>
              <div class="quiz-feedback-box" style="display:none;"></div>
            `}
          </div>
        </div>
      `;
    }

    // Check item tag: [아이템: itemId_or_name | desc | icon]
    const itemMatch = trimmed.match(/^\[(?:아이템|ITEM)\s*:\s*(.+?)\]$/i);
    if (itemMatch) {
      const parts = itemMatch[1].split('|').map(s => s.trim());
      const rawIdOrName = parts[0] || '미확인 물품';
      
      const existing = INVENTORY_ITEMS.find(i => i.id === rawIdOrName || i.name === rawIdOrName);
      const itemId = existing ? existing.id : (rawIdOrName.startsWith('item_') ? rawIdOrName : `item_${rawIdOrName.replace(/\s+/g, '_')}`);
      const itemName = existing ? existing.name : rawIdOrName;
      const itemDesc = parts[1] || (existing ? existing.desc : '새로운 소지품을 획득했습니다.');
      const itemIcon = parts[2] || (existing ? existing.icon : '🎁');

      const eventKey = `event_item_${nodeId}_${index}_${itemId}`;
      const isNew = !state.getFlag(eventKey);

      const payload = {
        itemId,
        itemName,
        itemDesc,
        itemIcon,
        itemType: existing ? existing.type : 'item'
      };

      return `
        <div class="story-game-widget widget-item ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="item" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge">🎁 아이템 획득</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새로운 소지품 발견' : '✔️ 획득 완료'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon">${escapeHtml(itemIcon)}</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(itemName)}</strong>
              <p class="widget-desc">${escapeHtml(itemDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check item use/consume tag: [아이템사용: itemId_or_name | desc | icon]
    const itemUseMatch = trimmed.match(/^\[(?:아이템사용|아이템소모|아이템삭제|소지품사용|소지품소모|USE_ITEM|CONSUME_ITEM|REMOVE_ITEM)\s*:\s*(.+?)\]$/i);
    if (itemUseMatch) {
      const parts = itemUseMatch[1].split('|').map(s => s.trim());
      const rawIdOrName = parts[0] || '소지품';

      const inv = state.getInventory();
      const existing = inv.find(i => i.id === rawIdOrName || i.name === rawIdOrName) ||
                       INVENTORY_ITEMS.find(i => i.id === rawIdOrName || i.name === rawIdOrName);
      const itemId = existing ? existing.id : (rawIdOrName.startsWith('item_') ? rawIdOrName : `item_${rawIdOrName.replace(/\s+/g, '_')}`);
      const itemName = existing ? existing.name : rawIdOrName;
      const itemDesc = parts[1] || (existing ? (existing.desc || '소지품을 사용하여 상황을 해결했습니다.') : '소지품을 사용했습니다.');
      const itemIcon = parts[2] || (existing ? existing.icon : '🎒');

      const eventKey = `event_item_use_${nodeId}_${index}_${itemId}`;
      const isNew = !state.getFlag(eventKey);

      const payload = {
        itemId,
        existingId: existing?.id,
        itemName,
        itemDesc,
        itemIcon
      };

      return `
        <div class="story-game-widget widget-item widget-item-use ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="item_use" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#2D3748; color:#68D391; border:1px solid rgba(104, 211, 145, 0.4);">🎒 아이템 사용</span>
            <span class="widget-status" data-widget-status="true" style="color:#68D391;">${isNew ? '✨ 소모 대기' : '✔️ 사용 완료'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon" style="background:rgba(104, 211, 145, 0.15); color:#68D391; border:1.5px solid rgba(104, 211, 145, 0.3);">${escapeHtml(itemIcon)}</div>
            <div class="widget-details">
              <strong class="widget-name" style="color:#111827;">${escapeHtml(itemName)} <span class="stat-delta delta-neg" style="color:#E53E3E; font-size:12px; font-weight:700;">-1</span></strong>
              <p class="widget-desc">${escapeHtml(itemDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check stat tag: [스탯: statName +/-amount | desc]
    const statMatch = trimmed.match(/^\[(?:스탯|STAT)\s*:\s*(.+?)\]$/i);
    if (statMatch) {
      const parts = statMatch[1].split('|').map(s => s.trim());
      const statExpression = parts[0] || '마법 +1';
      const statDesc = parts[1] || '능력치에 변화가 생겼습니다.';

      const expMatch = statExpression.match(/^([^\s+-]+)\s*([+-]?\d+)/);
      let statKey = 'magic';
      let delta = 1;
      let statLabel = '마법';

      const statMap = {
        '마법': 'magic', '마력': 'magic', 'magic': 'magic',
        '지식': 'knowledge', '지력': 'knowledge', 'knowledge': 'knowledge',
        '관찰력': 'perception', '관찰': 'perception', 'perception': 'perception',
        '사교력': 'social', '사교': 'social', '화술': 'social', 'persuasion': 'social', 'social': 'social',
        '체력': 'stamina', '줄': 'stamina', 'stamina': 'stamina'
      };
      const labelMap = {
        'magic': '마법',
        'knowledge': '지식',
        'perception': '관찰력',
        'social': '사교력',
        'persuasion': '사교력',
        'stamina': '줄'
      };

      if (expMatch) {
        const rawStat = expMatch[1].trim();
        statKey = statMap[rawStat] || 'magic';
        delta = parseInt(expMatch[2], 10) || 1;
        statLabel = labelMap[statKey] || rawStat;
      }

      const eventKey = `event_stat_${nodeId}_${index}_${statKey}`;
      const isNew = !state.getFlag(eventKey);
      const sign = delta >= 0 ? `+${delta}` : `${delta}`;

      const currentVal = state.getPlayer()?.stats?.[statKey] ?? 0;
      const payload = {
        statKey,
        delta,
        statLabel,
        statDesc
      };

      return `
        <div class="story-game-widget widget-stat ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="stat" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge">⚡ 능력치 변동</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 스탯 갱신!' : '✔️ 반영 완료'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon">📈</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(statLabel)} <span class="stat-delta ${delta >= 0 ? 'delta-pos' : 'delta-neg'}">${sign}</span></strong>
              <p class="widget-desc">${escapeHtml(statDesc)} (현재: ${currentVal})</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check explanation popup tag: [설명창: 제목 | 내용 | 아이콘] or [설명창: 내용 | 아이콘] or [설명창: 내용]
    const explanationMatch = trimmed.match(/^\[(?:설명창|팝업|모달|설명|POPUP|MODAL|EXPLANATION)\s*:\s*(.+?)\]$/i);
    if (explanationMatch) {
      const parts = explanationMatch[1].split('|').map(s => s.trim());
      let title = '';
      let content = '';
      let icon = '💡';
      if (parts.length === 1) {
        content = parts[0];
      } else if (parts.length === 2) {
        if (parts[1].length <= 2 || ['💡', '📌', 'ℹ️', '🔍', '📜', '✨', '🐾', '🎒', '🧪', '🗝️', '🪴'].includes(parts[1])) {
          content = parts[0];
          icon = parts[1];
        } else {
          title = parts[0];
          content = parts[1];
        }
      } else {
        title = parts[0];
        content = parts[1];
        icon = parts[2] || '💡';
      }

      const encodedTitle = escapeHtml(title);
      const encodedContent = escapeHtml(content).replace(/\n/g, '<br>');
      const encodedIcon = escapeHtml(icon);

      return `
        <div class="story-explanation-box">
          <div class="explanation-box-header">
            <span class="explanation-box-icon">${encodedIcon}</span>
            <strong class="explanation-box-title">${encodedTitle || '안내'}</strong>
          </div>
          <div class="explanation-box-content">
            <p>${encodedContent}</p>
          </div>
        </div>
      `;
    }

    // Check character tag: [인물: charName_or_id | desc | icon]
    const charMatch = trimmed.match(/^\[(?:인물|캐릭터|CHARACTER|PERSON)\s*:\s*(.+?)\]$/i);
    if (charMatch) {
      const parts = charMatch[1].split('|').map(s => s.trim());
      const rawIdOrName = parts[0] || '미지의 인물';
      const existing = CODEX_DATA.find(c => c.category === 'character' && (c.id === rawIdOrName || c.title === rawIdOrName || (c.keywords && c.keywords.includes(rawIdOrName))));
      const charId = existing ? existing.id : (rawIdOrName.startsWith('char_') ? rawIdOrName : `char_${rawIdOrName.replace(/\s+/g, '_')}`);
      const charName = existing ? existing.title : rawIdOrName;
      const charDesc = parts[1] || (existing ? (existing.summary || existing.description) : '새로운 인물과 조우했습니다.');
      const charIcon = parts[2] || (existing ? existing.icon : '👤');

      if (!existing) {
        CODEX_DATA.push({
          id: charId,
          category: 'character',
          title: charName,
          icon: charIcon,
          summary: charDesc,
          description: parts[1] || charDesc,
          relatedEpisode: 'ep1',
          unlockedByDefault: false,
          keywords: [charName]
        });
      }

      const eventKey = `event_char_${nodeId}_${index}_${charId}`;
      const isNew = !state.getFlag(eventKey);

      const payload = {
        charId,
        charName,
        charDesc,
        charIcon
      };

      return `
        <div class="story-game-widget widget-character ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="character" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#1E293B; color:#60A5FA; border:1px solid rgba(96, 165, 250, 0.4);">👤 인물 등록</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새 인물 등록!' : '✔️ 도감 등록됨'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon" style="background:rgba(30, 41, 59, 0.85); color:#60A5FA; border-radius:50%; width:44px; height:44px; display:grid; place-items:center; font-size:22px; border:2px solid #60A5FA; overflow:hidden;">${charIcon.includes('/') ? `<img src="${escapeHtml(charIcon)}" style="width:100%; height:100%; object-fit:contain; border-radius:50%;">` : escapeHtml(charIcon)}</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(charName)}</strong>
              <p class="widget-desc">${escapeHtml(charDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check topic tag: [주제: topicTitle_or_id | desc | icon]
    const topicMatch = trimmed.match(/^\[(?:주제|TOPIC)\s*:\s*(.+?)\]$/i);
    if (topicMatch) {
      const parts = topicMatch[1].split('|').map(s => s.trim());
      let topicTitle = '';
      let topicDesc = '';
      let topicIcon = '🌿';
      let topicId = '';

      if (parts.length >= 4) {
        topicId = parts[0];
        topicTitle = parts[1];
        topicDesc = parts[2];
        topicIcon = parts[3];
      } else if (parts.length === 3) {
        topicTitle = parts[0];
        topicDesc = parts[1];
        topicIcon = parts[2];
      } else if (parts.length === 2) {
        topicTitle = parts[0];
        topicDesc = parts[1];
        topicIcon = '🔍';
      } else {
        topicTitle = parts[0];
        topicDesc = '새로운 수사 단서가 등록되었습니다.';
        topicIcon = '🔍';
      }

      let existing = CODEX_DATA.find(c => c.id === topicTitle || c.title === topicTitle || (topicId && (c.id === topicId || c.title === topicId)));
      if (!existing) {
        const cleanTitle = topicTitle.replace(/[\?\!\.\s]/g, '');
        if (cleanTitle) {
          existing = CODEX_DATA.find(c => {
            const cClean = (c.title || '').replace(/[\?\!\.\s]/g, '');
            return cClean.includes(cleanTitle) || cleanTitle.includes(cClean) ||
                   (c.keywords && c.keywords.some(k => k.includes(cleanTitle) || cleanTitle.includes(k)));
          });
        }
      }

      if (existing) {
        topicId = existing.id;
        topicTitle = existing.title || topicTitle;
        if (!topicDesc || topicDesc === '새로운 수사 단서가 등록되었습니다.') {
          topicDesc = existing.summary || existing.description || topicDesc;
        }
        if (parts.length < 3) {
          topicIcon = existing.icon || topicIcon;
        }
      } else if (!topicId) {
        topicId = `clue_${topicTitle.replace(/\s+/g, '_')}`;
      }

      const eventKey = `event_topic_${nodeId}_${index}_${topicId}`;
      const isNew = !state.getFlag(eventKey);

      const payload = {
        topicId,
        topicTitle,
        topicDesc,
        topicIcon
      };

      return `
        <div class="story-game-widget widget-topic ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="topic" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#1E293B; color:#F59E0B; border:1px solid rgba(245, 158, 11, 0.4);">${escapeHtml(topicIcon)} ${escapeHtml(topicTitle)}</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새 단서 발견!' : '✔️ 수첩 등록됨'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon">${escapeHtml(topicIcon)}</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(topicTitle)}</strong>
              <p class="widget-desc">${escapeHtml(topicDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check clue tag: [단서: clueName | parentTopic | desc]
    const clueMatch = trimmed.match(/^\[(?:단서|CLUE|조건|단서조건)\s*:\s*(.+?)\]$/i);
    if (clueMatch) {
      const parts = clueMatch[1].split('|').map(s => s.trim());
      const rawClueName = parts[0];
      const parentName = parts[1] || '';
      const clueDesc = parts[2] || '';

      // Find matching subClue across CODEX_DATA
      let matchedParent = null;
      let matchedClue = null;

      for (const entry of CODEX_DATA) {
        if (parentName && entry.title !== parentName && entry.id !== parentName) continue;
        const found = (entry.subClues || []).find(sc => sc.id === rawClueName || sc.label === rawClueName);
        if (found) {
          matchedParent = entry;
          matchedClue = found;
          break;
        }
      }

      if (!matchedClue) {
        for (const entry of CODEX_DATA) {
          const found = (entry.subClues || []).find(sc => sc.id === rawClueName || sc.label === rawClueName);
          if (found) {
            matchedParent = entry;
            matchedClue = found;
            break;
          }
        }
      }

      // If not a subClue, check if matching a major entry
      if (!matchedClue) {
        const majorEntry = CODEX_DATA.find(c => c.id === rawClueName || c.title === rawClueName);
        if (majorEntry) {
          const topicId = majorEntry.id;
          const eventKey = `event_clue_${nodeId}_${index}_${topicId}`;
          const isNew = !state.getFlag(eventKey);
          const payload = {
            topicId,
            topicTitle: majorEntry.title,
            topicDesc: parts[1] || majorEntry.summary || majorEntry.description,
            topicIcon: majorEntry.icon || '🔍'
          };
          return `
            <div class="story-game-widget widget-topic ${isNew ? 'is-pending-unlock' : ''}"
                 ${isNew ? `data-pending-unlock="true" data-unlock-type="clue_major" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
              <div class="widget-header">
                <span class="widget-badge" style="background:#1E293B; color:#F59E0B; border:1px solid rgba(245, 158, 11, 0.4);">${escapeHtml(majorEntry.icon || '🔍')} ${escapeHtml(majorEntry.title)}</span>
                <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새 단서 발견!' : '✔️ 수첩 등록됨'}</span>
              </div>
              <div class="widget-body">
                <div class="widget-icon">${escapeHtml(majorEntry.icon || '🗂️')}</div>
                <div class="widget-details">
                  <strong class="widget-name">${escapeHtml(majorEntry.title)}</strong>
                  <p class="widget-desc">${escapeHtml(payload.topicDesc)}</p>
                </div>
              </div>
            </div>
          `;
        }
      }

      const clueId = matchedClue ? matchedClue.id : (rawClueName.startsWith('sc_') ? rawClueName : `sc_${rawClueName.replace(/\s+/g, '_')}`);
      const clueLabel = matchedClue ? matchedClue.label : rawClueName;
      const displayParentTitle = matchedParent ? matchedParent.title : (parentName || '수사 주제');
      const displayDesc = clueDesc || (matchedClue ? (matchedClue.desc || matchedClue.conditionDesc) : '수사에 필요한 새로운 단서를 획득했습니다.');

      const eventKey = `event_cluecond_${nodeId}_${index}_${clueId}`;
      const isNew = !state.getFlag(eventKey);

      const payload = {
        clueId,
        clueLabel,
        matchedClueId: matchedClue?.id,
        parentCodexId: matchedParent?.id,
        displayParentTitle,
        displayDesc
      };

      return `
        <div class="story-game-widget widget-clue ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="clue" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#2D323F; color:#D4AF37; border:1px solid rgba(212, 175, 55, 0.6);">🔘 단서 발견</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새 단서 획득!' : '✔️ 메모 보드 등록됨'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon" style="background:rgba(45, 50, 63, 0.85); color:#D4AF37; border-radius:50%; width:44px; height:44px; display:grid; place-items:center; font-size:20px; border:2px solid #D4AF37;">🔘</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(clueLabel)} <span style="font-size:11px; font-weight:600; padding:2px 6px; background:rgba(0,0,0,0.25); border-radius:4px; color:var(--text-muted); margin-left:6px;">주제: ${escapeHtml(displayParentTitle)}</span></strong>
              <p class="widget-desc">${escapeHtml(displayDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check tile record tag: [기록: tileName | recordId | text] or [기록: tileName | text] or [기록: recordId]
    const recordMatch = trimmed.match(/^\[(?:추가기록|세부기록|기록추가|새기록|기록|정보|RECORD|INFO)\s*:\s*(.+?)\]$/i);
    if (recordMatch) {
      const parts = recordMatch[1].split('|').map(s => s.trim());
      let targetTile = null;
      let targetRecord = null;
      let recordId = '';
      let recordText = '';

      if (parts.length === 1) {
        const query = parts[0];
        for (const entry of CODEX_DATA) {
          for (const sub of (entry.subItems || [])) {
            const rec = (sub.records || []).find(r => r.id === query);
            if (rec) {
              targetTile = sub;
              targetRecord = rec;
              recordId = rec.id;
              recordText = rec.text;
              break;
            }
          }
          if (targetTile) break;
        }
        if (!targetTile) {
          recordId = `rec_${query.replace(/\s+/g, '_')}`;
          recordText = query;
        }
      } else if (parts.length === 2) {
        const tileQuery = parts[0];
        const detailQuery = parts[1];
        for (const entry of CODEX_DATA) {
          const sub = (entry.subItems || []).find(s => s.id === tileQuery || s.label === tileQuery);
          if (sub) {
            targetTile = sub;
            const rec = (sub.records || []).find(r => r.id === detailQuery);
            if (rec) {
              targetRecord = rec;
              recordId = rec.id;
              recordText = rec.text;
            } else {
              recordId = `rec_${tileQuery}_${detailQuery.slice(0, 10).replace(/\s+/g, '_')}`;
              recordText = detailQuery;
            }
            break;
          }
        }
        if (!targetTile) {
          recordId = `rec_${tileQuery}_${detailQuery.slice(0, 10).replace(/\s+/g, '_')}`;
          recordText = detailQuery;
        }
      } else {
        const tileQuery = parts[0];
        for (const entry of CODEX_DATA) {
          const sub = (entry.subItems || []).find(s => s.id === tileQuery || s.label === tileQuery);
          if (sub) { targetTile = sub; break; }
        }
        recordId = parts[1];
        recordText = parts[2];
      }

      const eventKey = `event_rec_${nodeId}_${index}_${recordId}`;
      const isNew = !state.getFlag(eventKey);
      const targetTileLabel = targetTile ? targetTile.label : parts[0];

      const payload = {
        recordId,
        tileId: targetTile ? targetTile.id : parts[0],
        recordText,
        targetTileLabel
      };

      return `
        <div class="story-game-widget widget-record ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="record" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#1E293B; color:#60A5FA; border:1px solid rgba(96, 165, 250, 0.4);">📝 추가 조사 기록</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새 정보 기록!' : '✔️ 수첩에 기록됨'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon" style="background:rgba(30, 41, 59, 0.85); color:#60A5FA; border-radius:50%; width:44px; height:44px; display:grid; place-items:center; font-size:20px; border:2px solid #60A5FA;">📝</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(targetTileLabel)}</strong>
              <p class="widget-desc">${escapeHtml(recordText)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Check sub-item / detail tile tag: [세부타일: parentTopic | subItemName | desc] or [세부타일: subItemName | parentTopic | desc]
    const subItemMatch = trimmed.match(/^\[(?:세부타일|소분류|소분류타일|세부키워드|세부단서|SUBITEM|SUB_ITEM|DETAIL_TILE)\s*:\s*(.+?)\]$/i);
    if (subItemMatch) {
      const parts = subItemMatch[1].split('|').map(s => s.trim());
      let parentQuery = '';
      let subItemLabel = '';
      let subItemDesc = '';

      if (parts.length >= 3) {
        // [세부타일: 대분류 | 소분류명 | 설명] or [세부타일: 소분류명 | 대분류 | 설명]
        const entry0 = CODEX_DATA.find(c => c.id === parts[0] || c.title === parts[0]);
        const entry1 = CODEX_DATA.find(c => c.id === parts[1] || c.title === parts[1]);
        if (entry0 && !entry1) {
          parentQuery = parts[0];
          subItemLabel = parts[1];
        } else if (!entry0 && entry1) {
          parentQuery = parts[1];
          subItemLabel = parts[0];
        } else {
          parentQuery = parts[0];
          subItemLabel = parts[1];
        }
        subItemDesc = parts.slice(2).join(' | ');
      } else if (parts.length === 2) {
        const entry0 = CODEX_DATA.find(c => c.id === parts[0] || c.title === parts[0]);
        const entry1 = CODEX_DATA.find(c => c.id === parts[1] || c.title === parts[1]);
        if (entry0 && !entry1) {
          parentQuery = parts[0];
          subItemLabel = parts[1];
        } else if (!entry0 && entry1) {
          parentQuery = parts[1];
          subItemLabel = parts[0];
        } else {
          parentQuery = parts[0];
          subItemLabel = parts[1];
        }
        subItemDesc = `${subItemLabel}에 대한 세부 조사 정보입니다.`;
      } else {
        subItemLabel = parts[0];
        subItemDesc = `${subItemLabel}에 대한 세부 조사 정보입니다.`;
      }

      // Find parent CODEX entry
      let parentEntry = null;
      if (parentQuery) {
        parentEntry = CODEX_DATA.find(c => c.id === parentQuery || c.title === parentQuery);
        if (!parentEntry) {
          const cleanP = parentQuery.replace(/[\?\!\.\s]/g, '');
          parentEntry = CODEX_DATA.find(c => {
            const cleanC = (c.title || '').replace(/[\?\!\.\s]/g, '');
            return cleanC && (cleanC.includes(cleanP) || cleanP.includes(cleanC));
          });
        }
      }
      if (!parentEntry) {
        parentEntry = CODEX_DATA.find(c => c.category === 'clue') || CODEX_DATA[0];
      }

      if (parentEntry) {
        parentEntry.subItems = parentEntry.subItems || [];
      }

      // Find if this subItem already exists
      let existingSubItem = parentEntry ? parentEntry.subItems.find(s => s.id === subItemLabel || s.label === subItemLabel) : null;
      if (!existingSubItem) {
        for (const entry of CODEX_DATA) {
          const found = (entry.subItems || []).find(s => s.id === subItemLabel || s.label === subItemLabel);
          if (found) {
            existingSubItem = found;
            parentEntry = entry;
            break;
          }
        }
      }

      const subId = existingSubItem ? existingSubItem.id : (subItemLabel.startsWith('sub_') ? subItemLabel : `sub_${subItemLabel.replace(/\s+/g, '_')}`);
      const finalLabel = existingSubItem ? (existingSubItem.label || subItemLabel) : subItemLabel;
      const finalDesc = subItemDesc || (existingSubItem ? (existingSubItem.desc || existingSubItem.description) : `${finalLabel}에 대한 세부 정보입니다.`);

      if (!existingSubItem && parentEntry) {
        existingSubItem = {
          id: subId,
          label: finalLabel,
          sub: '세부 타일',
          desc: finalDesc,
          records: [
            { id: `rec_${subId}_1`, title: `${finalLabel} 발견`, text: finalDesc, unlockedByDefault: false }
          ],
          unlockedByDefault: false
        };
        parentEntry.subItems.push(existingSubItem);
      } else if (existingSubItem) {
        if (subItemDesc && !existingSubItem.desc) existingSubItem.desc = subItemDesc;
      }

      const eventKey = `event_subitem_${nodeId}_${index}_${subId}`;
      const isNew = !state.getFlag(eventKey);
      const displayParentTitle = parentEntry?.title || parentQuery || '';

      const payload = {
        subId,
        finalLabel,
        finalDesc,
        parentId: parentEntry?.id,
        parentTitle: parentEntry?.title
      };

      return `
        <div class="story-game-widget widget-subitem ${isNew ? 'is-pending-unlock' : ''}"
             ${isNew ? `data-pending-unlock="true" data-unlock-type="subitem" data-unlock-event="${escapeHtml(eventKey)}" data-unlock-payload="${escapeHtml(JSON.stringify(payload))}"` : ''}>
          <div class="widget-header">
            <span class="widget-badge" style="background:#1E293B; color:#E2E8F0; border:1px solid rgba(226, 232, 240, 0.4);">⬜ 새로운 정보</span>
            <span class="widget-status" data-widget-status="true">${isNew ? '✨ 새로 등록됨' : '✔️ 수첩에 등록됨'}</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon" style="background:#F8FAFC; color:#0F172A; border-radius:8px; width:44px; height:44px; display:grid; place-items:center; font-size:20px; font-weight:800; border:2px solid #CBD5E1; box-shadow:0 2px 8px rgba(0,0,0,0.15);">⬜</div>
            <div class="widget-details">
              <div class="widget-name" style="display:flex; align-items:baseline; gap:8px; flex-wrap:wrap;">
                <strong style="color:var(--text-main); font-size:15px;">${escapeHtml(finalLabel)}</strong>
                ${displayParentTitle ? `<span style="font-size:12px; font-weight:500; color:#94A3B8;">${escapeHtml(displayParentTitle)}</span>` : ''}
              </div>
              <p class="widget-desc" style="margin:4px 0 0 0; font-size:13px; line-height:1.5; color:var(--text-muted);">${escapeHtml(finalDesc)}</p>
            </div>
          </div>
        </div>
      `;
    }

    // 본문 이미지: [이미지: 파일경로 | 캡션 | 크기]
    //  - 파일 이름만 쓰면 assets/images/story/ 폴더에서 찾습니다. 예) [이미지: robe.webp]
    //  - 크기: 작게 / 중간 / 꽉 (생략하면 본문 폭에 맞춤)
    const imageMatch = trimmed.match(/^\[(?:이미지|사진|그림|삽화|IMAGE|IMG)\s*:\s*(.+?)\]$/i);
    if (imageMatch) {
      const parts = imageMatch[1].split('|').map((s) => s.trim());
      const rawSrc = parts[0] || '';
      if (!rawSrc) return '';
      // 그림이 아직 없을 때: 파일 이름 대신 이모지를 쓰면 네모 칸에 이모지를 띄웁니다. 예) [이미지: 🍞 | 딱딱한 돌빵]
      if (!/[./]/.test(rawSrc) && /\p{Extended_Pictographic}/u.test(rawSrc)) {
        const phCaption = parts[1] || '';
        return `
          <figure class="novel-figure is-placeholder">
            <div class="novel-figure-placeholder" role="img" aria-label="${escapeHtml(phCaption || '그림 자리')}">${escapeHtml(rawSrc)}</div>
            ${phCaption ? `<figcaption>${this.formatNovelText(phCaption)}</figcaption>` : ''}
          </figure>
        `;
      }
      const src = /^(?:https?:|data:|\.{0,2}\/)/i.test(rawSrc) || rawSrc.includes('/')
        ? rawSrc
        : `assets/images/story/${rawSrc}`;
      const caption = parts[1] || '';
      const sizeWord = (parts[2] || '').toLowerCase();
      let sizeClass = '';
      if (/작게|small|s$/.test(sizeWord)) sizeClass = 'is-small';
      else if (/중간|보통|medium|m$/.test(sizeWord)) sizeClass = 'is-medium';
      else if (/꽉|전체|full|wide/.test(sizeWord)) sizeClass = 'is-full';
      return `
        <figure class="novel-figure ${sizeClass}">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(caption || '본문 삽화')}" loading="lazy" decoding="async"
               onerror="this.closest('figure').classList.add('is-broken')">
          ${caption ? `<figcaption>${this.formatNovelText(caption)}</figcaption>` : ''}
          <span class="novel-figure-missing">이미지를 찾을 수 없습니다: ${escapeHtml(rawSrc)}</span>
        </figure>
      `;
    }

    // 돈: [돈: 250실 | 부모님께 받은 용돈]  (단위는 실, 빼려면 -5실)
    //  처음 읽을 때 한 번만 주머니에 더해집니다.
    const moneyMatch = trimmed.match(/^\[(?:돈|용돈|MONEY)\s*:\s*(.+?)\]$/i);
    if (moneyMatch) {
      const parts = moneyMatch[1].split('|').map((s) => s.trim());
      const unitKey = { '실': 'gold' }; // 저장 값 이름은 그대로 gold
      const delta = {};
      const labelParts = [];
      for (const m of parts[0].matchAll(/([+-]?\d+)\s*(실|골드)?/g)) {
        if (!m[0].trim()) continue;
        m[2] = '실';
        delta[unitKey[m[2]]] = (delta[unitKey[m[2]]] || 0) + Number(m[1]);
        labelParts.push(`${m[1].replace('+', '')}${m[2]}`);
      }
      const eventKey = `event_money_${nodeId}_${index}`;
      if (!state.getFlag(eventKey) && labelParts.length) {
        state.setFlag(eventKey, true);
        state.addMoney(delta);
        const isLoss = Object.values(delta).some((v) => v < 0);
        setTimeout(() => {
          this.showToast?.(`${labelParts.join(' ')}${isLoss ? '을 썼습니다.' : '이 주머니에 들어왔습니다.'}`, 'success', '💰');
          this.playAudio?.('itemPickup');
        }, 300);
      }
      return `
        <div class="story-game-widget widget-item widget-money">
          <div class="widget-header">
            <span class="widget-badge">💰 돈</span>
          </div>
          <div class="widget-body">
            <div class="widget-icon">💰</div>
            <div class="widget-details">
              <strong class="widget-name">${escapeHtml(labelParts.join(' '))}</strong>
              ${parts[1] ? `<p class="widget-desc">${escapeHtml(parts[1])}</p>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    // 암전: [암전] 한 줄 → 바로 뒤의 상태창 줄들을 검은 화면 위에 띄웁니다.
    //  [암전: 8] 처럼 숫자를 붙이면 바로 앞 8문단만 타이핑하고, 그 앞은 그냥 보여 줍니다. (긴 본문용)
    // 장면 전환: [장면전환] 한 줄 → 이 줄이 화면에 들어오면 손전등이 켜지는 전환 연출(딸깍 소리)을 보여 주고, 그 뒤 본문을 이어서 보여 줍니다.
    if (/^\[(?:장면전환|손전등)\]$/.test(trimmed)) {
      return '<div class="story-scene-transition-marker" data-scene-transition aria-hidden="true"></div>';
    }

    // 화면 효과: [화면효과: 어둠 | 보라불꽃 | 끝] — 이 줄이 화면에 들어오면 화면 전체 분위기를 바꾼다.
    const fxMatch = trimmed.match(/^\[화면효과\s*:\s*(.+?)\]$/);
    if (fxMatch) {
      return `<div class="story-fx-marker" data-story-fx="${escapeHtml(fxMatch[1].trim())}" aria-hidden="true"></div>`;
    }

    const blackoutMatch = trimmed.match(/^\[(?:암전|BLACKOUT)(?:\s*:\s*(\d+))?\]$/i);
    if (blackoutMatch) {
      const typeLast = blackoutMatch[1] ? ` data-type-last="${Number(blackoutMatch[1])}"` : '';
      return `<div class="story-blackout-marker" data-blackout${typeLast} aria-hidden="true"></div>`;
    }

    // 기능 해금: [기능해금: 주머니] — 튜토리얼에서 잠긴 기능을 여는 줄 (featureLocks.js)
    //  본문을 읽다가 이 줄이 화면에 들어오는 순간 해금되고, 주머니라면 "주머니를 열어보세요" 안내가 뜹니다.
    //  (본문이 아닌 곳, 예를 들어 조사 지점 설명 안에 쓰면 바로 해금됩니다.)
    const featureUnlockMatch = trimmed.match(/^\[(?:기능해금|해금|UNLOCK)\s*:\s*(.+?)\]$/i);
    if (featureUnlockMatch) {
      const parts = featureUnlockMatch[1].split('|').map((s) => s.trim());
      const featureName = parts[0];
      const message = parts[1];
      const statusHtml = message
        ? `<p class="novel-p novel-status-line"><span class="novel-status-text">${this.formatNovelText(message)}</span></p>`
        : '';
      const mapTutorialPending = ['지도', 'pocket_map'].includes(featureName) && !state.getFlag('tutorial_map_done');
      const statsTutorialPending = ['스탯', 'pocket_stats'].includes(featureName) && !state.getFlag('tutorial_stats_done');
      if (!mapTutorialPending && !statsTutorialPending && state.isFeatureUnlocked(featureName) && (!['주머니', 'pocket'].includes(featureName) || state.hasPocket())) {
        return statusHtml;
      }
      return `<div class="story-feature-unlock" data-feature-unlock="${escapeHtml(featureName)}" aria-hidden="true"></div>${statusHtml}`;
    }

    // 상태창 글씨: 대괄호만으로 감싼 한 줄  예) [좌표를 탐색합니다….]
    //  - "이름: 내용" 처럼 콜론이 붙은 대괄호는 다른 태그이므로 제외합니다.
    //  - 콜론을 쓰고 싶으면 [상태창: 내용] 으로 쓰면 됩니다.
    const statusExplicit = trimmed.match(/^\[(?:상태창|시스템|SYSTEM|STATUS)\s*:\s*([\s\S]+?)\]$/i);
    const statusBare = trimmed.match(/^\[([^\[\]]+)\]$/);
    const statusInner = statusExplicit
      ? statusExplicit[1]
      : (statusBare && !/^[^\s:：|]{1,15}\s*[:：]/.test(statusBare[1].trim()) ? statusBare[1] : null);
    if (statusInner !== null && statusInner.trim()) {
      return `<p class="novel-p novel-status-line"><span class="novel-status-text">${this.formatNovelText(statusInner.trim())}</span></p>`;
    }

    // Check paragraph formatting: Center alignment and Typewriter paragraph
    let isCenter = false;
    let isTypewriter = false;
    content = String(p ?? '');

    // Unpack outer wrappers iteratively (in case both [가운데: [타이핑: ...]] or [타이핑: [가운데: ...]] are used)
    for (let iter = 0; iter < 3; iter++) {
      const currentTrimmed = content.trim();

      // Center tags: [가운데: ...] or [중앙: ...] or [center: ...]
      const centerColonMatch = currentTrimmed.match(/^\[(?:가운데|중앙|CENTER)\s*:\s*([\s\S]+?)\]$/i);
      if (centerColonMatch) {
        isCenter = true;
        content = centerColonMatch[1];
        continue;
      }
      const centerPrefixMatch = currentTrimmed.match(/^\[(?:가운데|중앙|CENTER)\]\s*([\s\S]*)$/i);
      if (centerPrefixMatch) {
        isCenter = true;
        content = centerPrefixMatch[1];
        continue;
      }

      // Typewriter tags: [타이핑: ...] or [타자기: ...] or [typewriter: ...]
      const twColonMatch = currentTrimmed.match(/^\[(?:타이핑|타자기|TYPEWRITER)\s*:\s*([\s\S]+?)\]$/i);
      if (twColonMatch) {
        isTypewriter = true;
        content = twColonMatch[1];
        continue;
      }
      const twPrefixMatch = currentTrimmed.match(/^\[(?:타이핑|타자기|TYPEWRITER)\]\s*([\s\S]*)$/i);
      if (twPrefixMatch) {
        isTypewriter = true;
        content = twPrefixMatch[1];
        continue;
      }

      break;
    }

    const formattedContent = this.formatNovelText(content);
    const classes = ['novel-p'];
    if (isCenter) classes.push('novel-p-center');
    if (isTypewriter) classes.push('novel-p-typewriter');

    return `<p class="${classes.join(' ')}" ${isTypewriter ? 'data-typewriter-paragraph="true"' : ''}>${formattedContent}</p>`;
  }

  formatNovelText(rawText) {
    if (!rawText) return '';
    let text = escapeHtml(String(rawText));

    // 1. Glowing text: [빛: 텍스트] or [빛: 색상 | 텍스트]
    text = text.replace(/\[(?:빛|글로우|빛무리|오파츠|GLOW)\s*:\s*([^\]]+?)\]/gi, (match, inner) => {
      const parts = inner.split('|').map((s) => s.trim());
      let colorClass = 'novel-glow-gold';
      let content = parts[0];
      if (parts.length > 1) {
        const col = parts[0].toLowerCase();
        content = parts.slice(1).join('|');
        if (col.includes('파랑') || col.includes('blue') || col.includes('청') || col.includes('마력')) {
          colorClass = 'novel-glow-blue';
        } else if (col.includes('보라') || col.includes('purple') || col.includes('자색')) {
          colorClass = 'novel-glow-purple';
        } else if (col.includes('빨강') || col.includes('red') || col.includes('적') || col.includes('위험')) {
          colorClass = 'novel-glow-red';
        } else if (col.includes('초록') || col.includes('green') || col.includes('생명')) {
          colorClass = 'novel-glow-green';
        }
      }
      return `<span class="novel-glow-text ${colorClass}">${content}</span>`;
    });

    // 2. Inline Typewriter: [타이핑: 텍스트]
    text = text.replace(/\[(?:타이핑|타자기|TYPE)\s*:\s*([^\]]+?)\]/gi, (match, inner) => {
      return `<span class="novel-inline-typewriter" data-inline-typewriter="true">${inner}</span>`;
    });

    // 3. Bold: **텍스트** or [볼드: 텍스트] or [굵게: 텍스트]
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong class="novel-bold">$1</strong>');
    text = text.replace(/\[(?:볼드|굵게|BOLD)\s*:\s*([^\]]+?)\]/gi, '<strong class="novel-bold">$1</strong>');

    // 4. Italic: *텍스트* or _텍스트_ or [기울기: 텍스트] or [이탤릭: 텍스트]
    text = text.replace(/(\*|_)([^\*_\n]+?)\1/g, '<em class="novel-italic">$2</em>');
    text = text.replace(/\[(?:기울기|이탤릭|기울임|ITALIC)\s*:\s*([^\]]+?)\]/gi, '<em class="novel-italic">$1</em>');

    return text;
  }

  evaluateParagraphCondition(conditionExpr, nodeId) {
    if (!conditionExpr || conditionExpr === '기본' || conditionExpr.toLowerCase() === 'else') {
      return true;
    }

    const s = conditionExpr.trim();

    // 1. Tile record count: e.g. "타일기록 >= 2", "타일정보 == 0", "세부타일 >= 1", "기록 >= 1"
    const tileRecordCountMatch = s.match(/^(?:타일기록|타일정보|세부타일|세부기록|기록|tileRecords)\s*(>=|<=|>|<|==|!=)\s*(\d+)$/i);
    if (tileRecordCountMatch) {
      const op = tileRecordCountMatch[1];
      const targetVal = parseInt(tileRecordCountMatch[2], 10);
      const unlockedCount = Object.keys(state.getUnlockedTileRecords() || {}).length;
      return this.compareConditionNumbers(unlockedCount, op, targetVal);
    }

    // 2. Specific tile record unlocked: e.g. "기록: recordId" or "세부타일: recordId"
    const specificTileMatch = s.match(/^(?:기록|세부타일|tileRecord)\s*:\s*(.+)$/i);
    if (specificTileMatch) {
      const recId = specificTileMatch[1].trim();
      return state.isTileRecordUnlocked(recId);
    }

    // 3. Clues count: e.g. "단서 >= 2"
    const clueCountMatch = s.match(/^(?:단서|단서수|clues)\s*(>=|<=|>|<|==|!=)\s*(\d+)$/i);
    if (clueCountMatch) {
      const op = clueCountMatch[1];
      const targetVal = parseInt(clueCountMatch[2], 10);
      const unlockedClues = Object.keys(state.data.unlockedCodex || {}).length;
      return this.compareConditionNumbers(unlockedClues, op, targetVal);
    }

    // 4. Specific clue: e.g. "단서: clueId"
    const specificClueMatch = s.match(/^(?:단서|clue)\s*:\s*(.+)$/i);
    if (specificClueMatch) {
      const clueId = specificClueMatch[1].trim();
      return state.isClueConditionUnlocked(clueId) || Boolean(state.data.unlockedCodex?.[clueId]);
    }

    // 5. Item: e.g. "아이템: itemId" or "!아이템: itemId"
    const itemMatch = s.match(/^(!?)(?:아이템|item)\s*:\s*(.+)$/i);
    if (itemMatch) {
      const isNeg = itemMatch[1] === '!';
      const itemId = itemMatch[2].trim();
      const has = state.hasItem(itemId);
      return isNeg ? !has : has;
    }

    // 6. Flag: e.g. "플래그: flagKey" or "!플래그: flagKey"
    const flagMatch = s.match(/^(!?)(?:플래그|flag)\s*:\s*(.+)$/i);
    if (flagMatch) {
      const isNeg = flagMatch[1] === '!';
      const flagKey = flagMatch[2].trim();
      const val = Boolean(state.getFlag(flagKey));
      return isNeg ? !val : val;
    }

    // 7. Stat: e.g. "관찰력 >= 5", "magic > 3"
    const statMatch = s.match(/^([^\s><=!]+)\s*(>=|<=|>|<|==|!=)\s*(\d+)$/);
    if (statMatch) {
      const rawStat = statMatch[1].trim();
      const statMap = {
        '마법': 'magic', '마력': 'magic', 'magic': 'magic',
        '지식': 'knowledge', '지력': 'knowledge', 'knowledge': 'knowledge',
        '관찰력': 'perception', '관찰': 'perception', 'perception': 'perception',
        '사교력': 'social', '사교': 'social', '화술': 'social', 'persuasion': 'social', 'social': 'social',
        '체력': 'stamina', '줄': 'stamina', 'stamina': 'stamina'
      };
      const statKey = statMap[rawStat] || rawStat;
      const op = statMatch[2];
      const targetVal = parseInt(statMatch[3], 10);
      const currentVal = state.getPlayer()?.stats?.[statKey] ?? 0;
      return this.compareConditionNumbers(currentVal, op, targetVal);
    }

    // 8. Revisit / First visit: "재방문", "첫방문"
    if (s === '재방문' || s.toLowerCase() === 'revisit') {
      const history = state.getHistory() || [];
      const visits = history.filter(h => h.nodeId === nodeId).length;
      return visits > 0;
    }
    if (s === '첫방문' || s.toLowerCase() === 'first_visit') {
      const history = state.getHistory() || [];
      const visits = history.filter(h => h.nodeId === nodeId).length;
      return visits === 0;
    }

    return true;
  }

  compareConditionNumbers(a, op, b) {
    switch (op) {
      case '>=': return a >= b;
      case '<=': return a <= b;
      case '>': return a > b;
      case '<': return a < b;
      case '==': return a === b;
      case '!=': return a !== b;
      default: return true;
    }
  }

  getKoreanPostposition(word, withConsonant = '을', withoutConsonant = '를') {
    if (!word) return withoutConsonant;
    const clean = String(word).trim();
    if (!clean) return withoutConsonant;
    const lastChar = clean.slice(-1);
    const code = lastChar.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const hasFinalConsonant = (code - 0xac00) % 28 > 0;
      return hasFinalConsonant ? withConsonant : withoutConsonant;
    }
    return `${withConsonant}(${withoutConsonant})`;
  }

  buildHubReturnSummary(diff) {
    const newClues = diff?.newClues || 0;
    const newChars = diff?.newChars || 0;
    const visited = diff?.visitedLocations || (state.getVisitedLocations ? state.getVisitedLocations() : []) || [];

    let discoveryPart = '';
    if (newClues > 0 && newChars > 0) {
      discoveryPart = `새 단서 ${newClues}개, 인물 ${newChars}명을 발견했다.`;
    } else if (newClues > 0) {
      discoveryPart = `새 단서 ${newClues}개를 발견했다.`;
    } else if (newChars > 0) {
      discoveryPart = `새 인물 ${newChars}명을 발견했다.`;
    } else {
      discoveryPart = `새 단서 0개, 인물 0명을 발견했다.`;
    }

    let locPart = '';
    if (visited.length > 0) {
      const joinedLocs = visited.join(', ');
      const particle = this.getKoreanPostposition(joinedLocs, '을', '를');
      locPart = ` ${joinedLocs}${particle} 탐색했다.`;
    } else {
      locPart = ` 조사를 마쳤다.`;
    }

    return `${discoveryPart}${locPart} 이제 어떡할까?`;
  }

  returnToExplorationHub(locationNameOrId = '') {
    const diff = state.calculateExplorationDiff ? state.calculateExplorationDiff(locationNameOrId) : null;
    const summary = this.buildHubReturnSummary(diff);
    if (state.setHubReturnSummary) {
      state.setHubReturnSummary(summary, diff);
    }

    const currentEp = (state.getCurrentEpisodeId && state.getCurrentEpisodeId()) || 'ep1';
    const hubNodeId =
      STORY_EPISODES[currentEp]?.hubNode ||
      Object.values(STORY_NODES).find((n) => n.episodeId === currentEp && (n.isHubNode || (n.chapter && n.chapter.includes('탐사 허브'))))?.id ||
      STORY_EPISODES[currentEp]?.startNode ||
      (STORY_NODES['story_1795192473432'] ? 'story_1795192473432' : 'ep1_pocket_intro');

    state.setMode('story');
    state.setCurrentNode(hubNodeId);
    this.renderStoryNode(hubNodeId);
  }

  evaluateCondition(condition, choice = null) {
    const reqFlags = choice?.requiresFlags || condition?.requiresFlags;
    if (reqFlags) {
      const flagList = Array.isArray(reqFlags)
        ? reqFlags
        : String(reqFlags).split(',').map((s) => s.trim()).filter(Boolean);
      for (const flag of flagList) {
        if (!state.getFlag(flag)) {
          return {
            met: false,
            reason: `[조건 미달] 관련 단서나 조건(${flag})을 충족하지 못했습니다.`
          };
        }
      }
    }

    if (!condition) return { met: true };

    const player = state.getPlayer();

    if (condition.stat) {
      for (const [statKey, reqVal] of Object.entries(condition.stat)) {
        const currentVal = player.stats[statKey] || 0;
        if (currentVal < reqVal) {
          const statNames = { magic: '마법', knowledge: '지식', perception: '관찰력', social: '사교력', persuasion: '사교력', stamina: '줄' };
          const name = statNames[statKey] || statKey;
          return {
            met: false,
            reason: `[조건 미달] ${name} ${reqVal} 이상 필요 (현재: ${currentVal})`
          };
        }
      }
    }

    if (condition.hasItem) {
      if (!state.hasItem(condition.hasItem)) {
        const itemObj = CODEX_DATA.find(c => c.id === condition.hasItem) || INVENTORY_ITEMS.find(c => c.id === condition.hasItem);
        const name = itemObj ? (itemObj.title || itemObj.name) : (condition.hasItem === 'item_ritual_journal' ? '봉인된 의식의 일지' : '특정 아이템');
        return {
          met: false,
          reason: `[아이템 필요] [${name}] 소지 필요`
        };
      }
    }

    if (condition.flag) {
      if (!state.getFlag(condition.flag)) {
        return {
          met: false,
          reason: `[단서 필요] 현장 조사에서 관련 정보 미확보`
        };
      }
    }

    return { met: true };
  }

  getConditionStatText(condition) {
    if (!condition) return '';
    const statNames = {
      magic: '마법',
      knowledge: '지식',
      perception: '관찰력',
      social: '사교력',
      persuasion: '사교력',
      stamina: '줄'
    };
    if (condition.stat && typeof condition.stat === 'object') {
      const parts = [];
      for (const [statKey, reqVal] of Object.entries(condition.stat)) {
        const name = statNames[statKey] || statKey;
        parts.push(`${name} ${reqVal} 필요`);
      }
      if (parts.length > 0) return parts.join(', ');
    }
    return '';
  }

  selectChoice(node, choiceIndex, choiceBtn = null) {
    this.flushPendingStoryUnlocks(this.storyView);
    const choice = node.choices[choiceIndex];
    if (!choice) return;

    if (choice.setFlags) {
      const flags = Array.isArray(choice.setFlags)
        ? choice.setFlags
        : String(choice.setFlags).split(',').map((s) => s.trim()).filter(Boolean);
      flags.forEach((f) => state.setFlag(f, true));
    }

    const isHub = Boolean(
      node.isHubNode ||
      (node.chapter && node.chapter.includes('탐사 허브'))
    );
    if (isHub) {
      const locName = choice.locationName || node.locationName || choice.text || '';
      if (state.recordExplorationBaseline) {
        state.recordExplorationBaseline(locName);
      }
      if (state.clearHubReturnSummary) {
        state.clearHubReturnSummary();
      }
    }

    // Record choice selection
    const choiceKey = choice.id || `choice_${node.id}_${choiceIndex}`;
    state.setFlag(`chosen_${choiceKey}`, true);
    if (choice.text) {
      state.setFlag(`chosen_text_${node.id}_${choice.text.trim()}`, true);
      state.setFlag(`chosen_global_${choice.text.trim()}`, true);
    }
    if (choice.nextNode) {
      state.setFlag(`visited_target_${choice.nextNode}`, true);
    }
    if (node.id === 'story_1795180010121') {
      state.setFlag('nebula_hall_choice_selected', true);
    }

    this.playAudio('click');

    const statDeltas = [];
    const statAlias = {
      '마법': 'magic', '마력': 'magic', 'magic': 'magic',
      '지식': 'knowledge', '지력': 'knowledge', 'knowledge': 'knowledge',
      '관찰력': 'perception', '관찰': 'perception', 'perception': 'perception',
      '사교력': 'social', '사교': 'social', '화술': 'social', 'persuasion': 'social', 'social': 'social',
      '체력': 'stamina', '줄': 'stamina', 'stamina': 'stamina'
    };
    const statNames = { magic: '마법', knowledge: '지식', perception: '관찰력', social: '사교력', persuasion: '사교력', stamina: '줄' };
    const statIcons = { magic: '✨', knowledge: '📖', perception: '👁️', social: '🗣️', persuasion: '🗣️', stamina: '⚡' };

    if (choice.effects) {
      const eff = choice.effects;
      if (eff.rewardStat) {
        const mergedStats = {};
        const hasExplicitSocial = Object.prototype.hasOwnProperty.call(eff.rewardStat, 'social');
        for (const [rawKey, val] of Object.entries(eff.rewardStat)) {
          if (rawKey === 'persuasion' && hasExplicitSocial) continue;
          const numVal = parseInt(val, 10) || 0;
          if (numVal === 0) continue;
          const canonicalKey = statAlias[rawKey] || rawKey;
          mergedStats[canonicalKey] = (mergedStats[canonicalKey] || 0) + numVal;
        }
        for (const [st, numVal] of Object.entries(mergedStats)) {
          if (numVal !== 0) {
            const currentVal = state.modifyStat(st, numVal);
            statDeltas.push({
              key: st,
              label: statNames[st] || st,
              icon: statIcons[st] || '📈',
              delta: numVal,
              current: currentVal
            });
          }
        }
      }
      if (eff.unlockCodex) {
        state.unlockCodex(eff.unlockCodex);
        this.playAudio('codexUnlock');
      }
      if (eff.removeItem || eff.consumeItem || eff.useItem) {
        const itemTarget = eff.removeItem || eff.consumeItem || eff.useItem;
        const itemName = CODEX_DATA.find((c) => c.id === itemTarget)?.name || INVENTORY_ITEMS.find((c) => c.id === itemTarget)?.name || itemTarget;
        state.removeItem(itemTarget, 1);
        this.showToast(`[${itemName}] 아이템을 사용했습니다.`, 'info', '🧪');
      }
      if (eff.toast) {
        this.showToast(eff.toast, 'success', '✨');
      }
    }

    const proceed = () => {
      if (choice.returnToHub || choice.nextNode === 'returnToHub') {
        this.returnToExplorationHub(choice.locationName || node.locationName || node.locationId);
        return;
      }

      if (choice.isResetTrigger) {
        state.reset();
        this.showToast('게임 데이터가 초기화되었습니다. 처음부터 다시 시작합니다.', 'info', '🔄');
        this.renderStoryNode(state.getCurrentNodeId());
        return;
      }

      if (choice.isOpenMapTrigger || choice.action === 'open_map' || choice.nextNode === 'action:open_map' || choice.mapLocationId || (typeof choice.nextNode === 'string' && choice.nextNode.startsWith('map_loc:'))) {
        const targetLocId = choice.mapLocationId || (choice.nextNode?.startsWith('map_loc:') ? choice.nextNode.slice('map_loc:'.length) : null);
        if (targetLocId) {
          state.setCurrentLocationId(targetLocId);
        }
        if (this.onOpenMap) {
          this.onOpenMap(targetLocId);
        } else {
          window.app?.openPocketModal('map');
        }
        this.showToast(`${getActiveMapSet().title} 지도를 열었습니다.`, 'info', '🗺️');
        return;
      }

      if (choice.isInvestigationTrigger) {
        const locId = choice.locationId || state.getCurrentLocationId();
        const nextEpId = choice.targetEpisodeId;
        const goInvestigate = () => {
          if (nextEpId) {
            state.setCurrentEpisodeId(nextEpId);
            loadEpisodeToLive(nextEpId);
          }
          state.setMode('investigation', locId);
          this.startInvestigation(locId);
        };
        if (nextEpId && nextEpId !== state.getCurrentEpisodeId() && STORY_EPISODES[nextEpId]) {
          playChapterTransition({
            label: STORY_EPISODES[nextEpId].transitionText ? '' : chapterLabelFor(STORY_EPISODES, nextEpId),
            title: STORY_EPISODES[nextEpId].transitionText || STORY_EPISODES[nextEpId].title || nextEpId,
            sound: this.soundEnabled,
            onCovered: goInvestigate
          });
        } else {
          goInvestigate();
        }
        return;
      }

      // 정답/오답별 이동 장면 분기 처리 (successSceneId, failSceneId)
      let targetNode = choice.nextNode;
      const successScene = choice.successSceneId || node.successSceneId;
      const failScene = choice.failSceneId || node.failSceneId;

      if (successScene || failScene) {
        let isSuccess = false;
        if (choice.isCorrect !== undefined) {
          isSuccess = Boolean(choice.isCorrect);
        } else if (choice.deductionTopic) {
          isSuccess = Boolean(state.getFlag(`quiz_cleared_${choice.deductionTopic}`) || state.getFlag(`deduction_success_${choice.deductionTopic}`));
        } else if (choice.requiresFlags && choice.requiresFlags.length > 0) {
          isSuccess = choice.requiresFlags.every((f) => state.getFlag(f));
        } else if (node.deductionTopic) {
          isSuccess = Boolean(state.getFlag(`quiz_cleared_${node.deductionTopic}`) || state.getFlag(`deduction_success_${node.deductionTopic}`));
        } else if (successScene && !failScene) {
          isSuccess = true;
        } else if (failScene && !successScene) {
          isSuccess = false;
        } else {
          isSuccess = true;
        }

        if (isSuccess && successScene) {
          targetNode = successScene;
          this.showToast('정답 분기 장면으로 이동합니다.', 'success', '✨');
        } else if (!isSuccess && failScene) {
          targetNode = failScene;
          this.showToast('오답 분기 장면으로 이동합니다.', 'warning', '❌');
        }
      }

      if (targetNode === 'story_1795180010121' && this.isNebulaChoiceCompleted()) {
        state.setCurrentLocationId('loc_nebula');
        state.setMode('investigation', 'loc_nebula');
        this.startInvestigation('loc_nebula');
        return;
      }

      if (targetNode) {
        state.setCurrentNode(targetNode);
        this.renderStoryNode(targetNode);
      }
    };

    if (statDeltas.length > 0) {
      if (choiceBtn) {
        choiceBtn.classList.add('is-chosen');
        const container = document.getElementById('story-content');
        container?.querySelectorAll('.story-choice-btn').forEach(btn => {
          btn.disabled = true;
          if (btn !== choiceBtn) btn.classList.add('is-disabled-other');
        });

        const feedbackBox = document.createElement('div');
        feedbackBox.className = 'choice-stat-feedback is-anim-in';
        feedbackBox.innerHTML = `
          <div class="stat-feedback-header">
            <span class="stat-feedback-icon">⚡</span>
            <strong class="stat-feedback-title">능력치 변동</strong>
          </div>
          <div class="stat-feedback-chips">
            ${statDeltas.map(s => {
              const sign = s.delta > 0 ? `+${s.delta}` : `${s.delta}`;
              const deltaClass = s.delta > 0 ? 'delta-pos' : 'delta-neg';
              return `
                <span class="stat-feedback-chip ${deltaClass}">
                  <span class="chip-icon">${s.icon}</span>
                  <span class="chip-name">${escapeHtml(s.label)}</span>
                  <strong class="chip-delta">${sign}</strong>
                  <span class="chip-current">(현재: ${s.current})</span>
                </span>
              `;
            }).join('')}
          </div>
        `;
        choiceBtn.insertAdjacentElement('afterend', feedbackBox);
      }

      this.playAudio('codexUnlock');
      const summaryText = statDeltas.map(s => `${s.label} ${s.delta > 0 ? `+${s.delta}` : s.delta}`).join(', ');
      this.showToast(`[능력치 변화] ${summaryText}`, 'info', '⚡');

      setTimeout(() => {
        proceed();
      }, 650);
    } else {
      proceed();
    }
  }

  /** 상단바에 보여줄 퀘스트 이름: 조사 장면 quest → 이야기 장면 quest → 회차 quest → 회차 제목 */
  getQuestName({ node = null, scene = null } = {}) {
    const epId = node?.episodeId || state.getCurrentEpisodeId?.();
    const ep = STORY_EPISODES[epId];
    return String(scene?.quest || node?.quest || ep?.quest || ep?.title || node?.title || '').trim();
  }

  startInvestigation(locationId) {
    const scene = INVESTIGATION_SCENES[locationId];
    if (!scene) {
      console.error(`Investigation scene not found for location: ${locationId}`);
      return;
    }
    const questEl = document.getElementById('viewer-episode-title');
    if (questEl) {
      questEl.textContent = this.getQuestName({ node: STORY_NODES[state.getCurrentNodeId?.()], scene });
    }

    this.currentLocationId = locationId;
    if (this.isInCharacterDialogue) {
      this.closeCharacterDialogue();
    }
    state.setCurrentLocationId(locationId);
    state.setMode('investigation', locationId);

    this.pushHistoryState({
      mode: 'investigation',
      nodeId: state.getCurrentNodeId(),
      locationId,
      episodeId: state.getCurrentEpisodeId()
    });

    if (this.leaveTimeoutId !== null) {
      clearTimeout(this.leaveTimeoutId);
      this.leaveTimeoutId = null;
    }

    if (this.storyView) {
      this.storyView.classList.add('hidden');
    }
    if (this.investigationView) {
      this.investigationView.classList.remove('is-leaving');
      this.investigationView.classList.remove('hidden');
    }
    this.isLeavingInvestigation = false;

    const titleEl = document.getElementById('investigation-title');
    const subtitleEl = document.getElementById('investigation-subtitle');
    const pillHintEl = document.getElementById('investigation-pill-hint');
    const boxBadgeEl = document.getElementById('investigation-box-badge');
    const boxTextEl = document.getElementById('investigation-box-text');
    if (titleEl) titleEl.textContent = scene.title;
    if (subtitleEl) subtitleEl.textContent = scene.subtitle;
    if (pillHintEl) {
      pillHintEl.textContent = '';
      pillHintEl.classList.add('hidden');
    }
    if (boxBadgeEl) boxBadgeEl.textContent = '현장 설명';
    if (boxTextEl) {
      const locInfo = MAP_LOCATIONS.find((l) => l.id === locationId);
      boxTextEl.textContent = scene.subtitle || locInfo?.description || '조사 지점을 눌러 단서를 수첩에 기록하세요.';
    }

    this.renderInvestigationMinimap(locationId);
    this.renderInvestigationStageArrows(locationId);
    this.renderSceneIllustration(scene);
    this.renderHotspots(scene);

    // 처음 조사 화면에 들어왔을 때 한 번만 조작 안내를 띄웁니다. (investigationTutorial.js)
    clearTimeout(this._invTutorialTimer);
    this._invTutorialTimer = setTimeout(() => maybeShowInvestigationTutorial(), 700);

    if (this.alchemyBoard) {
      this.alchemyBoard.unmount();
    }
    if (locationId === 'loc_private_lab') {
      if (!this.alchemyBoard) {
        this.alchemyBoard = new HexAlchemyBoard({
          playAudio: (name) => this.playAudio(name),
          showToast: (msg, type, icon) => this.showToast(msg, type, icon),
          onClose: () => {
            if (typeof this.onOpenMap === 'function') {
              this.onOpenMap('loc_private_lab');
            }
          }
        });
      }
      this.alchemyBoard.mount(document.body);
    }

    const leaveButton = document.getElementById('leave-investigation-btn');
    if (leaveButton) {
      leaveButton.disabled = false;
      leaveButton.onclick = () => {
        this.playAudio('click');
        if (typeof this.onOpenMap === 'function') {
          this.onOpenMap(locationId);
        }
      };
    }
  }

  renderInvestigationMinimap(locationId) {
    const viewport = document.getElementById('investigation-minimap-viewport');
    const track = document.getElementById('investigation-minimap-track');
    const zonesEl = document.getElementById('investigation-minimap-zones');
    const pointerTop = document.getElementById('minimap-pointer-top');
    const pointerBottom = document.getElementById('minimap-pointer-bottom');
    const fadeLeft = document.getElementById('minimap-fade-left');
    const fadeRight = document.getElementById('minimap-fade-right');
    const pillWrap = document.getElementById('investigation-location-pill-wrap');
    const pillEl = document.getElementById('investigation-location-pill');
    const titleEl = document.getElementById('investigation-title');
    const hintEl = document.getElementById('investigation-pill-hint');

    if (!viewport || !track) return;

    const NATIVE_W = 560;
    const NATIVE_H = 64;

    // 회차가 쓰는 지도 세트(아카데미 / 변두리 마을 등)에서 미니맵 정보를 가져옵니다. (data/mapSets.js)
    const mapSet = getActiveMapSet();
    const MAJOR_ZONES = mapSet.minimap.zones;
    const ZONE_WIDTH = mapSet.minimap.zoneWidth || 76;
    const COORD_MAP = Object.fromEntries(MAJOR_ZONES.map((z) => [z.id, z.x]));
    Object.assign(COORD_MAP, mapSet.minimap.coordMap || {});

    const bgImg = track.querySelector('.investigation-minimap-bg');
    if (bgImg && bgImg.getAttribute('src') !== mapSet.minimap.image) {
      bgImg.setAttribute('src', mapSet.minimap.image);
      bgImg.setAttribute('alt', mapSet.minimap.alt || mapSet.title);
    }

    const currentLoc = MAP_LOCATIONS.find((l) => l.id === locationId);
    const currentScene = INVESTIGATION_SCENES[locationId];
    const parentLoc = currentLoc?.parentLocationId
      ? MAP_LOCATIONS.find((l) => l.id === currentLoc.parentLocationId)
      : (locationId.startsWith('loc_main_')
          ? MAP_LOCATIONS.find((l) => l.id === 'loc_main')
          : (locationId === 'loc_annex_hallway' || locationId === 'loc_private_lab'
              ? MAP_LOCATIONS.find((l) => l.id === 'loc_annex')
              : null));
    const subName = currentLoc?.name || currentScene?.title || locationId;
    const topName = currentScene?.title || currentLoc?.name || locationId;
    const plaqueText = parentLoc ? `${parentLoc.name} (${subName})` : topName;

    if (titleEl) titleEl.textContent = plaqueText;
    pillEl?.classList.remove('is-preview');
    if (hintEl) {
      hintEl.textContent = '';
      hintEl.classList.add('hidden');
    }

    const syncPointersAndFades = () => {
      const viewportWidth = viewport.clientWidth || (window.innerWidth < 640 ? 340 : 740);
      const totalTrackWidth = track.offsetWidth || viewportWidth;
      const maxScroll = Math.max(0, totalTrackWidth - viewportWidth);
      const scrollX = viewport.scrollLeft;

      if (fadeLeft) fadeLeft.classList.toggle('is-visible', scrollX > 1);
      if (fadeRight) fadeRight.classList.toggle('is-visible', scrollX < maxScroll - 1);

      const targetX = (this._activeMinimapTargetX ?? 0);
      const pointerX = targetX - scrollX;
      const inView = pointerX >= 6 && pointerX <= viewportWidth - 6;

      [pointerTop, pointerBottom].forEach((ptr) => {
        if (!ptr) return;
        ptr.style.left = `${targetX}px`;
        ptr.style.opacity = inView ? '1' : '0';
      });
    };

    // Move pointers inside the track so they stay locked onto the building during manual scroll!
    if (pointerTop && pointerTop.parentElement !== track) track.appendChild(pointerTop);
    if (pointerBottom && pointerBottom.parentElement !== track) track.appendChild(pointerBottom);

    // Keep edge fades pinned to the outer bar (non-scrolling)
    const barEl = document.getElementById('investigation-minimap-bar');
    if (barEl) {
      if (fadeLeft && fadeLeft.parentElement !== barEl) barEl.appendChild(fadeLeft);
      if (fadeRight && fadeRight.parentElement !== barEl) barEl.appendChild(fadeRight);
    }

    const updateLayout = (activeNativeX, smooth = true) => {
      const viewportWidth = viewport.clientWidth || (window.innerWidth < 640 ? 340 : 740);
      const scale = window.innerWidth < 640 ? 1.35 : 1.65;
      const totalTrackWidth = Math.round(NATIVE_W * scale);
      const totalTrackHeight = Math.round(NATIVE_H * scale);

      viewport.style.height = `${totalTrackHeight}px`;
      track.style.width = `${totalTrackWidth}px`;
      track.style.height = `${totalTrackHeight}px`;

      const targetX = activeNativeX * scale;
      this._activeMinimapTargetX = targetX;
      const maxScroll = Math.max(0, totalTrackWidth - viewportWidth);
      const scrollX = Math.max(0, Math.min(maxScroll, targetX - viewportWidth / 2));

      if (typeof viewport.scrollTo === 'function') {
        viewport.scrollTo({ left: scrollX, behavior: smooth ? 'smooth' : 'auto' });
      } else {
        viewport.scrollLeft = scrollX;
      }

      if (pointerTop) pointerTop.style.left = `${targetX}px`;
      if (pointerBottom) pointerBottom.style.left = `${targetX}px`;
      syncPointersAndFades();
    };

    if (!viewport.dataset.minimapScrollBound) {
      viewport.dataset.minimapScrollBound = 'true';
      viewport.addEventListener('scroll', () => {
        syncPointersAndFades();
      }, { passive: true });

      // Mouse/touch drag-to-scroll support
      let isDragging = false;
      let startX = 0;
      let startScrollLeft = 0;
      this._minimapDragged = false;

      viewport.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return; // native touch pan-x handles touch smoothly
        isDragging = true;
        this._minimapDragged = false;
        startX = e.clientX;
        startScrollLeft = viewport.scrollLeft;
        viewport.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) this._minimapDragged = true;
        viewport.scrollLeft = startScrollLeft - dx;
      });

      window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        viewport.classList.remove('is-dragging');
        setTimeout(() => { this._minimapDragged = false; }, 40);
      });
    }

    // Build rail ticks (minor every 20px, major gold tick every 80px at building centers)
    const topRail = track.querySelector('.minimap-rail-top');
    const bottomRail = track.querySelector('.minimap-rail-bottom');
    if (topRail && bottomRail && topRail.dataset.ticksBuilt !== mapSet.id) {
      topRail.dataset.ticksBuilt = mapSet.id;
      topRail.replaceChildren();
      bottomRail.replaceChildren();
      // 작은 눈금은 20px 마다, 금색 큰 눈금은 각 건물 중앙(zone.x)에 정확히
      const majorXs = MAJOR_ZONES.map((z) => z.x);
      const tickXs = [];
      for (let x = 20; x < NATIVE_W; x += 20) {
        if (!majorXs.some((mx) => Math.abs(mx - x) < 10)) tickXs.push(x);
      }
      tickXs.push(...majorXs);
      for (const x of tickXs) {
        const isMajor = majorXs.includes(x);
        const pct = `${(x / NATIVE_W) * 100}%`;
        const t1 = document.createElement('span');
        t1.className = `minimap-tick is-top${isMajor ? ' is-major' : ''}`;
        t1.style.left = pct;
        topRail.appendChild(t1);

        const t2 = document.createElement('span');
        t2.className = `minimap-tick is-bottom${isMajor ? ' is-major' : ''}`;
        t2.style.left = pct;
        bottomRail.appendChild(t2);
      }
    }

    // Build clickable building zones (click to preview name, dblclick to travel)
    if (zonesEl) {
      zonesEl.replaceChildren();
      let lastTappedId = null;
      let lastTappedAt = 0;

      MAJOR_ZONES.forEach((zone) => {
        const loc = MAP_LOCATIONS.find((l) => l.id === zone.id);
        const discovered = typeof state.getDiscoveredLocations === 'function' ? state.getDiscoveredLocations() : [];
        const isUnlocked = Boolean(
          zone.id === locationId ||
          (loc && (!loc.requiresFlag || state.getFlag(loc.requiresFlag)) && (!loc.requiredFlag || state.getFlag(loc.requiredFlag)) && (loc.unlocked !== false || discovered.includes(loc.id)))
        );

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'minimap-zone-hit';
        btn.style.left = `${(zone.x / NATIVE_W) * 100}%`;
        btn.style.width = `${(ZONE_WIDTH / NATIVE_W) * 100}%`;
        btn.setAttribute('aria-label', loc?.name || zone.name);

        const travelToZone = () => {
          if (!isUnlocked || !loc) return;
          if (loc.id === locationId) return;
          if (this.checkTravelBlocked(loc)) return;
          if (window.app && typeof window.app.travelToLocation === 'function') {
            window.app.travelToLocation(loc);
          } else if (INVESTIGATION_SCENES[loc.id]) {
            this.startInvestigation(loc.id);
          }
        };

        const previewZone = () => {
          if (this._minimapDragged) return;
          const now = Date.now();
          const isSecondTap = lastTappedId === zone.id && (now - lastTappedAt) < 650;
          lastTappedId = zone.id;
          lastTappedAt = now;

          const boxBadgeEl = document.getElementById('investigation-box-badge');
          const boxTextEl = document.getElementById('investigation-box-text');
          const displayName = loc?.name || zone.name;

          updateLayout(zone.x);

          if (zone.id === locationId || COORD_MAP[locationId] === zone.x && zone.id === (locationId.startsWith('loc_annex') ? 'loc_annex' : (locationId.startsWith('loc_main') ? 'loc_main' : zone.id))) {
            if (titleEl) titleEl.textContent = plaqueText;
            pillEl?.classList.remove('is-preview');
            if (hintEl) {
              hintEl.textContent = '';
              hintEl.classList.add('hidden');
            }
            if (boxBadgeEl) boxBadgeEl.textContent = '현장 설명';
            if (boxTextEl) boxTextEl.textContent = currentScene?.subtitle || currentLoc?.description || '';
            requestAnimationFrame(() => updateLayout(zone.x));
            return;
          }

          if (titleEl) titleEl.textContent = displayName;
          // 현위치가 아닌 장소는 이름을 노란색으로 (더블클릭 안내 문구는 빼고, 미해금만 표시)
          pillEl?.classList.add('is-preview');
          if (hintEl) {
            hintEl.textContent = isUnlocked ? '' : '· 미해금';
            hintEl.classList.toggle('hidden', isUnlocked);
          }
          if (boxBadgeEl) boxBadgeEl.textContent = `${displayName} 미리보기`;
          if (boxTextEl) {
            boxTextEl.textContent = isUnlocked
              ? (this.getTravelBlockMessage(loc) || loc?.description || `${displayName}(으)로 이동하려면 더블클릭하세요.`)
              : (loc?.unlockHint || '아직 해금되지 않은 구역입니다.');
          }
          requestAnimationFrame(() => updateLayout(zone.x));

          if (isSecondTap && isUnlocked) {
            lastTappedId = null;
            travelToZone();
          }
        };

        btn.addEventListener('click', previewZone);
        btn.addEventListener('dblclick', (e) => {
          e.preventDefault();
          travelToZone();
        });

        zonesEl.appendChild(btn);
      });
    }

    const activeNativeX = COORD_MAP[locationId] ?? MAJOR_ZONES[0]?.x ?? 40;
    this._activeMinimapX = activeNativeX;
    this._updateMinimapLayout = () => updateLayout(this._activeMinimapX);

    if (!this._minimapResizeBound) {
      this._minimapResizeBound = true;
      window.addEventListener('resize', () => {
        if (this.investigationView && !this.investigationView.classList.contains('hidden')) {
          this._updateMinimapLayout?.();
        }
      });
    }

    requestAnimationFrame(() => updateLayout(activeNativeX));
  }

  /**
   * 장소에 blockedUntilNode 가 있으면, 그 장면을 읽기 전까지는 이동하지 못하게 막고 안내 문구를 띄웁니다.
   * 막혔으면 true 를 돌려줍니다.
   */
  getTravelBlockMessage(loc) {
    if (!loc?.blockedUntilNode) return '';
    if (state.hasVisitedNode?.(loc.blockedUntilNode) || state.getCurrentNodeId?.() === loc.blockedUntilNode) return '';
    return loc.blockedMessage || '아직은 못 가.';
  }

  checkTravelBlocked(loc) {
    const msg = this.getTravelBlockMessage(loc);
    if (!msg) return false;
    this.showToast(msg, 'info', '🚧');
    return true;
  }

  renderInvestigationStageArrows(locationId) {
    const upBtn = document.getElementById('inv-nav-up');
    const downBtn = document.getElementById('inv-nav-down');
    const leftBtn = document.getElementById('inv-nav-left');
    const rightBtn = document.getElementById('inv-nav-right');
    if (!upBtn || !downBtn || !leftBtn || !rightBtn) return;

    [upBtn, downBtn, leftBtn, rightBtn].forEach((b) => {
      b.classList.add('hidden');
      b.onclick = null;
    });

    const discovered = typeof state.getDiscoveredLocations === 'function' ? state.getDiscoveredLocations() : [];
    const isLocUnlocked = (loc) => {
      if (!loc) return false;
      if (loc.id === locationId) return true;
      if (loc.requiresFlag && !state.getFlag(loc.requiresFlag)) return false;
      if (loc.requiredFlag && !state.getFlag(loc.requiredFlag)) return false;
      return loc.unlocked !== false || discovered.includes(loc.id);
    };

    const navigateTo = (loc) => {
      if (!loc) return;
      if (this.checkTravelBlocked(loc)) return;
      if (INVESTIGATION_SCENES[loc.id]) {
        if (window.app && typeof window.app.travelToLocation === 'function' && loc.hasInvestigation) {
          window.app.travelToLocation(loc, 'investigation');
        } else {
          state.setCurrentLocationId(loc.id);
          state.setMode('investigation', loc.id);
          this.startInvestigation(loc.id);
        }
      } else if (window.app && typeof window.app.travelToLocation === 'function') {
        window.app.travelToLocation(loc);
      }
    };

    const currentLoc = MAP_LOCATIONS.find((l) => l.id === locationId);
    const parentId = currentLoc?.parentLocationId
      || (locationId.startsWith('loc_main_') ? 'loc_main'
        : (locationId === 'loc_annex_hallway' || locationId === 'loc_private_lab' ? 'loc_annex' : null));

    if (parentId) {
      // Inside a sub-location: Down goes to parent, Left/Right cycle sibling sub-locations
      const parentLoc = MAP_LOCATIONS.find((l) => l.id === parentId);
      if (parentLoc) {
        downBtn.classList.remove('hidden');
        downBtn.title = `${parentLoc.name}(으)로 돌아가기`;
        downBtn.onclick = (e) => {
          e.stopPropagation();
          navigateTo(parentLoc);
        };
      }

      const siblings = MAP_LOCATIONS.filter((l) => l.parentLocationId === parentId && isLocUnlocked(l));
      const idx = siblings.findIndex((l) => l.id === locationId);
      if (siblings.length > 1 && idx >= 0) {
        const prevLoc = siblings[(idx - 1 + siblings.length) % siblings.length];
        const nextLoc = siblings[(idx + 1) % siblings.length];
        leftBtn.classList.remove('hidden');
        leftBtn.title = `${prevLoc.name}(으)로 이동`;
        leftBtn.onclick = (e) => {
          e.stopPropagation();
          navigateTo(prevLoc);
        };
        rightBtn.classList.remove('hidden');
        rightBtn.title = `${nextLoc.name}(으)로 이동`;
        rightBtn.onclick = (e) => {
          e.stopPropagation();
          navigateTo(nextLoc);
        };
      }
      return;
    }

    // Top-level location: Left/Right cycle major zones; Up enters first unlocked sub-location if any
    // 좌우 이동 순서는 지금 회차의 지도 세트(아카데미 / 마법도시 노바리스)를 따릅니다. (data/mapSets.js)
    const activeMapSet = getActiveMapSet();
    const MAJOR_ORDER = activeMapSet.navOrder || activeMapSet.minimap.zones.map((z) => z.id);
    const unlockedMajors = MAJOR_ORDER
      .map((id) => MAP_LOCATIONS.find((l) => l.id === id))
      .filter((loc) => loc && isLocUnlocked(loc));

    const curIdx = unlockedMajors.findIndex((l) => l.id === locationId || (locationId.startsWith('loc_nebula') && l.id === 'loc_nebula'));
    if (unlockedMajors.length > 1 && curIdx >= 0) {
      const prevLoc = unlockedMajors[(curIdx - 1 + unlockedMajors.length) % unlockedMajors.length];
      const nextLoc = unlockedMajors[(curIdx + 1) % unlockedMajors.length];
      leftBtn.classList.remove('hidden');
      leftBtn.title = `${prevLoc.name}(으)로 이동`;
      leftBtn.onclick = (e) => {
        e.stopPropagation();
        navigateTo(prevLoc);
      };
      rightBtn.classList.remove('hidden');
      rightBtn.title = `${nextLoc.name}(으)로 이동`;
      rightBtn.onclick = (e) => {
        e.stopPropagation();
        navigateTo(nextLoc);
      };
    }

    const subLocs = MAP_LOCATIONS.filter((l) => l.parentLocationId === locationId && isLocUnlocked(l));
    if (subLocs.length > 0) {
      upBtn.classList.remove('hidden');
      upBtn.title = `${subLocs[0].name}(으)로 들어가기`;
      upBtn.onclick = (e) => {
        e.stopPropagation();
        navigateTo(subLocs[0]);
      };
    }
  }

  /** 회차 전환 화면을 보여주고 다음 회차의 첫 장면으로 이동 (조사 화면 · 대화 중에서도 사용) */
  goToEpisode(nextEpId, { transition } = {}) {
    const nextEp = STORY_EPISODES[nextEpId];
    if (!nextEp) return;
    const curEp = state.getCurrentEpisodeId?.();
    if (curEp && !state.isEpisodeCompleted(curEp)) state.setEpisodeCompleted(curEp, true);
    this.alchemyBoard?.unmount();
    // transition: 'footsteps' → 손전등 연출 없이 발자국 소리와 함께 바로 다음 회차 본문으로
    if (transition === 'footsteps') {
      this.playAudio('footsteps');
      state.setCurrentEpisodeId(nextEpId);
      loadEpisodeToLive(nextEpId);
      const startNodeId = nextEp.startNode || Object.values(STORY_NODES).find((n) => n.episodeId === nextEpId)?.id;
      if (startNodeId && STORY_NODES[startNodeId]) {
        state.setMode('story');
        state.setCurrentNode(startNodeId);
        this.renderStoryNode(startNodeId);
        window.scrollTo(0, 0);
      }
      return;
    }
    playChapterTransition({
      label: nextEp.transitionText ? '' : chapterLabelFor(STORY_EPISODES, nextEpId),
      title: nextEp.transitionText || nextEp.title || nextEpId,
      sound: this.soundEnabled,
      onCovered: () => {
        state.setCurrentEpisodeId(nextEpId);
        loadEpisodeToLive(nextEpId);
        const startNodeId = nextEp.startNode || Object.values(STORY_NODES).find((n) => n.episodeId === nextEpId)?.id;
        if (startNodeId && STORY_NODES[startNodeId]) {
          state.setMode('story');
          state.setCurrentNode(startNodeId);
          this.renderStoryNode(startNodeId);
          window.scrollTo(0, 0);
        }
      }
    });
  }

  goToStoryNodeFromInvestigation(nodeId) {
    if (!nodeId || !STORY_NODES[nodeId]) return;
    this.alchemyBoard?.unmount();
    state.setMode('story');
    state.setCurrentNode(nodeId);
    this.renderStoryNode(nodeId);
  }

  leaveInvestigation(scene) {
    if (this.isLeavingInvestigation) return;
    this.isLeavingInvestigation = true;
    this.alchemyBoard?.unmount();
    this.playAudio('click');
    if (this.investigationView) {
      this.investigationView.classList.add('is-leaving');
    }
    const leaveButton = document.getElementById('leave-investigation-btn');
    if (leaveButton) leaveButton.disabled = true;

    const locName = scene?.title || scene?.id || '';
    const diff = state.calculateExplorationDiff ? state.calculateExplorationDiff(locName) : null;
    const summary = this.buildHubReturnSummary(diff);
    if (state.setHubReturnSummary) {
      state.setHubReturnSummary(summary, diff);
    }

    this.leaveTimeoutId = setTimeout(() => {
      const currentEp = (state.getCurrentEpisodeId && state.getCurrentEpisodeId()) || 'ep1';
      const defaultHub = STORY_EPISODES[currentEp]?.hubNode ||
        Object.values(STORY_NODES).find((n) => n.episodeId === currentEp && (n.isHubNode || (n.chapter && n.chapter.includes('탐사 허브'))))?.id ||
        STORY_EPISODES[currentEp]?.startNode ||
        (STORY_NODES['story_1795192473432'] ? 'story_1795192473432' : 'ep1_return_from_investigation');
      const exitNodeEp = scene?.exitStoryNode ? STORY_NODES[scene.exitStoryNode]?.episodeId : null;
      const isValidExitForEp = scene?.exitStoryNode && scene.exitStoryNode !== 'ep1_return_from_investigation' && (!exitNodeEp || exitNodeEp === currentEp);
      const nextNode = isValidExitForEp ? scene.exitStoryNode : defaultHub;
      state.setMode('story');
      state.setCurrentNode(nextNode);
      this.renderStoryNode(nextNode);
      this.isLeavingInvestigation = false;
      this.leaveTimeoutId = null;
    }, 240);
  }

  renderSceneIllustration(scene) {
    if (!this.sceneCanvas) return;

    const DEFAULT_SCENE_BG_IMAGES = {
      loc_main: 'assets/images/scenes/bg_main_gate.webp',
      loc_library: 'assets/images/scenes/bg_library.webp',
      loc_garden: 'assets/images/scenes/bg_garden.webp',
      loc_lab: 'assets/images/scenes/bg_lab.webp',
      loc_private_lab: 'assets/images/scenes/bg_lab.webp',
      loc_nebula: 'assets/images/scenes/bg_nebula.webp',
      loc_nebula_hall: 'assets/images/scenes/bg_nebula.webp',
      loc_nebula_hall_ep2: 'assets/images/scenes/bg_nebula.webp',
      loc_main_classroom: 'assets/images/scenes/bg_classroom.webp',
      loc_main_hallway: 'assets/images/scenes/bg_hallway.webp',
      loc_annex_hallway: 'assets/images/scenes/bg_hallway.webp',
      loc_dormitory_hallway: 'assets/images/scenes/bg_hallway.webp',
      loc_main_stairs: 'assets/images/scenes/bg_stairs.webp',
      loc_dormitory_204: 'assets/images/scenes/bg_room_204.webp',
      loc_dormitory: 'assets/images/scenes/bg_dorm_entrance.webp',
      // 마법도시 노바리스
      loc_market_bakery: 'assets/images/scenes/bg_market_bakery.webp',
      loc_market_alley: 'assets/images/scenes/bg_market_alley.webp',
      loc_market_shop: 'assets/images/scenes/bg_market_shop.webp',
      loc_market_plaza: 'assets/images/scenes/bg_market_plaza.webp'
    };

    const resolvedBg = scene.bgImage || DEFAULT_SCENE_BG_IMAGES[scene.id];
    if (resolvedBg) {
      this.sceneCanvas.innerHTML = `
        <div class="investigation-bg-wrapper">
          <img src="${escapeHtml(resolvedBg)}" alt="${escapeHtml(scene.title)}" class="investigation-bg-image" />
          <div class="investigation-bg-vignette"></div>
        </div>
      `;
      return;
    }

    const sketches = {
      library: `
        <g stroke="#111111" stroke-width="4" fill="#FAFAFA">
          <path d="M38 52H962V462H38Z" fill="none"/>
          <path d="M38 462H962M38 480L962 480M55 462L110 590M210 462L240 590M420 462L400 590M620 462L650 590M810 462L770 590M940 462L890 590" fill="none" stroke-width="2"/>
          <path d="M397 219V123Q500 -12 603 123V219Z" fill="#FFFFFF"/>
          <path d="M397 123Q500 -12 603 123M500 52V219M397 155H603" fill="none" stroke-width="3"/>
          <rect x="65" y="130" width="190" height="300" rx="2"/>
          <path d="M65 205H255M65 280H255M65 355H255M65 430H255" fill="none"/>
          <path d="M83 135V198M105 145V198M128 132V198M151 140V198M175 130V198M198 144V198M220 137V198M84 210V273M107 216V273M132 208V273M158 218V273M183 209V273M208 214V273M231 209V273M83 287V348M108 291V348M136 283V348M160 293V348M185 284V348M210 290V348M230 286V348M84 362V423M110 367V423M137 360V423M161 370V423M189 361V423M215 366V423" fill="none" stroke-width="3"/>
          <rect x="745" y="130" width="190" height="300" rx="2"/>
          <path d="M745 205H935M745 280H935M745 355H935M745 430H935" fill="none"/>
          <path d="M765 135V198M790 141V198M817 132V198M844 146V198M871 134V198M900 142V198M766 211V273M795 216V273M824 208V273M852 219V273M882 209V273M911 215V273M767 286V348M796 292V348M825 283V348M854 295V348M884 285V348M913 291V348" fill="none" stroke-width="3"/>
          <path d="M277 362L430 362L414 405H262ZM287 405V515M397 405V515M278 434H310V452H278ZM278 462H310V480H278Z"/>
          <path d="M464 382H536L526 448H474ZM452 382H548L536 398H464Z"/>
          <path d="M478 367L522 367M500 350V367" fill="none" stroke-width="3"/>
          <path d="M270 555Q300 519 330 555M260 562H340" fill="none" stroke-width="3"/>
          <path d="M700 52V462M690 52H710" fill="none" stroke-width="3"/>
          <path d="M32 460L52 450M70 470L91 460M122 469L145 459M322 473L343 463M540 472L563 462M900 474L921 464" fill="none" stroke-width="2"/>
        </g>`,
      clocktower: `
        <g stroke="#111111" stroke-width="4" fill="#FAFAFA">
          <path d="M38 52H962V462H38Z" fill="none"/>
          <path d="M190 462V181Q500 -70 810 181V462Z"/>
          <circle cx="520" cy="185" r="112" fill="#FFFFFF"/>
          <circle cx="520" cy="185" r="96" fill="none" stroke-width="2"/>
          <path d="M520 82V101M520 269V288M417 185H436M604 185H623M447 112L460 125M580 245L593 258M593 112L580 125M460 245L447 258" fill="none" stroke-width="5"/>
          <path d="M520 185V119M520 185L572 212" fill="none" stroke-width="6"/>
          <circle cx="520" cy="185" r="8" fill="#111111"/>
          <path d="M38 462H962M190 386H810M240 386V462M760 386V462" fill="none"/>
          <path d="M205 490H795M245 515H755M285 540H715M325 565H675" fill="none" stroke-width="3"/>
          <path d="M200 490L180 510H820L800 490M240 515L220 535H780L760 515M280 540L260 560H740L720 540" fill="none" stroke-width="2"/>
          <path d="M95 80V440M905 80V440M95 90H150M850 90H905" fill="none" stroke-width="3"/>
        </g>`,
      garden: `
        <g stroke="#111111" stroke-width="4" fill="#FAFAFA">
          <path d="M38 52H962V462H38Z" fill="none"/>
          <path d="M110 462V225Q500 -58 890 225V462ZM160 462V242Q500 4 840 242V462" fill="none"/>
          <path d="M500 35V462M160 242H840M250 174V462M750 174V462M110 330H890" fill="none" stroke-width="3"/>
          <path d="M38 462H962M75 484L925 484M130 510L870 510M195 536L805 536M270 562L730 562" fill="none" stroke-width="2"/>
          <path d="M175 462Q150 396 186 350Q220 407 175 462ZM202 462Q196 390 244 363Q256 425 202 462ZM340 462Q301 400 331 348Q381 398 340 462ZM360 462Q365 394 416 380Q416 440 360 462ZM650 462Q620 399 654 350Q698 406 650 462ZM678 462Q685 395 733 371Q733 433 678 462ZM800 462Q775 399 810 357Q853 412 800 462Z"/>
          <path d="M150 462H220L210 505H160ZM315 462H385L375 505H325ZM625 462H695L685 505H635ZM780 462H850L840 505H790Z"/>
          <path d="M179 349Q188 323 205 307M343 348Q350 322 370 304M655 350Q663 323 682 308M811 357Q822 330 840 318" fill="none" stroke-width="2"/>
          <path d="M480 462Q500 420 520 462M460 462H540" fill="none" stroke-width="3"/>
        </g>`,
      laboratory: `
        <g stroke="#111111" stroke-width="4" fill="#FAFAFA">
          <path d="M38 52H962V462H38Z" fill="none"/>
          <rect x="80" y="96" width="230" height="300"/>
          <path d="M80 190H310M80 290H310M190 96V396" fill="none"/>
          <path d="M112 130V180H148V130ZM220 126V180H267V126ZM116 220V280H154V220ZM222 218V280H269V218ZM116 322V380H156V322ZM224 318V380H270V318Z"/>
          <path d="M142 130H118M253 126H235M144 220H126M251 218H235" fill="none" stroke-width="3"/>
          <rect x="680" y="96" width="230" height="300"/>
          <path d="M680 190H910M680 290H910M795 96V396" fill="none"/>
          <path d="M714 130V180H752V130ZM826 126V180H873V126ZM714 220V280H752V220ZM826 218V280H873V218ZM714 322V380H754V322ZM826 318V380H874V318Z"/>
          <path d="M265 370L740 370L710 433H295Z"/>
          <path d="M320 433V535M685 433V535M295 535H710M368 371V335H420V371M582 371V335H635V371" fill="none"/>
          <circle cx="500" cy="310" r="68" fill="none" stroke-width="2"/>
          <path d="M500 242V378M432 310H568M452 262L548 358M548 262L452 358" fill="none" stroke-width="2"/>
          <path d="M38 462H962M65 495L935 495M110 530L890 530M180 565L820 565" fill="none" stroke-width="2"/>
        </g>`
    };
    const sketch = sketches[scene.layout] || sketches.library;

    this.sceneCanvas.innerHTML = `
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" class="investigation-svg" role="img" aria-label="${escapeHtml(scene.title)}의 흑백 건축 스케치">
        <defs>
          <pattern id="paperGrain" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="3" r="0.7" fill="#111111" opacity="0.08"/>
            <circle cx="9" cy="8" r="0.55" fill="#111111" opacity="0.06"/>
          </pattern>
          <pattern id="floorHatch" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M-3 3L3 -3M0 12L12 0M9 15L15 9" fill="none" stroke="#111111" stroke-width="0.7" opacity="0.16"/>
          </pattern>
        </defs>
        <rect width="1000" height="600" fill="#FFFFFF"/>
        <rect width="1000" height="600" fill="url(#paperGrain)"/>
        <rect x="20" y="24" width="960" height="552" fill="#FAFAFA" stroke="#111111" stroke-width="3"/>
        <rect x="24" y="462" width="952" height="110" fill="url(#floorHatch)"/>
        ${sketch}
      </svg>
    `;
  }

  renderHotspots(scene) {
    if (!this.hotspotsLayer) return;
    this.hotspotsLayer.innerHTML = '';

    (scene.hotspots || []).forEach((hs) => {
      if (!this.isHotspotVisible(hs, scene)) {
        return;
      }

      const shouldHideAfterDialogue = hs.type === 'character' && hs.hideAfterDialogue === true;
      const isCharDeparted = shouldHideAfterDialogue && this.isCharacterDialogueDone(hs);
      const isCollected = hs.type === 'character' ? isCharDeparted : state.isHotspotCollected(hs.id);

      // 인물 핫스팟: hideAfterDialogue === true 로 명시된 경우에만 대화 후 장면에 렌더링하지 않음 (기본값: 장소에 유지)
      if (shouldHideAfterDialogue && isCharDeparted) {
        return;
      }

      if (hs.type === 'character') {
        if (hs.id === 'hotspot_1795188613657' || hs.characterName === '선배 1' || hs.characterName === '새 인물 1' || hs.title === '선배 1' || hs.title === '새 인물 1') {
          hs.characterName = '에밀리';
          hs.title = '에밀리';
          if (!hs.image) hs.image = 'assets/images/portraits/portrait_emily.png';
          if (!hs.icon || hs.icon === '👤') hs.icon = 'assets/images/portraits/portrait_emily.png';
        }
      }

      const characterImage = hs.type === 'character' ? this.resolveCharacterSprite(hs) : null;
      // 여러 인물을 한 조사지점에 겹쳐 그리기: sprites 배열 또는 spriteCount(같은 스프라이트 반복)
      const groupSprites = hs.type === 'character'
        ? (Array.isArray(hs.sprites) && hs.sprites.length > 1
          ? hs.sprites
          : (Number(hs.spriteCount) > 1 ? Array(Number(hs.spriteCount)).fill(characterImage) : null))
        : null;

      const spot = document.createElement('button');
      spot.type = 'button';
      spot.className = `investigation-hotspot hotspot-type-${hs.type} ${isCollected ? 'is-collected' : ''} ${isCharDeparted ? 'is-departed' : ''}`;
      if (isCharDeparted) {
        spot.disabled = true;
        spot.style.pointerEvents = 'none';
        spot.style.opacity = '0.35';
      }
      spot.style.left = `${hs.coords.x}%`;
      spot.style.top = `${hs.coords.y}%`;
      if (hs.type === 'character') {
        // 인물 크기 = 장소 크기(scene.spriteScale) × 인물 크기(hs.spriteScale), 기본 1
        const spriteScale = (Number(scene?.spriteScale) || 1) * (Number(hs.spriteScale) || 1);
        if (spriteScale !== 1) spot.style.setProperty('--sprite-scale', String(spriteScale));
      }
      spot.dataset.id = hs.id;
      spot.setAttribute('aria-label', hs.type === 'character'
        ? `${hs.characterName || hs.title} (${isCharDeparted ? '대화 완료' : '대화하기'})`
        : (hs.type === 'board' ? `${hs.title} (게시판 살펴보기)` : `${hs.title} (${isCollected ? '조사 완료' : '조사하기'})`));

      let icon = hs.icon || (hs.type === 'board' ? '📌' : '🔍');
      if (isCollected) {
        icon = '✓';
      }

      const hotspotMarker = hs.type === 'character'
        ? `
          <span class="hotspot-character-art ${groupSprites ? 'is-group' : ''}">
            ${groupSprites
              ? groupSprites.map((src, gi) => `<img class="hotspot-character-image hotspot-group-sprite" style="--gi:${gi}" src="${escapeHtml(src)}" alt="">`).join('')
              : characterImage
              ? `<img class="hotspot-character-image" src="${escapeHtml(characterImage)}" alt="">`
              : `<svg class="hotspot-character-placeholder" viewBox="0 0 64 112" aria-hidden="true">
                  <circle cx="32" cy="15" r="9" fill="#FFFFFF" stroke="#111111" stroke-width="2.5"/>
                  <path d="M23 29Q32 24 41 29L47 63L42 82H22L17 63Z" fill="#FAFAFA" stroke="#111111" stroke-width="2.5" stroke-linejoin="round"/>
                  <path d="M21 34L10 58M43 34L54 58M27 82L23 108M37 82L41 108" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round"/>
                  <path d="M24 39L32 46L40 39M28 52H36M24 65H40" fill="none" stroke="#111111" stroke-width="1.5"/>
                </svg>`}
          </span>
          <span class="hotspot-character-badge" aria-hidden="true">!</span>
        `
        : `
          <span class="hotspot-pin">
            <span class="hotspot-icon">${escapeHtml(icon)}</span>
          </span>
        `;

      const tooltipTitle = hs.type === 'character' ? (hs.characterName || hs.title) : hs.title;
      const tooltipAction = hs.type === 'character' ? '대화하기' : (hs.type === 'board' ? '살펴보기' : '조사하기');
      const isRightEdge = hs.coords?.x > 75;
      const isLeftEdge = hs.coords?.x < 25;
      const alignClass = isRightEdge ? 'align-right' : (isLeftEdge ? 'align-left' : '');

      spot.innerHTML = `
        <span class="hotspot-pulse"></span>
        ${hotspotMarker}
        <span class="hotspot-tooltip ${alignClass}">
          <span class="hotspot-tooltip-title">${escapeHtml(tooltipTitle)} ${isCollected ? '<span class="status-checked">[완료]</span>' : ''}</span>
          <span class="hotspot-tooltip-hint-mobile">👆 다시 탭하여 ${escapeHtml(tooltipAction)}</span>
          <span class="hotspot-tooltip-hint-desktop">클릭하여 ${escapeHtml(tooltipAction)}</span>
        </span>
      `;

      let lastTapTime = 0;
      const doInteract = () => {
        spot.classList.remove('is-selected');
        this.interactHotspot(hs, spot);
      };

      spot.addEventListener('click', (e) => {
        e.stopPropagation();
        if (spot.disabled || spot.classList.contains('is-departed')) return;
        doInteract();
      });

      spot.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (spot.disabled || spot.classList.contains('is-departed')) return;
        doInteract();
      });

      this.hotspotsLayer.appendChild(spot);
    });

    // Deselect hotspots when tapping outside
    if (this.hotspotsLayer && !this.hotspotsLayer.dataset.boundDeselect) {
      this.hotspotsLayer.dataset.boundDeselect = 'true';
      this.hotspotsLayer.addEventListener('click', (e) => {
        if (!e.target.closest('.investigation-hotspot')) {
          this.hotspotsLayer.querySelectorAll('.investigation-hotspot.is-selected').forEach((s) => {
            s.classList.remove('is-selected');
          });
        }
      });
    }
  }

  unlockSubItem(subQuery, optionalParent = null, optionalDesc = null) {
    if (!subQuery) return null;
    let parentEntry = optionalParent ? CODEX_DATA.find((c) => c.title === optionalParent || c.id === optionalParent) : null;
    let existingSubItem = parentEntry ? (parentEntry.subItems || []).find((s) => s.id === subQuery || s.label === subQuery) : null;

    if (!existingSubItem) {
      for (const entry of CODEX_DATA) {
        const found = (entry.subItems || []).find((s) => s.id === subQuery || s.label === subQuery);
        if (found) {
          existingSubItem = found;
          parentEntry = entry;
          break;
        }
      }
    }

    const subId = existingSubItem ? existingSubItem.id : (subQuery.startsWith('sub_') ? subQuery : `sub_${subQuery.replace(/\s+/g, '_')}`);
    const finalLabel = existingSubItem ? (existingSubItem.label || subQuery) : subQuery;
    const finalDesc = optionalDesc || (existingSubItem ? (existingSubItem.desc || existingSubItem.description) : `${finalLabel}에 대한 세부 정보입니다.`);

    if (!existingSubItem && parentEntry) {
      existingSubItem = {
        id: subId,
        label: finalLabel,
        sub: '세부 타일',
        desc: finalDesc,
        records: [
          { id: `rec_${subId}_1`, title: `${finalLabel} 발견`, text: finalDesc, unlockedByDefault: false }
        ],
        unlockedByDefault: false
      };
      parentEntry.subItems = parentEntry.subItems || [];
      parentEntry.subItems.push(existingSubItem);
    } else if (existingSubItem) {
      if (optionalDesc && !existingSubItem.desc) existingSubItem.desc = optionalDesc;
    }

    const flagKey = `unlocked_sub_${subId}`;
    const isNew = !state.getFlag(flagKey);

    if (isNew) {
      state.setFlag(flagKey, true);
      state.unlockCodex(subId);
      if (finalLabel) {
        state.setFlag(`unlocked_sub_${finalLabel}`, true);
        state.unlockCodex(finalLabel);
      }
      if (parentEntry) {
        state.unlockCodex(parentEntry.id);
      }
      this.playAudio('codexUnlock');
      this.showToast(`[${finalLabel}] 발견! (${parentEntry?.title || '수첩'})`, 'info', '⬜');
    }

    return {
      sub: existingSubItem || { id: subId, label: finalLabel, desc: finalDesc },
      parent: parentEntry,
      label: finalLabel,
      desc: finalDesc,
      isNew
    };
  }

  interactHotspot(hs, spotElement) {
    if (!this.isHotspotVisible(hs)) return;
    this.playAudio('click');
    const isCollected = state.isHotspotCollected(hs.id);
    let linkedMemoId = hs.memoId !== undefined
      ? hs.memoId
      : (hs.codexId || hs.unlockedCodexId || (hs.type === 'character' ? hs.characterId : ''));
    if (linkedMemoId === 'char_선배_1') {
      linkedMemoId = 'char_elena';
    }

    // 탐사 핫스팟에 연결된 세부 타일 추가 기록 해금 검사
    const targetRecordId = hs.grantsRecordId || hs.recordId || hs.unlockedRecordId;
    if (targetRecordId) {
      if (state.unlockTileRecord(targetRecordId, { tileId: hs.tileId, text: hs.recordText })) {
        this.playAudio('codexUnlock');
        this.showToast('📝 새로운 세부 설명이 수첩에 추가되었습니다!', 'info', '📝');
      }
    }

    // 탐사 핫스팟에 연결된 세부 타일 (소분류) 해금 검사
    let subItemGranted = null;
    const targetSubItemId = hs.grantsSubItemId || hs.unlockSubItemId || hs.subItemId;
    if (targetSubItemId) {
      subItemGranted = this.unlockSubItem(targetSubItemId);
    }

    // 관찰문/상황설명 내 [세부타일: 대분류 | 이름 | 설명] 태그 자동 해금 검사 (중복 해금 방지)
    const textToCheck = `${hs.inspectText || ''} ${hs.unlockedText || ''}`;
    const subTileMatch = textToCheck.match(/\[(?:세부타일|소분류|SUBITEM|DETAIL_TILE)\s*:\s*(.+?)\]/i);
    if (subTileMatch && !subItemGranted) {
      const parts = subTileMatch[1].split('|').map((s) => s.trim());
      const parentName = parts[0];
      const subName = parts[1];
      const subDesc = parts[2] || '';
      const unlocked = this.unlockSubItem(subName, parentName, subDesc);
      if (unlocked) {
        subItemGranted = unlocked;
      }
    }

    if (hs.type === 'board') {
      if (linkedMemoId && state.unlockCodex(linkedMemoId)) {
        this.playAudio('codexUnlock');
      }
      if (!isCollected) {
        state.collectHotspot(hs.id);
        this.showToast(`[${hs.title}] 게시판을 살펴봅니다.`, 'success', (hs.icon && !hs.icon.includes('/')) ? hs.icon : '📌');
        this.markHotspotCollectedInDOM(spotElement);
      }
      this.openBulletinBoard(hs);
      return;
    }

    if (hs.type === 'book') {
      if (linkedMemoId && state.unlockCodex(linkedMemoId)) {
        this.playAudio('codexUnlock');
      }
      if (!isCollected) {
        state.collectHotspot(hs.id);
        this.showToast(`[${hs.title}] 책을 펼쳤습니다.`, 'success', (hs.icon && !hs.icon.includes('/')) ? hs.icon : '📖');
        this.markHotspotCollectedInDOM(spotElement);
      }
      this.openBookReader(hs);
      return;
    }

    if (hs.type === 'character') {
      const isDone = hs.hideAfterDialogue === true && this.isCharacterDialogueDone(hs);
      if (isDone) {
        this.showToast(`${hs.characterName || hs.title}은(는) 이미 대화를 마치고 자리를 떠났습니다.`, 'info', '👤');
        return;
      }
      // 초상화가 있는 인물만 인물 도감에 등록합니다. (아저씨들 같은 구경꾼은 등록하지 않음)
      const canRegister = this.hasCharacterPortrait(hs);
      const isAlreadyUnlocked = linkedMemoId ? state.isCodexUnlocked(linkedMemoId) : false;
      let isFirstEncounter = false;
      if (canRegister && linkedMemoId) {
        isFirstEncounter = state.unlockCodex(linkedMemoId);
      }
      let shouldAnnounce = false;
      if (canRegister) {
        if (linkedMemoId) {
          shouldAnnounce = isFirstEncounter;
        } else {
          const regFlag = `char_registered_${hs.id}`;
          shouldAnnounce = !state.getFlag(regFlag);
          if (shouldAnnounce) state.setFlag(regFlag, true);
        }
      }
      if (shouldAnnounce) {
        this.playAudio('codexUnlock');
        this.showToast(`[${hs.characterName || '인물'}] 인물 도감에 등록되었습니다!`, 'success', (hs.icon && !hs.icon.includes('/')) ? hs.icon : '👤');
      }
      this.openCharacterDialogue(hs, canRegister && (isFirstEncounter || !isAlreadyUnlocked));
      return;
    }

    if (hs.type === 'interactive') {
      if (isCollected) {
        if (hs.enterLocationId) {
          this.startInvestigation(hs.enterLocationId);
          return;
        }
        this.showToast('이미 서랍을 열고 [봉인된 의식의 일지]를 확보했습니다.', 'info', '📓');
        return;
      }

      if (hs.requiresItem && !state.hasItem(hs.requiresItem)) {
        this.showToast(hs.lockedMessage || hs.lockedText || '잠겨 있습니다.', 'warning', '🔒');
        return;
      }

      state.collectHotspot(hs.id);
      const grantedItem = INVENTORY_ITEMS.find((item) => item.id === hs.grantsItemId) || hs.grantsItem;
      if (grantedItem) {
        state.addItem(grantedItem);
        this.playAudio('itemPickup');
      }
      if (linkedMemoId && state.unlockCodex(linkedMemoId)) {
        this.playAudio('codexUnlock');
      }
      if (hs.grantsRecordId && !state.isTileRecordUnlocked(hs.grantsRecordId)) {
        state.unlockTileRecord(hs.grantsRecordId);
        this.playAudio('codexUnlock');
        this.showToast('새로운 세부 설명을 수첩에 기록했습니다!', 'success', '📝');
      }
      const flagToSet = hs.unlockedFlag || hs.unlockFlag;
      if (flagToSet) {
        state.setFlag(flagToSet, true);
      }
      if (hs.unlockLocationId && Array.isArray(MAP_LOCATIONS)) {
        const targetLoc = MAP_LOCATIONS.find((l) => l.id === hs.unlockLocationId);
        if (targetLoc) targetLoc.unlocked = true;
      }

      this.showToast(hs.unlockedToast || hs.toast, 'success', '✨');
      this.markHotspotCollectedInDOM(spotElement);

      if (hs.enterLocationId) {
        this.startInvestigation(hs.enterLocationId);
        return;
      }

      this.showHotspotModal(hs.title, hs.unlockedText || hs.inspectText, grantedItem, hs.monologue, subItemGranted);
      return;
    }

    if (hs.type === 'item') {
      if (isCollected) {
        this.showToast('이미 수색을 마친 장소입니다.', 'info', '✓');
        return;
      }

      state.collectHotspot(hs.id);
      const item = INVENTORY_ITEMS.find((catalogItem) => catalogItem.id === hs.itemId) || hs.item;
      if (item) {
        state.addItem(item);
        this.playAudio('itemPickup');
      }
      if (linkedMemoId && state.unlockCodex(linkedMemoId)) {
        this.playAudio('codexUnlock');
      }

      this.showToast(hs.toast, 'success', '🎁');
      this.showHotspotModal(hs.title, hs.inspectText, item, hs.monologue, subItemGranted);

      this.markHotspotCollectedInDOM(spotElement);
      return;
    }

    if (hs.type === 'inspect') {
      if (hs.dialogueTree && Object.keys(hs.dialogueTree).length > 0) {
        this.openCharacterDialogue(hs, false);
        return;
      }
      if (linkedMemoId && state.unlockCodex(linkedMemoId)) {
        this.playAudio('codexUnlock');
      }
      if (hs.grantsRecordId && !state.isTileRecordUnlocked(hs.grantsRecordId)) {
        state.unlockTileRecord(hs.grantsRecordId);
        this.playAudio('codexUnlock');
        this.showToast('새로운 세부 설명을 수첩에 기록했습니다!', 'success', '📝');
      }
      if (hs.flag) {
        state.setFlag(hs.flag, true);
      }
      if (!isCollected) {
        state.collectHotspot(hs.id);
        this.showToast(hs.toast, 'success', '🔍');
        this.markHotspotCollectedInDOM(spotElement);
      }

      this.showHotspotModal(hs.title, hs.inspectText, null, hs.monologue, subItemGranted);
      return;
    }
  }

  markHotspotCollectedInDOM(spotElement) {
    if (!spotElement) return;
    spotElement.classList.add('is-collected');
    const iconEl = spotElement.querySelector('.hotspot-icon');
    if (iconEl) iconEl.textContent = '✓';
    const tooltip = spotElement.querySelector('.hotspot-tooltip');
    if (tooltip && !tooltip.innerHTML.includes('[완료]')) {
      tooltip.innerHTML += ' <span class="status-checked">[완료]</span>';
    }
  }

  renderRichTextInto(containerEl, rawText, contextId = 'rich_text') {
    if (!containerEl) return;
    const lines = String(rawText ?? '').split(/\r?\n/);
    const renderedParts = [];
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        renderedParts.push('<div style="height: 6px;"></div>');
        return;
      }
      const parsed = this.parseStoryParagraph(trimmed, idx, contextId);
      if (parsed) {
        renderedParts.push(parsed);
      }
    });
    containerEl.innerHTML = renderedParts.join('');
    this.initNovelTypewriters?.(containerEl);
    this.initDeferredStoryUnlocks?.(containerEl);
    this.initStoryQuizzes?.(containerEl);
    this.initStoryExplanationWidgets?.(containerEl);
  }

  showHotspotModal(title, description, itemGranted = null, monologue = null, subItemGranted = null) {
    const overlay = document.getElementById('inspect-detail-modal');
    if (!overlay) return;

    const titleEl = document.getElementById('inspect-modal-title');
    const descEl = document.getElementById('inspect-modal-desc');
    const monologueBox = document.getElementById('inspect-modal-monologue');
    const monologueTextEl = document.getElementById('inspect-modal-monologue-text');
    const rewardBox = document.getElementById('inspect-modal-reward');

    if (titleEl) titleEl.textContent = title;
    if (descEl) {
      this.renderRichTextInto(descEl, description, `inspect_desc_${title}`);
    }

    if (monologueBox && monologueTextEl) {
      if (monologue && String(monologue).trim()) {
        this.renderRichTextInto(monologueTextEl, String(monologue).trim(), `inspect_mono_${title}`);
        monologueBox.classList.remove('hidden');
      } else {
        monologueTextEl.innerHTML = '';
        monologueBox.classList.add('hidden');
      }
    }

    const hasInlineSubItemWidget = Boolean(descEl?.querySelector('.widget-subitem') || monologueTextEl?.querySelector('.widget-subitem'));
    const hasInlineItemWidget = Boolean(descEl?.querySelector('.widget-item') || monologueTextEl?.querySelector('.widget-item'));

    if (rewardBox) {
      let rewardHtml = '';
      if (itemGranted && !hasInlineItemWidget) {
        rewardHtml += `
          <div class="reward-pill" style="margin-bottom: ${(subItemGranted && !hasInlineSubItemWidget) ? '8px' : '0'};">
            <span class="reward-icon">${escapeHtml(itemGranted.icon || '🎁')}</span>
            <div class="reward-info">
              <strong>${escapeHtml(itemGranted.name)}</strong> 획득!
              <span class="reward-sub">주머니에 추가되었습니다.</span>
            </div>
          </div>
        `;
      }
      if (subItemGranted && !hasInlineSubItemWidget) {
        const s = subItemGranted.sub || subItemGranted;
        const p = subItemGranted.parent;
        const parentTitle = p?.title || '';
        rewardHtml += `
          <div class="reward-pill" style="background: rgba(30, 41, 59, 0.95); border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
            <span class="reward-icon" style="background: #f1f5f9; color: #0f172a; border-radius: 6px; padding: 2px 6px; font-weight: 800; font-size: 15px;">⬜</span>
            <div class="reward-info">
              <div style="display: flex; align-items: baseline; gap: 8px;">
                <strong style="color: #fff; font-size: 14.5px;">${escapeHtml(s.label || '새로운 정보')}</strong>
                ${parentTitle ? `<span style="font-size: 12px; color: #94a3b8; font-weight: 500;">${escapeHtml(parentTitle)}</span>` : ''}
              </div>
              <span class="reward-sub" style="color: #cbd5e1; margin-top: 2px;">수첩에 새로운 정보가 등록되었습니다.</span>
            </div>
          </div>
        `;
      }

      if (rewardHtml) {
        rewardBox.innerHTML = rewardHtml;
        rewardBox.classList.remove('hidden');
      } else {
        rewardBox.innerHTML = '';
        rewardBox.classList.add('hidden');
      }
    }

    overlay.classList.remove('hidden');
    overlay.scrollTop = 0;
    const cardEl = overlay.querySelector('.inspect-modal-card');
    if (cardEl) cardEl.scrollTop = 0;
    const modalBody = overlay.querySelector('.inspect-modal-body');
    if (modalBody) modalBody.scrollTop = 0;
    if (descEl) descEl.scrollTop = 0;
    if (monologueTextEl) monologueTextEl.scrollTop = 0;

    const closeHandler = () => {
      overlay.classList.add('hidden');
    };

    const closeBtn = document.getElementById('inspect-modal-close');
    const closeTopBtn = document.getElementById('inspect-modal-close-top');
    if (closeBtn) closeBtn.onclick = closeHandler;
    if (closeTopBtn) closeTopBtn.onclick = closeHandler;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeHandler();
    };
  }

  resolveCharacterAssetKey(hs = {}) {
    // 조사지점에 assetKey 를 적으면 이름과 상관없이 그 그림을 쓴다. (예: 'unknown' = 회색 실루엣)
    if (hs.assetKey) return hs.assetKey;
    const raw = `${hs.characterId || ''} ${hs.characterName || ''} ${hs.title || ''} ${hs.id || ''}`.toLowerCase();
    if (raw.includes('calix') || raw.includes('칼릭스')) return 'calix';
    if (raw.includes('emily') || raw.includes('에밀리')) return 'emily';
    if (raw.includes('julia') || raw.includes('줄리아') || raw.includes('쥴리아')) return 'julia';
    if (raw.includes('jun') || raw.includes('준') || raw.includes('선배')) return 'jun';
    if (raw.includes('lyla') || raw.includes('라일라')) return 'lyla';
    if (raw.includes('prama') || raw.includes('프라마') || raw.includes('프라미')) return 'prama';
    if (raw.includes('theo') || raw.includes('teo') || raw.includes('테오')) return 'theo';
    if (raw.includes('nora') || raw.includes('노라')) return 'nora';
    if (raw.includes('sian') || raw.includes('시안')) return 'sian';
    if (raw.includes('luka') || raw.includes('루카')) return 'luka';
    return 'unknown';
  }

  hasCharacterPortrait(hs = {}) {
    if (this.resolveCharacterAssetKey(hs) !== 'unknown') return true;
    return [hs.image, hs.icon].some((v) => typeof v === 'string' && v.includes('portraits/'));
  }

  resolveCharacterPortrait(hs = {}) {
    const key = this.resolveCharacterAssetKey(hs);
    if (key === 'unknown' && hs.image && hs.image.includes('portraits/')) return hs.image;
    return `assets/images/portraits/portrait_${key}.png`;
  }

  resolveCharacterSprite(hs = {}) {
    const key = this.resolveCharacterAssetKey(hs);
    if (key === 'unknown' && hs.sprite && hs.sprite.includes('sprites/')) return hs.sprite;
    return `assets/images/sprites/sprite_${key}.png`;
  }

  parseInlineDialogueSteps(rawText, hs, node, isStartNode) {
    const npcName = hs?.characterName || node?.speaker || hs?.title || '상대';
    const playerName = state.getPlayer()?.name?.split(' ')[0] || '레이든';
    const steps = [];

    if (isStartNode && hs?.monologue && String(hs.monologue).trim()) {
      steps.push({
        speaker: 'player',
        label: playerName,
        html: this.formatNovelText(String(hs.monologue).trim())
      });
    }

    if (this.currentDialoguePromptText) {
      steps.push({
        speaker: 'player',
        label: playerName,
        html: this.formatNovelText(this.currentDialoguePromptText)
      });
    }

    const rawLines = String(rawText || '')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const isQuoteLine = (str) => /^[“"‘'「『]/.test(str) || /[”"’'」』]$/.test(str);
    const hasAnyQuotes = rawLines.some((l) => isQuoteLine(l));
    const stripOuterQuotes = (str) => {
      const m = str.match(/^([“"'])(.+?)([”"'])$/);
      if (m) {
        const inner = m[2].trim();
        if (!/[“”"']/.test(inner)) return inner;
      }
      return str;
    };

    let nextSpeaker = 'npc';

    rawLines.forEach((line, idx) => {
      const playerPrefix = line.match(/^(?:\[(?:레이든|주인공|나)\]|(?:레이든|주인공|나)\s*[:：])\s*(.+)$/);
      if (playerPrefix) {
        steps.push({
          speaker: 'player',
          label: playerName,
          html: this.formatNovelText(stripOuterQuotes(playerPrefix[1].trim()))
        });
        nextSpeaker = 'npc';
        return;
      }

      const npcPrefix = line.match(/^(?:\[(?:상대|인물|NPC)\]|(?:상대|인물|NPC)\s*[:：])\s*(.+)$/i);
      if (npcPrefix) {
        steps.push({
          speaker: 'npc',
          label: npcName,
          html: this.formatNovelText(stripOuterQuotes(npcPrefix[1].trim()))
        });
        nextSpeaker = 'player';
        return;
      }

      // 이름 있는 화자: "아저씨 2: “…”" 처럼 이름 + 콜론 + 따옴표 대사
      const namedPrefix = line.match(/^([가-힣A-Za-z0-9 ]{1,12}?)\s*[:：]\s*([“"‘「『].+)$/);
      if (namedPrefix) {
        steps.push({
          speaker: 'npc',
          label: namedPrefix[1].trim(),
          html: this.formatNovelText(stripOuterQuotes(namedPrefix[2].trim()))
        });
        nextSpeaker = 'player';
        return;
      }

      const parsedHtml = this.parseStoryParagraph(line, idx, `dlg_${this.currentDialogueNodeKey || 'start'}`);
      if (!parsedHtml) return;
      if (parsedHtml.trim().startsWith('<div ')) {
        steps.push({
          speaker: 'widget',
          label: '알림',
          html: parsedHtml
        });
        nextSpeaker = 'npc';
        return;
      }

      if (isQuoteLine(line) || (!hasAnyQuotes && rawLines.length <= 2)) {
        const speaker = nextSpeaker;
        nextSpeaker = speaker === 'npc' ? 'player' : 'npc';
        steps.push({
          speaker,
          label: speaker === 'player' ? playerName : npcName,
          html: this.formatNovelText(stripOuterQuotes(line))
        });
        return;
      }

      steps.push({
        speaker: 'narration',
        label: `${playerName}의 생각`,
        html: parsedHtml
      });
      nextSpeaker = 'npc';
    });

    if (steps.length === 0) {
      steps.push({
        speaker: 'npc',
        label: npcName,
        html: '...'
      });
    }

    return steps;
  }

  openCharacterDialogue(hs, isFirstEncounter = false) {
    if (!this.investigationView) return;
    if (hs.id === 'hotspot_1795188613657' || hs.characterName === '선배 1' || hs.characterName === '새 인물 1' || hs.title === '선배 1' || hs.title === '새 인물 1') {
      hs.characterName = '에밀리';
      hs.title = '에밀리';
      if (!hs.image) hs.image = 'assets/images/portraits/portrait_emily.png';
      if (!hs.icon || hs.icon === '👤') hs.icon = 'assets/images/portraits/portrait_emily.png';
    }

    if (Array.isArray(hs.randomLines) && hs.randomLines.length > 0) {
      // 클릭할 때마다 대사 하나를 무작위로 보여주고, 선택지 없이 탭하면 닫힌다.
      const line = hs.randomLines[Math.floor(Math.random() * hs.randomLines.length)];
      hs.dialogueTree = { start: { speaker: hs.characterName || hs.title, text: line, options: [] } };
    }
    this.currentDialogueHotspot = hs;
    this.currentDialogueTree = hs.dialogueTree;
    const hasRepeat = Boolean(hs.repeatStartNode && hs.dialogueTree?.[hs.repeatStartNode]);
    const shouldRepeat = hasRepeat && (
      (hs.repeatIfFlag && state.getFlag(hs.repeatIfFlag)) ||
      (hs.repeatIfCardTab && state.hasCardTab())
    );
    this.currentDialogueNodeKey = shouldRepeat ? hs.repeatStartNode : 'start';
    this.currentDialoguePromptText = '';
    this.dialogueHadInteraction = false;
    this.isInCharacterDialogue = true;
    this.dialogueOpenedAt = Date.now();

    const targetSubItemId = hs.grantsSubItemId || hs.unlockSubItemId || hs.subItemId;
    if (targetSubItemId) {
      this.unlockSubItem(targetSubItemId);
    }

    if (isFirstEncounter) {
      this.showToast(`✨ 새 인물 등록: ${hs.characterName || hs.title || '인물'}`, 'success', '👤');
    }

    const portraitLayer = document.getElementById('investigation-portrait-layer');
    const portraitImg = document.getElementById('investigation-portrait-img');
    const playerPortraitImg = document.getElementById('investigation-player-portrait-img');
    const closeBtn = document.getElementById('investigation-dialogue-close');

    if (portraitImg) {
      portraitImg.src = this.resolveCharacterPortrait(hs);
      portraitImg.dataset.baseSrc = portraitImg.getAttribute('src') || '';
      portraitImg.alt = hs.characterName || hs.title || '인물';
      portraitImg.classList.remove('is-dimmed');
    }
    if (playerPortraitImg) {
      playerPortraitImg.classList.add('is-dimmed');
    }
    if (portraitLayer) {
      portraitLayer.classList.remove('hidden');
      portraitLayer.setAttribute('aria-hidden', 'false');
    }
    if (closeBtn) {
      closeBtn.classList.remove('hidden');
      closeBtn.onclick = (e) => {
        e.stopPropagation();
        this.finishCharacterDialogue(this.dialogueHadInteraction);
      };
    }

    this.investigationView.classList.add('is-in-dialogue');

    if (!this.investigationView.dataset.inlineDlgTapBound) {
      this.investigationView.dataset.inlineDlgTapBound = 'true';
      this.investigationView.addEventListener('click', (e) => {
        if (!this.isInCharacterDialogue) return;
        if (Date.now() - (this.dialogueOpenedAt || 0) < 80) return;
        if (e.target.closest('button, a, input, select, textarea, .dialogue-option-btn, .story-game-widget, #investigation-dialogue-close, #pocket-handle, #pocket-wheel-container, .top-viewer-bar, .investigation-minimap-bar')) {
          return;
        }
        this.advanceInlineDialogue();
      });
    }

    this.renderDialogueStep();
  }

  advanceInlineDialogue() {
    if (!this.isInCharacterDialogue) return;
    const steps = this.inlineDialogueSteps || [];
    if (this.inlineDialogueStepIndex < steps.length - 1) {
      this.playAudio('click');
      this.inlineDialogueStepIndex += 1;
      this.showInlineDialogueStep();
      return;
    }

    const node = this.currentDialogueTree?.[this.currentDialogueNodeKey];
    const hasOptions = Boolean(node?.options && node.options.length > 0);
    if (!hasOptions) {
      this.playAudio('click');
      this.finishCharacterDialogue(true);
      // 선택지 없는 대사 끝에 goToEpisode 가 있으면 바로 다음 회차로 넘어간다.
      if (node?.goToEpisode && STORY_EPISODES[node.goToEpisode]) this.goToEpisode(node.goToEpisode, { transition: node.episodeTransition });
    }
  }

  showInlineDialogueStep() {
    const steps = this.inlineDialogueSteps || [];
    const step = steps[this.inlineDialogueStepIndex] || steps[0];
    if (!step) return;

    const badgeEl = document.getElementById('investigation-box-badge');
    const textEl = document.getElementById('investigation-box-text');
    const portraitImg = document.getElementById('investigation-portrait-img');
    const playerPortraitImg = document.getElementById('investigation-player-portrait-img');
    const optionsContainer = document.getElementById('investigation-dialogue-options');

    if (badgeEl) {
      badgeEl.textContent = step.label;
    }
    if (textEl) {
      textEl.innerHTML = step.html;
      this.initNovelTypewriters?.(textEl);
      this.bindInlineStoryWidgets?.(textEl);
      textEl.scrollTop = 0;
    }
    const isPlayerSpeaking = step.speaker === 'player';
    const isNarration = step.speaker === 'narration';
    if (playerPortraitImg) {
      playerPortraitImg.classList.toggle('is-dimmed', !isPlayerSpeaking);
    }
    if (portraitImg) {
      portraitImg.classList.toggle('is-dimmed', isPlayerSpeaking || isNarration);
      // 대사에 다른 인물 이름이 붙으면(예: "쥴리아: …") 그 인물의 초상화로 잠시 바꾼다.
      const hs = this.currentDialogueHotspot || {};
      if (!portraitImg.dataset.baseSrc) portraitImg.dataset.baseSrc = portraitImg.getAttribute('src') || '';
      const hsName = hs.characterName || hs.title || '';
      if (step.speaker === 'npc' && step.label && step.label !== hsName) {
        const key = this.resolveCharacterAssetKey({ characterName: step.label });
        portraitImg.src = `assets/images/portraits/portrait_${key}.png`;
      } else if (portraitImg.dataset.baseSrc && portraitImg.getAttribute('src') !== portraitImg.dataset.baseSrc) {
        portraitImg.src = portraitImg.dataset.baseSrc;
      }
    }

    if (optionsContainer) {
      const isLastStep = this.inlineDialogueStepIndex >= steps.length - 1;
      optionsContainer.innerHTML = '';
      if (isLastStep) {
        const node = this.currentDialogueTree?.[this.currentDialogueNodeKey];
        (node?.options || []).forEach((opt) => {
          const evaluation = this.evaluateCondition(opt.condition);
          if (!evaluation.met && opt.condition && opt.condition.hasItem) return;

          const statReqText = this.getConditionStatText(opt.condition) || opt.requirementText || '';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `dialogue-option-btn ${evaluation.met ? '' : 'is-locked'}`;
          if (!evaluation.met) btn.disabled = true;

          const formattedStatReq = statReqText.startsWith('[') && statReqText.endsWith(']') ? statReqText.slice(1, -1) : statReqText;
          const reqBadgeHtml = statReqText
            ? `<span class="opt-stat-badge ${evaluation.met ? 'req-met' : 'req-unmet'}">[${escapeHtml(formattedStatReq)}]</span>`
            : '';
          const lockHintHtml = (!evaluation.met && evaluation.reason)
            ? `<span class="opt-lock-hint">(${escapeHtml(evaluation.reason)})</span>`
            : '';
          const puzzleBadgeHtml = opt.puzzleId
            ? `<span class="opt-puzzle-badge">🧩 퍼즐</span>`
            : (opt.memoryGameId ? `<span class="opt-puzzle-badge">🃏 카드 대결</span>` : '');

          btn.innerHTML = `
            <span class="opt-bullet">${opt.puzzleId ? '🧩' : (opt.memoryGameId ? '🃏' : (evaluation.met ? '💬' : '🔒'))}</span>
            <span class="opt-text">${escapeHtml(opt.text)}</span>
            ${puzzleBadgeHtml}
            ${reqBadgeHtml}
            ${lockHintHtml}
          `;

          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.playAudio('click');
            if (opt.unlockCardTab && state.setHasCardTab(true)) {
              this.playAudio('codexUnlock');
              this.showToast('🃏 주머니에 [카드] 탭이 열렸습니다! 약초 카드 도감과 짝 맞추기 게임을 즐길 수 있습니다.', 'success', '🃏');
            }
            if (opt.puzzleId) {
              this.openSlidingPuzzle(opt);
              return;
            }
            if (opt.memoryGameId) {
              this.openMemoryCardMatch(opt);
              return;
            }
            // 대화 선택지 효과: 돈 증감(moneyDelta), 아이템 지급(giveItemId), 다음 회차로 이동(goToEpisode)
            if (opt.moneyDelta) {
              state.addMoney(opt.moneyDelta);
              const g = Number(opt.moneyDelta.gold) || 0;
              if (g) this.showToast(g < 0 ? `${-g}실을 썼습니다.` : `${g}실이 주머니에 들어왔습니다.`, 'info', '💰');
            }
            if (opt.giveItemId) {
              const item = INVENTORY_ITEMS.find((it) => it.id === opt.giveItemId);
              if (item && !state.hasItem(item.id)) {
                state.addItem(item);
                this.playAudio('itemPickup');
                this.showToast(`[${item.name}] 주머니에 넣었습니다.`, 'success', item.icon || '📦');
              }
            }
            if (opt.unlockFeature) {
              state.unlockFeature(opt.unlockFeature);
            }
            if (opt.unlockCodexId) {
              state.unlockCodex(opt.unlockCodexId);
            }
            if (opt.openPocketPanel && window.gameApp?.openPocketModal) {
              // 주머니의 해당 탭을 열고 안내를 띄운 뒤, 주머니를 닫으면 다음 대사로 이어간다.
              optionsContainer.innerHTML = '';
              window.gameApp.openPocketModal(opt.openPocketPanel);
              if (opt.openPocketPanel === 'codex') setTimeout(() => maybeShowMemoTutorial(), 700);
              const modal = document.getElementById('pocket-drawer-modal');
              const goNext = () => {
                if (opt.nextNode === 'exit' || !opt.nextNode) { this.finishCharacterDialogue(true); return; }
                this.dialogueHadInteraction = true;
                this.currentDialoguePromptText = opt.silentPrompt ? '' : (opt.text || '');
                this.currentDialogueNodeKey = opt.nextNode;
                this.renderDialogueStep();
              };
              const waitClose = () => {
                if (!modal || modal.classList.contains('hidden')) { goNext(); return; }
                setTimeout(waitClose, 250);
              };
              setTimeout(waitClose, 900);
              return;
            }
            if (opt.goToEpisode && STORY_EPISODES[opt.goToEpisode]) {
              this.finishCharacterDialogue(true);
              this.goToEpisode(opt.goToEpisode);
              return;
            }
            if (opt.goToStoryNode && STORY_NODES[opt.goToStoryNode]) {
              this.finishCharacterDialogue(true);
              this.goToStoryNodeFromInvestigation(opt.goToStoryNode);
              return;
            }
            if (opt.nextNode === 'exit') {
              this.finishCharacterDialogue(true);
            } else {
              this.dialogueHadInteraction = true;
              this.currentDialoguePromptText = opt.nextNode === 'start' ? '' : (opt.text || '');
              this.currentDialogueNodeKey = opt.nextNode;
              this.renderDialogueStep();
            }
          });

          optionsContainer.appendChild(btn);
        });
      }
    }
  }

  renderMessengerDialogueInto(container, rawText, contextId = 'dlg') {
    if (!container) return;
    if (this.messengerRevealTimers) {
      this.messengerRevealTimers.forEach((t) => clearTimeout(t));
    }
    this.messengerRevealTimers = [];

    const hs = this.currentDialogueHotspot || {};
    const node = this.currentDialogueTree?.[this.currentDialogueNodeKey] || {};
    const npcName = hs.characterName || node.speaker || hs.title || '상대';
    const avatarSrc = hs.avatar || (hs.icon && hs.icon.includes('/') ? hs.icon : (hs.image && hs.image.includes('/') ? hs.image : ''));
    const npcIcon = hs.icon && !hs.icon.includes('/') ? hs.icon : '👤';
    const playerName = state.getPlayer()?.name?.split(' ')[0] || '레이든';

    const rawLines = String(rawText || '')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const isQuoteLine = (str) => /^[“"‘'「『]/.test(str) || /[”"’'」』]$/.test(str);
    const hasAnyQuotes = rawLines.some((l) => isQuoteLine(l));

    const stripOuterQuotes = (str) => {
      const m = str.match(/^([“"'])(.+?)([”"'])$/);
      if (m) {
        const inner = m[2].trim();
        if (!/[“”"']/.test(inner)) return inner;
      }
      return str;
    };

    const entries = [];
    if (this.currentDialoguePromptText) {
      entries.push({
        type: 'bubble',
        speaker: 'player',
        html: this.formatNovelText(stripOuterQuotes(this.currentDialoguePromptText))
      });
    }

    let nextSpeaker = 'npc';

    rawLines.forEach((line, idx) => {
      // 1. Explicit speaker prefixes: "레이든: ...", "나: ...", "주인공: ..." or "상대: ..."
      const playerPrefix = line.match(/^(?:\[(?:레이든|주인공|나)\]|(?:레이든|주인공|나)\s*[:：])\s*(.+)$/);
      if (playerPrefix) {
        entries.push({
          type: 'bubble',
          speaker: 'player',
          html: this.formatNovelText(stripOuterQuotes(playerPrefix[1].trim()))
        });
        nextSpeaker = 'npc';
        return;
      }

      const npcPrefix = line.match(/^(?:\[(?:상대|인물|NPC)\]|(?:상대|인물|NPC)\s*[:：])\s*(.+)$/i);
      if (npcPrefix) {
        entries.push({
          type: 'bubble',
          speaker: 'npc',
          html: this.formatNovelText(stripOuterQuotes(npcPrefix[1].trim()))
        });
        nextSpeaker = 'player';
        return;
      }

      // 2. Game widgets / special block tags
      const parsedHtml = this.parseStoryParagraph(line, idx, contextId);
      if (!parsedHtml) return;
      if (parsedHtml.trim().startsWith('<div ')) {
        entries.push({
          type: 'widget',
          html: parsedHtml
        });
        nextSpeaker = 'npc';
        return;
      }

      // 3. Quoted dialogue line (or single unquoted line node) -> alternates between NPC and Protagonist
      if (isQuoteLine(line) || (!hasAnyQuotes && rawLines.length <= 2)) {
        const speaker = nextSpeaker;
        nextSpeaker = speaker === 'npc' ? 'player' : 'npc';
        entries.push({
          type: 'bubble',
          speaker,
          html: this.formatNovelText(stripOuterQuotes(line))
        });
        return;
      }

      // 4. Unquoted narration / monologue line
      entries.push({
        type: 'narration',
        html: this.formatNovelText(line)
      });
      nextSpeaker = 'npc';
    });

    container.innerHTML = '';
    const scrollBox = document.getElementById('dialogue-speech-container') || container.parentElement;

    const buildEntryNode = (entry) => {
      const wrapper = document.createElement('div');
      if (entry.type === 'bubble') {
        const isPlayer = entry.speaker === 'player';
        wrapper.className = `chat-bubble-row ${isPlayer ? 'is-player' : 'is-npc'}`;
        const avatarInner = isPlayer
          ? '🕵️'
          : (avatarSrc ? `<img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(npcName)}">` : escapeHtml(npcIcon));
        const labelText = isPlayer ? `${playerName} (나)` : npcName;
        wrapper.innerHTML = `
          <div class="chat-mini-avatar">${avatarInner}</div>
          <div class="chat-bubble-wrap">
            <span class="chat-speaker-label">${escapeHtml(labelText)}</span>
            <div class="chat-bubble-body">${entry.html}</div>
          </div>
        `;
      } else if (entry.type === 'narration') {
        wrapper.className = 'chat-narration-row';
        wrapper.innerHTML = `💭 ${entry.html}`;
      } else {
        wrapper.className = 'chat-event-row';
        wrapper.innerHTML = entry.html;
      }
      return wrapper;
    };

    const domNodes = entries.map(buildEntryNode);

    if (domNodes.length <= 2) {
      domNodes.forEach((n) => container.appendChild(n));
      this.initNovelTypewriters(container);
      this.bindInlineStoryWidgets(container);
      if (scrollBox) scrollBox.scrollTop = 0;
      return;
    }

    const skipHint = document.createElement('div');
    skipHint.className = 'messenger-skip-hint';
    skipHint.textContent = '💬 1.5초 간격으로 진행됩니다 — 클릭하거나 스크롤하면 다음 대화가 바로 뜹니다';
    container.appendChild(skipHint);

    let revealedCount = 0;
    let isFullyRevealed = false;
    let autoTimer = null;

    const revealNextEntry = () => {
      if (isFullyRevealed || revealedCount >= domNodes.length) return false;
      const nextNode = domNodes[revealedCount];
      container.appendChild(nextNode);
      revealedCount++;
      this.bindInlineStoryWidgets(nextNode);
      if (scrollBox) {
        scrollBox.scrollTo({
          top: scrollBox.scrollHeight,
          behavior: 'smooth'
        });
      }
      if (revealedCount >= domNodes.length) {
        isFullyRevealed = true;
        if (autoTimer) {
          clearTimeout(autoTimer);
          autoTimer = null;
        }
        if (skipHint.parentNode) skipHint.remove();
        this.initNovelTypewriters(container);
      }
      return true;
    };

    const scheduleNextAuto = () => {
      if (autoTimer) clearTimeout(autoTimer);
      if (isFullyRevealed || revealedCount >= domNodes.length) return;
      autoTimer = setTimeout(() => {
        if (!isFullyRevealed) {
          revealNextEntry();
          if (!isFullyRevealed) {
            scheduleNextAuto();
          }
        }
      }, 1500);
      this.messengerRevealTimers = [autoTimer];
    };

    // First bubble is shown immediately
    revealNextEntry();
    if (!isFullyRevealed) {
      scheduleNextAuto();
    }

    const stepForwardByUser = () => {
      if (isFullyRevealed) return;
      revealNextEntry();
      if (!isFullyRevealed) {
        // Reset the 1.5s timer so user gets a fresh 1.5s after their manual trigger
        scheduleNextAuto();
      }
    };

    skipHint.addEventListener('click', (e) => {
      e.stopPropagation();
      stepForwardByUser();
    });

    if (scrollBox) {
      let touchStartY = null;
      let lastScrollAdvanceTime = 0;

      scrollBox.onclick = (e) => {
        if (e && e.target && e.target.closest('button, a, .story-game-widget, input, select')) return;
        stepForwardByUser();
      };

      scrollBox.ontouchstart = (e) => {
        if (e.touches && e.touches.length > 0) {
          touchStartY = e.touches[0].clientY;
        }
      };

      scrollBox.ontouchmove = (e) => {
        if (touchStartY === null || isFullyRevealed) return;
        const currentY = e.touches[0].clientY;
        const diff = touchStartY - currentY; // positive = dragging up (scrolling down)
        const now = Date.now();
        if (diff > 25 && now - lastScrollAdvanceTime > 250) {
          lastScrollAdvanceTime = now;
          touchStartY = currentY;
          stepForwardByUser();
        }
      };

      scrollBox.ontouchend = () => {
        touchStartY = null;
      };

      let accumulatedWheelDelta = 0;
      scrollBox.onwheel = (e) => {
        if (isFullyRevealed) return;
        if (e.deltaY > 0) {
          accumulatedWheelDelta += e.deltaY;
          const now = Date.now();
          if (accumulatedWheelDelta >= 40 && now - lastScrollAdvanceTime > 200) {
            lastScrollAdvanceTime = now;
            accumulatedWheelDelta = 0;
            stepForwardByUser();
          }
        } else if (e.deltaY < 0) {
          accumulatedWheelDelta = 0;
        }
      };
    }
  }

  bindInlineStoryWidgets(container) {
    if (!container) return;
    this.initNovelTypewriters?.(container);
    this.initDeferredStoryUnlocks?.(container);
    this.initStoryQuizzes?.(container);
    this.initStoryExplanationWidgets?.(container);
    this.initItemAcquisitionWidgets?.(container);
  }

  renderDialogueStep() {
    if (!this.currentDialogueTree || !this.currentDialogueNodeKey) return;
    const node = this.currentDialogueTree[this.currentDialogueNodeKey];
    if (!node) {
      this.closeCharacterDialogue();
      return;
    }

    const hs = this.currentDialogueHotspot;
    const isStartNode = this.currentDialogueNodeKey === 'start' || this.currentDialogueNodeKey === hs?.repeatStartNode;

    if (node.unlockCardTab) {
      if (state.setHasCardTab(true)) {
        this.playAudio('codexUnlock');
        this.showToast('🃏 주머니에 [카드] 탭이 열렸습니다! 약초 카드 도감과 짝 맞추기 게임을 즐길 수 있습니다.', 'success', '🃏');
      }
    }

    if (node.effects) {
      if (node.effects.setFlag) {
        state.setFlag(node.effects.setFlag, true);
      }
      if (node.effects.unlockCodex) {
        state.unlockCodex(node.effects.unlockCodex);
        this.playAudio('codexUnlock');
      }
      if (node.effects.rewardStat) {
        for (const [st, val] of Object.entries(node.effects.rewardStat)) {
          state.modifyStat(st, val);
        }
      }
    }

    this.inlineDialogueSteps = this.parseInlineDialogueSteps(node.text || '', hs, node, isStartNode);
    this.inlineDialogueStepIndex = 0;
    this.showInlineDialogueStep();
  }

  openSlidingPuzzle(opt) {
    const puzzle = window.slidingPuzzle || this.slidingPuzzle;
    if (!puzzle) {
      console.error('Sliding puzzle module not ready');
      return;
    }

    puzzle.open(opt.puzzleId, {
      onSuccess: () => {
        if (opt.rewardMemoId) {
          const unlocked = state.unlockCodex(opt.rewardMemoId);
          if (unlocked) {
            this.playAudio('codexUnlock');
            this.showToast('새로운 단서가 수첩에 기록되었습니다!', 'success', '📝');
          }
        }
        if (opt.rewardItemId) {
          const item = INVENTORY_ITEMS.find((it) => it.id === opt.rewardItemId) || {
            id: opt.rewardItemId,
            name: '잠금장치 해제 보상',
            icon: '🔑',
            category: 'key',
            desc: '퍼즐을 풀고 획득한 보상입니다.'
          };
          state.addItem(item);
          this.playAudio('itemPickup');
          this.showToast(`[${item.name}] 소지품을 획득했습니다!`, 'success', item.icon || '📦');
        }

        const nextKey = opt.onSuccessNode || opt.nextNode || 'start';
        if (nextKey === 'exit') {
          this.finishCharacterDialogue(true);
        } else {
          this.dialogueHadInteraction = true;
          this.currentDialoguePromptText = opt.text || '';
          this.currentDialogueNodeKey = nextKey;
          this.renderDialogueStep();
        }
      },
      onSkip: () => {
        this.showToast('퍼즐을 포기하고 대화를 이어갑니다.', 'info', '🏳️');
        const nextKey = opt.onSkipNode || opt.nextNode || 'start';
        if (nextKey === 'exit') {
          this.finishCharacterDialogue(true);
        } else {
          this.dialogueHadInteraction = true;
          this.currentDialoguePromptText = opt.text || '';
          this.currentDialogueNodeKey = nextKey;
          this.renderDialogueStep();
        }
      }
    });
  }

  openMemoryCardMatch(opt) {
    const matchModal = window.memoryCardMatch || this.memoryCardMatch;
    if (!matchModal) {
      console.error('Memory card match module not ready');
      return;
    }
    const npcName = this.currentDialogueHotspot?.characterName || this.currentDialogueHotspot?.title || '상대';
    matchModal.open({
      npcName,
      onWin: () => {
        const nextKey = opt.onWinNode || opt.nextNode || 'start';
        if (nextKey === 'exit') {
          this.finishCharacterDialogue(true);
        } else {
          this.dialogueHadInteraction = true;
          this.currentDialoguePromptText = opt.text || '';
          this.currentDialogueNodeKey = nextKey;
          this.renderDialogueStep();
        }
      },
      onLose: () => {
        const nextKey = opt.onLoseNode || opt.nextNode || 'start';
        if (nextKey === 'exit') {
          this.finishCharacterDialogue(true);
        } else {
          this.dialogueHadInteraction = true;
          this.currentDialoguePromptText = opt.text || '';
          this.currentDialogueNodeKey = nextKey;
          this.renderDialogueStep();
        }
      }
    });
  }

  finishCharacterDialogue(markCompleted = true) {
    const hs = this.currentDialogueHotspot;
    this.closeCharacterDialogue();

    if (hs && markCompleted) {
      state.setFlag(`dialogue_done_${hs.id}`, true);

      if (hs.type !== 'character' || hs.hideAfterDialogue === true) {
        state.collectHotspot(hs.id);
        const spotEl = this.hotspotsLayer?.querySelector(`[data-id="${hs.id}"]`);
        if (spotEl) {
          if (hs.type !== 'character') {
            this.markHotspotCollectedInDOM(spotEl);
          } else {
            spotEl.classList.add('hotspot-departing');
            setTimeout(() => {
              if (spotEl.parentNode) spotEl.remove();
            }, 500);
          }
        }
      }

    }
  }

  isCharacterDialogueDone(hs) {
    if (!hs) return false;
    if (state.isHotspotCollected(hs.id)) return true;
    if (state.getFlag(`dialogue_done_${hs.id}`)) return true;
    if (hs.dialogueTree) {
      const flags = state.data?.flags || {};
      for (const nodeKey of Object.keys(hs.dialogueTree)) {
        if (nodeKey === 'start') continue;
        for (const k of Object.keys(flags)) {
          if (k.includes(`dlg_${nodeKey}`)) {
            state.collectHotspot(hs.id);
            return true;
          }
        }
      }
    }
    return false;
  }

  closeCharacterDialogue() {
    if (this.messengerRevealTimers) {
      this.messengerRevealTimers.forEach((t) => clearTimeout(t));
      this.messengerRevealTimers = [];
    }
    this.isInCharacterDialogue = false;
    this.inlineDialogueSteps = [];
    this.inlineDialogueStepIndex = 0;

    if (this.investigationView) {
      this.investigationView.classList.remove('is-in-dialogue');
    }

    const portraitLayer = document.getElementById('investigation-portrait-layer');
    const portraitImg = document.getElementById('investigation-portrait-img');
    const playerPortraitImg = document.getElementById('investigation-player-portrait-img');
    const optionsContainer = document.getElementById('investigation-dialogue-options');
    const closeBtn = document.getElementById('investigation-dialogue-close');
    const badgeEl = document.getElementById('investigation-box-badge');
    const textEl = document.getElementById('investigation-box-text');

    if (portraitLayer) {
      portraitLayer.classList.add('hidden');
      portraitLayer.setAttribute('aria-hidden', 'true');
    }
    if (portraitImg) {
      portraitImg.classList.remove('is-dimmed');
    }
    if (playerPortraitImg) {
      playerPortraitImg.classList.add('is-dimmed');
    }
    if (optionsContainer) {
      optionsContainer.innerHTML = '';
    }
    if (closeBtn) {
      closeBtn.classList.add('hidden');
    }

    const scene = this.currentLocationId ? INVESTIGATION_SCENES[this.currentLocationId] : null;
    const locInfo = this.currentLocationId ? MAP_LOCATIONS.find((l) => l.id === this.currentLocationId) : null;
    if (badgeEl) badgeEl.textContent = '현장 설명';
    if (textEl) textEl.textContent = scene?.subtitle || locInfo?.description || '조사 지점을 눌러 단서를 수첩에 기록하세요.';

    this.currentDialogueHotspot = null;
    this.currentDialogueTree = null;
    this.currentDialogueNodeKey = null;
    this.currentDialoguePromptText = '';

    if (this.currentLocationId && INVESTIGATION_SCENES[this.currentLocationId] && this.investigationView && !this.investigationView.classList.contains('hidden')) {
      this.renderHotspots(INVESTIGATION_SCENES[this.currentLocationId]);
    }
  }

  initBookReader() {
    this.bookReaderModal = document.getElementById('book-reader-modal');
    if (!this.bookReaderModal) return;

    this.bookTitleEl = document.getElementById('book-title');
    this.bookMonologueBox = document.getElementById('book-monologue');
    this.bookMonologueTextEl = document.getElementById('book-monologue-text');
    this.bookPageBadgeEl = document.getElementById('book-page-badge');
    this.bookPageTitleEl = document.getElementById('book-page-title');
    this.bookPageContentEl = document.getElementById('book-page-content');
    this.bookIndexNavEl = document.getElementById('book-index-nav');
    this.bookPrevPageBtn = document.getElementById('book-prev-page-btn');
    this.bookNextPageBtn = document.getElementById('book-next-page-btn');
    this.bookPageIndicatorEl = document.getElementById('book-page-indicator');
    this.bookCloseTopBtn = document.getElementById('book-close-top-btn');
    this.bookCloseBottomBtn = document.getElementById('book-close-bottom-btn');
    const backdrop = this.bookReaderModal.querySelector('.book-reader-backdrop');

    this.currentBookHotspot = null;
    this.currentBookPageIndex = 0;

    if (this.bookPrevPageBtn) {
      this.bookPrevPageBtn.addEventListener('click', () => this.changeBookPage(-1));
    }
    if (this.bookNextPageBtn) {
      this.bookNextPageBtn.addEventListener('click', () => this.changeBookPage(1));
    }
    if (this.bookCloseTopBtn) {
      this.bookCloseTopBtn.addEventListener('click', () => this.closeBookReader());
    }
    if (this.bookCloseBottomBtn) {
      this.bookCloseBottomBtn.addEventListener('click', () => this.closeBookReader());
    }
    if (backdrop) {
      backdrop.addEventListener('click', () => this.closeBookReader());
    }
  }

  openBookReader(hs) {
    if (!this.bookReaderModal) return;
    this.currentBookHotspot = hs;
    this.currentBookPageIndex = 0;

    const targetSubItemId = hs.grantsSubItemId || hs.unlockSubItemId || hs.subItemId;
    if (targetSubItemId) {
      this.unlockSubItem(targetSubItemId);
    }

    if (this.bookTitleEl) {
      this.bookTitleEl.textContent = hs.title || '고서 열람';
    }

    if (this.bookMonologueBox && this.bookMonologueTextEl) {
      if (hs.monologue && String(hs.monologue).trim()) {
        this.renderRichTextInto(this.bookMonologueTextEl, String(hs.monologue).trim(), `book_mono_${hs.id || 'book'}`);
        this.bookMonologueBox.classList.remove('hidden');
      } else {
        this.bookMonologueTextEl.innerHTML = '';
        this.bookMonologueBox.classList.add('hidden');
      }
    }

    this.bookReaderModal.classList.remove('hidden');
    this.playAudio('click');
    this.renderBookPage();
    if (this.bookReaderModal) this.bookReaderModal.scrollTop = 0;
    const sheetEl = this.bookReaderModal?.querySelector('.book-page-sheet');
    if (sheetEl) sheetEl.scrollTop = 0;
    if (this.bookPageContentEl) this.bookPageContentEl.scrollTop = 0;
  }

  closeBookReader() {
    if (!this.bookReaderModal) return;
    this.bookReaderModal.classList.add('hidden');
    this.currentBookHotspot = null;
  }

  goToBookPage(pageIndex) {
    const pages = this.currentBookHotspot?.pages || [];
    if (pageIndex < 0 || pageIndex >= pages.length) return;
    this.currentBookPageIndex = pageIndex;
    this.playAudio('click');
    this.renderBookPage();
  }

  changeBookPage(delta) {
    this.goToBookPage(this.currentBookPageIndex + delta);
  }

  renderBookPage() {
    const hs = this.currentBookHotspot;
    if (!hs) return;
    const pages = hs.pages && hs.pages.length > 0 ? hs.pages : [
      {
        indexTitle: '1장: 내용',
        pageTitle: hs.title || '첫 번째 쪽',
        content: hs.inspectText || '기록된 내용이 없습니다.'
      }
    ];

    if (this.currentBookPageIndex >= pages.length) {
      this.currentBookPageIndex = pages.length - 1;
    }
    if (this.currentBookPageIndex < 0) {
      this.currentBookPageIndex = 0;
    }

    const curPage = pages[this.currentBookPageIndex];

    if (this.bookPageBadgeEl) {
      this.bookPageBadgeEl.textContent = `제 ${this.currentBookPageIndex + 1} 쪽`;
    }
    if (this.bookPageTitleEl) {
      this.bookPageTitleEl.textContent = curPage.pageTitle || `제 ${this.currentBookPageIndex + 1} 장`;
    }
    if (this.bookPageIndicatorEl) {
      this.bookPageIndicatorEl.textContent = `${this.currentBookPageIndex + 1} / ${pages.length} 쪽`;
    }
    if (this.bookPrevPageBtn) {
      this.bookPrevPageBtn.disabled = this.currentBookPageIndex === 0;
    }
    if (this.bookNextPageBtn) {
      this.bookNextPageBtn.disabled = this.currentBookPageIndex >= pages.length - 1;
    }

    // Render Side Index Tabs
    if (this.bookIndexNavEl) {
      this.bookIndexNavEl.innerHTML = pages.map((page, idx) => {
        const isActive = idx === this.currentBookPageIndex;
        const tabLabel = page.indexTitle || page.pageTitle || `${idx + 1}쪽`;
        return `
          <button type="button" class="book-index-tab ${isActive ? 'is-active' : ''}" data-page-index="${idx}" title="${escapeHtml(tabLabel)}">
            <span class="book-index-label">${isActive ? '▶ ' : '🔖 '}${escapeHtml(tabLabel)}</span>
            <span class="book-index-page-num">${idx + 1}p</span>
          </button>
        `;
      }).join('');

      this.bookIndexNavEl.querySelectorAll('.book-index-tab').forEach((tab) => {
        tab.onclick = () => {
          const targetIdx = Number(tab.dataset.pageIndex);
          if (Number.isFinite(targetIdx)) {
            this.goToBookPage(targetIdx);
          }
        };
      });
    }

    // Render Page Content (supports paragraphs and story tags / widgets!)
    if (this.bookPageContentEl) {
      const rawContent = curPage.content || '';
      const paragraphs = rawContent.split(/\r?\n/).filter((p) => p.trim().length > 0);
      if (paragraphs.length === 0) {
        this.bookPageContentEl.innerHTML = '<p class="book-paragraph" style="color: var(--text-muted); font-style: italic;">이 페이지는 백지입니다.</p>';
      } else {
        const renderedHtml = paragraphs.map((para, pIdx) => {
          const trimmed = para.trim();
          // Check if it's a widget or tag
          if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
            const parsedWidget = this.parseStoryParagraph(trimmed, pIdx, `book_${hs.id}_p${this.currentBookPageIndex}`);
            if (parsedWidget) return parsedWidget;
          }
          // Regular text formatting
          const parsedParagraph = this.parseStoryParagraph(trimmed, pIdx, `book_${hs.id}_p${this.currentBookPageIndex}`);
          if (parsedParagraph) return parsedParagraph;
          let formattedText = this.formatNovelText(trimmed);
          return `<p class="book-paragraph">${formattedText}</p>`;
        }).join('');

        this.bookPageContentEl.innerHTML = renderedHtml;

        // Wire any interactive widgets (e.g. typewriters, quiz or explanation popups if any tag had it)
        this.initNovelTypewriters?.(this.bookPageContentEl);
        this.initStoryQuizzes?.(this.bookPageContentEl);
        this.initStoryExplanationWidgets?.(this.bookPageContentEl);
        this.initDeferredStoryUnlocks?.(this.bookPageContentEl);

        // Immediately unlock any pending widgets on this book page
        const pending = Array.from(this.bookPageContentEl.querySelectorAll('.story-game-widget[data-pending-unlock="true"]'));
        pending.forEach((w) => this.executeDeferredUnlock(w));
      }
      this.bookPageContentEl.scrollTop = 0;
      const sheetEl = this.bookReaderModal?.querySelector('.book-page-sheet');
      if (sheetEl) sheetEl.scrollTop = 0;
      const windowEl = this.bookReaderModal?.querySelector('.book-reader-window');
      if (windowEl) windowEl.scrollTop = 0;
    }
  }

  /* ==========================================================================
     BULLETIN BOARD (#bulletin-board-modal) & LARGE DETAIL POPUP (#bulletin-note-modal)
     ========================================================================== */

  initBulletinBoard() {
    this.bulletinBoardModal = document.getElementById('bulletin-board-modal');
    this.bulletinNoteModal = document.getElementById('bulletin-note-modal');
    if (!this.bulletinBoardModal || !this.bulletinNoteModal) return;

    this.bulletinBoardTitleEl = document.getElementById('bulletin-board-title');
    this.bulletinBoardSubtitleEl = document.getElementById('bulletin-board-subtitle');
    this.bulletinBoardBgEl = document.getElementById('bulletin-board-bg');
    this.bulletinBoardNotesContainer = document.getElementById('bulletin-board-notes');

    this.bulletinNoteTitleEl = document.getElementById('bulletin-note-title');
    this.bulletinNoteTextEl = document.getElementById('bulletin-note-text');
    this.bulletinNoteImageBox = document.getElementById('bulletin-note-image-box');
    this.bulletinNoteImageEl = document.getElementById('bulletin-note-image');
    this.bulletinNoteMemoBanner = document.getElementById('bulletin-note-memo-banner');
    this.bulletinNoteMemoText = document.getElementById('bulletin-note-memo-text');

    const boardCloseBtn = document.getElementById('bulletin-board-close-btn');
    const boardCloseBottomBtn = document.getElementById('bulletin-board-close-bottom-btn');
    const boardBackdrop = this.bulletinBoardModal.querySelector('.bulletin-board-backdrop');

    if (boardCloseBtn) boardCloseBtn.addEventListener('click', () => this.closeBulletinBoard());
    if (boardCloseBottomBtn) boardCloseBottomBtn.addEventListener('click', () => this.closeBulletinBoard());
    if (boardBackdrop) boardBackdrop.addEventListener('click', () => this.closeBulletinBoard());

    const noteCloseBtn = document.getElementById('bulletin-note-close-btn');
    const noteCloseBottomBtn = document.getElementById('bulletin-note-close-bottom-btn');
    const noteBackdrop = this.bulletinNoteModal.querySelector('.bulletin-note-backdrop');

    if (noteCloseBtn) noteCloseBtn.addEventListener('click', () => this.closeBulletinNote());
    if (noteCloseBottomBtn) noteCloseBottomBtn.addEventListener('click', () => this.closeBulletinNote());
    if (noteBackdrop) noteBackdrop.addEventListener('click', () => this.closeBulletinNote());

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.bulletinNoteModal && !this.bulletinNoteModal.classList.contains('hidden')) {
          this.closeBulletinNote();
        } else if (this.bulletinBoardModal && !this.bulletinBoardModal.classList.contains('hidden')) {
          this.closeBulletinBoard();
        }
      }
    });
  }

  openBulletinBoard(hs) {
    if (!this.bulletinBoardModal) {
      this.initBulletinBoard();
    }
    if (!this.bulletinBoardModal) return;
    this.currentBoardHotspot = hs;

    if (this.bulletinBoardTitleEl) {
      this.bulletinBoardTitleEl.textContent = hs.title || '아카데미 안내 게시판';
    }
    if (this.bulletinBoardSubtitleEl) {
      this.bulletinBoardSubtitleEl.textContent = hs.boardSubtitle || '부착된 쪽지와 공고문을 터치하여 상세 내용을 확인하세요.';
    }

    if (this.bulletinBoardBgEl) {
      const bgImg = (hs.boardBgImage && String(hs.boardBgImage).trim())
        ? hs.boardBgImage.trim()
        : 'assets/board/00_board_bg.jpg';
      this.bulletinBoardBgEl.style.backgroundImage = `url("${escapeHtml(bgImg)}")`;
      this.bulletinBoardBgEl.classList.remove('is-sketch');
    }

    this.renderBulletinNotes();
    this.bulletinBoardModal.classList.remove('hidden');
    this.playAudio('click');
    if (this.bulletinBoardModal) this.bulletinBoardModal.scrollTop = 0;

    // 게시판 클릭 시 안내 팝업 표시
    const existingPopup = this.bulletinBoardModal.querySelector('#board-intro-popup');
    if (existingPopup) existingPopup.remove();
    const introPopup = document.createElement('div');
    introPopup.id = 'board-intro-popup';
    introPopup.className = 'alchemy-intro-popup';
    introPopup.setAttribute('role', 'dialog');
    introPopup.setAttribute('aria-modal', 'true');
    introPopup.innerHTML = `
      <div class="alchemy-popup-card">
        <span class="alchemy-popup-icon">📌</span>
        <p class="alchemy-popup-text">학교의 여러가지 소식이 붙나 봐.<br>자주 확인해보자.</p>
        <button type="button" id="btn-board-popup-ok" class="alchemy-btn is-primary">확인</button>
      </div>
    `;
    introPopup.querySelector('#btn-board-popup-ok')?.addEventListener('click', () => {
      this.playAudio('click');
      introPopup.remove();
    });
    this.bulletinBoardModal.appendChild(introPopup);
  }

  closeBulletinBoard() {
    if (!this.bulletinBoardModal) return;
    this.bulletinBoardModal.classList.add('hidden');
    this.currentBoardHotspot = null;
  }

  renderBulletinNotes() {
    if (!this.bulletinBoardNotesContainer) return;
    this.bulletinBoardNotesContainer.innerHTML = '';
    const notes = this.currentBoardHotspot?.notes || [];

    notes.forEach((note, index) => {
      const noteBtn = document.createElement('button');
      noteBtn.type = 'button';
      noteBtn.className = 'bulletin-pinned-note';
      noteBtn.setAttribute('data-note-id', note.id || `note_${index}`);
      noteBtn.setAttribute('aria-label', `[공고문] ${note.title || '안내문'}`);

      const hasLeft = note.coords?.left !== undefined;
      const left = hasLeft ? note.coords.left : (note.coords?.x ?? 50);
      const top = hasLeft ? (note.coords?.top ?? note.coords?.y ?? 50) : (note.coords?.y ?? 50);
      const width = note.coords?.width ?? note.width ?? (note.noteImage ? 30 : null);

      noteBtn.style.left = `${left}%`;
      noteBtn.style.top = `${top}%`;
      if (width) {
        noteBtn.style.width = `${width}%`;
      }

      if (note.noteImage && String(note.noteImage).trim()) {
        noteBtn.classList.add('has-custom-image');
        noteBtn.innerHTML = `
          <img class="bulletin-pinned-paper-img" src="${escapeHtml(note.noteImage.trim())}" alt="${escapeHtml(note.title || '공고문')}">
        `;
      } else {
        noteBtn.innerHTML = `
          <div class="bulletin-pin-tack" aria-hidden="true">📌</div>
          <div class="bulletin-note-paper">
            <div class="bulletin-note-sketch-thumb" aria-hidden="true">
              <span class="bulletin-note-sketch-icon">📜</span>
              <div class="bulletin-note-sketch-lines">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <span class="bulletin-note-thumb-title">${escapeHtml(note.title || '안내문')}</span>
          </div>
        `;
      }

      noteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openBulletinNote(note);
      });

      this.bulletinBoardNotesContainer.appendChild(noteBtn);
    });
  }

  openBulletinNote(note) {
    if (!this.bulletinNoteModal || !note) return;
    this.playAudio('click');

    if (this.bulletinNoteTitleEl) {
      this.bulletinNoteTitleEl.textContent = note.title || '공고문';
    }

    if (this.bulletinNoteImageBox && this.bulletinNoteImageEl) {
      const imgPath = (note.detailImage && String(note.detailImage).trim())
        ? note.detailImage.trim()
        : (note.noteImage && String(note.noteImage).trim() ? note.noteImage.trim() : '');
      if (imgPath) {
        this.bulletinNoteImageEl.src = imgPath;
        this.bulletinNoteImageBox.classList.remove('hidden');
      } else {
        this.bulletinNoteImageEl.src = '';
        this.bulletinNoteImageBox.classList.add('hidden');
      }
    }

    if (this.bulletinNoteTextEl) {
      this.bulletinNoteTextEl.textContent = note.text || '';
    }

    // Linked memo unlock check
    if (this.bulletinNoteMemoBanner) {
      if (note.memoId && String(note.memoId).trim()) {
        const memoId = note.memoId.trim();
        const isNew = state.unlockCodex(memoId);
        const codexItem = (typeof CODEX_DATA !== 'undefined' ? CODEX_DATA : []).find((c) => c.id === memoId);
        const memoTitle = codexItem?.title || codexItem?.name || memoId;

        if (isNew) {
          this.playAudio('codexUnlock');
          this.showToast(`[메모] '${memoTitle}' 단서가 수첩에 등록되었습니다!`, 'success', '💡');
        }

        if (this.bulletinNoteMemoText) {
          this.bulletinNoteMemoText.textContent = `💡 관련 단서 [${memoTitle}]이(가) 수첩(메모)에 기록되었습니다.`;
        }
        this.bulletinNoteMemoBanner.classList.remove('hidden');
      } else {
        this.bulletinNoteMemoBanner.classList.add('hidden');
      }
    }

    this.bulletinNoteModal.classList.remove('hidden');
    if (this.bulletinNoteModal) this.bulletinNoteModal.scrollTop = 0;
    const windowEl = this.bulletinNoteModal.querySelector('.bulletin-note-window');
    if (windowEl) windowEl.scrollTop = 0;
  }

  closeBulletinNote() {
    if (!this.bulletinNoteModal) return;
    this.bulletinNoteModal.classList.add('hidden');
    this.playAudio('click');
  }
}