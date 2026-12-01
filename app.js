(function () {
"use strict";

/* ===== sound.js ===== */
// Web Audio API synthesized iOS & narrative sound effects (zero external assets required)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ringTimer = null;
    this.ringNodes = [];
    this.musicNodes = null;
    this.memoTimer = null;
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
    if (navigator.vibrate) {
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
      const audio = new Audio(`./assets/voices/patate_${clamped}.m4a?v=2`);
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
}

const sound = new SoundEngine();


/* ===== battery.js ===== */
// Syncs the in-game iPhone battery indicator with the user's real device battery via Battery Status API
class BatteryMonitor {
  constructor() {
    this.level = 0.74; // Realistic fallback if browser blocks Battery API (e.g. Safari desktop)
    this.charging = false;
    this.isReal = false;
    this.listeners = new Set();
  }

  async init() {
    if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
      try {
        const battery = await navigator.getBattery();
        this.isReal = true;
        this.updateFromBattery(battery);
        battery.addEventListener('levelchange', () => this.updateFromBattery(battery));
        battery.addEventListener('chargingchange', () => this.updateFromBattery(battery));
        return;
      } catch (_) {
        this.isReal = false;
      }
    }
    this.emit();
  }

  updateFromBattery(battery) {
    this.level = Math.max(0.01, Math.min(1, battery.level));
    this.charging = !!battery.charging;
    this.emit();
  }

  getPercent() {
    return Math.round(this.level * 100);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  getSnapshot() {
    return {
      level: this.level,
      percent: this.getPercent(),
      charging: this.charging,
      isReal: this.isReal,
    };
  }

  emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }
}

const batteryMonitor = new BatteryMonitor();


/* ===== story.js ===== */
// Complete narrative data, contacts, apps content, and branching choice trees for the demo

const PASSCODE_PHONE = '1805'; // Date on the birthday gift drawing: 18 / 05
const PASSCODE_PHOTOS = '1234'; // Temporary demo passcode for Photos app

const OWNER_PROFILE = {
  firstName: 'Lucas',
  lastName: 'Morel',
  birthday: '18 mai',
  email: 'l.morel99@pcloud.fr',
  phone: '06 78 14 52 90',
  venue: 'Le Hangar',
  concert: 'NEON PULSE — Live Tour',
};

const EMERGENCY_CONTACTS = [
  {
    id: 'maman',
    name: 'Maman ❤️',
    relation: 'Mère',
    phone: '06 42 88 19 04',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    voicemailTranscript:
      "« Bonjour, vous êtes bien sur le répondeur de Claire Morel. Je ne peux pas répondre pour le moment, surtout s'il est tard ! Laissez-moi un message et je vous rappelle demain matin. »",
  },
];

const CONTACTS = [
  {
    id: 'maman',
    name: 'Maman ❤️',
    relation: 'Mère • Contact d’urgence',
    phone: '06 42 88 19 04',
    email: 'claire.morel@orange.fr',
    note: 'Ne pas oublier de passer dimanche pour le déjeuner avec Inès.',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    favorite: true,
    emergency: true,
    answerBehavior: 'no-answer',
    voicemailTranscript:
      "« Bonjour, vous êtes bien sur le répondeur de Claire Morel. Je ne peux pas répondre pour le moment, laissez un message... »",
  },
  {
    id: 'leo',
    name: 'Léo',
    relation: 'Meilleur pote',
    phone: '06 91 33 47 18',
    email: 'leo.v@gmail.com',
    note: 'Billets concert Le Hangar envoyés le 12.',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #4facfe, #007aff)',
    favorite: true,
    emergency: false,
    answerBehavior: 'voicemail',
    voicemailTranscript:
      "« C'est Léo ! Si t'es au concert, j'entends rien, envoie un message plutôt ! »",
  },
  {
    id: 'clara',
    name: 'Clara',
    relation: 'Collectif Photo',
    phone: '06 55 20 84 61',
    email: 'clara.delacroix@studio-nord.fr',
    note: 'Accréditation presse Le Hangar.',
    avatarText: 'C',
    avatarColor: 'linear-gradient(135deg, #a18cd1, #6c5ce7)',
    favorite: true,
    emergency: false,
    answerBehavior: 'voicemail',
    voicemailTranscript:
      "« Salut, c'est Clara. Je suis en shoot ou je dors, laisse un texto ! »",
  },
  {
    id: 'k',
    name: 'Numéro inconnu (K.)',
    relation: 'Non enregistré',
    phone: '07 80 04 19 72',
    email: '',
    note: '',
    avatarText: '?',
    avatarColor: 'linear-gradient(135deg, #434343, #1c1c1e)',
    favorite: false,
    emergency: false,
    answerBehavior: 'busy-eerie',
    voicemailTranscript:
      "« Le correspondant que vous essayez de joindre a raccroché. »",
  },
];

const INITIAL_CALL_RECENTS = [
  { id: 'c1', contactId: 'maman', name: 'Maman ❤️', sub: 'Mobile', time: '00:12', type: 'missed', count: 2 },
  { id: 'c2', contactId: 'leo', name: 'Léo', sub: 'Mobile', time: '23:54', type: 'missed', count: 3 },
  { id: 'c3', contactId: 'k', name: '07 80 04 19 72', sub: 'Appel sortant • 11 s', time: '23:41', type: 'outgoing', count: 1 },
  { id: 'c4', contactId: 'leo', name: 'Léo', sub: 'Mobile • 2 min', time: '20:48', type: 'incoming', count: 1 },
  { id: 'c5', contactId: 'clara', name: 'Clara', sub: 'Mobile • 6 min', time: 'Hier', type: 'incoming', count: 1 },
];

const VOICEMAILS = [
  {
    id: 'vm1',
    from: 'Léo',
    contactId: 'leo',
    time: '23:56',
    duration: '0:14',
    transcript:
      "« Lucas, réponds sérieux ! Le concert est fini, tout le monde sort du Hangar et t'es introuvable. J'ai vu le mec de la sécurité te parler près du bar… Rappelle-moi direct quand t'as ça. »",
    clueId: 'clue-leo-vm',
  },
  {
    id: 'vm2',
    from: 'Maman ❤️',
    contactId: 'maman',
    time: '00:13',
    duration: '0:11',
    transcript:
      "« Coucou mon grand, je voulais juste vérifier que tu étais bien rentré du concert avec Léo. Tu dois sûrement dormir ou ne plus avoir de batterie. Bisous, appelle-moi demain. »",
    clueId: null,
  },
];

// Branching conversations in Messages
const INITIAL_CONVERSATIONS = [
  {
    id: 'leo',
    name: 'Léo',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #4facfe, #007aff)',
    unread: 2,
    timeLabel: '23:58',
    messages: [
      { id: 'l1', from: 'them', text: "J'suis devant l'entrée du Hangar, ramène-toi ça va commencer !", time: '20:52' },
      { id: 'l2', from: 'me', text: "J'arrive dans 3 min, garde les places près de la régie", time: '20:54' },
      { id: 'l3', from: 'them', text: "Attends t'es passé où mec ?? Le rappel va commencer", time: '23:31' },
      { id: 'l4', from: 'them', text: "Je t'ai vu partir vers le couloir de service, tout va bien ?", time: '23:44' },
      { id: 'l5', from: 'them', text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…", time: '23:58' },
    ],
    choiceStage: 'leo_intro',
  },
  {
    id: 'maman',
    name: 'Maman ❤️',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    unread: 1,
    timeLabel: '00:14',
    messages: [
      { id: 'm1', from: 'them', text: "Inès était trop fière de voir que tu as mis son dessin d'anniversaire en fond d'écran 🥰", time: 'Hier 18:10' },
      { id: 'm2', from: 'me', text: "Il est magnifique son dessin, je le garde toute l'année ! Fais-lui un gros bisou", time: 'Hier 18:16' },
      { id: 'm3', from: 'them', text: "Profite bien de ton concert avec Léo ! Envoie-moi un petit message quand tu rentres.", time: '20:30' },
      { id: 'm4', from: 'them', text: "Tout va bien mon chéri ? Tu n'as pas répondu à mon appel.", time: '00:14' },
    ],
    choiceStage: 'maman_intro',
  },
  {
    id: 'k',
    name: '07 80 04 19 72',
    avatarText: '?',
    avatarColor: 'linear-gradient(135deg, #48484a, #1c1c1e)',
    unread: 1,
    timeLabel: '23:37',
    isSms: true,
    messages: [
      { id: 'k1', from: 'them', text: "Je sais que c'est toi qui as pris les photos derrière le Hangar mardi soir.", time: '23:12' },
      { id: 'k2', from: 'me', text: "Qui êtes-vous ? J'ai rien gardé, j'ai tout supprimé je vous jure", time: '23:19' },
      { id: 'k3', from: 'them', text: "Menteur. On t'a vu dans la fosse ce soir.", time: '23:28' },
      { id: 'k4', from: 'them', text: "Sors par la porte de service Nord. Maintenant. Tout seul. Pas ton pote.", time: '23:37' },
    ],
    choiceStage: null, // Unlocks dramatic live threat choice after discovering clues!
  },
  {
    id: 'clara',
    name: 'Clara',
    avatarText: 'C',
    avatarColor: 'linear-gradient(135deg, #a18cd1, #6c5ce7)',
    unread: 0,
    timeLabel: 'Hier',
    messages: [
      { id: 'cl1', from: 'them', text: "Merci encore pour les clichés des balances mardi au Hangar !", time: 'Mer. 14:20' },
      { id: 'cl2', from: 'me', text: "De rien ! Par contre j'ai croisé des mecs hyper louches près du quai de déchargement, j'ai pris 2 photos par réflexe…", time: 'Mer. 14:26' },
      { id: 'cl3', from: 'them', text: "Attends quoi ? Garde-les au chaud mais fais gaffe, la sécu du Hangar rigole pas.", time: 'Mer. 14:31' },
      { id: 'cl4', from: 'me', text: "T'inquiète, j'ai verrouillé mon app Photos. On en reparle demain.", time: 'Mer. 14:33' },
    ],
    choiceStage: 'clara_intro',
  },
];

const DIALOGUE_CHOICES = {
  leo_intro: [
    {
      id: 'leo_honest',
      text: "Salut Léo… Je ne suis pas Lucas. J'ai trouvé son téléphone par terre près du Hangar.",
      readDelay: 2800,
      replies: [
        { typingMs: 2100, text: "Quoi ?! Attends c'est une blague ?? Où exactement tu l'as trouvé ?" },
        { pauseMs: 900, typingMs: 2500, text: "Lucas ne lâche JAMAIS son téléphone… Regarde ses derniers messages ou ses photos, il avait l'air hyper stressé ce soir !" },
      ],
      nextStage: 'leo_followup',
      clueId: 'clue-leo-contacted',
      choiceTag: 'Honnête avec Léo',
    },
    {
      id: 'leo_direct',
      text: "J'ai ramassé ce téléphone devant la salle. C'est qui l'homme avec qui tu l'as vu partir ?",
      readDelay: 2600,
      replies: [
        { typingMs: 1900, text: "T'es qui toi ?! Rends-lui son tel tout de suite !" },
        { pauseMs: 1100, typingMs: 2700, text: "…Attends. Si t'as son téléphone c'est qu'il lui est arrivé un truc. Il est parti vers la porte de service Nord. Regarde dans ses Photos ou son Dictaphone, vite !" },
      ],
      nextStage: 'leo_followup',
      clueId: 'clue-leo-contacted',
      choiceTag: 'Direct avec Léo',
    },
  ],
  leo_followup: [
    {
      id: 'leo_ask_parking',
      text: "Il a reçu des menaces d'un numéro inconnu à 23h37. Tu peux vérifier vers le Parking Souterrain Est ?",
      readDelay: 3100,
      replies: [
        { typingMs: 2400, text: "Putain… Des menaces ?! J'y cours tout de suite, reste connecté sur son téléphone, je te tiens au courant !" },
      ],
      nextStage: null,
      clueId: 'clue-leo-parking',
      choiceTag: 'Envoyé Léo au parking',
    },
    {
      id: 'leo_warn_careful',
      text: "N'y va pas seul Léo, ça a l'air dangereux. Appelle la police ou rejoins la sécurité de la rue principale.",
      readDelay: 3000,
      replies: [
        { typingMs: 2500, text: "T'as raison, j'ai un mauvais pressentiment. J'attends devant l'entrée principale et je rassemble des preuves. Fouille son téléphone, dis-moi tout ce que tu trouves !" },
      ],
      nextStage: null,
      clueId: 'clue-leo-cautious',
      choiceTag: 'Prudent — protégé Léo',
    },
  ],
  maman_intro: [
    {
      id: 'maman_reassure',
      text: "Bonjour Madame, j'ai trouvé le téléphone de votre fils après le concert. J'essaie de joindre son ami Léo pour le lui rendre.",
      readDelay: 3800,
      replies: [
        { typingMs: 2700, text: "Oh mon Dieu… Merci de me prévenir. Vous êtes sûr qu'il va bien ? Il ne répond jamais aussi tard d'habitude, je m'inquiète tellement…" },
      ],
      nextStage: null,
      clueId: 'clue-maman-told',
      choiceTag: 'Prévenu la mère de Lucas',
    },
    {
      id: 'maman_wait',
      text: "Tout va bien Maman, plus beaucoup de batterie, je t'appelle demain matin ❤️",
      readDelay: 3600,
      replies: [
        { typingMs: 2000, text: "D'accord mon chéri, repose-toi bien. Bisous 😘" },
      ],
      nextStage: null,
      clueId: 'clue-maman-lied',
      choiceTag: 'Rassuré la mère (en se faisant passer pour Lucas)',
    },
  ],
  clara_intro: [
    {
      id: 'clara_ask',
      text: "Bonjour Clara, j'ai retrouvé le téléphone de Lucas près du Hangar. De quelles photos parliez-vous mardi ?",
      readDelay: 3200,
      replies: [
        { typingMs: 2800, text: "Attends quoi ?! Il l'a perdu ? Il m'a dit qu'il avait surpris des mecs en train de charger des caisses suspectes dans une berline noire derrière le Hangar… Il avait tout mis dans son appli Photos !" },
      ],
      nextStage: null,
      clueId: 'clue-clara-info',
      choiceTag: 'Interrogé Clara sur mardi soir',
    },
  ],
  k_climax: [
    {
      id: 'k_bluff',
      text: "Trop tard. J'ai déjà tout transféré et envoyé la localisation à la police.",
      readDelay: 2900,
      replies: [
        { typingMs: 1400, text: "Tu bluffes." },
        { pauseMs: 1000, typingMs: 2600, text: "Ne joue pas au héros. Si tu veux que Lucas rentre chez sa mère vivant, ne raccroche pas quand j'appelle." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-bluff',
      choiceTag: 'Fin Démo : Bluff face à K.',
    },
    {
      id: 'k_comply',
      text: "Je ne sais rien, j'ai juste ramassé ce téléphone par terre. Laissez-le partir.",
      readDelay: 2700,
      replies: [
        { typingMs: 1500, text: "Alors efface tout. Maintenant." },
        { pauseMs: 1000, typingMs: 2500, text: "Et ne te retourne pas en sortant de la rue du Hangar. Je vois l'écran s'allumer." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-caution',
      choiceTag: 'Fin Démo : Prudence face à K.',
    },
    {
      id: 'k_confront',
      text: "Où est Lucas ? J'ai entendu l'enregistrement audio, je sais que vous l'avez emmené.",
      readDelay: 3000,
      replies: [
        { typingMs: 1400, text: "Quel enregistrement ?" },
        { pauseMs: 1100, typingMs: 2200, text: "Mauvaise réponse. Reste exactement où tu es. On arrive." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-confront',
      choiceTag: 'Fin Démo : Confrontation directe',
    },
  ],
};

const PHOTOS_GALLERY = [
  {
    id: 'p5',
    src: './assets/photo-parking.jpg',
    title: 'Parking Souterrain Est',
    date: 'Hier, 23:42',
    location: 'Parking Est — Niveau -1',
    album: 'Récents',
    caption: "Photo prise à la hâte. Un pass backstage au sol, et les phares d'une berline sombre au fond…",
    clueId: 'clue-photo-parking',
    eerie: true,
  },
  {
    id: 'p4',
    src: './assets/photo-corridor.jpg',
    title: 'Couloir de service Nord',
    date: 'Hier, 23:39',
    location: 'Le Hangar — Accès Service',
    album: 'Récents',
    caption: "Cliché flou pris en marchant vite. Une silhouette bloque la porte coupe-feu au fond du couloir.",
    clueId: 'clue-photo-corridor',
    eerie: true,
  },
  {
    id: 'p3',
    src: './assets/photo-concert.jpg',
    title: 'NEON PULSE — Live',
    date: 'Hier, 22:18',
    location: 'Salle Le Hangar',
    album: 'Concert',
    caption: "Ambiance électrique dans la fosse. Tout avait encore l'air normal.",
    clueId: null,
  },
  {
    id: 'p2',
    src: './assets/photo-selfie.jpg',
    title: 'Avant le concert',
    date: 'Hier, 21:03',
    location: 'Parvis du Hangar',
    album: 'Concert',
    caption: "Lucas (à gauche) et Léo juste avant d'entrer dans la salle.",
    clueId: 'clue-owner-face',
  },
  {
    id: 'p1',
    src: './assets/wallpaper-birthday.jpg',
    title: "Dessin d'Inès 🎂",
    date: '18 mai, 19:40',
    location: 'Maison familiale',
    album: 'Favoris',
    caption: "Le cadeau d'anniversaire dessiné par sa petite sœur Inès pour le 18 mai.",
    clueId: null,
  },
];

const NOTES_DATA = [
  {
    id: 'n1',
    title: 'URGENT — si on trouve ce tel',
    folder: 'Notes',
    date: 'Hier, 23:36',
    preview: 'je crois quils mont repere dans la fosse...',
    clueId: 'clue-urgent-note',
    pinned: true,
    body: `je crois quils mont repere dans la fosse.
le mec en veste noire qui ma parle mardi est juste a cote de la sortie nord.

si qqn trouve mon tel regardez les dernieres photos dans la galerie et appelez leo ou la police.

il veut la carte SD de mardi soir, je lai planquee sous`,
  },
  {
    id: 'n2',
    title: 'Rappels & sécurité',
    folder: 'Notes',
    date: '12 mai',
    preview: 'Changer le code par défaut de Photos (1234)...',
    clueId: 'clue-photos-hint',
    pinned: false,
    body: `À faire cette semaine :
- Renvoyer les photos des balances à Clara
- Changer le vieux code par défaut de l'appli Photos (1234 c'est vraiment trop facile à deviner)
- Acheter les billets NEON PULSE pour Léo
- Penser au cadeau d'Inès pour son gala de danse`,
  },
  {
    id: 'n3',
    title: 'Liste de courses',
    folder: 'Notes',
    date: '16 mai',
    preview: 'Café moulu, pâtes, sauce pesto, piles AA...',
    clueId: null,
    pinned: false,
    body: `• Café moulu
• Pâtes complètes + pesto
• Lait d'avoine
• Piles AA pour le flash cobra
• Carte SD 128 Go (neuve)
• Fleurs pour Maman dimanche`,
  },
  {
    id: 'n4',
    title: 'Idées setlist / photos concert',
    folder: 'Concert',
    date: 'Hier, 19:50',
    preview: 'Lumière cyan au début, focus foule sur le rappel...',
    clueId: null,
    pinned: false,
    body: `NEON PULSE @ Le Hangar
- Intro : contre-jour bleu/magenta depuis la gauche de la régie
- Ne pas utiliser le flash
- Demander à la sécu l'accès fosse photo pour les 3 premiers morceaux
- Retrouver Léo au bar central à 22h30`,
  },
];

const VOICE_MEMOS = [
  {
    id: 'vmemo-2',
    title: 'Nouvel enreg. 14',
    date: 'Hier, 23:43',
    location: 'Parking Souterrain Est',
    durationSec: 19,
    durationLabel: '0:19',
    clueId: 'clue-voice-memo',
    isClue: true,
    transcriptSteps: [
      { at: 0, text: "[Bruit étouffé de tissu dans une poche — pas rapides sur du béton humide]" },
      { at: 3, text: "Voix de Lucas (essoufflé) : « Laisse-moi ! J'ai rien sur moi ! »" },
      { at: 6.5, text: "Voix grave (inconnue) : « Donne-moi le téléphone et la carte SD, Lucas. »" },
      { at: 9.5, text: "[Bruit de lutte — choc sourd violent : le téléphone tombe et glisse sur le sol]" },
      { at: 13, text: "Seconde voix : « Merde, son tel a glissé sous la grille ! »" },
      { at: 15.5, text: "Voix grave : « Laisse tomber, embarque-le dans la voiture, quelqu'un arrive ! »" },
      { at: 18, text: "[Portière qui claque violemment — moteur qui démarre]" },
    ],
  },
  {
    id: 'vmemo-1',
    title: 'Répétition guitare appart',
    date: '14 mai',
    location: 'Domicile',
    durationSec: 12,
    durationLabel: '0:12',
    clueId: null,
    isClue: false,
    transcriptSteps: [
      { at: 0, text: "[Accords calmes de guitare acoustique]" },
      { at: 5, text: "Lucas : « Ok, je garde ce riff pour la semaine prochaine… »" },
      { at: 9, text: "[Fin de l'enregistrement]" },
    ],
  },
];

const SAFARI_TABS = [
  {
    id: 'tab-ticket',
    title: 'E-Billet — NEON PULSE @ Le Hangar',
    url: 'billetterie.lehangar-live.fr/ticket/8942',
    type: 'ticket',
    clueId: 'clue-owner-name',
  },
  {
    id: 'tab-news',
    title: 'Le Petit Courrier — Trafic nocturne près du Hangar ?',
    url: 'lepetitcourrier.fr/faits-divers/hangar-quai-nord',
    type: 'article',
    clueId: 'clue-news-article',
  },
  {
    id: 'tab-search',
    title: 'comment partager position urgence pphone - Recherche',
    url: 'chercheo.fr/search?q=partager+position+urgence',
    type: 'search',
    clueId: null,
  },
];

const MAP_PLACES = [
  {
    id: 'place-hangar',
    name: 'Salle Le Hangar',
    subtitle: 'Concert NEON PULSE • 21:04',
    x: 46,
    y: 44,
    color: '#0a84ff',
    desc: "Lieu du concert. C'est à proximité de la rue adjacente que vous avez retrouvé ce téléphone.",
  },
  {
    id: 'place-corridor',
    name: 'Porte de service Nord',
    subtitle: 'Dernière photo prise • 23:39',
    x: 64,
    y: 32,
    color: '#ff9f0a',
    desc: "Accès réservé au personnel derrière la scène. Le numéro inconnu a ordonné à Lucas d'y venir seul.",
  },
  {
    id: 'place-parking',
    name: 'Parking Souterrain Est',
    subtitle: 'Dernier signal GPS • 23:43',
    x: 74,
    y: 62,
    color: '#ff453a',
    desc: "Point où le téléphone a enregistré le dernier mémo vocal avant d'être retrouvé à l'entrée de la rampe.",
    clueId: 'clue-map-parking',
  },
  {
    id: 'place-home',
    name: 'Domicile',
    subtitle: '14 Rue des Tilleuls',
    x: 24,
    y: 72,
    color: '#30d158',
    desc: "Adresse enregistrée comme domicile de Lucas Morel (à 18 minutes en métro).",
  },
];

const MUSIC_TRACKS = [
  { id: 't1', title: 'Midnight Echoes', artist: 'NEON PULSE', album: 'Afterhours Live', duration: '3:42', color: 'linear-gradient(135deg, #6a11cb, #2575fc)' },
  { id: 't2', title: 'Subway Rain', artist: 'NEON PULSE', album: 'Afterhours Live', duration: '4:15', color: 'linear-gradient(135deg, #00c6ff, #0072ff)' },
  { id: 't3', title: 'Backstage Shadows', artist: 'NEON PULSE', album: 'Concrete Nights', duration: '3:58', color: 'linear-gradient(135deg, #f953c6, #b91d73)' },
  { id: 't4', title: '02:00 AM', artist: 'Lumen & K', album: 'Nocturne EP', duration: '3:19', color: 'linear-gradient(135deg, #232526, #414345)' },
];

const CLUE_CATALOG = {
  'clue-owner-name': "Propriétaire identifié : Lucas Morel (via E-Billet Surfari)",
  'clue-owner-face': "Visage de Lucas et Léo identifié (Photos)",
  'clue-leo-contacted': "Contact établi avec Léo, le meilleur ami de Lucas",
  'clue-leo-vm': "Message vocal de Léo : Lucas a parlé à un homme suspect près du bar",
  'clue-urgent-note': "Note d'urgence de Lucas : quelqu'un le traquait pour une carte SD",
  'clue-photos-hint': "Code de l'application Photos repéré dans Notes (1234)",
  'clue-photo-corridor': "Photo floue du couloir de service Nord à 23h39",
  'clue-photo-parking': "Photo du Parking Souterrain Est à 23h42 (voiture + pass au sol)",
  'clue-voice-memo': "Mémo vocal 23h43 : Lucas ne s'est pas perdu, il a été enlevé !",
  'clue-news-article': "Article local : livraisons suspectes signalées derrière Le Hangar",
  'clue-clara-info': "Clara confirme que Lucas a photographié des hommes suspects mardi",
  'clue-map-parking': "Dernière position GPS confirmée au Parking Souterrain Est",
};


/* ===== icons.js ===== */
// Full-bleed custom squircle SVG icons for Home Screen & Dock (including Flappy Patate!)

const HOME_APPS = [
  {
    id: 'photos',
    name: 'Photos',
    bg: 'linear-gradient(180deg, #ffffff, #f2f2f7)',
    lockedBadge: true,
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <ellipse cx="30" cy="14" rx="7.5" ry="12.5" fill="#FF9500" opacity="0.92"/>
      <ellipse cx="41.3" cy="18.7" rx="7.5" ry="12.5" transform="rotate(45 41.3 18.7)" fill="#FFCC00" opacity="0.92"/>
      <ellipse cx="46" cy="30" rx="7.5" ry="12.5" transform="rotate(90 46 30)" fill="#34C759" opacity="0.92"/>
      <ellipse cx="41.3" cy="41.3" rx="7.5" ry="12.5" transform="rotate(135 41.3 41.3)" fill="#00C7BE" opacity="0.92"/>
      <ellipse cx="30" cy="46" rx="7.5" ry="12.5" fill="#007AFF" opacity="0.92"/>
      <ellipse cx="18.7" cy="41.3" rx="7.5" ry="12.5" transform="rotate(45 18.7 41.3)" fill="#5856D6" opacity="0.92"/>
      <ellipse cx="14" cy="30" rx="7.5" ry="12.5" transform="rotate(90 14 30)" fill="#AF52DE" opacity="0.92"/>
      <ellipse cx="18.7" cy="18.7" rx="7.5" ry="12.5" transform="rotate(135 18.7 18.7)" fill="#FF2D55" opacity="0.92"/>
    </svg>`,
  },
  {
    id: 'notes',
    name: 'Notes',
    bg: 'linear-gradient(180deg, #ffd426 0%, #f5b800 28%, #fbfbfd 28%, #ededf2 100%)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="0" y1="17.5" x2="60" y2="17.5" stroke="#d1d1d6" stroke-width="1.6" stroke-dasharray="3 2.5"/>
      <line x1="8" y1="27" x2="52" y2="27" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="36.5" x2="52" y2="36.5" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="46" x2="39" y2="46" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'voicememos',
    name: 'Dictaphone',
    bg: 'linear-gradient(180deg, #1f1f24, #09090b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="4" y1="30" x2="56" y2="30" stroke="#3a3a3c" stroke-width="1.6"/>
      <rect x="6" y="23" width="4" height="14" rx="2" fill="#ff453a"/>
      <rect x="13" y="16" width="4" height="28" rx="2" fill="#ff453a"/>
      <rect x="20" y="8" width="4" height="44" rx="2" fill="#ff453a"/>
      <rect x="28" y="13" width="4" height="34" rx="2" fill="#ff6961"/>
      <rect x="36" y="6" width="4" height="48" rx="2" fill="#ff453a"/>
      <rect x="43" y="17" width="4" height="26" rx="2" fill="#ff453a"/>
      <rect x="50" y="24" width="4" height="12" rx="2" fill="#ff453a"/>
    </svg>`,
  },
  {
    id: 'maps',
    name: 'Plans',
    bg: 'linear-gradient(135deg, #4cd97b 0%, #32b8f5 52%, #f6c85f 100%)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M-4 44L30 12L64 44" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.92"/>
      <path d="M10 62L38 26" stroke="#ffd60a" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
      <circle cx="30" cy="30" r="13" fill="#007aff" stroke="#fff" stroke-width="4"/>
      <path d="M30 22l5.2 12-5.2-2.8-5.2 2.8L30 22z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'calendar',
    name: 'Calendrier',
    bg: 'linear-gradient(180deg, #ffffff, #f2f2f7)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="0" y="0" width="60" height="19" fill="#ff3b30"/>
      <text x="30" y="13.5" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" letter-spacing="0.8" font-family="-apple-system,sans-serif">SAM.</text>
      <text x="30" y="49" text-anchor="middle" fill="#1c1c1e" font-size="31" font-weight="400" font-family="-apple-system,sans-serif">23</text>
    </svg>`,
  },
  {
    id: 'clock',
    name: 'Horloge',
    bg: 'linear-gradient(180deg, #1c1c1e, #000)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="25" fill="#fff"/>
      <line x1="30" y1="30" x2="30" y2="13" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="30" y1="30" x2="43" y2="30" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="30" y1="30" x2="19" y2="41" stroke="#ff9500" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="30" r="3.2" fill="#ff9500"/>
    </svg>`,
  },
  {
    id: 'camera',
    name: 'App. photo',
    bg: 'linear-gradient(180deg, #ececf0, #b4b4ba)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="6" y="16" width="48" height="33" rx="8" fill="#1c1c1e"/>
      <path d="M19 16l3.5-6h15l3.5 6" fill="#1c1c1e"/>
      <circle cx="30" cy="33" r="11" fill="#3a3a3c" stroke="#98989d" stroke-width="2.6"/>
      <circle cx="30" cy="33" r="5" fill="#0a84ff" opacity="0.72"/>
      <circle cx="27.5" cy="30.5" r="1.8" fill="#ffffff" opacity="0.7"/>
      <circle cx="46" cy="23" r="2.6" fill="#ffcc00"/>
    </svg>`,
  },
  {
    id: 'weather',
    name: 'Météo',
    bg: 'linear-gradient(180deg, #1c4e9c, #4da6ff)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="39" cy="21" r="11.5" fill="#ffd60a"/>
      <path d="M15 45h27a9 9 0 001.5-17.8A12 12 0 0021.2 24.4 9.5 9.5 0 0015 45z" fill="#fff" opacity="0.96"/>
    </svg>`,
  },
  {
    id: 'calculator',
    name: 'Calculette',
    bg: 'linear-gradient(180deg, #242428, #0e0e10)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="7" y="7" width="20" height="20" rx="10" fill="#636366"/>
      <rect x="33" y="7" width="20" height="20" rx="10" fill="#ff9f0a"/>
      <rect x="7" y="33" width="20" height="20" rx="10" fill="#636366"/>
      <rect x="33" y="33" width="20" height="20" rx="10" fill="#ff9f0a"/>
      <path d="M17 12.5v9M12.5 17h9M38.5 17h9M38.5 40.5h9M38.5 45.5h9M12.5 43h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'flappypatate',
    name: 'Flappy Patate',
    bg: 'linear-gradient(180deg, #4ec0ca 0%, #8be0e8 68%, #ded895 68%, #d2c976 100%)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <!-- Top & bottom kitchen knife blades -->
      <path d="M40 0h10v19l-10-4V0z" fill="#e5e7eb" stroke="#64748b" stroke-width="1.4"/>
      <path d="M40 43l10-4v21H40V43z" fill="#e5e7eb" stroke="#64748b" stroke-width="1.4"/>
      <rect x="44" y="0" width="2" height="16" fill="#ffffff" opacity="0.6"/>
      <!-- Cute flying potato -->
      <ellipse cx="22" cy="31" rx="14.5" ry="11.5" transform="rotate(-10 22 31)" fill="#c98e4b" stroke="#6e451b" stroke-width="2.2"/>
      <circle cx="15" cy="34" r="1.4" fill="#9c662c"/>
      <circle cx="24" cy="37" r="1.3" fill="#9c662c"/>
      <circle cx="13" cy="26" r="1.1" fill="#9c662c"/>
      <!-- Tiny wing -->
      <ellipse cx="14" cy="32" rx="4.5" ry="2.8" transform="rotate(-24 14 32)" fill="#e6b676" stroke="#6e451b" stroke-width="1.3"/>
      <!-- Big panicked eyes -->
      <circle cx="26" cy="27.5" r="3.6" fill="#fff" stroke="#1c1c1e" stroke-width="1.2"/>
      <circle cx="31.5" cy="27" r="3.3" fill="#fff" stroke="#1c1c1e" stroke-width="1.2"/>
      <circle cx="27" cy="27.5" r="1.4" fill="#111"/>
      <circle cx="32.5" cy="27" r="1.3" fill="#111"/>
      <ellipse cx="29" cy="33" rx="2.4" ry="1.8" fill="#5a2614"/>
    </svg>`,
  },
  {
    id: 'patatebocal',
    name: 'Patate Bocal',
    bg: 'linear-gradient(180deg, #090a10, #000000)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <defs>
        <linearGradient id="pbNeon" x1="8" y1="16" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00f0ff"/>
          <stop offset="35%" stop-color="#39ff14"/>
          <stop offset="65%" stop-color="#ffe600"/>
          <stop offset="100%" stop-color="#d946ef"/>
        </linearGradient>
      </defs>
      <!-- White flask neck -->
      <line x1="23" y1="4" x2="23" y2="17" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="37" y1="4" x2="37" y2="17" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Rainbow glowing round jar -->
      <path d="M23 17 A19 19 0 1 0 37 17" stroke="url(#pbNeon)" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Cute expressive potato inside -->
      <ellipse cx="30" cy="40" rx="11.5" ry="9" fill="#f3a638" stroke="#8a4b08" stroke-width="1.6"/>
      <circle cx="24" cy="43" r="1.2" fill="#c97214"/>
      <circle cx="36" cy="42" r="1.1" fill="#c97214"/>
      <!-- Big emotional shiny eyes -->
      <circle cx="26.5" cy="38.5" r="3" fill="#1c1c1e"/>
      <circle cx="33.5" cy="38.5" r="3" fill="#1c1c1e"/>
      <circle cx="25.6" cy="37.5" r="1.1" fill="#fff"/>
      <circle cx="32.6" cy="37.5" r="1.1" fill="#fff"/>
      <path d="M27.5 43.2c1.4 1.1 3.6 1.1 5 0" stroke="#5a2614" stroke-width="1.3" stroke-linecap="round"/>
      <!-- Mini dropping potato in neck -->
      <ellipse cx="30" cy="11" rx="4.5" ry="3.5" fill="#f3a638" stroke="#8a4b08" stroke-width="1"/>
      <circle cx="28.8" cy="10.5" r="0.8" fill="#111"/>
      <circle cx="31.2" cy="10.5" r="0.8" fill="#111"/>
    </svg>`,
  },
  {
    id: 'settings',
    name: 'Réglages',
    bg: 'linear-gradient(180deg, #d1d1d6, #8e8e93)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="19" stroke="#2c2c2e" stroke-width="6" stroke-dasharray="5.5 4.4"/>
      <circle cx="30" cy="30" r="11" fill="#1c1c1e" stroke="#f2f2f7" stroke-width="2.6"/>
      <circle cx="30" cy="30" r="4.5" fill="#8e8e93"/>
    </svg>`,
  },
];

const DOCK_APPS = [
  {
    id: 'phone',
    name: 'Téléphone',
    bg: 'linear-gradient(180deg, #5ef075, #22c53b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M17.2 12.6c1-1 2.6-1.2 3.8-.4l6.2 4.4c1.2.8 1.6 2.4 1 3.7l-2.4 4.8a22.5 22.5 0 008.8 8.8l4.8-2.4c1.3-.6 2.9-.2 3.7 1l4.4 6.2c.8 1.2.6 2.8-.4 3.8l-3 3c-2.8 2.8-7.2 3.6-10.8 1.8-9.4-4.4-17-12-21.4-21.4-1.8-3.6-1-8 1.8-10.8l3.5-2.5z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'messages',
    name: 'Messages',
    bg: 'linear-gradient(180deg, #5ef075, #22c53b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M30 10C17.8 10 8 18.2 8 28.4c0 5.4 2.8 10.2 7.2 13.6-.4 3-1.8 5.6-3.6 7.4 3.6.2 7.4-1 10.2-2.8 2.6.8 5.4 1.2 8.2 1.2 12.2 0 22-8.2 22-18.4S42.2 10 30 10z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'safari',
    name: 'Surfari',
    bg: 'linear-gradient(180deg, #ffffff, #e9eff7)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="24" fill="url(#surfGrad)"/>
      <defs><linearGradient id="surfGrad" x1="30" y1="6" x2="30" y2="54"><stop stop-color="#4cc9ff"/><stop offset="1" stop-color="#007aff"/></linearGradient></defs>
      <circle cx="30" cy="30" r="21" stroke="#fff" stroke-width="1.2" stroke-dasharray="1.5 3.6" opacity="0.7"/>
      <polygon points="43,17 33.4,33.4 17,43 26.6,26.6" fill="#fff"/>
      <polygon points="43,17 33.4,33.4 26.6,26.6" fill="#ff3b30"/>
    </svg>`,
  },
  {
    id: 'music',
    name: 'Musique',
    bg: 'linear-gradient(180deg, #ff5e7e, #fa233b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M23 41V18l21-4.8v22.5" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M23 23.5l21-4.8" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>
      <ellipse cx="18.5" cy="42.5" rx="6" ry="4.8" transform="rotate(-15 18.5 42.5)" fill="#fff"/>
      <ellipse cx="39.5" cy="37" rx="6" ry="4.8" transform="rotate(-15 39.5 37)" fill="#fff"/>
    </svg>`,
  },
];


/* ===== apps.js ===== */
// All deeply-crafted iPhone app views & interactions



function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderApp(appId, container, ctx) {
  sound.stopMemoAudio();
  switch (appId) {
    case 'messages':
      return renderMessagesApp(container, ctx);
    case 'phone':
      return renderPhoneApp(container, ctx);
    case 'photos':
      return renderPhotosApp(container, ctx);
    case 'notes':
      return renderNotesApp(container, ctx);
    case 'voicememos':
      return renderVoiceMemosApp(container, ctx);
    case 'safari':
      return renderSafariApp(container, ctx);
    case 'maps':
      return renderMapsApp(container, ctx);
    case 'calendar':
      return renderCalendarApp(container, ctx);
    case 'music':
      return renderMusicApp(container, ctx);
    case 'clock':
      return renderClockApp(container, ctx);
    case 'calculator':
      return renderCalculatorApp(container, ctx);
    case 'weather':
      return renderWeatherApp(container, ctx);
    case 'camera':
      return renderCameraApp(container, ctx);
    case 'flappypatate':
      return renderFlappyPatateApp(container, ctx);
    case 'patatebocal':
      return renderPatateBocalApp(container, ctx);
    case 'settings':
      return renderSettingsApp(container, ctx);
    default:
      container.innerHTML = `<div class="ios-nav"><span class="ios-nav-title">Application</span></div>`;
  }
}

function shouldShowTimestamp(prev, cur) {
  if (!prev) return true;
  if (prev.time === cur.time) return false;
  const prevHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(prev.time);
  const curHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(cur.time);
  if (prevHasDay !== curHasDay) return true;
  // Consecutive messages from the same person -> show timestamp only once above the first message
  if (prev.from === cur.from) return false;
  return true;
}

/* ==================== 1. MESSAGES (iMessage + Branching Choices) ==================== */
function renderMessagesApp(container, ctx) {
  const activeId = ctx.state.activeConversationId;
  if (!activeId) {
    const items = ctx.state.conversations
      .map((conv) => {
        const last = conv.messages[conv.messages.length - 1];
        return `
          <button class="msg-list-item" data-conv="${conv.id}">
            <span class="msg-unread-dot ${conv.unread > 0 ? '' : 'read'}"></span>
            <div class="msg-avatar" style="background:${conv.avatarColor}">${esc(conv.avatarText)}</div>
            <div class="msg-meta">
              <div class="msg-row-top">
                <span class="msg-name">${esc(conv.name)}</span>
                <span class="msg-time">${esc(conv.timeLabel)} ›</span>
              </div>
              <div class="msg-snip">${esc(last ? last.text : '')}</div>
            </div>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="ios-nav">
        <span style="color:var(--ios-blue-dark);font-size:15px;">Modifier</span>
        <span class="ios-nav-title">Messages</span>
        <span style="width:52px"></span>
      </div>
      <h1 class="ios-large-title">Messages</h1>
      <div class="app-scroll">${items}</div>
    `;

    container.querySelectorAll('[data-conv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playTap();
        const id = btn.dataset.conv;
        const conv = ctx.state.conversations.find((c) => c.id === id);
        if (conv) {
          conv.unread = 0;
          if (id === 'k') ctx.discoverClue('clue-k-read');
        }
        ctx.state.activeConversationId = id;
        ctx.updateBadges();
        renderMessagesApp(container, ctx);
      });
    });
    return;
  }

  const conv = ctx.state.conversations.find((c) => c.id === activeId);
  if (!conv) return;

  const isTyping = ctx.state.typingConvId === conv.id;
  const isWaitingReply = ctx.state.waitingConvId === conv.id;
  const bubblesHtml = conv.messages
    .map((m, idx) => {
      const prev = idx > 0 ? conv.messages[idx - 1] : null;
      const next = idx < conv.messages.length - 1 ? conv.messages[idx + 1] : null;
      const showTime = shouldShowTimestamp(prev, m);
      const sameNext = next && next.from === m.from && !shouldShowTimestamp(m, next);
      const isLast = idx === conv.messages.length - 1;
      const receiptHtml =
        isLast && m.from === 'me' && m.receipt
          ? `<div class="chat-receipt">${esc(m.receipt)}</div>`
          : '';
      return `
        ${showTime ? `<div class="chat-timestamp">${esc(m.time)}</div>` : ''}
        <div class="bubble ${m.from} ${conv.isSms ? 'sms' : ''} ${sameNext ? 'same-sender-next' : ''}">${esc(m.text)}</div>
        ${receiptHtml}
      `;
    })
    .join('');

  const choices = conv.choiceStage ? DIALOGUE_CHOICES[conv.choiceStage] : null;
  let bottomBarHtml = '';
  if (isTyping) {
    bottomBarHtml = `<div class="chat-readonly-bar">${esc(conv.name)} est en train d’écrire…</div>`;
  } else if (isWaitingReply) {
    bottomBarHtml = `<div class="chat-readonly-bar">Message envoyé…</div>`;
  } else if (choices && choices.length > 0) {
    bottomBarHtml = `
      <div class="choices-dock">
        <div class="choices-label">Choisissez votre réponse</div>
        ${choices
          .map(
            (ch) => `<button class="choice-btn" data-choice-id="${ch.id}">${esc(ch.text)}</button>`
          )
          .join('')}
      </div>
    `;
  } else {
    bottomBarHtml = `<div class="chat-readonly-bar">${
      conv.id === 'k'
        ? 'Aucune réponse disponible pour le moment… Continuez d’explorer le téléphone.'
        : 'Aucune nouvelle réponse disponible pour le moment.'
    }</div>`;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <button class="ios-back-btn" id="msg-back">‹ Messages</button>
      <div style="text-align:center;">
        <div style="font-size:14.5px;font-weight:700;">${esc(conv.name)}</div>
        <div style="font-size:10.5px;color:var(--ios-text-sec);">${conv.isSms ? 'SMS' : 'pMessage'}</div>
      </div>
      <button class="ios-back-btn" id="msg-call-quick" title="Appeler">📞</button>
    </div>
    <div class="chat-messages" id="chat-messages">
      ${bubblesHtml}
      ${
        isTyping
          ? `<div class="typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`
          : ''
      }
    </div>
    ${bottomBarHtml}
  `;

  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

  container.querySelector('#msg-back')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.activeConversationId = null;
    renderMessagesApp(container, ctx);
  });

  container.querySelector('#msg-call-quick')?.addEventListener('click', () => {
    const contact = CONTACTS.find((c) => c.id === conv.id);
    if (contact) ctx.startCall(contact);
  });

  container.querySelectorAll('[data-choice-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choiceId = btn.dataset.choiceId;
      ctx.selectDialogueChoice(conv.id, choiceId);
    });
  });
}

/* ==================== 2. PHONE (Favorites, Recents, Contacts, Dialpad, Voicemail) ==================== */
function renderPhoneApp(container, ctx) {
  const tab = ctx.state.phoneTab || 'recents';
  let bodyHtml = '';

  if (tab === 'favorites') {
    bodyHtml = `
      <h1 class="ios-large-title">Favoris</h1>
      <div class="app-scroll">
        ${CONTACTS.filter((c) => c.favorite)
          .map(
            (c) => `
          <button class="phone-row" data-call-contact="${c.id}">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="msg-avatar" style="width:38px;height:38px;font-size:15px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
              <div>
                <div class="pr-name">${esc(c.name)}</div>
                <div class="pr-sub">${esc(c.relation)}</div>
              </div>
            </div>
            <span style="color:#30d158;font-size:18px;">📞</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'recents') {
    bodyHtml = `
      <h1 class="ios-large-title">Récents</h1>
      <div class="app-scroll">
        ${ctx.state.callRecents
          .map(
            (r) => `
          <button class="phone-row ${r.type === 'missed' ? 'missed' : ''}" data-call-contact="${r.contactId}">
            <div>
              <div class="pr-name">${esc(r.name)}${r.count > 1 ? ` (${r.count})` : ''}</div>
              <div class="pr-sub">${r.type === 'outgoing' ? '↗ ' : r.type === 'missed' ? '↙ Manqué • ' : '↙ '}${esc(r.sub)}</div>
            </div>
            <span class="pr-time">${esc(r.time)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'contacts') {
    bodyHtml = `
      <h1 class="ios-large-title">Contacts</h1>
      <div class="app-scroll">
        <div class="settings-group" style="margin-top:4px;">
          <div class="settings-row">
            <div>
              <strong>Ma fiche</strong>
              <div style="font-size:12px;color:var(--ios-text-sec);">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)} • ${esc(OWNER_PROFILE.phone)}</div>
            </div>
          </div>
        </div>
        ${CONTACTS.filter((c) => c.id !== 'k')
          .map(
            (c) => `
          <div class="settings-group">
            <div class="settings-row">
              <div style="display:flex;align-items:center;gap:11px;">
                <div class="msg-avatar" style="width:40px;height:40px;font-size:16px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
                <div>
                  <div class="pr-name">${esc(c.name)}</div>
                  <div class="pr-sub">${esc(c.phone)}</div>
                </div>
              </div>
              <button class="ios-back-btn" data-call-contact="${c.id}" style="font-size:14px;">Appeler</button>
            </div>
            <div class="settings-row" style="font-size:12.5px;color:var(--ios-text-sec);">
              <span>${esc(c.relation)} — ${esc(c.note)}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'keypad') {
    const keys = [
      ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
      ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
      ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
      ['*', ''], ['0', '+'], ['#', ''],
    ];
    bodyHtml = `
      <div class="dialpad-wrap">
        <div class="dial-display" id="dial-display">${esc(ctx.state.dialNumber || '')}</div>
        <div class="dial-grid">
          ${keys
            .map(
              ([d, l]) =>
                `<button class="dial-key" data-dial="${d}"><span>${d}</span><small>${l || '&nbsp;'}</small></button>`
            )
            .join('')}
        </div>
        <div style="display:flex;align-items:center;gap:24px;">
          <div style="width:44px"></div>
          <button class="dial-call-btn" id="dial-call-btn">📞</button>
          <button class="ios-back-btn" id="dial-del-btn" style="width:44px;justify-content:center;color:#fff;font-size:20px;">⌫</button>
        </div>
      </div>
    `;
  } else if (tab === 'voicemail') {
    bodyHtml = `
      <h1 class="ios-large-title">Messagerie</h1>
      <div class="app-scroll">
        ${VOICEMAILS.map(
          (vm) => `
          <div class="memo-item">
            <div class="memo-head">
              <div>
                <div class="memo-title">${esc(vm.from)}</div>
                <div class="memo-sub">${esc(vm.time)} • ${esc(vm.duration)}</div>
              </div>
              <button class="memo-play-btn" data-play-vm="${vm.id}">▶</button>
            </div>
            <div class="memo-transcript ${ctx.state.openedVoicemails.has(vm.id) ? '' : 'hidden'}" id="vm-tr-${vm.id}">
              ${esc(vm.transcript)}
            </div>
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button class="ios-tab ${tab === 'favorites' ? 'active' : ''}" data-ptab="favorites"><span class="tab-ico">★</span>Favoris</button>
      <button class="ios-tab ${tab === 'recents' ? 'active' : ''}" data-ptab="recents"><span class="tab-ico">🕒</span>Récents</button>
      <button class="ios-tab ${tab === 'contacts' ? 'active' : ''}" data-ptab="contacts"><span class="tab-ico">👤</span>Contacts</button>
      <button class="ios-tab ${tab === 'keypad' ? 'active' : ''}" data-ptab="keypad"><span class="tab-ico">⌨️</span>Clavier</button>
      <button class="ios-tab ${tab === 'voicemail' ? 'active' : ''}" data-ptab="voicemail"><span class="tab-ico">📼</span>Messagerie</button>
    </nav>
  `;

  container.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.phoneTab = btn.dataset.ptab;
      renderPhoneApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-call-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = CONTACTS.find((c) => c.id === btn.dataset.callContact);
      if (contact) ctx.startCall(contact);
    });
  });

  container.querySelectorAll('[data-dial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.dial;
      sound.playDtmf(d);
      if ((ctx.state.dialNumber || '').length < 14) {
        ctx.state.dialNumber = (ctx.state.dialNumber || '') + d;
        const disp = container.querySelector('#dial-display');
        if (disp) disp.textContent = ctx.state.dialNumber;
      }
    });
  });

  container.querySelector('#dial-del-btn')?.addEventListener('click', () => {
    sound.playTap(0.8);
    ctx.state.dialNumber = (ctx.state.dialNumber || '').slice(0, -1);
    const disp = container.querySelector('#dial-display');
    if (disp) disp.textContent = ctx.state.dialNumber;
  });

  container.querySelector('#dial-call-btn')?.addEventListener('click', () => {
    const raw = (ctx.state.dialNumber || '').replace(/\s+/g, '');
    if (!raw) return;
    const match = CONTACTS.find((c) => c.phone.replace(/\s+/g, '') === raw);
    if (match) {
      ctx.startCall(match);
    } else if (raw === '17' || raw === '112' || raw === '15') {
      ctx.startCall({
        id: 'police',
        name: `Urgences (${raw})`,
        phone: raw,
        avatarText: '🚨',
        avatarColor: 'linear-gradient(135deg, #ff3b30, #c81d25)',
        answerBehavior: 'voicemail',
        voicemailTranscript:
          "« Réseau saturé dans la zone du concert Le Hangar — veuillez patienter ou transmettre les preuves dès que possible… »",
      });
    } else {
      ctx.startCall({
        id: 'custom',
        name: raw,
        phone: raw,
        avatarText: '#',
        avatarColor: 'linear-gradient(135deg, #636366, #2c2c2e)',
        answerBehavior: 'no-answer',
        voicemailTranscript: "« Ce numéro n’est pas attribué ou ne répond pas. »",
      });
    }
  });

  container.querySelectorAll('[data-play-vm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.playVm;
      const vm = VOICEMAILS.find((v) => v.id === id);
      if (!vm) return;
      sound.playVoicemailBeep();
      ctx.state.openedVoicemails.add(id);
      if (vm.clueId) ctx.discoverClue(vm.clueId);
      const box = container.querySelector(`#vm-tr-${id}`);
      if (box) box.classList.remove('hidden');
    });
  });
}

/* ==================== 3. PHOTOS (Locked with passcode 1234 + Gallery) ==================== */
function renderPhotosApp(container, ctx) {
  if (!ctx.state.photosUnlocked) {
    let entered = '';
    container.innerHTML = `
      <div class="photos-lock-screen">
        <div class="pl-icon">🔒</div>
        <h3>Photos est verrouillée</h3>
        <p id="pl-subtitle">Saisissez le code à 4 chiffres pour ouvrir l’album</p>
        <div class="pc-dots" id="pl-dots">
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
        </div>
        <div class="pc-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map((n) => `<button class="pc-key" data-pdigit="${n}"><strong>${n}</strong></button>`)
            .join('')}
          <div class="pc-key-empty"></div>
          <button class="pc-key" data-pdigit="0"><strong>0</strong></button>
          <button class="pc-key" id="pl-del" style="background:transparent;font-size:20px;">⌫</button>
        </div>
      </div>
    `;

    const dots = container.querySelectorAll('#pl-dots .pc-dot');
    const dotsWrap = container.querySelector('#pl-dots');
    const sub = container.querySelector('#pl-subtitle');

    const refreshDots = () => {
      dots.forEach((d, idx) => d.classList.toggle('filled', idx < entered.length));
    };

    const handleDigit = (d) => {
      if (entered.length >= 4) return;
      sound.playTap(1.1);
      entered += d;
      refreshDots();
      if (entered.length === 4) {
        if (entered === PASSCODE_PHOTOS) {
          sound.playUnlock();
          ctx.state.photosUnlocked = true;
          ctx.renderHomeGrid();
          setTimeout(() => renderPhotosApp(container, ctx), 180);
        } else {
          sound.playError();
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
          sub.textContent = 'Code incorrect. Réessayez.';
          sub.style.color = '#ff6961';
          setTimeout(() => {
            entered = '';
            refreshDots();
          }, 380);
        }
      }
    };

    container.querySelectorAll('[data-pdigit]').forEach((b) => {
      b.addEventListener('click', () => handleDigit(b.dataset.pdigit));
    });
    container.querySelector('#pl-del')?.addEventListener('click', () => {
      sound.playTap(0.8);
      entered = entered.slice(0, -1);
      refreshDots();
    });
    return;
  }

  // Fullscreen Photo Viewer with Open Animation, Swipe Navigation & Info (i) Button
  const album = ctx.state.photosAlbum || 'Toutes';
  const filtered =
    album === 'Toutes' ? PHOTOS_GALLERY : PHOTOS_GALLERY.filter((p) => p.album === album);

  if (ctx.state.activePhotoId) {
    const photoIdx = filtered.findIndex((p) => p.id === ctx.state.activePhotoId);
    const photo = photoIdx >= 0 ? filtered[photoIdx] : PHOTOS_GALLERY.find((p) => p.id === ctx.state.activePhotoId);
    if (photo) {
      if (photo.clueId) ctx.discoverClue(photo.clueId);
      const idx = photoIdx >= 0 ? photoIdx : 0;
      const list = photoIdx >= 0 ? filtered : PHOTOS_GALLERY;
      const slideClass = ctx.state.photoSlideDir ? `slide-${ctx.state.photoSlideDir}` : '';
      const infoOpen = !!ctx.state.photoInfoOpen;

      container.innerHTML = `
        <div class="photo-viewer">
          <div class="ios-nav">
            <button class="ios-back-btn" id="photo-back">‹ Photothèque</button>
            <div style="text-align:center;">
              <div style="font-size:13.5px;font-weight:700;">${esc(photo.date)}</div>
              <div style="font-size:11px;color:var(--ios-text-sec);">${idx + 1} / ${list.length}</div>
            </div>
            <span style="width:52px"></span>
          </div>

          <div class="photo-viewer-stage" id="photo-stage">
            <button class="photo-nav-arrow prev" id="photo-prev" ${idx <= 0 ? 'disabled' : ''} aria-label="Photo précédente">‹</button>
            <img class="photo-viewer-img ${slideClass}" id="photo-img" src="${photo.src}" alt="${esc(photo.title)}" />
            <button class="photo-nav-arrow next" id="photo-next" ${idx >= list.length - 1 ? 'disabled' : ''} aria-label="Photo suivante">›</button>
          </div>

          <div class="photo-info-sheet ${infoOpen ? 'open' : ''}" id="photo-info-sheet">
            <div class="photo-info-handle"></div>
            <strong>${esc(photo.title)}</strong>
            <small>📍 ${esc(photo.location)} • ${esc(photo.date)}</small>
            <p>${esc(photo.caption)}</p>
            <div class="photo-exif-row">
              <span class="photo-exif-pill">pPhone 16 Pro</span>
              <span class="photo-exif-pill">24 mm • f/1.8</span>
              <span class="photo-exif-pill">12 MP • HEIC</span>
            </div>
          </div>

          <div class="photo-bottom-bar">
            <span style="font-size:12px;color:var(--ios-text-sec);min-width:36px;">${idx + 1}/${list.length}</span>
            <div class="photo-dots">
              ${list
                .map(
                  (p, i) => `<span class="photo-dot ${i === idx ? 'active' : ''}"></span>`
                )
                .join('')}
            </div>
            <button class="photo-bar-btn ${infoOpen ? 'active' : ''}" id="photo-info-btn" title="Informations" aria-label="Informations">ⓘ</button>
          </div>
        </div>
      `;

      const goDelta = (delta) => {
        const nextIdx = idx + delta;
        if (nextIdx < 0 || nextIdx >= list.length) return;
        sound.playTap(1.05);
        ctx.state.photoSlideDir = delta > 0 ? 'left' : 'right';
        ctx.state.photoInfoOpen = false;
        ctx.state.activePhotoId = list[nextIdx].id;
        renderPhotosApp(container, ctx);
      };

      container.querySelector('#photo-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activePhotoId = null;
        ctx.state.photoInfoOpen = false;
        ctx.state.photoSlideDir = null;
        renderPhotosApp(container, ctx);
      });

      container.querySelector('#photo-prev')?.addEventListener('click', () => goDelta(-1));
      container.querySelector('#photo-next')?.addEventListener('click', () => goDelta(1));

      container.querySelector('#photo-info-btn')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.photoInfoOpen = !ctx.state.photoInfoOpen;
        container.querySelector('#photo-info-sheet')?.classList.toggle('open', ctx.state.photoInfoOpen);
        container.querySelector('#photo-info-btn')?.classList.toggle('active', ctx.state.photoInfoOpen);
      });

      // Swipe left/right support on photo stage
      const stage = container.querySelector('#photo-stage');
      const imgEl = container.querySelector('#photo-img');
      let startX = null;
      let dragDx = 0;

      stage?.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        startX = e.clientX;
        dragDx = 0;
        if (imgEl) imgEl.style.transition = 'none';
      });
      stage?.addEventListener('pointermove', (e) => {
        if (startX === null) return;
        dragDx = e.clientX - startX;
        if (imgEl) imgEl.style.transform = `translateX(${dragDx * 0.65}px)`;
      });
      const finishSwipe = () => {
        if (startX === null) return;
        if (imgEl) {
          imgEl.style.transition = '';
          imgEl.style.transform = '';
        }
        const dx = dragDx;
        startX = null;
        dragDx = 0;
        if (dx < -45 && idx < list.length - 1) {
          goDelta(1);
        } else if (dx > 45 && idx > 0) {
          goDelta(-1);
        } else if (Math.abs(dx) < 8 && ctx.state.photoInfoOpen) {
          ctx.state.photoInfoOpen = false;
          container.querySelector('#photo-info-sheet')?.classList.remove('open');
          container.querySelector('#photo-info-btn')?.classList.remove('active');
        }
      };
      stage?.addEventListener('pointerup', finishSwipe);
      stage?.addEventListener('pointercancel', finishSwipe);

      const onKey = (e) => {
        if (e.key === 'ArrowRight') goDelta(1);
        if (e.key === 'ArrowLeft') goDelta(-1);
      };
      window.addEventListener('keydown', onKey);
      ctx.setAppCleanup(() => window.removeEventListener('keydown', onKey));
      return;
    }
  }

  // Gallery Grid
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Photothèque</span>
      <button class="ios-back-btn" id="photos-relock" style="font-size:13px;">🔒 Verrouiller</button>
    </div>
    <div class="safari-tabs-bar">
      ${['Toutes', 'Récents', 'Concert', 'Favoris']
        .map(
          (a) =>
            `<button class="safari-tab-pill ${album === a ? 'active' : ''}" data-album="${a}">${a}</button>`
        )
        .join('')}
    </div>
    <div class="app-scroll">
      <div class="photos-grid">
        ${filtered
          .map(
            (p) => `
          <button class="photo-thumb" data-photo="${p.id}">
            <img src="${p.src}" alt="${esc(p.title)}" />
            ${p.eerie ? '<span class="photo-eerie-dot" title="Photo récente"></span>' : ''}
          </button>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;padding:16px;font-size:12px;color:var(--ios-text-sec);">
        ${filtered.length} photos • Synchronisation pCloud en pause
      </div>
    </div>
  `;

  container.querySelectorAll('[data-album]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photosAlbum = btn.dataset.album;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photoSlideDir = null;
      ctx.state.photoInfoOpen = false;
      ctx.state.activePhotoId = btn.dataset.photo;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelector('#photos-relock')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.photosUnlocked = false;
    ctx.renderHomeGrid();
    renderPhotosApp(container, ctx);
  });
}

/* ==================== 4. NOTES ==================== */
function renderNotesApp(container, ctx) {
  if (ctx.state.activeNoteId) {
    const note = NOTES_DATA.find((n) => n.id === ctx.state.activeNoteId);
    if (note) {
      if (note.clueId) ctx.discoverClue(note.clueId);
      container.innerHTML = `
        <div class="ios-nav">
          <button class="ios-back-btn" id="note-back" style="color:#ffd60a;">‹ Notes</button>
          <span style="font-size:12px;color:var(--ios-text-sec);">${esc(note.date)}</span>
          <span style="width:46px"></span>
        </div>
        <div class="app-scroll">
          <h2 style="padding:14px 18px 2px;margin:0;font-size:22px;">${esc(note.title)}</h2>
          <div class="note-reader">${esc(note.body)}</div>
        </div>
      `;
      container.querySelector('#note-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activeNoteId = null;
        renderNotesApp(container, ctx);
      });
      return;
    }
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ffd60a;">Notes</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${NOTES_DATA.length} notes</span>
    </div>
    <h1 class="ios-large-title">Toutes les notes</h1>
    <div class="app-scroll">
      ${NOTES_DATA.map(
        (n) => `
        <button class="note-card" data-note="${n.id}">
          <div class="note-card-title">${n.pinned ? '📌 ' : ''}${esc(n.title)}</div>
          <div class="note-card-sub"><strong>${esc(n.date)}</strong> — ${esc(n.preview)}</div>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelectorAll('[data-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.activeNoteId = btn.dataset.note;
      renderNotesApp(container, ctx);
    });
  });
}

/* ==================== 5. VOICE MEMOS (Dictaphone) ==================== */
function renderVoiceMemosApp(container, ctx) {
  let playingId = null;
  let timer = null;
  let elapsed = 0;

  const stopPlayback = () => {
    if (timer) clearInterval(timer);
    timer = null;
    playingId = null;
    sound.stopMemoAudio();
  };

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Dictaphone</span>
      <span style="font-size:12px;color:#ff453a;">${VOICE_MEMOS.length} mémos</span>
    </div>
    <h1 class="ios-large-title">Enregistrements</h1>
    <div class="app-scroll">
      ${VOICE_MEMOS.map((m) => {
        const bars = Array.from({ length: 28 }, (_, i) => {
          const h = 8 + ((i * 19 + (m.isClue ? 7 : 3)) % 26);
          return `<div class="memo-bar" style="height:${h}px" data-bar-idx="${i}"></div>`;
        }).join('');
        return `
          <div class="memo-item" data-memo-card="${m.id}">
            <div class="memo-head">
              <div>
                <div class="memo-title">${esc(m.title)}</div>
                <div class="memo-sub">${esc(m.date)} • ${esc(m.location)}</div>
              </div>
              <span class="memo-sub" id="memo-time-${m.id}">0:00 / ${esc(m.durationLabel)}</span>
            </div>
            <div class="memo-wave" id="memo-wave-${m.id}">${bars}</div>
            <div class="memo-controls">
              <button class="memo-play-btn" data-memo-play="${m.id}">▶</button>
              <span style="font-size:12.5px;color:var(--ios-text-sec);">
                ${m.isClue ? 'Enregistrement accidentel détecté — Transcription en direct' : 'Transcription disponible'}
              </span>
            </div>
            <div class="memo-transcript hidden" id="memo-tr-${m.id}">
              ${m.transcriptSteps
                .map(
                  (s, i) =>
                    `<div class="memo-line ${m.isClue && i >= 2 ? 'clue-highlight' : ''}" data-step-at="${s.at}">${esc(s.text)}</div>`
                )
                .join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-memo-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.memoPlay;
      const memo = VOICE_MEMOS.find((m) => m.id === id);
      if (!memo) return;

      if (playingId === id) {
        stopPlayback();
        btn.textContent = '▶';
        return;
      }

      stopPlayback();
      container.querySelectorAll('[data-memo-play]').forEach((b) => (b.textContent = '▶'));
      playingId = id;
      elapsed = 0;
      btn.textContent = '⏸';

      const trBox = container.querySelector(`#memo-tr-${id}`);
      const waveBars = container.querySelectorAll(`#memo-wave-${id} .memo-bar`);
      const timeLbl = container.querySelector(`#memo-time-${id}`);
      if (trBox) trBox.classList.remove('hidden');

      if (memo.isClue) {
        sound.playMemoClue(memo.durationSec);
      } else {
        sound.playTap();
      }

      const tick = () => {
        elapsed += 0.25;
        const pct = Math.min(1, elapsed / memo.durationSec);
        const playedBars = Math.floor(pct * waveBars.length);
        waveBars.forEach((b, idx) => b.classList.toggle('played', idx <= playedBars));
        if (timeLbl) {
          const s = Math.min(memo.durationSec, Math.floor(elapsed));
          timeLbl.textContent = `0:${String(s).padStart(2, '0')} / ${memo.durationLabel}`;
        }
        if (trBox) {
          trBox.querySelectorAll('.memo-line').forEach((line) => {
            const at = parseFloat(line.dataset.stepAt);
            if (elapsed >= at) line.classList.add('active');
          });
        }
        if (memo.clueId && elapsed >= 6.5) {
          ctx.discoverClue(memo.clueId);
        }
        if (elapsed >= memo.durationSec) {
          stopPlayback();
          btn.textContent = '▶';
        }
      };
      tick();
      timer = setInterval(tick, 250);
    });
  });
}

/* ==================== 6. SAFARI ==================== */
function renderSafariApp(container, ctx) {
  const activeTabId = ctx.state.safariTabId || SAFARI_TABS[0].id;
  const tab = SAFARI_TABS.find((t) => t.id === activeTabId) || SAFARI_TABS[0];
  if (tab.clueId) ctx.discoverClue(tab.clueId);

  let pageHtml = '';
  if (tab.type === 'ticket') {
    pageHtml = `
      <div style="background:linear-gradient(135deg,#2b1055,#1c3b70);border-radius:14px;padding:16px;margin-bottom:12px;">
        <div style="font-size:11px;letter-spacing:1.2px;color:#7cc4ff;font-weight:700;">E-BILLET CONFIRMÉ • PASS FOSSE</div>
        <h2 style="margin:6px 0 4px;font-size:21px;">NEON PULSE — Live Tour</h2>
        <div style="font-size:13px;opacity:0.85;">Samedi 23 mai • 21h00 — Salle Le Hangar</div>
      </div>
      <div style="font-size:13.5px;line-height:1.7;">
        <div><strong>Titulaire :</strong> ${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)}</div>
        <div><strong>Date de naissance :</strong> 18/05/2004</div>
        <div><strong>Email :</strong> ${esc(OWNER_PROFILE.email)}</div>
        <div><strong>Entrée :</strong> Porte B — Placement libre</div>
        <div><strong>Commande :</strong> #HGR-8942-LM (2 places avec Léo V.)</div>
      </div>
    `;
  } else if (tab.type === 'article') {
    pageHtml = `
      <div style="font-size:11px;color:#ff9f0a;font-weight:700;letter-spacing:0.6px;">LE PETIT COURRIER • FAITS DIVERS</div>
      <h3 style="margin:6px 0 8px;font-size:18px;line-height:1.3;">Riverains inquiets : des livraisons nocturnes suspectes derrière la salle Le Hangar</h3>
      <div style="font-size:11.5px;color:var(--ios-text-sec);margin-bottom:10px;">Publié il y a 3 jours • Rédaction locale</div>
      <p style="font-size:13.5px;line-height:1.55;color:rgba(255,255,255,0.88);margin:0 0 10px;">
        Plusieurs riverains de la rue du Quai Nord signalent depuis deux semaines des allées et venues inhabituelles tard dans la nuit près du <strong>Parking Souterrain Est</strong> et de la porte de service du Hangar.
      </p>
      <p style="font-size:13.5px;line-height:1.55;color:rgba(255,255,255,0.88);margin:0;">
        « Une berline sombre stationne phares allumés et des hommes en veste noire déchargent des caisses en dehors des soirs de concert », témoigne un voisin. La direction de la salle affirme ne pas être au courant.
      </p>
    `;
  } else {
    pageHtml = `
      <div style="font-size:12px;color:var(--ios-text-sec);margin-bottom:10px;">Recherches récentes (23:34)</div>
      <div style="background:#242428;border-radius:12px;padding:12px;margin-bottom:10px;">
        <div style="color:#64b5f6;font-size:14.5px;font-weight:600;">Partager sa position d’urgence sur pPhone</div>
        <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:4px;">Support Poire — Maintenez le bouton latéral pour appeler vos contacts d’urgence ou activer Localiser…</div>
      </div>
      <div style="background:#242428;border-radius:12px;padding:12px;">
        <div style="color:#64b5f6;font-size:14.5px;font-weight:600;">Enregistrer un mémo vocal discrètement écran verrouillé</div>
        <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:4px;">Astuce pOS — Vous pouvez lancer le Dictaphone avant de verrouiller votre écran…</div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Surfari</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${SAFARI_TABS.length} onglets</span>
    </div>
    <div class="safari-tabs-bar">
      ${SAFARI_TABS.map(
        (t, idx) =>
          `<button class="safari-tab-pill ${t.id === tab.id ? 'active' : ''}" data-stab="${t.id}">${idx + 1}. ${esc(t.title.slice(0, 18))}…</button>`
      ).join('')}
    </div>
    <div class="safari-url-bar">🔒 ${esc(tab.url)}</div>
    <div class="app-scroll">
      <div class="safari-page">${pageHtml}</div>
    </div>
  `;

  container.querySelectorAll('[data-stab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.safariTabId = b.dataset.stab;
      renderSafariApp(container, ctx);
    });
  });
}

/* ==================== 7. MAPS (Plans) ==================== */
function renderMapsApp(container, ctx) {
  const selectedId = ctx.state.mapPlaceId || 'place-parking';
  const place = MAP_PLACES.find((p) => p.id === selectedId) || MAP_PLACES[0];
  if (place.clueId) ctx.discoverClue(place.clueId);

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Plans</span>
      <span style="font-size:12px;color:#0a84ff;">Historique GPS</span>
    </div>
    <div class="app-scroll">
      <div class="map-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.4;">
          <path d="M0 45 L100 42" stroke="#4f6d9a" stroke-width="2.2" fill="none"/>
          <path d="M46 0 L48 100" stroke="#4f6d9a" stroke-width="2.5" fill="none"/>
          <path d="M46 44 L64 32 L74 62" stroke="#ff453a" stroke-width="1.4" stroke-dasharray="2.5 2" fill="none"/>
        </svg>
        ${MAP_PLACES.map(
          (p) => `
          <button class="map-pin" data-place="${p.id}" style="left:${p.x}%;top:${p.y}%;">
            <span class="map-pin-label">${esc(p.name)}</span>
            <span class="map-pin-dot" style="background:${p.color};${p.id === place.id ? 'transform:scale(1.22);' : ''}"></span>
          </button>
        `
        ).join('')}
      </div>
      <div class="map-sheet">
        <div style="font-size:11px;font-weight:700;color:${place.color};text-transform:uppercase;">${esc(place.subtitle)}</div>
        <h3 style="margin:4px 0 6px;font-size:18px;">${esc(place.name)}</h3>
        <p style="margin:0;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,0.82);">${esc(place.desc)}</p>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-place]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.mapPlaceId = b.dataset.place;
      renderMapsApp(container, ctx);
    });
  });
}

/* ==================== 8. CALENDAR ==================== */
function renderCalendarApp(container, ctx) {
  const eventsByDay = {
    18: [{ title: '🎂 Mon Anniversaire (22 ans)', sub: 'Goûter avec Maman & Inès • Dessin cadeau !', color: '#ff375f' }],
    19: [{ title: '📸 Balances photo — Le Hangar', sub: '19:00 • Avec Clara (Accès backstage)', color: '#bf5af2' }],
    23: [{ title: '🎵 Concert NEON PULSE', sub: '21:00 • Salle Le Hangar avec Léo', color: '#0a84ff' }],
    24: [{ title: '🍝 Déjeuner chez Maman', sub: '12:30 • Ne pas oublier les fleurs', color: '#30d158' }],
  };
  const selectedDay = ctx.state.calDay || 23;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const evts = eventsByDay[selectedDay] || [];

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ff453a;">Mai 2026</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">Calendrier</span>
    </div>
    <div class="app-scroll" style="padding:12px 14px;">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11px;color:var(--ios-text-sec);margin-bottom:8px;">
        <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;">
        <span></span><span></span><span></span><span></span>
        ${days
          .map((d) => {
            const has = !!eventsByDay[d];
            const sel = d === selectedDay;
            return `
              <button data-cday="${d}" style="height:36px;border-radius:50%;border:none;cursor:pointer;background:${
                sel ? '#ff453a' : 'transparent'
              };color:#fff;font-size:14px;font-weight:${sel || has ? '700' : '400'};position:relative;">
                ${d}
                ${has ? `<span style="position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:4px;height:4px;border-radius:50%;background:${sel ? '#fff' : '#0a84ff'};"></span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
      <div style="margin-top:18px;">
        <div style="font-size:12px;color:var(--ios-text-sec);margin-bottom:8px;font-weight:700;">ÉVÉNEMENTS DU ${selectedDay} MAI</div>
        ${
          evts.length
            ? evts
                .map(
                  (e) => `
              <div style="background:#1c1c1e;border-left:4px solid ${e.color};border-radius:12px;padding:12px;margin-bottom:8px;">
                <div style="font-size:15px;font-weight:700;">${esc(e.title)}</div>
                <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:3px;">${esc(e.sub)}</div>
              </div>
            `
                )
                .join('')
            : `<div style="color:var(--ios-text-sec);font-size:13.5px;">Aucun événement prévu ce jour-là.</div>`
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-cday]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.calDay = parseInt(b.dataset.cday, 10);
      renderCalendarApp(container, ctx);
    });
  });
}

/* ==================== 9. MUSIC ==================== */
function renderMusicApp(container, ctx) {
  const track = MUSIC_TRACKS[ctx.state.musicIndex || 0];
  const playing = ctx.state.musicPlaying;

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#fa233b;">Musique</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">Playlist Concert</span>
    </div>
    <div class="app-scroll" style="padding:14px;">
      <div style="background:${track.color};border-radius:20px;padding:24px 18px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.45);margin-bottom:16px;">
        <div style="font-size:42px;margin-bottom:8px;">🎧</div>
        <div style="font-size:19px;font-weight:800;">${esc(track.title)}</div>
        <div style="font-size:13.5px;opacity:0.85;margin-top:2px;">${esc(track.artist)} — ${esc(track.album)}</div>
        <div style="display:flex;justify-content:center;gap:22px;margin-top:16px;align-items:center;">
          <button id="mus-prev" style="background:none;border:none;color:#fff;font-size:22px;cursor:pointer;">⏮</button>
          <button id="mus-play" style="width:52px;height:52px;border-radius:50%;border:none;background:#fff;color:#000;font-size:22px;cursor:pointer;">${playing ? '⏸' : '▶'}</button>
          <button id="mus-next" style="background:none;border:none;color:#fff;font-size:22px;cursor:pointer;">⏭</button>
        </div>
      </div>
      <div style="font-size:12px;font-weight:700;color:var(--ios-text-sec);margin-bottom:8px;">À SUIVRE</div>
      ${MUSIC_TRACKS.map(
        (t, idx) => `
        <button class="phone-row" data-track-idx="${idx}" style="border-radius:12px;background:${idx === (ctx.state.musicIndex || 0) ? '#1c1c1e' : 'transparent'};">
          <div>
            <div class="pr-name" style="${idx === (ctx.state.musicIndex || 0) ? 'color:#fa233b;' : ''}">${esc(t.title)}</div>
            <div class="pr-sub">${esc(t.artist)}</div>
          </div>
          <span class="pr-time">${esc(t.duration)}</span>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelector('#mus-play')?.addEventListener('click', () => {
    ctx.state.musicPlaying = !ctx.state.musicPlaying;
    if (ctx.state.musicPlaying) sound.startMusic();
    else sound.stopMusic();
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-prev')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = ((ctx.state.musicIndex || 0) - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-next')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = ((ctx.state.musicIndex || 0) + 1) % MUSIC_TRACKS.length;
    renderMusicApp(container, ctx);
  });
  container.querySelectorAll('[data-track-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      ctx.state.musicIndex = parseInt(b.dataset.trackIdx, 10);
      ctx.state.musicPlaying = true;
      sound.startMusic();
      renderMusicApp(container, ctx);
    });
  });
}

/* ==================== 10. CLOCK ==================== */
function renderClockApp(container, ctx) {
  const alarms = ctx.state.alarms;
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Horloge</span>
      <span style="font-size:12px;color:#ff9f0a;">Alarmes</span>
    </div>
    <h1 class="ios-large-title">Alarmes</h1>
    <div class="app-scroll">
      ${alarms
        .map(
          (a, idx) => `
        <div class="settings-row" style="padding:14px 18px;">
          <div>
            <div style="font-size:34px;font-weight:300;line-height:1;">${esc(a.time)}</div>
            <div style="font-size:13px;color:var(--ios-text-sec);margin-top:3px;">${esc(a.label)}</div>
          </div>
          <button class="ios-switch ${a.on ? 'on' : ''}" data-alarm="${idx}"></button>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-alarm]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const i = parseInt(b.dataset.alarm, 10);
      alarms[i].on = !alarms[i].on;
      renderClockApp(container, ctx);
    });
  });
}

/* ==================== 11. CALCULATOR ==================== */
function renderCalculatorApp(container) {
  let display = '0';
  let prev = null;
  let op = null;
  let fresh = false;

  const update = () => {
    const el = container.querySelector('#calc-display');
    if (el) el.textContent = display;
  };

  container.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-display" id="calc-display">0</div>
      <div class="calc-grid">
        <button class="calc-btn fn" data-c="AC">AC</button>
        <button class="calc-btn fn" data-c="+/-">+/-</button>
        <button class="calc-btn fn" data-c="%">%</button>
        <button class="calc-btn op" data-c="/">÷</button>
        <button class="calc-btn" data-c="7">7</button>
        <button class="calc-btn" data-c="8">8</button>
        <button class="calc-btn" data-c="9">9</button>
        <button class="calc-btn op" data-c="*">×</button>
        <button class="calc-btn" data-c="4">4</button>
        <button class="calc-btn" data-c="5">5</button>
        <button class="calc-btn" data-c="6">6</button>
        <button class="calc-btn op" data-c="-">−</button>
        <button class="calc-btn" data-c="1">1</button>
        <button class="calc-btn" data-c="2">2</button>
        <button class="calc-btn" data-c="3">3</button>
        <button class="calc-btn op" data-c="+">+</button>
        <button class="calc-btn zero" data-c="0">0</button>
        <button class="calc-btn" data-c=".">,</button>
        <button class="calc-btn op" data-c="=">=</button>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-c]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap(1.05);
      const val = b.dataset.c;
      if (!isNaN(val) || val === '.') {
        if (fresh || (display === '0' && val !== '.')) {
          display = val === '.' ? '0.' : val;
          fresh = false;
        } else if (!(val === '.' && display.includes('.'))) {
          display += val;
        }
      } else if (val === 'AC') {
        display = '0'; prev = null; op = null; fresh = false;
      } else if (val === '+/-') {
        display = String(-parseFloat(display));
      } else if (val === '%') {
        display = String(parseFloat(display) / 100);
      } else if (['+', '-', '*', '/'].includes(val)) {
        prev = parseFloat(display); op = val; fresh = true;
      } else if (val === '=' && op && prev !== null) {
        const cur = parseFloat(display);
        let res = cur;
        if (op === '+') res = prev + cur;
        if (op === '-') res = prev - cur;
        if (op === '*') res = prev * cur;
        if (op === '/') res = cur === 0 ? 'Erreur' : prev / cur;
        display = typeof res === 'number' ? String(Number(res.toFixed(6))) : res;
        prev = null; op = null; fresh = true;
      }
      update();
    });
  });
}

/* ==================== 12. WEATHER ==================== */
function renderWeatherApp(container) {
  container.innerHTML = `
    <div class="app-scroll" style="background:linear-gradient(180deg,#121c33 0%,#1f3354 60%,#121929 100%);padding:24px 18px;text-align:center;">
      <div style="font-size:24px;font-weight:500;">Quartier du Hangar</div>
      <div style="font-size:74px;font-weight:200;line-height:1.05;margin:4px 0;">11°</div>
      <div style="font-size:16px;color:rgba(255,255,255,0.85);">Pluie fine nocturne</div>
      <div style="font-size:14px;color:rgba(255,255,255,0.68);margin-bottom:22px;">Max. 15°  •  Min. 9°</div>
      <div style="background:rgba(255,255,255,0.09);border-radius:18px;padding:14px;text-align:left;margin-bottom:14px;">
        <div style="font-size:11px;font-weight:700;opacity:0.7;margin-bottom:10px;">PRÉVISIONS DE LA NUIT</div>
        <div style="display:flex;justify-content:space-between;text-align:center;font-size:13px;">
          <div><div>Maint.</div><div style="margin:6px 0;font-size:18px;">🌧️</div><strong>11°</strong></div>
          <div><div>01h</div><div style="margin:6px 0;font-size:18px;">🌧️</div><strong>10°</strong></div>
          <div><div>02h</div><div style="margin:6px 0;font-size:18px;">☁️</div><strong>10°</strong></div>
          <div><div>03h</div><div style="margin:6px 0;font-size:18px;">☁️</div><strong>9°</strong></div>
          <div><div>04h</div><div style="margin:6px 0;font-size:18px;">🌙</div><strong>9°</strong></div>
        </div>
      </div>
      <div style="background:rgba(255,255,255,0.09);border-radius:18px;padding:14px;text-align:left;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.85);">
        <strong>Visibilité réduite :</strong> Brouillard léger près des parkings souterrains et des quais. Chaussée glissante.
      </div>
    </div>
  `;
}

/* ==================== 13. CAMERA ==================== */
function renderCameraApp(container) {
  container.innerHTML = `
    <div style="flex:1;display:flex;flex-direction:column;background:#000;position:relative;">
      <div style="flex:1;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 45%,#1a202c,#050608);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;padding:20px;text-align:center;">
        <div style="width:76px;height:76px;border:1.5px solid rgba(255,214,10,0.65);border-radius:8px;"></div>
        <div style="font-size:12px;color:rgba(255,255,255,0.45);">Vue nocturne — Ruelle près du Hangar</div>
        <div id="cam-flash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity 0.12s ease;"></div>
      </div>
      <div style="padding:18px 20px 14px;background:#000;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="display:flex;gap:18px;font-size:12px;font-weight:700;letter-spacing:0.6px;">
          <span style="opacity:0.45;">VIDÉO</span>
          <span style="color:#ffd60a;">PHOTO</span>
          <span style="opacity:0.45;">PORTRAIT</span>
        </div>
        <button id="cam-shutter" style="width:66px;height:66px;border-radius:50%;border:4px solid #fff;background:#fff;box-shadow:inset 0 0 0 3px #000;cursor:pointer;"></button>
      </div>
    </div>
  `;
  container.querySelector('#cam-shutter')?.addEventListener('click', () => {
    sound.playShutter();
    const fl = container.querySelector('#cam-flash');
    if (fl) {
      fl.style.opacity = '0.9';
      setTimeout(() => (fl.style.opacity = '0'), 110);
    }
  });
}

/* ==================== 14. FLAPPY PATATE (Mini-jeu) ==================== */
function renderFlappyPatateApp(container, ctx) {
  const best = ctx.state.flappyBest ?? 14;
  container.innerHTML = `
    <div class="fp-wrap" id="fp-wrap">
      <canvas class="fp-canvas" id="fp-canvas"></canvas>
      <div class="fp-hud">
        <div class="fp-score" id="fp-score">0</div>
        <div class="fp-best-pill" id="fp-best">Record : ${best}</div>
      </div>
      <div class="fp-overlay" id="fp-overlay">
        <div class="fp-card">
          <div style="font-size:38px;line-height:1;margin-bottom:6px;">🥔🔪</div>
          <h2 id="fp-title">Flappy Patate</h2>
          <p id="fp-desc">Touche l’écran pour faire voler la patate entre les couteaux de cuisine !</p>
          <div class="fp-stats-box">
            <div><small>Score</small><strong id="fp-final-score">0</strong></div>
            <div><small>Record</small><strong id="fp-final-best">${best}</strong></div>
          </div>
          <button class="fp-play-btn" id="fp-play-btn">Jouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#fp-wrap');
  const canvas = container.querySelector('#fp-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#fp-score');
  const bestEl = container.querySelector('#fp-best');
  const overlay = container.querySelector('#fp-overlay');
  const titleEl = container.querySelector('#fp-title');
  const descEl = container.querySelector('#fp-desc');
  const finalScoreEl = container.querySelector('#fp-final-score');
  const finalBestEl = container.querySelector('#fp-final-best');
  const playBtn = container.querySelector('#fp-play-btn');

  let W = 360;
  let H = 640;
  const GROUND_H = 74;

  const resize = () => {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(420, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let phase = 'ready'; // 'ready' | 'playing' | 'over'
  let rafId = null;
  let score = 0;
  let frame = 0;
  let groundX = 0;

  const potato = { x: 0, y: 0, vy: 0, r: 16 };
  let knives = [];

  const resetRound = () => {
    potato.x = Math.round(W * 0.28);
    potato.y = Math.round((H - GROUND_H) * 0.45);
    potato.vy = 0;
    knives = [];
    score = 0;
    frame = 0;
    scoreEl.textContent = '0';
  };
  resetRound();

  const spawnKnifePair = () => {
    const gap = Math.max(132, Math.min(156, (H - GROUND_H) * 0.26));
    const minTop = 76;
    const maxTop = Math.max(minTop + 40, H - GROUND_H - gap - 76);
    const topH = minTop + Math.random() * (maxTop - minTop);
    knives.push({
      x: W + 44,
      w: 50,
      topH,
      gap,
      passed: false,
    });
  };

  const flap = () => {
    if (phase === 'playing') {
      potato.vy = -6.7;
      sound.playFlap();
    }
  };

  const startGame = () => {
    resetRound();
    phase = 'playing';
    overlay.classList.add('hidden');
    flap();
  };

  const gameOver = () => {
    phase = 'over';
    sound.playSlice();
    if (score > (ctx.state.flappyBest ?? 14)) {
      ctx.state.flappyBest = score;
    }
    const curBest = ctx.state.flappyBest ?? 14;
    bestEl.textContent = `Record : ${curBest}`;
    titleEl.textContent = 'Coupée en frites !';
    descEl.textContent = score >= curBest && score > 0
      ? 'Nouveau record ! Tu as battu le score de Lucas !'
      : 'La patate n’a pas survécu aux couteaux…';
    finalScoreEl.textContent = String(score);
    finalBestEl.textContent = String(curBest);
    playBtn.textContent = 'Rejouer';
    overlay.classList.remove('hidden');
  };

  const drawKnife = (x, y, w, h, pointingDown) => {
    const handleH = Math.min(34, Math.max(18, h * 0.26));
    const bladeH = Math.max(10, h - handleH);

    c.save();
    if (pointingDown) {
      // Dark chef handle at top
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, y, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, y + handleH * 0.35, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, y + handleH * 0.72, 3, 0, Math.PI * 2);
      c.fill();
      // Bolster
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, y + handleH - 3, w * 0.72, 6);
      // Shiny tapered steel blade pointing down
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + 4, y + handleH + 3);
      c.lineTo(x + w - 4, y + handleH + 3);
      c.lineTo(x + w - 6, y + handleH + bladeH - 18);
      c.quadraticCurveTo(x + w * 0.65, y + h, x + w * 0.2, y + h);
      c.lineTo(x + 4, y + handleH + bladeH - 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, y + handleH + 8);
      c.lineTo(x + 11, y + h - 10);
      c.stroke();
    } else {
      // Shiny steel blade pointing up
      const bladeTop = y;
      const handleTop = y + bladeH;
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + w * 0.2, bladeTop);
      c.quadraticCurveTo(x + w * 0.65, bladeTop, x + w - 6, bladeTop + 18);
      c.lineTo(x + w - 4, handleTop - 3);
      c.lineTo(x + 4, handleTop - 3);
      c.lineTo(x + 4, bladeTop + 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, bladeTop + 10);
      c.lineTo(x + 11, handleTop - 8);
      c.stroke();
      // Bolster & dark handle at bottom
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, handleTop - 3, w * 0.72, 6);
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, handleTop + 3, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, handleTop + handleH * 0.38, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, handleTop + handleH * 0.74, 3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  };

  const drawPotato = () => {
    const angle = Math.max(-0.5, Math.min(1.05, potato.vy * 0.085));
    c.save();
    c.translate(potato.x, potato.y);
    c.rotate(angle);

    // Potato body
    c.fillStyle = '#c98e4b';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 2.6;
    c.beginPath();
    c.ellipse(0, 0, 21, 16, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Potato speckles
    c.fillStyle = '#9b642a';
    c.beginPath();
    c.arc(-10, -4, 2, 0, Math.PI * 2);
    c.arc(-6, 7, 1.8, 0, Math.PI * 2);
    c.arc(3, 9, 1.5, 0, Math.PI * 2);
    c.fill();

    // Little flapping wing
    const wingY = Math.sin(frame * 0.35) * 3;
    c.fillStyle = '#e7bb7c';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(-8, 2 + wingY, 7, 4.2, -0.35, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Big expressive eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#1c1c1e';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(6, -5, 5, 0, Math.PI * 2);
    c.arc(13.5, -5.5, 4.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#111';
    c.beginPath();
    c.arc(7.5, -5, 2, 0, Math.PI * 2);
    c.arc(15, -5.5, 1.9, 0, Math.PI * 2);
    c.fill();

    // Worried open mouth
    c.fillStyle = '#5a2412';
    c.beginPath();
    c.ellipse(10, 4.5, 3.6, 2.6, 0, 0, Math.PI * 2);
    c.fill();

    c.restore();
  };

  const loop = () => {
    frame += 1;
    // Kitchen sky background
    const sky = c.createLinearGradient(0, 0, 0, H - GROUND_H);
    sky.addColorStop(0, '#3db8c9');
    sky.addColorStop(1, '#a9edf2');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H - GROUND_H);

    // Subtle drifting clouds
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 150 - frame * 0.35) % (W + 120) + W + 120) % (W + 120) - 60;
      const cy = 70 + i * 55;
      c.beginPath();
      c.arc(cx, cy, 24, 0, Math.PI * 2);
      c.arc(cx + 22, cy - 6, 20, 0, Math.PI * 2);
      c.arc(cx + 42, cy, 18, 0, Math.PI * 2);
      c.fill();
    }

    if (phase === 'playing') {
      potato.vy += 0.34;
      potato.y += potato.vy;
      groundX = (groundX - 2.7) % 36;

      if (frame % 92 === 1) spawnKnifePair();

      for (let i = knives.length - 1; i >= 0; i--) {
        const k = knives[i];
        k.x -= 2.7;

        if (!k.passed && k.x + k.w < potato.x) {
          k.passed = true;
          score += 1;
          scoreEl.textContent = String(score);
          sound.playScore();
        }

        // Collision check (slightly forgiving radius)
        const hitR = 13;
        const inX = potato.x + hitR > k.x + 6 && potato.x - hitR < k.x + k.w - 6;
        if (inX && (potato.y - hitR < k.topH || potato.y + hitR > k.topH + k.gap)) {
          gameOver();
        }

        if (k.x + k.w < -20) knives.splice(i, 1);
      }

      if (potato.y + 14 >= H - GROUND_H || potato.y - 14 <= 0) {
        potato.y = Math.min(H - GROUND_H - 14, Math.max(14, potato.y));
        gameOver();
      }
    } else if (phase === 'ready') {
      potato.y = (H - GROUND_H) * 0.46 + Math.sin(frame * 0.08) * 7;
      groundX = (groundX - 1.4) % 36;
    }

    // Draw knife pairs
    knives.forEach((k) => {
      drawKnife(k.x, 0, k.w, k.topH, true);
      const bottomY = k.topH + k.gap;
      drawKnife(k.x, bottomY, k.w, H - GROUND_H - bottomY, false);
    });

    // Draw wooden cutting-board counter ground
    c.fillStyle = '#c89b62';
    c.fillRect(0, H - GROUND_H, W, GROUND_H);
    c.fillStyle = '#9c6e3b';
    c.fillRect(0, H - GROUND_H, W, 8);
    c.fillStyle = 'rgba(92,56,22,0.22)';
    for (let gx = groundX; gx < W + 36; gx += 36) {
      c.fillRect(gx, H - GROUND_H + 14, 18, 5);
      c.fillRect(gx + 10, H - GROUND_H + 34, 22, 5);
    }

    drawPotato();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    flap();
  };
  const onKeyDown = (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (phase === 'playing') flap();
      else startGame();
    }
  };

  wrap.addEventListener('pointerdown', onPointerDown);
  playBtn.addEventListener('click', startGame);
  window.addEventListener('keydown', onKeyDown);

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  });
}

/* ==================== 15. PATATE BOCAL (TikTok Potato Merge + Voices) ==================== */
const PATATE_TIERS = [
  { name: 'La Patate Pas Douce', r: 15, pts: 2, color: '#e8a245', stroke: '#87490a' },
  { name: 'La Patate Artiner', r: 20, pts: 4, color: '#f3a435', stroke: '#8f4d06' },
  { name: 'La Super Patate', r: 25, pts: 8, color: '#f2b13c', stroke: '#8e4e08' },
  { name: 'La Patate de Monsieur Patate', r: 31, pts: 16, color: '#d48d46', stroke: '#7c4412' },
  { name: 'La Pas Patate', r: 37, pts: 32, color: '#ef3340', stroke: '#8b1019' },
  { name: 'La Patate Dans Ta Gueule', r: 44, pts: 64, color: '#e88b2e', stroke: '#7a250a' },
  { name: 'La Patate qui en réalité était une frite depuis le début', r: 51, pts: 128, color: '#f6c343', stroke: '#9a6006' },
  { name: 'LA GIGA PATATE ENORMISSIIIIIME', r: 60, pts: 256, color: '#ffd24c', stroke: '#b86b00' },
];

function drawBocalPotato(c, tier, r, animT = 0) {
  const def = PATATE_TIERS[tier] || PATATE_TIERS[0];
  c.save();

  // Flowing red superhero cape behind Tier 2 (La Super Patate)
  if (tier === 2) {
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.2);
    c.quadraticCurveTo(-r * 1.25, r * 0.25, -r * 0.92, r * 0.95);
    c.lineTo(r * 0.85, r * 0.95);
    c.quadraticCurveTo(r * 1.15, r * 0.25, r * 0.72, -r * 0.2);
    c.closePath();
    c.fill();
  }

  // Pink side ears behind Tier 3 (La Patate de Monsieur Patate)
  if (tier === 3) {
    c.fillStyle = '#f9a8d4';
    c.strokeStyle = '#be185d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(-r * 0.96, 0, r * 0.22, r * 0.28, -0.2, 0, Math.PI * 2);
    c.ellipse(r * 0.96, 0, r * 0.22, r * 0.28, 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  // Cosmic golden glow for final tier (LA GIGA PATATE ENORMISSIIIIIME)
  if (tier === 7) {
    c.shadowColor = '#ffe066';
    c.shadowBlur = 22;
  }

  // Body shape: Tier 4 ("La Pas Patate") is a shiny round RED TOMATO pretending to be a potato!
  const grad = c.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.15, 0, 0, r * 1.12);
  if (tier === 4) {
    grad.addColorStop(0, '#ff8086');
    grad.addColorStop(0.55, '#ef233c');
    grad.addColorStop(1, '#990f1d');
  } else {
    grad.addColorStop(0, tier === 7 ? '#fff5ad' : '#ffd278');
    grad.addColorStop(0.55, def.color);
    grad.addColorStop(1, def.stroke);
  }

  c.fillStyle = grad;
  c.strokeStyle = def.stroke;
  c.lineWidth = Math.max(1.5, r * 0.065);
  c.beginPath();
  if (tier === 4) {
    c.ellipse(0, r * 0.04, r * 0.98, r * 0.9, 0, 0, Math.PI * 2);
  } else {
    const bumps = 14;
    for (let i = 0; i <= bumps; i++) {
      const a = (i / bumps) * Math.PI * 2;
      const wobble = 1 + 0.065 * Math.sin(a * 3 + tier * 1.7) + 0.045 * Math.cos(a * 2 - tier);
      const px = Math.cos(a) * r * wobble;
      const py = Math.sin(a) * r * (0.94 * wobble);
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
  }
  c.closePath();
  c.fill();
  c.shadowBlur = 0;
  c.stroke();

  // Potato speckles (not on the tomato impostor!)
  if (tier !== 4) {
    c.fillStyle = 'rgba(128, 62, 10, 0.32)';
    [
      [-0.52, 0.28, 0.11],
      [0.54, 0.34, 0.09],
      [-0.44, -0.42, 0.08],
      [0.48, -0.35, 0.09],
    ].forEach(([sx, sy, sr]) => {
      c.beginPath();
      c.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
      c.fill();
    });
  }

  const eyeY = -r * 0.08;
  const eyeDX = r * 0.27;

  if (tier === 0) {
    // 0: La Patate Pas Douce (tiny grumpy frowning potato with furrowed brows!)
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Grumpy V eyebrows
    c.strokeStyle = '#3b1905';
    c.lineWidth = Math.max(1.8, r * 0.11);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.16, eyeY - r * 0.18);
    c.lineTo(-r * 0.04, eyeY - r * 0.04);
    c.moveTo(eyeDX + r * 0.16, eyeY - r * 0.18);
    c.lineTo(r * 0.04, eyeY - r * 0.04);
    c.stroke();
    // Grumpy frown
    c.beginPath();
    c.arc(0, r * 0.42, r * 0.18, 1.15 * Math.PI, 1.85 * Math.PI);
    c.stroke();
  } else if (tier === 1) {
    // 1: La Patate Artiner (goofy tongue + melting butter pat on head!)
    c.fillStyle = '#fff59d';
    c.strokeStyle = '#c9a227';
    c.lineWidth = 1.2;
    c.fillRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);
    c.strokeRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sticking-out red tongue
    c.fillStyle = '#ff3b5c';
    c.beginPath();
    c.ellipse(r * 0.08, r * 0.34, r * 0.16, r * 0.22, 0.18, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5a1a10';
    c.lineWidth = Math.max(1.4, r * 0.07);
    c.beginPath();
    c.moveTo(-r * 0.26, r * 0.2);
    c.quadraticCurveTo(0, r * 0.3, r * 0.26, r * 0.18);
    c.stroke();
  } else if (tier === 2) {
    // 2: La Super Patate (blue superhero domino mask + heroic smile + golden badge!)
    c.fillStyle = '#1d4ed8';
    c.beginPath();
    c.roundRect(-r * 0.72, eyeY - r * 0.2, r * 1.44, r * 0.38, r * 0.16);
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(-eyeDX, eyeY, r * 0.18, r * 0.13, -0.12, 0, Math.PI * 2);
    c.ellipse(eyeDX, eyeY, r * 0.18, r * 0.13, 0.12, 0, Math.PI * 2);
    c.fill();

    // Heroic bright white smile
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(0, r * 0.22, r * 0.26, 0.08 * Math.PI, 0.92 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Mini diamond "P" crest on belly
    c.fillStyle = '#facc15';
    c.strokeStyle = '#dc2626';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(0, r * 0.54);
    c.lineTo(r * 0.2, r * 0.7);
    c.lineTo(0, r * 0.86);
    c.lineTo(-r * 0.2, r * 0.7);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (tier === 3) {
    // 3: La Patate de Monsieur Patate (black bowler hat, big pink nose, huge brown mustache!)
    // Bowler hat
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(0, -r * 0.62, r * 0.52, Math.PI, 0);
    c.fill();
    c.fillRect(-r * 0.76, -r * 0.68, r * 1.52, r * 0.16);
    c.fillStyle = '#ef4444';
    c.fillRect(-r * 0.5, -r * 0.74, r * 1.0, r * 0.08);

    // Classic Mr. Potato eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(-eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.ellipse(eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.fill();

    // Huge brown bushy mustache
    c.fillStyle = '#4a2511';
    c.beginPath();
    c.ellipse(-r * 0.24, r * 0.34, r * 0.3, r * 0.16, -0.25, 0, Math.PI * 2);
    c.ellipse(r * 0.24, r * 0.34, r * 0.3, r * 0.16, 0.25, 0, Math.PI * 2);
    c.fill();

    // Iconic big bulbous pink-red nose on top of mustache
    c.fillStyle = '#fb7185';
    c.strokeStyle = '#9f1239';
    c.lineWidth = 1.5;
    c.beginPath();
    c.ellipse(0, r * 0.16, r * 0.24, r * 0.18, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  } else if (tier === 4) {
    // 4: La Pas Patate (a bright RED TOMATO with green leafy stem & guilty sideways eyes!)
    c.fillStyle = '#22c55e';
    c.strokeStyle = '#14532d';
    c.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      c.save();
      c.translate(0, -r * 0.78);
      c.rotate(i * 0.45);
      c.beginPath();
      c.ellipse(0, -r * 0.14, r * 0.1, r * 0.28, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }
    // Guilty side-eye pupils + nervous sweat drop
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sweat drop
    c.fillStyle = '#38bdf8';
    c.beginPath();
    c.moveTo(r * 0.58, -r * 0.38);
    c.quadraticCurveTo(r * 0.72, -r * 0.1, r * 0.58, -r * 0.08);
    c.quadraticCurveTo(r * 0.44, -r * 0.1, r * 0.58, -r * 0.38);
    c.fill();
    // Awkward straight nervous mouth
    c.strokeStyle = '#450a0a';
    c.lineWidth = Math.max(2, r * 0.065);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * 0.22, r * 0.32);
    c.lineTo(r * 0.22, r * 0.28);
    c.stroke();
  } else if (tier === 5) {
    // 5: La Patate Dans Ta Gueule (red martial headband + furious eyebrows + gritted teeth!)
    c.fillStyle = '#dc2626';
    c.fillRect(-r * 0.88, -r * 0.56, r * 1.76, r * 0.24);
    c.beginPath();
    c.moveTo(r * 0.82, -r * 0.44);
    c.lineTo(r * 1.15, -r * 0.62);
    c.lineTo(r * 1.05, -r * 0.28);
    c.closePath();
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#1c1917';
    c.lineWidth = Math.max(2.6, r * 0.09);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.2, eyeY - r * 0.18);
    c.lineTo(-r * 0.05, eyeY - r * 0.02);
    c.moveTo(eyeDX + r * 0.2, eyeY - r * 0.18);
    c.lineTo(r * 0.05, eyeY - r * 0.02);
    c.stroke();

    c.fillStyle = '#fff';
    c.strokeStyle = '#29150c';
    c.lineWidth = 1.6;
    c.beginPath();
    c.roundRect(-r * 0.3, r * 0.22, r * 0.6, r * 0.22, 4);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-r * 0.1, r * 0.22); c.lineTo(-r * 0.1, r * 0.44);
    c.moveTo(r * 0.1, r * 0.22); c.lineTo(r * 0.1, r * 0.44);
    c.stroke();
  } else if (tier === 6) {
    // 6: La Patate qui en réalité était une frite depuis le début!
    // Golden crispy French fries bursting out of a ripped red fry-carton top!
    const fries = [
      [-0.42, -1.06, -0.18],
      [-0.14, -1.16, -0.05],
      [0.14, -1.14, 0.08],
      [0.42, -1.02, 0.22],
    ];
    fries.forEach(([fx, fy, rot]) => {
      c.save();
      c.translate(fx * r, -r * 0.38);
      c.rotate(rot);
      c.fillStyle = '#fde047';
      c.strokeStyle = '#ca8a04';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(-r * 0.11, fy * r + r * 0.38, r * 0.22, r * 0.66, 3);
      c.fill();
      c.stroke();
      c.restore();
    });

    // Red Mc-style fry carton collar wrapping the upper potato disguise
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.56);
    c.quadraticCurveTo(0, -r * 0.32, r * 0.72, -r * 0.56);
    c.lineTo(r * 0.6, -r * 0.18);
    c.quadraticCurveTo(0, -r * 0.02, -r * 0.6, -r * 0.18);
    c.closePath();
    c.fill();
    c.stroke();

    // Shocked plot-twist O_O eyes + open gasp mouth
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#5a1a10';
    c.beginPath();
    c.ellipse(0, r * 0.44, r * 0.16, r * 0.2, 0, 0, Math.PI * 2);
    c.fill();
  } else {
    // 7: LA GIGA PATATE ENORMISSIIIIIME (giant golden king crown + cool shades + rainbow energy!)
    c.fillStyle = '#ffd700';
    c.strokeStyle = '#a16207';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-r * 0.54, -r * 0.64);
    c.lineTo(-r * 0.64, -r * 1.18);
    c.lineTo(-r * 0.22, -r * 0.88);
    c.lineTo(0, -r * 1.28);
    c.lineTo(r * 0.22, -r * 0.88);
    c.lineTo(r * 0.64, -r * 1.18);
    c.lineTo(r * 0.54, -r * 0.64);
    c.closePath();
    c.fill();
    c.stroke();

    // Cool sunglasses
    c.fillStyle = '#09090b';
    c.fillRect(-r * 0.62, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(r * 0.1, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(-r * 0.12, eyeY - r * 0.08, r * 0.24, r * 0.08);
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-r * 0.52, eyeY + r * 0.07); c.lineTo(-r * 0.32, eyeY - r * 0.08);
    c.moveTo(r * 0.2, eyeY + r * 0.07); c.lineTo(r * 0.4, eyeY - r * 0.08);
    c.stroke();

    // Confident mega grin
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, r * 0.18, r * 0.34, 0.1 * Math.PI, 0.9 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Orbiting twin golden stars
    for (let k = 0; k < 2; k++) {
      const sa = animT * 0.055 + k * Math.PI;
      c.fillStyle = k === 0 ? '#fff59d' : '#00f0ff';
      c.beginPath();
      c.arc(Math.cos(sa) * r * 1.06, Math.sin(sa) * r * 1.06, 4.2, 0, Math.PI * 2);
      c.fill();
    }
  }

  c.restore();
}

function renderPatateBocalApp(container, ctx) {
  const best = ctx.state.patateBocalBest ?? 124;

  container.innerHTML = `
    <div class="pb-wrap" id="pb-wrap">
      <div class="pb-topbar">
        <span class="pb-pill" id="pb-best-pill">Record : ${best}</span>
        <button class="pb-reset-btn" id="pb-reset-btn" title="Recommencer">↺</button>
      </div>
      <div class="pb-announce" id="pb-announce"></div>
      <div class="pb-canvas-wrap" id="pb-canvas-wrap">
        <canvas class="pb-canvas" id="pb-canvas"></canvas>
      </div>
      <div class="pb-bottom">
        <div class="pb-score-line">SCORE: <span id="pb-score">0</span></div>
        <div class="pb-evo-bar" id="pb-evo-bar"></div>
      </div>
      <div class="pb-gameover hidden" id="pb-gameover">
        <div class="pb-gameover-card">
          <h2>Bocal débordé ! 🥔</h2>
          <p id="pb-go-text">Score final : 0</p>
          <button class="fp-play-btn" id="pb-retry-btn">Rejouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#pb-wrap');
  const canvasWrap = container.querySelector('#pb-canvas-wrap');
  const canvas = container.querySelector('#pb-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#pb-score');
  const bestPill = container.querySelector('#pb-best-pill');
  const announceEl = container.querySelector('#pb-announce');
  const evoBar = container.querySelector('#pb-evo-bar');
  const goOverlay = container.querySelector('#pb-gameover');
  const goText = container.querySelector('#pb-go-text');
  const retryBtn = container.querySelector('#pb-retry-btn');
  const resetBtn = container.querySelector('#pb-reset-btn');

  let W = 360;
  let H = 560;
  let cx = 180;
  let cy = 360;
  let jarR = 148;
  let neckHalfW = 54;
  let neckBottomY = 222;
  let neckTopY = 24;
  let dangerY = 120;

  const resize = () => {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(380, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    cx = W / 2;
    jarR = Math.min(W * 0.43, H * 0.34);
    cy = H - jarR - 14;
    neckHalfW = jarR * 0.37;
    neckBottomY = cy - Math.sqrt(Math.max(1, jarR * jarR - neckHalfW * neckHalfW));
    neckTopY = 8;
    dangerY = neckBottomY - 34;
  };
  resize();

  let bodies = [];
  let particles = [];
  let rings = [];
  let unlocked = new Set([0]);
  let score = 0;
  let aimX = cx;
  let nextTier = 0;
  let dropCooldown = 0;
  let frame = 0;
  let shakeMag = 0;
  let dangerFrames = 0;
  let isOver = false;
  let announceTimer = null;
  let firstDropDone = false;
  let rafId = null;

  const showAnnouncement = (text, isNew = false) => {
    clearTimeout(announceTimer);
    announceEl.textContent = isNew ? `NOUVEAU : ${text}` : text;
    announceEl.classList.remove('show');
    void announceEl.offsetWidth;
    announceEl.classList.add('show');
    announceTimer = setTimeout(() => {
      announceEl.classList.remove('show');
    }, 2200);
  };

  const renderEvoBar = () => {
    evoBar.innerHTML = '';
    PATATE_TIERS.forEach((t, idx) => {
      const slot = document.createElement('div');
      slot.className = `pb-evo-slot ${unlocked.has(idx) ? 'unlocked' : ''}`;
      slot.title = unlocked.has(idx) ? `${t.name} (cliquer pour écouter la voix)` : 'Patate mystère';
      if (unlocked.has(idx)) {
        slot.style.cursor = 'pointer';
        const mini = document.createElement('canvas');
        mini.width = 60;
        mini.height = 60;
        const mc = mini.getContext('2d');
        mc.translate(30, 32);
        drawBocalPotato(mc, idx, 21, 0);
        slot.appendChild(mini);
        slot.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.playPatateVoice(idx, true);
          showAnnouncement(t.name, false);
        });
      } else {
        slot.textContent = '?';
      }
      evoBar.appendChild(slot);
    });
  };

  const resetGame = () => {
    bodies = [];
    particles = [];
    rings = [];
    unlocked = new Set([0]);
    score = 0;
    nextTier = 0;
    aimX = cx;
    dropCooldown = 0;
    dangerFrames = 0;
    shakeMag = 0;
    isOver = false;
    firstDropDone = false;
    scoreEl.textContent = '0';
    goOverlay.classList.add('hidden');
    announceEl.classList.remove('show');
    renderEvoBar();
  };
  resetGame();

  const pickNextTier = () => {
    const maxDrop = unlocked.size >= 4 ? 3 : unlocked.size >= 2 ? 2 : 1;
    const r = Math.random();
    if (maxDrop === 1) return r < 0.72 ? 0 : 1;
    if (maxDrop === 2) return r < 0.5 ? 0 : r < 0.85 ? 1 : 2;
    return r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.92 ? 2 : 3;
  };

  const spawnBurst = (x, y, color, count = 16) => {
    rings.push({ x, y, r: 8, maxR: 58, alpha: 0.9, color });
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.8 + Math.random() * 3.8;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.2,
        r: 2.5 + Math.random() * 3.5,
        life: 1,
        color: ['#00f0ff', '#39ff14', '#ffe600', '#ff2a85', color][i % 5],
      });
    }
  };

  const clampAimX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const localX = clientX - rect.left;
    const pr = PATATE_TIERS[nextTier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    aimX = Math.max(minX, Math.min(maxX, localX));
  };

  const dropPotato = () => {
    if (isOver || dropCooldown > 0) return;
    sound.ensureContext();
    const tier = nextTier;
    const pr = PATATE_TIERS[tier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    const spawnX = Math.max(minX, Math.min(maxX, aimX)) + (Math.random() - 0.5) * 1.5;

    bodies.push({
      id: Date.now() + Math.random(),
      tier,
      r: pr,
      x: spawnX,
      y: Math.max(neckTopY + pr + 10, neckBottomY - 62),
      vx: (Math.random() - 0.5) * 0.4,
      vy: 1.2,
      angle: (Math.random() - 0.5) * 0.3,
      omega: (Math.random() - 0.5) * 0.04,
      age: 0,
      scale: 1,
    });

    sound.playPatateDrop();
    if (!firstDropDone) {
      firstDropDone = true;
      sound.playPatateVoice(0);
      showAnnouncement(PATATE_TIERS[0].name, true);
    }

    dropCooldown = 24;
    nextTier = pickNextTier();
  };

  const stepPhysics = () => {
    const substeps = 5;
    const gravity = 0.42 / substeps;
    const lipLeftX = cx - neckHalfW;
    const lipRightX = cx + neckHalfW;
    const lipY = neckBottomY;

    for (let s = 0; s < substeps; s++) {
      // Integrate motion
      for (const b of bodies) {
        b.vy += gravity;
        b.x += b.vx / substeps;
        b.y += b.vy / substeps;
        b.angle += b.omega / substeps;
        b.vx *= 0.999;
        b.vy *= 0.999;
        b.omega *= 0.992;
      }

      // Jar & Neck boundary collisions
      for (const b of bodies) {
        if (b.y < lipY) {
          // Inside neck: clamp to white vertical walls
          if (b.x - b.r < lipLeftX) {
            b.x = lipLeftX + b.r;
            if (b.vx < 0) b.vx = -b.vx * 0.35;
          }
          if (b.x + b.r > lipRightX) {
            b.x = lipRightX - b.r;
            if (b.vx > 0) b.vx = -b.vx * 0.35;
          }
        } else {
          // Inside round rainbow jar
          const dx = b.x - cx;
          const dy = b.y - cy;
          const dist = Math.hypot(dx, dy);
          const maxDist = jarR - b.r - 2;
          if (dist > maxDist && dist > 0.001) {
            // Allow entering smoothly through the top neck opening
            const inOpening = b.y < cy && Math.abs(dx) < neckHalfW - b.r * 0.35;
            if (!inOpening) {
              const nx = dx / dist;
              const ny = dy / dist;
              b.x = cx + nx * maxDist;
              b.y = cy + ny * maxDist;
              const vn = b.vx * nx + b.vy * ny;
              if (vn > 0) {
                if (vn > 2.2) sound.playPatateBounce(vn);
                b.vx -= 1.32 * vn * nx;
                b.vy -= 1.32 * vn * ny;
                // Subtle rolling spin
                b.omega += (b.vx * ny - b.vy * nx) * 0.004;
              }
            }
          }
        }

        // Smooth collision with the 2 lip corners where neck meets circle
        [lipLeftX, lipRightX].forEach((lx) => {
          const dx = b.x - lx;
          const dy = b.y - lipY;
          const dist = Math.hypot(dx, dy);
          if (dist < b.r + 2 && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;
            b.x = lx + nx * (b.r + 2);
            b.y = lipY + ny * (b.r + 2);
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= 1.25 * vn * nx;
              b.vy -= 1.25 * vn * ny;
            }
          }
        });
      }

      // Circle-circle collisions & merges
      const toRemove = new Set();
      const toAdd = [];

      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        if (toRemove.has(a.id)) continue;
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          if (toRemove.has(b.id)) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minDist = a.r + b.r;

          if (dist < minDist) {
            // Merge if same tier and below max tier!
            if (a.tier === b.tier && a.tier < PATATE_TIERS.length - 1) {
              toRemove.add(a.id);
              toRemove.add(b.id);
              const newTier = a.tier + 1;
              const def = PATATE_TIERS[newTier];
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              toAdd.push({
                id: Date.now() + Math.random(),
                tier: newTier,
                r: def.r,
                x: mx,
                y: my,
                vx: (a.vx + b.vx) * 0.35,
                vy: Math.min((a.vy + b.vy) * 0.35, -1.8),
                angle: 0,
                omega: (Math.random() - 0.5) * 0.06,
                age: 0,
                scale: 0.45,
              });

              score += def.pts;
              scoreEl.textContent = String(score);
              if (score > (ctx.state.patateBocalBest ?? 124)) {
                ctx.state.patateBocalBest = score;
                bestPill.textContent = `Record : ${score}`;
              }

              const isNew = !unlocked.has(newTier);
              if (isNew) {
                unlocked.add(newTier);
                renderEvoBar();
              }

              shakeMag = Math.min(10, 3 + newTier * 1.1);
              spawnBurst(mx, my, def.color, 12 + newTier * 3);
              sound.playPatateMerge(newTier);
              const voicePlayed = sound.playPatateVoice(newTier, false);
              if (voicePlayed || isNew) {
                showAnnouncement(def.name, isNew);
              }
              break;
            }

            // Solid elastic collision
            const safeDist = dist || 0.01;
            const nx = dx / safeDist;
            const ny = dy / safeDist;
            const overlap = minDist - safeDist;
            const totalMass = a.r * a.r + b.r * b.r;
            const ratioA = (b.r * b.r) / totalMass;
            const ratioB = (a.r * a.r) / totalMass;

            a.x -= nx * overlap * ratioA;
            a.y -= ny * overlap * ratioA;
            b.x += nx * overlap * ratioB;
            b.y += ny * overlap * ratioB;

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              if (-vn > 2.4) sound.playPatateBounce(-vn);
              const restitution = 0.24;
              const imp = -(1 + restitution) * vn;
              a.vx -= imp * ratioA * nx;
              a.vy -= imp * ratioA * ny;
              b.vx += imp * ratioB * nx;
              b.vy += imp * ratioB * ny;
              // Friction damping
              a.vx *= 0.985;
              b.vx *= 0.985;
              a.omega += (rvx * ny - rvy * nx) * 0.002;
              b.omega -= (rvx * ny - rvy * nx) * 0.002;
            }
          }
        }
      }

      if (toRemove.size > 0) {
        bodies = bodies.filter((b) => !toRemove.has(b.id));
        bodies.push(...toAdd);
      }
    }

    // Age & pop-in scale animation + overflow check
    let anyDanger = false;
    for (const b of bodies) {
      b.age += 1;
      if (b.scale < 1) b.scale = Math.min(1, b.scale + 0.12);
      if (b.age > 55 && b.y - b.r < dangerY) {
        anyDanger = true;
      }
    }

    if (anyDanger) {
      dangerFrames += 1;
      if (dangerFrames > 140) {
        isOver = true;
        sound.playPatateGameOver();
        const maxTier = Math.max(...Array.from(unlocked));
        goText.textContent = `Score : ${score} • Meilleure patate : ${PATATE_TIERS[maxTier].name}`;
        goOverlay.classList.remove('hidden');
      }
    } else {
      dangerFrames = Math.max(0, dangerFrames - 3);
    }
  };

  const drawNeonFlask = () => {
    const openAngle = Math.asin(Math.min(0.95, neckHalfW / jarR));
    const startA = -Math.PI / 2 + openAngle;
    const endA = Math.PI * 1.5 - openAngle;

    // Draw rainbow neon circular body in smooth colored segments
    const segs = 72;
    c.save();
    c.lineWidth = 5;
    c.lineCap = 'round';
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1.15) / segs;
      const a0 = startA + (endA - startA) * t0;
      const a1 = startA + (endA - startA) * Math.min(1, t1);
      // Purple right -> magenta -> yellow bottom -> lime green left -> cyan top-left (like screenshot!)
      const hue = (275 - t0 * 260 + 360) % 360;
      const col = `hsl(${hue}, 100%, 56%)`;
      c.strokeStyle = col;
      c.shadowColor = col;
      c.shadowBlur = 12;
      c.beginPath();
      c.arc(cx, cy, jarR, a0, a1);
      c.stroke();
    }

    // Crisp glowing white vertical neck lines
    c.strokeStyle = '#ffffff';
    c.shadowColor = 'rgba(255, 255, 255, 0.75)';
    c.shadowBlur = 10;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx - neckHalfW, neckTopY);
    c.lineTo(cx - neckHalfW, neckBottomY + 2);
    c.moveTo(cx + neckHalfW, neckTopY);
    c.lineTo(cx + neckHalfW, neckBottomY + 2);
    c.stroke();
    c.restore();

    // Pulsing red overflow warning line when potatoes get close
    if (dangerFrames > 15) {
      c.save();
      c.strokeStyle = `rgba(255, 59, 48, ${0.35 + 0.45 * Math.sin(frame * 0.25)})`;
      c.setLineDash([6, 6]);
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(cx - neckHalfW + 4, dangerY);
      c.lineTo(cx + neckHalfW - 4, dangerY);
      c.stroke();
      c.restore();
    }
  };

  const loop = () => {
    frame += 1;
    if (dropCooldown > 0) dropCooldown -= 1;
    if (!isOver) stepPhysics();

    c.fillStyle = '#000000';
    c.fillRect(0, 0, W, H);

    c.save();
    if (shakeMag > 0.2) {
      c.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
      shakeMag *= 0.84;
    }

    // Drop preview potato & vertical guide inside neck
    if (!isOver && dropCooldown <= 4) {
      const pr = PATATE_TIERS[nextTier].r;
      const clampedX = Math.max(cx - neckHalfW + pr + 4, Math.min(cx + neckHalfW - pr - 4, aimX));
      const previewY = Math.max(neckTopY + pr + 10, neckBottomY - 62);
      c.save();
      c.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      c.setLineDash([4, 6]);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(clampedX, previewY + pr);
      c.lineTo(clampedX, cy + jarR - 10);
      c.stroke();
      c.restore();

      c.save();
      c.translate(clampedX, previewY);
      drawBocalPotato(c, nextTier, pr, frame);
      c.restore();
    }

    // Draw physics potatoes
    for (const b of bodies) {
      c.save();
      c.translate(b.x, b.y);
      c.rotate(b.angle);
      c.scale(b.scale, b.scale);
      drawBocalPotato(c, b.tier, b.r, frame);
      c.restore();
    }

    // Draw neon jar walls on top for crisp glass rim
    drawNeonFlask();

    // Draw shockwave rings & particles
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      rg.r += 3.2;
      rg.alpha *= 0.88;
      if (rg.alpha < 0.04) {
        rings.splice(i, 1);
        continue;
      }
      c.save();
      c.strokeStyle = rg.color;
      c.globalAlpha = rg.alpha;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1;
      p.life -= 0.032;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = p.life;
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.restore();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  let pointerActive = false;
  canvasWrap.addEventListener('pointerdown', (e) => {
    pointerActive = true;
    clampAimX(e.clientX);
  });
  canvasWrap.addEventListener('pointermove', (e) => {
    if (pointerActive || e.pointerType === 'mouse') {
      clampAimX(e.clientX);
    }
  });
  canvasWrap.addEventListener('pointerup', (e) => {
    if (!pointerActive) return;
    pointerActive = false;
    clampAimX(e.clientX);
    dropPotato();
  });

  resetBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });
  retryBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(announceTimer);
    sound.stopPatateVoice();
  });
}

/* ==================== 16. SETTINGS ==================== */
function renderSettingsApp(container, ctx) {
  const bat = batteryMonitor.getSnapshot();
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Réglages</span>
      <span style="width:40px"></span>
    </div>
    <h1 class="ios-large-title">Réglages</h1>
    <div class="app-scroll">
      <div class="settings-group">
        <div class="settings-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="msg-avatar" style="background:linear-gradient(135deg,#0a84ff,#5e5ce6);">LM</div>
            <div>
              <div style="font-size:16px;font-weight:600;">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)}</div>
              <div style="font-size:12px;color:var(--ios-text-sec);">${esc(OWNER_PROFILE.email)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row"><span>📶 Wi-Fi</span><span class="settings-val">LeHangar_Guest (Hors portée)</span></div>
        <div class="settings-row"><span>📡 Réseau cellulaire</span><span class="settings-val">5G</span></div>
        <div class="settings-row">
          <span>🔋 Batterie</span>
          <span class="settings-val" style="color:${bat.charging ? '#30d158' : 'inherit'};">
            ${bat.percent}% ${bat.charging ? '⚡ En charge' : ''} (${bat.isReal ? 'réelle' : 'simulée'})
          </span>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span>🔊 Sons & bruitages</span>
          <button class="ios-switch ${sound.enabled ? 'on' : ''}" id="set-sound-switch"></button>
        </div>
        <div class="settings-row">
          <span>🔒 Verrouiller le téléphone</span>
          <button class="ios-back-btn" id="set-lock-btn" style="font-size:14px;">Verrouiller</button>
        </div>
        <div class="settings-row">
          <span>↺ Recommencer la démo</span>
          <button class="ios-back-btn" id="set-reset-btn" style="font-size:14px;color:#ff453a;">Réinitialiser</button>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#set-sound-switch')?.addEventListener('click', () => {
    ctx.toggleSound();
    renderSettingsApp(container, ctx);
  });
  container.querySelector('#set-lock-btn')?.addEventListener('click', () => ctx.lockPhone());
  container.querySelector('#set-reset-btn')?.addEventListener('click', () => ctx.resetGame());
}


/* ===== main.js ===== */
// Main iOS OS Kernel, Lock Screen, Emergency Calls, Narrative Events & App Orchestrator





function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function createInitialState() {
  return {
    unlocked: false,
    passcodeOpen: false,
    emergencyOpen: false,
    activeApp: null,
    photosUnlocked: false,
    photosAlbum: 'Toutes',
    activePhotoId: null,
    photoSlideDir: null,
    photoInfoOpen: false,
    activeNoteId: null,
    activeConversationId: null,
    typingConvId: null,
    waitingConvId: null,
    flappyBest: 14,
    patateBocalBest: 124,
    phoneTab: 'recents',
    dialNumber: '',
    safariTabId: 'tab-ticket',
    mapPlaceId: 'place-parking',
    calDay: 23,
    musicIndex: 0,
    musicPlaying: false,
    torchOn: false,
    alarms: [
      { time: '07:15', label: 'Fac / Stage photo', on: true },
      { time: '09:30', label: 'Week-end', on: false },
      { time: '20:00', label: 'Départ concert avec Léo', on: true },
    ],
    conversations: clone(INITIAL_CONVERSATIONS),
    callRecents: clone(INITIAL_CALL_RECENTS),
    openedVoicemails: new Set(),
    clues: new Set(),
    choicesMade: [],
    climaxTriggered: false,
    endingShown: false,
  };
}

let state = createInitialState();
let phonePasscodeInput = '';
let activeCallContact = null;
let callTimeout = null;
let bannerTimer = null;
let islandTimer = null;
let activeAppCleanup = null;

function runAppCleanup() {
  if (typeof activeAppCleanup === 'function') {
    try { activeAppCleanup(); } catch (_) {}
    activeAppCleanup = null;
  }
}

// DOM Refs
const $ = (id) => document.getElementById(id);

const els = {
  sbTime: $('sb-time'),
  statusBar: $('status-bar'),
  dynamicIsland: $('dynamic-island'),
  diContent: $('di-content'),
  sbBattery: $('sb-battery'),
  sbBatFill: $('sb-bat-fill'),
  sbBatPct: $('sb-bat-pct'),
  sbBatBolt: $('sb-bat-bolt'),
  introOverlay: $('intro-overlay'),
  introStartBtn: $('intro-start-btn'),
  lockScreen: $('lock-screen'),
  lockDate: $('lock-date'),
  lockClock: $('lock-clock'),
  lockFaceIdStatus: $('lock-faceid-status'),
  lockPadlock: $('lock-padlock'),
  lockFaceIdMsg: $('lock-faceid-msg'),
  lockSwipeZone: $('lock-swipe-zone'),
  lockEmergencyBtn: $('lock-emergency-btn'),
  lockTorchBtn: $('lock-torch-btn'),
  lockCamBtn: $('lock-cam-btn'),
  torchOverlay: $('torch-overlay'),
  passcodeSheet: $('passcode-sheet'),
  pcTitle: $('pc-title'),
  pcDots: $('pc-dots'),
  pcKeypad: $('pc-keypad'),
  pcEmergencyBtn: $('pc-emergency-btn'),
  pcCancelBtn: $('pc-cancel-btn'),
  emergencySheet: $('emergency-sheet'),
  emCloseBtn: $('em-close-btn'),
  emContactsList: $('em-contacts-list'),
  homeScreen: $('home-screen'),
  appGrid: $('app-grid'),
  homeDock: $('home-dock'),
  appViewport: $('app-viewport'),
  appContainer: $('app-container'),
  appHomeBtn: $('app-home-btn'),
  callScreen: $('call-screen'),
  callAvatar: $('call-avatar'),
  callName: $('call-name'),
  callStatus: $('call-status'),
  callVoicemailBox: $('call-voicemail-box'),
  callVoicemailText: $('call-voicemail-text'),
  callHangupBtn: $('call-hangup-btn'),
  callRetryBtn: $('call-retry-btn'),
  callMuteBtn: $('call-mute-btn'),
  callSpeakerBtn: $('call-speaker-btn'),
  iosBanner: $('ios-banner'),
  bannerIcon: $('banner-icon'),
  bannerApp: $('banner-app'),
  bannerTitle: $('banner-title'),
  bannerText: $('banner-text'),
  endingOverlay: $('ending-overlay'),
  endingSummary: $('ending-summary'),
  endingStats: $('ending-stats'),
  endingContinueBtn: $('ending-continue-btn'),
  endingResetBtn: $('ending-reset-btn'),
  hwPowerBtn: $('hw-power-btn'),
  cpSoundBtn: $('cp-sound-btn'),
  cpClueCount: $('cp-clue-count'),
  cpCluesList: $('cp-clues-list'),
  cpChoicesList: $('cp-choices-list'),
  cpLockBtn: $('cp-lock-btn'),
  cpResetBtn: $('cp-reset-btn'),
  cpBatteryInfo: $('cp-battery-info'),
};

/* ==================== CLOCK & REAL BATTERY ==================== */
function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hh}:${mm}`;
  els.sbTime.textContent = timeStr;
  els.lockClock.textContent = timeStr;

  try {
    const dateStr = now.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    els.lockDate.textContent = dateStr;
  } catch (_) {
    els.lockDate.textContent = 'samedi 23 mai';
  }
}

function initBattery() {
  batteryMonitor.subscribe((snap) => {
    const pct = snap.percent;
    els.sbBatFill.style.width = `${Math.max(8, pct)}%`;
    els.sbBatPct.textContent = String(pct);
    els.sbBattery.classList.toggle('charging', snap.charging);
    els.sbBattery.classList.toggle('low', !snap.charging && pct <= 20);
    els.sbBatBolt.classList.toggle('hidden', !snap.charging);
    if (els.cpBatteryInfo) {
      els.cpBatteryInfo.textContent = `${pct}% ${snap.charging ? '(en charge ⚡)' : ''} — ${
        snap.isReal ? 'Synchronisée avec votre appareil' : 'Niveau par défaut (API Batterie restreinte par ce navigateur)'
      }`;
    }
  });
  batteryMonitor.init();
}

/* ==================== DYNAMIC ISLAND & BANNER ==================== */
function flashDynamicIsland(html, opts = {}) {
  clearTimeout(islandTimer);
  els.diContent.innerHTML = html;
  els.dynamicIsland.classList.add('expanded');
  els.dynamicIsland.classList.toggle('error', !!opts.error);

  islandTimer = setTimeout(() => {
    els.dynamicIsland.classList.remove('expanded', 'error');
    els.diContent.innerHTML = '';
  }, opts.duration || 2000);
}

let pendingBannerAction = null;
function showBanner({ icon = '💬', app = 'Messages', title, text, onClick }) {
  clearTimeout(bannerTimer);
  sound.playNotification();
  els.bannerIcon.textContent = icon;
  els.bannerApp.textContent = app;
  els.bannerTitle.textContent = title;
  els.bannerText.textContent = text;
  pendingBannerAction = onClick || null;
  els.iosBanner.classList.remove('hidden');

  bannerTimer = setTimeout(() => {
    els.iosBanner.classList.add('hidden');
  }, 5500);
}

els.iosBanner.addEventListener('click', () => {
  els.iosBanner.classList.add('hidden');
  clearTimeout(bannerTimer);
  if (pendingBannerAction) pendingBannerAction();
});

/* ==================== VISAGE ID & LOCK SCREEN ==================== */
function triggerFaceIdAttempt() {
  if (state.unlocked) return;
  els.lockFaceIdStatus.classList.remove('failed');
  els.lockPadlock.textContent = '🔒';
  els.lockFaceIdMsg.textContent = 'Visage ID…';
  flashDynamicIsland('<span>👤</span><span>Scan Visage ID…</span>', { duration: 1100 });

  setTimeout(() => {
    if (state.unlocked) return;
    sound.playError();
    els.lockFaceIdStatus.classList.add('failed');
    els.lockFaceIdMsg.textContent = 'Visage ID incorrect';
    flashDynamicIsland('<span style="color:#ff453a">✕</span><span style="color:#ff7b74">Visage ID non reconnu</span>', {
      error: true,
      duration: 2100,
    });
  }, 950);
}

function openPasscodeSheet() {
  if (state.unlocked) return;
  sound.playTap();
  state.passcodeOpen = true;
  phonePasscodeInput = '';
  updatePhonePasscodeDots();
  els.pcTitle.textContent = 'Saisir le code';
  els.pcTitle.style.color = '#fff';
  els.passcodeSheet.classList.remove('hidden');
  updateCancelButtonLabel();
}

function closePasscodeSheet() {
  sound.playTap(0.85);
  state.passcodeOpen = false;
  phonePasscodeInput = '';
  els.passcodeSheet.classList.add('hidden');
}

function updatePhonePasscodeDots() {
  const dots = els.pcDots.querySelectorAll('.pc-dot');
  dots.forEach((d, idx) => d.classList.toggle('filled', idx < phonePasscodeInput.length));
}

function updateCancelButtonLabel() {
  els.pcCancelBtn.textContent = phonePasscodeInput.length > 0 ? 'Effacer' : 'Annuler';
}

function handlePhonePasscodeDigit(digit) {
  if (phonePasscodeInput.length >= 4) return;
  sound.playTap(1.08);
  phonePasscodeInput += digit;
  updatePhonePasscodeDots();
  updateCancelButtonLabel();

  if (phonePasscodeInput.length === 4) {
    if (phonePasscodeInput === PASSCODE_PHONE) {
      unlockPhone();
    } else {
      sound.playError();
      els.pcDots.classList.remove('shake');
      void els.pcDots.offsetWidth;
      els.pcDots.classList.add('shake');
      els.pcTitle.textContent = 'Code incorrect';
      els.pcTitle.style.color = '#ff7b74';
      setTimeout(() => {
        phonePasscodeInput = '';
        updatePhonePasscodeDots();
        updateCancelButtonLabel();
      }, 420);
    }
  }
}

function unlockPhone() {
  sound.playUnlock();
  state.unlocked = true;
  state.passcodeOpen = false;
  state.emergencyOpen = false;
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.add('hidden');
  els.homeScreen.classList.remove('hidden');
  flashDynamicIsland('<span style="color:#30d158">🔓</span><span>Déverrouillé</span>', { duration: 1500 });
  renderHomeGrid();
  updateCompanionPanel();

  // Subtle first live notification shortly after unlocking!
  if (!state.clues.has('unlock-ping')) {
    state.clues.add('unlock-ping');
    setTimeout(() => {
      if (!state.unlocked) return;
      showBanner({
        icon: '💬',
        app: 'Messages',
        title: 'Léo',
        text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…",
        onClick: () => {
          state.activeConversationId = 'leo';
          openApp('messages');
        },
      });
    }, 2400);
  }
}

function lockPhone() {
  sound.playLock();
  sound.stopMemoAudio();
  runAppCleanup();
  state.unlocked = false;
  state.activeApp = null;
  state.passcodeOpen = false;
  state.emergencyOpen = false;
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  setTimeout(triggerFaceIdAttempt, 350);
}

/* ==================== SWIPE UP GESTURE ON LOCK SCREEN ==================== */
function initSwipeToUnlock() {
  let startY = null;
  let dragging = false;

  els.lockScreen.addEventListener('pointerdown', (e) => {
    if (state.passcodeOpen || state.emergencyOpen || state.unlocked) return;
    if (e.target.closest('button')) return;
    startY = e.clientY;
    dragging = true;
  });

  els.lockScreen.addEventListener('pointermove', (e) => {
    if (!dragging || startY === null) return;
    const dy = startY - e.clientY;
    if (dy > 48) {
      dragging = false;
      startY = null;
      openPasscodeSheet();
    }
  });

  els.lockScreen.addEventListener('pointerup', () => {
    dragging = false;
    startY = null;
  });

  els.lockSwipeZone.addEventListener('click', openPasscodeSheet);
  els.lockScreen.querySelectorAll('[data-open-passcode]').forEach((el) => {
    el.addEventListener('click', openPasscodeSheet);
  });
}

/* ==================== EMERGENCY CONTACTS & CALL SYSTEM ==================== */
function renderEmergencyContacts() {
  els.emContactsList.innerHTML = EMERGENCY_CONTACTS.map(
    (c) => `
      <button class="em-contact-card" data-em-id="${c.id}">
        <div class="em-avatar" style="background:${c.avatarColor}">${c.avatarText}</div>
        <div class="em-info">
          <div class="em-name">${c.name}</div>
          <div class="em-rel">${c.relation} • Contact d’urgence</div>
          <div class="em-phone">${c.phone}</div>
        </div>
        <div class="em-call-pill">📞</div>
      </button>
    `
  ).join('');

  els.emContactsList.querySelectorAll('[data-em-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = EMERGENCY_CONTACTS.find((c) => c.id === btn.dataset.emId);
      if (contact) startCall(contact);
    });
  });
}

function openEmergencySheet() {
  sound.playTap();
  state.emergencyOpen = true;
  renderEmergencyContacts();
  els.emergencySheet.classList.remove('hidden');
}

function closeEmergencySheet() {
  sound.playTap(0.85);
  state.emergencyOpen = false;
  els.emergencySheet.classList.add('hidden');
}

function startCall(contact) {
  clearTimeout(callTimeout);
  sound.stopRingback();
  sound.stopMusic();
  state.musicPlaying = false;
  activeCallContact = contact;

  els.callAvatar.style.background = contact.avatarColor || '#3a3a3c';
  els.callAvatar.textContent = contact.avatarText || '👤';
  els.callName.textContent = contact.name;
  els.callStatus.textContent = 'appel en cours…';
  els.callVoicemailBox.classList.add('hidden');
  els.callRetryBtn.classList.add('hidden');
  els.callScreen.classList.remove('hidden');

  flashDynamicIsland(`<span style="color:#30d158">📞</span><span>${contact.name}</span>`, { duration: 2200 });

  // Log call in recents if unlocked later
  const now = new Date();
  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  state.callRecents.unshift({
    id: `call-${Date.now()}`,
    contactId: contact.id,
    name: contact.name,
    sub: 'Appel sortant • Aucune réponse',
    time: t,
    type: 'outgoing',
    count: 1,
  });

  if (contact.answerBehavior === 'busy-eerie') {
    sound.startRingback((ringNum) => {
      els.callStatus.textContent = `sonnerie… (${ringNum})`;
    });
    callTimeout = setTimeout(() => {
      sound.stopRingback();
      sound.playError();
      els.callStatus.textContent = 'Appel rejeté';
      els.callVoicemailText.textContent = contact.voicemailTranscript;
      els.callVoicemailBox.classList.remove('hidden');
      els.callRetryBtn.classList.remove('hidden');
    }, 4200);
    return;
  }

  // Realistic ringing: Maman ❤️ rings 3 times and NEVER answers!
  sound.startRingback((ringNum) => {
    els.callStatus.textContent = ringNum === 1 ? 'appel en cours…' : 'sonnerie…';
  });

  callTimeout = setTimeout(() => {
    sound.stopRingback();
    sound.playVoicemailBeep();
    els.callStatus.textContent = 'Aucune réponse — Messagerie';
    if (contact.voicemailTranscript) {
      els.callVoicemailText.textContent = contact.voicemailTranscript;
      els.callVoicemailBox.classList.remove('hidden');
    }
    els.callRetryBtn.classList.remove('hidden');
  }, 9400);
}

function endCall() {
  clearTimeout(callTimeout);
  sound.stopRingback();
  sound.playTap(0.75);
  els.callScreen.classList.add('hidden');
  activeCallContact = null;
}

/* ==================== HOME SCREEN & APPS ==================== */
function getUnreadMessagesCount() {
  return state.conversations.reduce((acc, c) => acc + (c.unread || 0), 0);
}

function buildAppTile(app) {
  let badgeHtml = '';
  if (app.id === 'messages') {
    const count = getUnreadMessagesCount();
    if (count > 0) badgeHtml = `<span class="app-badge">${count}</span>`;
  } else if (app.id === 'phone') {
    badgeHtml = `<span class="app-badge">5</span>`;
  }
  const lockDot =
    app.lockedBadge && !state.photosUnlocked
      ? `<span class="app-lock-dot" title="Protégée par un code">🔒</span>`
      : '';

  return `
    <button class="app-icon-tile" data-open-app="${app.id}">
      <div class="app-squircle" style="background:${app.bg}">
        ${app.svg}
        ${badgeHtml}
        ${lockDot}
      </div>
      <span class="app-label">${app.name}</span>
    </button>
  `;
}

function renderHomeGrid() {
  els.appGrid.innerHTML = HOME_APPS.map(buildAppTile).join('');
  els.homeDock.innerHTML = DOCK_APPS.map(buildAppTile).join('');
  document.querySelectorAll('[data-open-app]').forEach((btn) => {
    btn.addEventListener('click', () => openApp(btn.dataset.openApp));
  });
}

function openApp(appId) {
  sound.playTap(1.05);
  runAppCleanup();
  state.activeApp = appId;
  els.appViewport.classList.remove('hidden');
  renderApp(appId, els.appContainer, appContext);
}

function closeActiveApp() {
  sound.playTap(0.9);
  sound.stopMemoAudio();
  runAppCleanup();
  state.activeApp = null;
  els.appViewport.classList.add('hidden');
  renderHomeGrid();
}

/* ==================== NARRATIVE ENGINE & BRANCHING CHOICES ==================== */
function discoverClue(clueId) {
  if (!clueId || state.clues.has(clueId)) return;
  state.clues.add(clueId);
  updateCompanionPanel();
  checkClimaxTrigger();
}

function checkClimaxTrigger() {
  if (state.climaxTriggered) return;
  // Trigger dramatic twist once the player discovers major dark clues (Voice Memo OR both eerie Photos OR Urgent Note + 1 eerie clue)
  const majorClues = [
    'clue-voice-memo',
    'clue-photo-parking',
    'clue-photo-corridor',
    'clue-urgent-note',
  ];
  const foundMajor = majorClues.filter((id) => state.clues.has(id)).length;
  if (foundMajor >= 2 || state.clues.has('clue-voice-memo')) {
    state.climaxTriggered = true;
    setTimeout(() => {
      if (!state.unlocked) return;
      const kConv = state.conversations.find((c) => c.id === 'k');
      if (!kConv) return;
      const now = new Date();
      const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      kConv.messages.push(
        { id: `k-live-1`, from: 'them', text: "Tu n'es pas Lucas.", time: t },
        { id: `k-live-2`, from: 'them', text: "Je vois le téléphone actif. Pose-le où tu l'as trouvé et pars. Tout de suite.", time: t }
      );
      kConv.unread += 2;
      kConv.timeLabel = 'maint.';
      kConv.choiceStage = 'k_climax';
      renderHomeGrid();
      if (state.activeApp === 'messages') {
        renderApp('messages', els.appContainer, appContext);
      }
      showBanner({
        icon: '⚠️',
        app: 'Messages • Inconnu',
        title: '07 80 04 19 72',
        text: "Tu n'es pas Lucas. Pose ce téléphone où tu l'as trouvé. Tout de suite.",
        onClick: () => {
          state.activeConversationId = 'k';
          openApp('messages');
        },
      });
    }, 2600);
  }
}

function selectDialogueChoice(convId, choiceId) {
  const conv = state.conversations.find((c) => c.id === convId);
  if (!conv || !conv.choiceStage) return;
  const list = DIALOGUE_CHOICES[conv.choiceStage] || [];
  const choice = list.find((c) => c.id === choiceId);
  if (!choice) return;

  sound.playSend();
  const now = new Date();
  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const sentMsg = { id: `me-${Date.now()}`, from: 'me', text: choice.text, time: t, receipt: 'Distribué' };
  conv.messages.push(sentMsg);
  conv.timeLabel = 'maint.';
  conv.choiceStage = null;

  if (choice.choiceTag) {
    state.choicesMade.push(choice.choiceTag);
  }
  if (choice.clueId) {
    discoverClue(choice.clueId);
  }

  // Realistic human delay: wait as if the recipient pulls their phone out of their pocket before reading & typing!
  state.waitingConvId = convId;
  state.typingConvId = null;
  updateCompanionPanel();
  if (state.activeApp === 'messages') {
    renderApp('messages', els.appContainer, appContext);
  }

  const replies = choice.replies || [];
  const readDelay = choice.readDelay ?? 2800;

  const refreshMessagesIfOpen = () => {
    if (state.activeApp === 'messages' && state.activeConversationId === convId) {
      renderApp('messages', els.appContainer, appContext);
    }
  };

  let cursor = readDelay;

  // Step 1: Recipient pulls out phone & reads message -> receipt turns to "Lu"
  setTimeout(() => {
    sentMsg.receipt = 'Lu';
    state.waitingConvId = null;
    if (replies.length > 0) {
      state.typingConvId = convId;
    }
    refreshMessagesIfOpen();
  }, readDelay);

  // Step 2: Sequential realistic typing & replies
  replies.forEach((rep, idx) => {
    if (idx > 0) {
      const pause = rep.pauseMs ?? 900;
      cursor += pause;
      const startTypingAt = cursor;
      setTimeout(() => {
        state.typingConvId = convId;
        refreshMessagesIfOpen();
      }, startTypingAt);
    }

    const typingMs = rep.typingMs ?? 2000;
    cursor += typingMs;
    const arriveAt = cursor;

    setTimeout(() => {
      const rNow = new Date();
      const rt = `${String(rNow.getHours()).padStart(2, '0')}:${String(rNow.getMinutes()).padStart(2, '0')}`;
      conv.messages.push({
        id: `rep-${Date.now()}-${idx}`,
        from: 'them',
        text: rep.text,
        time: rt,
      });
      state.typingConvId = null;
      sound.playNotification();

      const isLast = idx === replies.length - 1;
      if (isLast) {
        if (choice.nextStage === 'demo_end') {
          setTimeout(() => showDemoEnding(choice.choiceTag), 1600);
        } else {
          conv.choiceStage = choice.nextStage || null;
        }
      }

      if (state.activeApp === 'messages' && state.activeConversationId === convId) {
        renderApp('messages', els.appContainer, appContext);
      } else {
        conv.unread += 1;
        renderHomeGrid();
        showBanner({
          icon: '💬',
          app: 'Messages',
          title: conv.name,
          text: rep.text,
          onClick: () => {
            state.activeConversationId = convId;
            openApp('messages');
          },
        });
      }
    }, arriveAt);
  });
}

function showDemoEnding(endingChoice) {
  if (state.endingShown) return;
  state.endingShown = true;
  const catalogCount = Object.keys(CLUE_CATALOG).length;
  const foundKnown = Object.keys(CLUE_CATALOG).filter((k) => state.clues.has(k)).length;
  els.endingSummary.textContent =
    "Lucas Morel n'a pas simplement perdu son téléphone après le concert. Quelqu'un sait désormais que vous l'avez entre les mains… La suite de l'histoire dépendra de vos choix.";
  els.endingStats.innerHTML = `
    <div><strong>Dernier choix :</strong> ${endingChoice || 'Confrontation'}</div>
    <div style="margin-top:4px;"><strong>Indices découverts :</strong> ${foundKnown} / ${catalogCount}</div>
    <div style="margin-top:4px;"><strong>Décisions prises :</strong> ${state.choicesMade.length}</div>
  `;
  els.endingOverlay.classList.remove('hidden');
}

/* ==================== COMPANION PANEL SYNC ==================== */
function updateCompanionPanel() {
  const keys = Object.keys(CLUE_CATALOG);
  const found = keys.filter((k) => state.clues.has(k));
  els.cpClueCount.textContent = `${found.length} / ${keys.length}`;

  if (found.length === 0) {
    els.cpCluesList.innerHTML = `<li class="cp-empty">${
      state.unlocked
        ? 'Fouillez les applications (Messages, Notes, Photos, Dictaphone, Surfari…) pour trouver des indices.'
        : 'Observez le fond d’écran pour deviner le code à 4 chiffres et déverrouiller le téléphone.'
    }</li>`;
  } else {
    els.cpCluesList.innerHTML = found.map((k) => `<li>${CLUE_CATALOG[k]}</li>`).join('');
  }

  if (state.choicesMade.length === 0) {
    els.cpChoicesList.innerHTML = `<li class="cp-empty">Aucun choix effectué pour le moment.</li>`;
  } else {
    els.cpChoicesList.innerHTML = state.choicesMade.map((c) => `<li>${c}</li>`).join('');
  }
}

function toggleSound() {
  sound.setEnabled(!sound.enabled);
  els.cpSoundBtn.textContent = sound.enabled ? '🔊' : '🔇';
}

function resetGame() {
  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  runAppCleanup();
  state = createInitialState();
  phonePasscodeInput = '';
  els.endingOverlay.classList.add('hidden');
  els.callScreen.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  els.introOverlay.classList.remove('hidden');
  updateCompanionPanel();
}

const appContext = {
  get state() {
    return state;
  },
  discoverClue,
  selectDialogueChoice,
  startCall,
  renderHomeGrid,
  updateBadges: renderHomeGrid,
  lockPhone,
  resetGame,
  toggleSound,
  setAppCleanup(fn) {
    runAppCleanup();
    activeAppCleanup = fn;
  },
};

/* ==================== EVENT WIRING ==================== */
els.introStartBtn.addEventListener('click', () => {
  els.introOverlay.classList.add('hidden');
  try {
    sound.ensureContext();
    sound.playTap();
  } catch (_) {}
  setTimeout(triggerFaceIdAttempt, 320);
});

els.pcKeypad.querySelectorAll('[data-digit]').forEach((btn) => {
  btn.addEventListener('click', () => handlePhonePasscodeDigit(btn.dataset.digit));
});

els.pcCancelBtn.addEventListener('click', () => {
  if (phonePasscodeInput.length > 0) {
    sound.playTap(0.8);
    phonePasscodeInput = phonePasscodeInput.slice(0, -1);
    updatePhonePasscodeDots();
    updateCancelButtonLabel();
  } else {
    closePasscodeSheet();
  }
});

els.lockEmergencyBtn.addEventListener('click', openEmergencySheet);
els.pcEmergencyBtn.addEventListener('click', openEmergencySheet);
els.emCloseBtn.addEventListener('click', closeEmergencySheet);

els.callHangupBtn.addEventListener('click', endCall);
els.callRetryBtn.addEventListener('click', () => {
  if (activeCallContact) startCall(activeCallContact);
});
els.callMuteBtn.addEventListener('click', () => {
  sound.playTap();
  els.callMuteBtn.classList.toggle('active');
});
els.callSpeakerBtn.addEventListener('click', () => {
  sound.playTap();
  els.callSpeakerBtn.classList.toggle('active');
});

els.lockTorchBtn.addEventListener('click', () => {
  sound.playTap();
  state.torchOn = !state.torchOn;
  els.lockTorchBtn.classList.toggle('on', state.torchOn);
  els.torchOverlay.classList.toggle('hidden', !state.torchOn);
});

els.lockCamBtn.addEventListener('click', () => {
  sound.playShutter();
  flashDynamicIsland('<span>📷</span><span>Appareil photo verrouillé</span>', { duration: 1400 });
});

els.appHomeBtn.addEventListener('click', closeActiveApp);
els.hwPowerBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});

els.cpSoundBtn.addEventListener('click', toggleSound);
els.cpLockBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});
els.cpResetBtn.addEventListener('click', resetGame);
els.endingContinueBtn.addEventListener('click', () => {
  sound.playTap();
  els.endingOverlay.classList.add('hidden');
});
els.endingResetBtn.addEventListener('click', resetGame);

// Physical keyboard support for fast passcode typing on desktop
window.addEventListener('keydown', (e) => {
  if (state.passcodeOpen && !state.unlocked && !state.emergencyOpen) {
    if (/^[0-9]$/.test(e.key)) handlePhonePasscodeDigit(e.key);
    if (e.key === 'Backspace' && phonePasscodeInput.length > 0) {
      phonePasscodeInput = phonePasscodeInput.slice(0, -1);
      updatePhonePasscodeDots();
      updateCancelButtonLabel();
    }
    if (e.key === 'Escape') closePasscodeSheet();
  }
});

/* ==================== PWA SERVICE WORKER & INSTALL ==================== */
(function initPWA() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
})();

/* ==================== LIVE RELOAD (DEV SERVER) ==================== */
(function initLiveReload() {
  if (!/^https?:$/.test(location.protocol)) return;
  const isLocal = /^(localhost|127\.0\.0\.1|10\.|192\.168\.|172\.)/.test(location.hostname);
  const intervalMs = isLocal ? 3000 : 15000;
  let lastVersion = null;
  setInterval(async () => {
    if (document.hidden) return;
    try {
      const res = await fetch('/__version', { cache: 'no-store' });
      if (!res.ok) return;
      const v = (await res.text()).trim();
      if (lastVersion && v && v !== lastVersion) {
        location.reload();
      }
      lastVersion = v;
    } catch (_) {}
  }, intervalMs);
})();

/* ==================== BOOT ==================== */
updateClock();
setInterval(updateClock, 15000);
initBattery();
initSwipeToUnlock();
renderHomeGrid();
updateCompanionPanel();


})();
