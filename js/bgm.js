/**
 * 홈 화면 배경음악 (노바리스 아카데미)
 * - 홈 화면(#home-view)이 보일 때만 작은 음량으로 반복 재생하고, 벗어나면 서서히 꺼집니다.
 * - 음소거(engine.soundEnabled)를 따릅니다.
 * - 모바일 정책상 첫 터치/클릭 이후부터 소리가 납니다.
 * - 이음새 없는 반복을 위해 Web Audio(AudioBufferSourceNode.loop)를 씁니다.
 *   OGG를 못 읽는 브라우저(구형 iOS Safari)는 M4A를 씁니다.
 */

const BGM_BASE = 'assets/audio/novaris_home_loop';
const LOOP_SECONDS = 36.923077; // 130 BPM, 80박
const HOME_VOLUME = 0.3;        // 작은 음량 (0~1)
const FADE_IN = 1.5;
const FADE_OUT = 0.8;
const START_FADE_OUT = 2.4; // 게임 시작 효과음 아래로 천천히 꺼지는 시간

export class HomeBgm {
  constructor(engine) {
    this.engine = engine;
    this.ctx = engine.audioCtx || null;
    this.buffer = null;
    this.loading = null;
    this.source = null;
    this.gain = null;
    this.unlocked = false;

    this.homeEl = document.getElementById('home-view');
    if (!this.ctx || !this.homeEl) return;

    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0;
    this.gain.connect(this.ctx.destination);

    // 홈 화면이 보이고 가려지는 것을 감지 (hidden 클래스)
    new MutationObserver(() => this.sync()).observe(this.homeEl, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // 첫 터치/클릭/키 입력에서 오디오를 켭니다.
    // 사파리(iOS)는 pointerdown만으로는 오디오가 안 켜질 때가 있어서,
    // 오디오가 실제로 켜질 때까지(running) 매 입력마다 다시 시도합니다.
    const events = ['pointerdown', 'touchend', 'click', 'keydown'];
    const unlock = () => {
      this.unlocked = true;
      if (this.ctx.state !== 'running') this.ctx.resume()?.catch?.(() => {});
      if (this.ctx.state === 'running') events.forEach((t) => window.removeEventListener(t, unlock, true));
      this.sync();
    };
    events.forEach((t) => window.addEventListener(t, unlock, true));
    // 오디오가 늦게 켜져도(resume 완료) 바로 재생되도록 맞춥니다.
    this.ctx.addEventListener?.('statechange', () => this.sync());

    // 탭을 숨기면 멈추고, 돌아오면 다시 맞춥니다.
    document.addEventListener('visibilitychange', () => this.sync());

    this.load();
  }

  load() {
    if (this.loading) return this.loading;
    const probe = document.createElement('audio');
    const ext = probe.canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'm4a';
    this.loading = fetch(`${BGM_BASE}.${ext}`)
      .then((r) => r.arrayBuffer())
      .then((data) => new Promise((resolve, reject) => this.ctx.decodeAudioData(data, resolve, reject)))
      .then((buf) => {
        this.buffer = buf;
        this.sync();
      })
      .catch((e) => console.warn('BGM load failed:', e));
    return this.loading;
  }

  shouldPlay() {
    return Boolean(
      this.unlocked &&
      this.engine.soundEnabled &&
      this.homeEl && !this.homeEl.classList.contains('hidden') &&
      document.visibilityState !== 'hidden'
    );
  }

  /** 지금 상태에 맞게 재생/정지합니다. 음소거 토글 뒤에도 불러 주세요. */
  sync() {
    if (!this.ctx || !this.gain) return;
    if (this.shouldPlay()) this.fadeIn();
    else this.fadeOut();
  }

  fadeIn() {
    if (!this.buffer) return;
    if (this.ctx.state === 'suspended') this.ctx.resume()?.catch?.(() => {});
    const now = this.ctx.currentTime;
    if (!this.source) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.buffer;
      src.loop = true;
      src.loopStart = 0;
      src.loopEnd = Math.min(LOOP_SECONDS, this.buffer.duration);
      src.connect(this.gain);
      src.start();
      this.source = src;
    }
    clearTimeout(this.stopTimer);
    this.fadeEndsAt = 0;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(this.gain.gain.value, now);
    this.gain.gain.linearRampToValueAtTime(HOME_VOLUME, now + FADE_IN);
  }

  /** 게임 시작 효과음과 함께 브금을 천천히 줄입니다. 홈 화면을 숨기기 전에 불러 주세요. */
  fadeOutForStart() {
    this.fadeOut(START_FADE_OUT);
  }

  fadeOut(duration = FADE_OUT) {
    if (!this.source) return;
    const now = this.ctx.currentTime;
    // 이미 더 긴 페이드아웃(게임 시작)이 진행 중이면 짧게 끊지 않습니다.
    if (this.fadeEndsAt && this.fadeEndsAt > now + duration) return;
    this.fadeEndsAt = now + duration;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(this.gain.gain.value, now);
    this.gain.gain.linearRampToValueAtTime(0, now + duration);
    clearTimeout(this.stopTimer);
    const src = this.source;
    this.stopTimer = setTimeout(() => {
      if (this.source === src) {
        try { src.stop(); } catch (e) { /* already stopped */ }
        src.disconnect();
        this.source = null;
        this.fadeEndsAt = 0;
      }
    }, duration * 1000 + 50);
  }
}
