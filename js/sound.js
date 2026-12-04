// Web Audio API synthesized iOS & narrative sound effects (zero external assets required)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.85;
    this.tensionEnabled = true;
    this.vibrateEnabled = true;
    this.ringTimer = null;
    this.ringNodes = [];
    this.musicNodes = null;
    this.memoTimer = null;
    this._majorLoopTimer = null;
    this._majorLoopStep = 0;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    this.enabled = this.volume > 0.02;
    if (this._activeVoice) this._activeVoice.volume = this.volume;
    if (this._customAudio) this._customAudio.volume = this.volume;
    if (!this.enabled) {
      this.stopRingback();
      this.stopMusic();
      this.stopMemoAudio();
      this.stopMajorChoiceLoop();
    }
  }

  playCustomAudio(src, onEnded) {
    this.stopCustomAudio();
    if (!this.enabled) return null;
    try {
      const a = new Audio(src);
      a.volume = this.volume;
      this._customAudio = a;
      a.onended = () => {
        if (this._customAudio === a) this._customAudio = null;
        if (onEnded) onEnded();
      };
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return a;
    } catch (_) {
      return null;
    }
  }

  stopCustomAudio() {
    if (this._customAudio) {
      try {
        this._customAudio.pause();
        this._customAudio.currentTime = 0;
      } catch (_) {}
      this._customAudio = null;
    }
  }

  ensureContext() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      return this.ctx;
    } catch (_) {
      return null;
    }
  }

  setEnabled(val) {
    this.enabled = !!val;
    if (!this.enabled) {
      this.stopRingback();
      this.stopMusic();
      this.stopMemoAudio();
    }
  }

  // Soft iOS key tap
  playTap(pitch = 1.0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(180 * pitch, now + 0.032);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  // DTMF dial pad tone
  playDtmf(digit) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const freqs = {
      '1': [697, 1209], '2': [697, 1336], '3': [697, 1477],
      '4': [770, 1209], '5': [770, 1336], '6': [770, 1477],
      '7': [852, 1209], '8': [852, 1336], '9': [852, 1477],
      '*': [941, 1209], '0': [941, 1336], '#': [941, 1477],
    };
    const pair = freqs[String(digit)] || [770, 1336];
    const now = ctx.currentTime;
    pair.forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    });
  }

  // Authentic iPhone unlock sound: crisp latch click + subtle crystalline chime
  playUnlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1) Crisp mechanical latch click (filtered noise burst)
    const bufferSize = Math.floor(ctx.sampleRate * 0.03);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.setValueAtTime(1.8, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.22, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // 2) Subtle ascending crystalline two-note chime
    const notes = [880, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + 0.025 + idx * 0.055;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  // Screen lock click
  playLock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // Wrong Face ID / wrong passcode double thud
  playError() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.11].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now + offset);
      osc.frequency.exponentialRampToValueAtTime(95, now + offset + 0.08);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    });
    if (this.vibrateEnabled && navigator.vibrate) {
      try { navigator.vibrate([40, 50, 40]); } catch (_) {}
    }
  }

  // iMessage / notification ping
  playNotification() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [1046.5, 1318.5];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + i * 0.075;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  // Message sent swoosh
  playSend() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.09);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  // Camera shutter sound
  playShutter() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.06].forEach((offset, i) => {
      const len = Math.floor(ctx.sampleRate * 0.028);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < len; j++) {
        d[j] = (Math.random() * 2 - 1) * Math.exp(-j / (len * 0.25));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.setValueAtTime(i === 0 ? 1500 : 2200, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.03);
      src.connect(filt);
      filt.connect(g);
      g.connect(ctx.destination);
      src.start(now + offset);
    });
  }

  // French phone ringback tone: 440Hz, 1.5s ON, 2.2s OFF (slightly shortened for game pacing)
  startRingback(onRingCount) {
    this.stopRingback();
    let count = 0;
    const playOneRing = () => {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      count += 1;
      if (onRingCount) onRingCount(count);
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.04);
      gain.gain.setValueAtTime(0.08, now + 1.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
      this.ringNodes.push(osc);
    };
    playOneRing();
    this.ringTimer = setInterval(playOneRing, 3200);
  }

  stopRingback() {
    if (this.ringTimer) {
      clearInterval(this.ringTimer);
      this.ringTimer = null;
    }
    this.ringNodes.forEach((n) => {
      try { n.stop(); } catch (_) {}
    });
    this.ringNodes = [];
  }

  playVoicemailBeep() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.setValueAtTime(0.08, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.56);
  }

  // Subtle eerie pocket-recording soundscape for the clue Voice Memo
  playMemoClue(durationSec = 19) {
    this.stopMemoAudio();
    const ctx = this.ensureContext();
    if (!ctx) return;
    const startTime = ctx.currentTime;

    // Low muffled pocket cloth rumble
    const bufLen = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(220, startTime);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, startTime);
    noise.connect(lpf);
    lpf.connect(gain);
    gain.connect(ctx.destination);
    noise.start(startTime);

    // Subtle heartbeat / footsteps rhythm
    let step = 0;
    const pulse = () => {
      if (!this.ctx || !this.memoActive) return;
      step += 1;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      // Sudden drop thud around step 18 (~9s)
      if (step === 18) {
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(32, now + 0.25);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      } else if (step < 18) {
        osc.frequency.setValueAtTime(75, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.08);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      } else if (step === 30) {
        // Car door slam
        osc.frequency.setValueAtTime(95, now);
        osc.frequency.exponentialRampToValueAtTime(28, now + 0.18);
        g.gain.setValueAtTime(0.25, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      } else {
        return;
      }
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    };

    this.memoActive = { noise, timer: setInterval(pulse, 480) };
    this.memoTimer = setTimeout(() => this.stopMemoAudio(), durationSec * 1000);
  }

  stopMemoAudio() {
    if (this.memoTimer) {
      clearTimeout(this.memoTimer);
      this.memoTimer = null;
    }
    if (this.memoActive) {
      clearInterval(this.memoActive.timer);
      try { this.memoActive.noise.stop(); } catch (_) {}
      this.memoActive = null;
    }
  }

  // Ambient synth loop for Music app
  startMusic() {
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chords = [
      [220, 261.63, 329.63],
      [174.61, 220, 261.63],
      [196, 246.94, 293.66],
      [164.81, 196, 246.94],
    ];
    let idx = 0;
    const playChord = () => {
      if (!this.enabled || !this.musicNodes) return;
      const now = ctx.currentTime;
      const notes = chords[idx % chords.length];
      idx += 1;
      notes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(620, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.025, now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
        osc.connect(filt);
        filt.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.95);
      });
    };
    this.musicNodes = { timer: setInterval(playChord, 2000) };
    playChord();
  }

  stopMusic() {
    if (this.musicNodes) {
      clearInterval(this.musicNodes.timer);
      this.musicNodes = null;
    }
  }

  // Flappy Patate sounds
  playFlap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playScore() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [660, 990].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  playSlice() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Metallic knife slice + thud
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  // Patate Bocal sounds + generated French pitch-shifted voices
  playPatateDrop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  playPatateBounce(speed = 2) {
    const nowMs = Date.now();
    if (this._lastBounceMs && nowMs - this._lastBounceMs < 75) return;
    this._lastBounceMs = nowMs;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.min(0.08, Math.max(0.015, speed * 0.012));
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.045);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  isHigherVoiceSpeaking(tier) {
    return (
      this._activeVoice &&
      !this._activeVoice.paused &&
      !this._activeVoice.ended &&
      typeof this._activeVoiceTier === 'number' &&
      tier < this._activeVoiceTier
    );
  }

  playPatateMerge(tier = 1) {
    // Do not play lower-tier merge sound while a bigger potato is speaking
    if (this.isHigherVoiceSpeaking(tier)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Juicy pop gets deeper and heavier as tier increases
    const base = Math.max(130, 560 - tier * 58);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base * 0.7, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.075);
    osc.frequency.exponentialRampToValueAtTime(base * 0.9, now + 0.19);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);

    // Sparkle overtone chime
    const chime = ctx.createOscillator();
    const cg = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(base * 2.2, now + 0.04);
    cg.gain.setValueAtTime(0.07, now + 0.04);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    chime.connect(cg);
    cg.connect(ctx.destination);
    chime.start(now + 0.04);
    chime.stop(now + 0.25);
  }

  playPatateVoice(tier = 0, force = false) {
    if (!this.enabled) return false;
    const clamped = Math.max(0, Math.min(7, tier));
    // Priority rule: a lower-tier potato NEVER interrupts a higher-tier potato that is speaking!
    if (!force && this.isHigherVoiceSpeaking(clamped)) {
      return false;
    }
    try {
      if (this._activeVoice) {
        this._activeVoice.pause();
        this._activeVoice.currentTime = 0;
      }
      const customVoice =
        typeof USER_MEDIA !== 'undefined' && USER_MEDIA.potatoVoices
          ? USER_MEDIA.potatoVoices[`patate_${clamped}`]
          : null;
      const audio = new Audio(customVoice || `./assets/voices/patate_${clamped}.m4a?v=2`);
      audio.volume = 1.0;
      this._activeVoice = audio;
      this._activeVoiceTier = clamped;
      audio.onended = () => {
        if (this._activeVoice === audio) {
          this._activeVoice = null;
          this._activeVoiceTier = -1;
        }
      };
      audio.onerror = () => {
        if (this._activeVoice === audio) {
          this._activeVoice = null;
          this._activeVoiceTier = -1;
        }
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return true;
    } catch (_) {
      return false;
    }
  }

  stopPatateVoice() {
    if (this._activeVoice) {
      try {
        this._activeVoice.pause();
        this._activeVoice.currentTime = 0;
      } catch (_) {}
      this._activeVoice = null;
    }
    this._activeVoiceTier = -1;
  }

  playPatateGameOver() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [330, 293.66, 261.63, 196];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.14;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.19);
    });
  }

  // Atmospheric, slightly tense shimmer when a Life-is-Strange style Major Choice appears
  playMajorChoiceAppear() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.18 * (this.volume || 0.8), now + 0.22);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    master.connect(ctx.destination);

    // Subtle tense low sub-pulse
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(73.42, now); // D2
    sub.frequency.exponentialRampToValueAtTime(65.41, now + 1.8);
    subGain.gain.setValueAtTime(0.42, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
    sub.connect(subGain);
    subGain.connect(master);
    sub.start(now);
    sub.stop(now + 2.0);

    // Ethereal slightly detuned minor-9th shimmer (D4, F4, A4, E5)
    const freqs = [293.66, 349.23, 440.0, 659.25];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f + (idx - 1.5) * 0.9, now + idx * 0.06);
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(420, now);
      lpf.frequency.exponentialRampToValueAtTime(1900, now + 0.65);
      lpf.frequency.exponentialRampToValueAtTime(520, now + 2.1);
      g.gain.setValueAtTime(0.0001, now + idx * 0.06);
      g.gain.linearRampToValueAtTime(0.16, now + idx * 0.06 + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.15);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(master);
      osc.start(now + idx * 0.06);
      osc.stop(now + 2.2);
    });
  }

  // Continuous muffled, tense atmospheric melody while the player is facing a Major Choice
  startMajorChoiceLoop() {
    if (this._majorLoopTimer) return;
    this.playMajorChoiceAppear();
    this._majorLoopStep = 0;

    // Haunting minor atmospheric pattern (D minor / Fmaj7 / Bb / A tension)
    const melody = [
      293.66, 349.23, 440.0, 523.25,
      440.0, 349.23, 329.63, 440.0,
      233.08, 349.23, 440.0, 587.33,
      523.25, 440.0, 329.63, 277.18,
    ];
    const bass = [55.0, 55.0, 65.41, 65.41, 46.25, 46.25, 49.0, 49.0];

    const triggerMuffledThump = (ctx, t, vol, pitch = 58, gainAmt = 0.24) => {
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch * 1.45, t);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.62, t + 0.22);
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(135, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainAmt * vol, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    };

    const tick = () => {
      if (!this._majorLoopTimer || !this.tensionEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const vol = this.volume || 0.85;
      const step = this._majorLoopStep;
      this._majorLoopStep += 1;

      // 1) Muffled, ominous low-end double heartbeat thump (deep & stressful!)
      if (step % 2 === 0) {
        const bFreq = bass[Math.floor(step / 2) % bass.length];
        triggerMuffledThump(ctx, now, vol, bFreq, 0.26);
        triggerMuffledThump(ctx, now + 0.19, vol, bFreq * 0.92, 0.16);

        // Dark muffled sub-drone bed underneath
        const dr = ctx.createOscillator();
        const drLpf = ctx.createBiquadFilter();
        const drG = ctx.createGain();
        dr.type = 'triangle';
        dr.frequency.setValueAtTime(bFreq, now);
        drLpf.type = 'lowpass';
        drLpf.frequency.setValueAtTime(115, now);
        drG.gain.setValueAtTime(0.0001, now);
        drG.gain.linearRampToValueAtTime(0.14 * vol, now + 0.09);
        drG.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
        dr.connect(drLpf);
        drLpf.connect(drG);
        drG.connect(ctx.destination);
        dr.start(now);
        dr.stop(now + 0.88);
      }

      // 2) Delicate muffled echoing pluck note
      const noteFreq = melody[step % melody.length];
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);
      if (step % 5 === 3) {
        osc.frequency.linearRampToValueAtTime(noteFreq * 0.978, now + 0.08);
        osc.frequency.linearRampToValueAtTime(noteFreq, now + 0.19);
      }
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(980, now);
      lpf.frequency.exponentialRampToValueAtTime(290, now + 0.56);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.052 * vol, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.65);

      // 3) Subtle muffled glitch static crackle
      if (step % 4 === 2) {
        const len = Math.floor(ctx.sampleRate * 0.06);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const ns = ctx.createBufferSource();
        ns.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1400 + Math.random() * 900;
        bp.Q.value = 3.2;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.042 * vol, now);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        ns.connect(bp);
        bp.connect(ng);
        ng.connect(ctx.destination);
        ns.start(now);
      }
    };

    this._majorLoopTimer = setInterval(tick, 410);
    setTimeout(tick, 240);
  }

  // Short crisp digital glitch burst sound (when damaged phone bugs out or restores a fragment)
  playGlitchBurst(heavy = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    const dur = heavy ? 0.24 : 0.11;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const gate = Math.sin(i * 0.09) > -0.2 ? 1 : 0.1;
      data[i] = (Math.random() * 2 - 1) * gate * (1 - i / len);
    }
    const ns = ctx.createBufferSource();
    ns.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(heavy ? 1100 : 1850, now);
    bp.frequency.exponentialRampToValueAtTime(420, now + dur);
    bp.Q.value = 2.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime((heavy ? 0.13 : 0.065) * vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    ns.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    ns.start(now);

    if (heavy) {
      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(92, now);
      sub.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      sg.gain.setValueAtTime(0.08 * vol, now);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      sub.connect(sg);
      sg.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.21);
    }
  }

  stopMajorChoiceLoop() {
    if (this._majorLoopTimer) {
      clearInterval(this._majorLoopTimer);
      this._majorLoopTimer = null;
    }
  }

  // Resonant haunting swell when a choice triggers a "This action will have consequences" banner
  playConsequenceSwell() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.8;

    // 1) Reverse-like soft air swell into a dramatic bell chord
    const bufLen = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(i / bufLen, 2.2) * 0.35;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(480, now);
    bp.frequency.exponentialRampToValueAtTime(1650, now + 0.52);
    bp.Q.value = 2.6;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.14 * vol, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(now);

    // 2) Haunting resonant acoustic/glass chord (A3 + E4 + C5 + B4)
    const tones = [220, 329.63, 523.25, 493.88];
    tones.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + 0.16 + i * 0.085;
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((i === 0 ? 0.12 : 0.075) * vol, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.35);
    });

    if (this.vibrateEnabled && navigator.vibrate) {
      try { navigator.vibrate([22, 65, 34]); } catch (_) {}
    }
  }

  // Authentic message Tapback reaction pop ('coeur' = warm chime, 'enerve' = tense low pop)
  playReaction(kind = 'coeur') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    if (kind === 'enerve') {
      [210, 145].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + i * 0.065;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.65, t + 0.11);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11 * vol, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.14);
      });
      if (this.vibrateEnabled && navigator.vibrate) {
        try { navigator.vibrate([25, 35, 25]); } catch (_) {}
      }
    } else {
      [660, 990].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + i * 0.055;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.095 * vol, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
      if (this.vibrateEnabled && navigator.vibrate) {
        try { navigator.vibrate(14); } catch (_) {}
      }
    }
  }
}

export const sound = new SoundEngine();
