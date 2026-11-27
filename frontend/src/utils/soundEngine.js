/**
 * Cozy Web Audio Synthesizer 3.0 for Midnight Cafe (کافه نیمه‌شب)
 * Pure Web Audio API — Zero external audio files required.
 * Features:
 * - Independent SFX, Lo-Fi Music, and Procedural Weather Ambience volume channels
 * - Procedural Pink/Brown noise Weather Ambience (Rain Patter, Winter Wind, Midnight Room Tone)
 * - Master SFX gain routing & celebratory Achievement Chime
 */

function readVolume(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? Math.max(0, Math.min(1, parsed)) : fallback;
  } catch {
    return fallback;
  }
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxGain = null;
    this.loFiOscillators = [];
    this.loFiFilter = null;
    this.loFiGain = null;

    // Procedural weather ambience nodes
    this.ambienceNodes = [];
    this.ambienceGain = null;
    this.activeAmbienceWeather = null;
    this.noiseBuffer = null;

    this.isMuted = false;
    this.isLoFiActive = false;
    this.sfxVolume = readVolume('midnight-cafe-vol-sfx', 0.85);
    this.lofiVolume = readVolume('midnight-cafe-vol-lofi', 0.65);
    this.ambienceVolume = readVolume('midnight-cafe-vol-ambience', 0.55);

    try {
      this.isMuted = localStorage.getItem('midnight-cafe-muted') === 'true';
      this.isLoFiActive = localStorage.getItem('midnight-cafe-lofi') === 'true';
    } catch {
      this.isMuted = false;
      this.isLoFiActive = false;
    }
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && !this.sfxGain) {
      try {
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.setValueAtTime(this.isMuted ? 0 : this.sfxVolume, this.ctx.currentTime);
        this.sfxGain.connect(this.ctx.destination);
      } catch {}
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {}
    }
  }

  getSfxDestination() {
    if (this.sfxGain) return this.sfxGain;
    return this.ctx?.destination;
  }

  canPlaySfx() {
    return !this.isMuted && this.sfxVolume > 0.005;
  }

  rampGain(gainParam, target, duration = 0.06) {
    if (!gainParam || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const safeTarget = Math.max(0, Number(target) || 0);
      if (typeof gainParam.cancelScheduledValues === 'function') {
        gainParam.cancelScheduledValues(now);
      }
      gainParam.setValueAtTime(gainParam.value, now);
      if (typeof gainParam.linearRampToValueAtTime === 'function') {
        gainParam.linearRampToValueAtTime(safeTarget, now + duration);
      } else {
        gainParam.setValueAtTime(safeTarget, now);
      }
    } catch {}
  }

  bindAutoCleanup(sourceNode, gainNode) {
    if (!sourceNode) return;
    sourceNode.onended = () => {
      try {
        sourceNode.disconnect();
      } catch {}
      if (gainNode) {
        try {
          gainNode.disconnect();
        } catch {}
      }
    };
  }

  suspendForHiddenTab() {
    if (this.ctx && this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') {
      try {
        const p = this.ctx.suspend();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {}
    }
  }

  resumeFromVisibleTab() {
    if (this.ctx && this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {}
    }
  }

  setSfxVolume(vol) {
    const clean = Math.max(0, Math.min(1, Number(vol) || 0));
    this.sfxVolume = clean;
    try {
      localStorage.setItem('midnight-cafe-vol-sfx', String(clean));
    } catch {}
    if (this.sfxGain && this.ctx) {
      this.rampGain(this.sfxGain.gain, this.isMuted ? 0 : clean, 0.06);
    }
    return clean;
  }

  setLoFiVolume(vol) {
    const clean = Math.max(0, Math.min(1, Number(vol) || 0));
    this.lofiVolume = clean;
    try {
      localStorage.setItem('midnight-cafe-vol-lofi', String(clean));
    } catch {}
    if (this.loFiGain && this.ctx) {
      this.rampGain(this.loFiGain.gain, this.isMuted ? 0 : clean * 0.06, 0.06);
    }
    if (clean > 0.005 && this.isLoFiActive && !this.isMuted && this.loFiOscillators.length === 0) {
      this.startLoFiAmbient();
    } else if (clean <= 0.005) {
      this.stopLoFiAmbient();
    }
    return clean;
  }

  setAmbienceVolume(vol) {
    const clean = Math.max(0, Math.min(1, Number(vol) || 0));
    this.ambienceVolume = clean;
    try {
      localStorage.setItem('midnight-cafe-vol-ambience', String(clean));
    } catch {}
    if (this.ambienceGain && this.ctx) {
      const target = this.isMuted ? 0 : this.computeAmbienceBaseGain(this.activeAmbienceWeather) * clean;
      this.rampGain(this.ambienceGain.gain, target, 0.06);
    }
    if (clean > 0.005 && !this.isMuted && this.activeAmbienceWeather && this.ambienceNodes.length === 0) {
      this.startWeatherAmbience(this.activeAmbienceWeather);
    } else if (clean <= 0.005) {
      this.stopWeatherAmbience(false);
    }
    return clean;
  }

  computeAmbienceBaseGain(weather) {
    if (weather === 'rain' || weather === 'thunderstorm') return 0.14;
    if (weather === 'snow') return 0.09;
    return 0.045;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('midnight-cafe-muted', String(this.isMuted));
    } catch {}

    if (this.sfxGain && this.ctx) {
      this.rampGain(this.sfxGain.gain, this.isMuted ? 0 : this.sfxVolume, 0.06);
    }

    if (this.isMuted) {
      this.stopLoFiAmbient();
      this.stopWeatherAmbience(false);
    } else {
      if (this.isLoFiActive && this.lofiVolume > 0.005) {
        this.startLoFiAmbient();
      }
      if (this.activeAmbienceWeather && this.ambienceVolume > 0.005) {
        this.startWeatherAmbience(this.activeAmbienceWeather);
      }
    }
    return this.isMuted;
  }

  toggleLoFi() {
    this.isLoFiActive = !this.isLoFiActive;
    try {
      localStorage.setItem('midnight-cafe-lofi', String(this.isLoFiActive));
    } catch {}

    if (this.isLoFiActive && !this.isMuted && this.lofiVolume > 0.005) {
      this.startLoFiAmbient();
    } else {
      this.stopLoFiAmbient();
    }
    return this.isLoFiActive;
  }

  /**
   * Generate reusable pink/brown filtered noise loop buffer
   */
  ensureNoiseBuffer() {
    if (!this.ctx || this.noiseBuffer) return this.noiseBuffer;
    const sampleRate = this.ctx.sampleRate || 44100;
    const length = Math.floor(sampleRate * 2.5);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      const pink = (b0 + b1 + b2 + white * 0.1848) * 0.14;
      lastOut = (lastOut + 0.03 * white) / 1.03;
      data[i] = pink * 0.6 + lastOut * 0.4;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /**
   * Procedural Weather Ambience: Rain patter, airy winter wind, or subtle midnight cafe room tone
   */
  startWeatherAmbience(weather = 'clear') {
    this.activeAmbienceWeather = weather || 'clear';
    if (this.isMuted || this.ambienceVolume <= 0.005) {
      this.stopWeatherAmbience(false);
      return;
    }
    this.initContext();
    if (!this.ctx) return;

    this.stopWeatherAmbience(false);

    try {
      const buffer = this.ensureNoiseBuffer();
      if (!buffer) return;

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      const masterGain = this.ctx.createGain();
      const baseGain = this.computeAmbienceBaseGain(this.activeAmbienceWeather) * this.ambienceVolume;
      masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(Math.max(0.001, baseGain), this.ctx.currentTime + 0.6);

      const createdNodes = [src, filter, masterGain];

      if (this.activeAmbienceWeather === 'rain' || this.activeAmbienceWeather === 'thunderstorm') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(this.activeAmbienceWeather === 'thunderstorm' ? 760 : 980, this.ctx.currentTime);
        filter.Q.setValueAtTime(0.65, this.ctx.currentTime);
        src.connect(filter);
        filter.connect(masterGain);

        // Soft upper drizzle sheen
        const shimmerFilter = this.ctx.createBiquadFilter();
        shimmerFilter.type = 'highpass';
        shimmerFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
        const shimmerGain = this.ctx.createGain();
        shimmerGain.gain.setValueAtTime(0.28, this.ctx.currentTime);
        src.connect(shimmerFilter);
        shimmerFilter.connect(shimmerGain);
        shimmerGain.connect(masterGain);
        createdNodes.push(shimmerFilter, shimmerGain);
      } else if (this.activeAmbienceWeather === 'snow') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(340, this.ctx.currentTime);
        filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.14, this.ctx.currentTime);
        lfoGain.gain.setValueAtTime(85, this.ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();
        src.connect(filter);
        filter.connect(masterGain);
        createdNodes.push(lfo, lfoGain);
      } else {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220, this.ctx.currentTime);
        src.connect(filter);
        filter.connect(masterGain);
      }

      masterGain.connect(this.ctx.destination);
      src.start();
      this.ambienceGain = masterGain;
      this.ambienceNodes = createdNodes;
    } catch (e) {
      console.warn('Weather ambience init notice:', e);
    }
  }

  stopWeatherAmbience(clearWeatherRef = true) {
    if (this.ambienceNodes.length > 0) {
      this.ambienceNodes.forEach((node) => {
        try {
          if (typeof node.stop === 'function') node.stop();
          node.disconnect();
        } catch {}
      });
      this.ambienceNodes = [];
    }
    this.ambienceGain = null;
    if (clearWeatherRef) {
      this.activeAmbienceWeather = null;
    }
  }

  /**
   * Cozy Lo-Fi Warm Chord Pad generator
   */
  startLoFiAmbient() {
    if (this.isMuted || !this.isLoFiActive || this.lofiVolume <= 0.005) return;
    this.initContext();
    if (!this.ctx) return;

    this.stopLoFiAmbient();

    try {
      const masterLoFiGain = this.ctx.createGain();
      masterLoFiGain.gain.setValueAtTime(0.06 * this.lofiVolume, this.ctx.currentTime);
      masterLoFiGain.connect(this.ctx.destination);
      this.loFiGain = masterLoFiGain;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, this.ctx.currentTime);
      filter.connect(masterLoFiGain);
      this.loFiFilter = filter;

      const frequencies = [174.61, 220.0, 261.63, 329.63];
      this.loFiOscillators = frequencies.map((freq) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });
    } catch (e) {
      console.warn('Lo-Fi pad init notice:', e);
    }
  }

  stopLoFiAmbient() {
    if (this.loFiOscillators && this.loFiOscillators.length > 0) {
      this.loFiOscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {}
      });
      this.loFiOscillators = [];
    }
    if (this.loFiFilter) {
      try {
        this.loFiFilter.disconnect();
      } catch {}
      this.loFiFilter = null;
    }
    if (this.loFiGain) {
      try {
        this.loFiGain.disconnect();
      } catch {}
      this.loFiGain = null;
    }
  }

  playHover() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(1600, now + 0.03);

    gain.gain.setValueAtTime(0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    this.bindAutoCleanup(osc, gain);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  playCashRegister() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const freqs = [1046.5, 1318.51, 1567.98, 2093.0];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + (idx < 2 ? 0 : 0.08);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      this.bindAutoCleanup(osc, gain);
      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  }

  playSadHorn() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [220, 207.65, 196.0, 185.0];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.18;

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.14, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.38);
    });
  }

  playSuccess() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.07;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  }

  playAchievementUnlock() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [659.25, 783.99, 987.77, 1318.51, 1567.98];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.075;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.17, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.55);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.6);
    });
  }

  playError() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.setValueAtTime(140, now + 0.08);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playButtonClick() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    this.bindAutoCleanup(osc, gain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playDoorBell() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(783.99, now);
    gain1.gain.setValueAtTime(0.18, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc1.connect(gain1);
    gain1.connect(this.getSfxDestination());
    this.bindAutoCleanup(osc1, gain1);
    osc1.start(now);
    osc1.stop(now + 0.6);

    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1046.5, now + 0.16);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.22, now + 0.16);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    osc2.connect(gain2);
    gain2.connect(this.getSfxDestination());
    this.bindAutoCleanup(osc2, gain2);
    osc2.start(now + 0.16);
    osc2.stop(now + 0.9);
  }

  playLiquidPour() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.12);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    this.bindAutoCleanup(osc, gain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playIceClink() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [2400, 3600].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.12, now + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.18);
      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.2);
    });
  }

  playSprinkle() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1800 + Math.random() * 800, now + i * 0.03);
      gain.gain.setValueAtTime(0.05, now + i * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.03 + 0.06);
      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(now + i * 0.03);
      osc.stop(now + i * 0.03 + 0.08);
    }
  }

  playServeSlide() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.22);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playCoin() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.setValueAtTime(1318.51, now + 0.08);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.38);
  }

  playCombo(streak = 1) {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const baseFreq = 440 * Math.pow(1.15, Math.min(6, streak));
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.2);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.38);
  }

  playPerfectServe() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.08;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0, now);
      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      this.bindAutoCleanup(osc, gain);
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    });
  }

  playPerfect() {
    return this.playPerfectServe();
  }

  playGrumpyReaction() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [293.66, 233.08];
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.15;

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.14, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  }

  playUpgrade() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [587.33, 739.99, 880.0, 1174.66];
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.18, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.6);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.65);
    });
  }

  playLevelUp() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.09;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.24, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.7);

      osc.connect(gain);
      gain.connect(this.getSfxDestination());
      osc.start(startTime);
      osc.stop(startTime + 0.75);
    });
  }

  playTrashSplash() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.18);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playShutterRoll() {
    if (!this.canPlaySfx()) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.28);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(this.getSfxDestination());
    osc.start(now);
    osc.stop(now + 0.36);
  }
}

export const soundEngine = new SoundEngine();
