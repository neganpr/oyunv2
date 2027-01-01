// Warm Web Audio API kalimba/chime sound engine + Turkish speech helper
(function () {
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5 D5 E5 G5 A5 C6

  const SoundEngine = {
    ctx: null,
    muted: false,
    trVoice: null,
    speechReady: false,

    init() {
      if (localStorage.getItem('nur-muted') === '1') {
        this.muted = true;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.loadVoice();
        window.speechSynthesis.onvoiceschanged = () => this.loadVoice();
      }
    },

    loadVoice() {
      try {
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return;
        // Prefer natural Turkish voices (female/child-friendly when labeled)
        this.trVoice =
          voices.find((v) => /tr/i.test(v.lang) && /yelda|filiz|google|natural|female/i.test(v.name)) ||
          voices.find((v) => /^tr(-|_)/i.test(v.lang)) ||
          voices.find((v) => /turk/i.test(v.name)) ||
          null;
        this.speechReady = true;
      } catch (e) {
        // Ignore TTS discovery issues on restricted browsers
      }
    },

    unlock() {
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.ctx = new AudioCtx();
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      } catch (e) {
        // Silent fallback
      }
    },

    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('nur-muted', this.muted ? '1' : '0');
      if (this.muted && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      return this.muted;
    },

    playTone(freq, duration = 0.28, type = 'sine', volume = 0.16, delay = 0) {
      if (this.muted) return;
      this.unlock();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.exponentialRampToValueAtTime(volume * 0.22, now + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.03);
      overtone.stop(now + duration + 0.03);
    },

    playTap() {
      this.playTone(587.33, 0.16, 'sine', 0.13);
    },

    playPop() {
      if (this.muted) return;
      this.unlock();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);

      // Soft sparkle harmonic after pop
      this.playTone(PENTATONIC[Math.floor(Math.random() * 5)], 0.32, 'sine', 0.11, 0.05);
    },

    playBead(stepIndex) {
      const idx = Math.max(0, Math.min(PENTATONIC.length - 1, stepIndex));
      this.playTone(PENTATONIC[idx], 0.42, 'sine', 0.17);
      this.playTone(PENTATONIC[idx] * 1.5, 0.25, 'sine', 0.06, 0.03);
    },

    playMatch() {
      this.playTone(523.25, 0.28, 'sine', 0.15, 0);
      this.playTone(659.25, 0.32, 'sine', 0.15, 0.09);
      this.playTone(783.99, 0.42, 'sine', 0.17, 0.18);
    },

    playGentleNudge() {
      // Soft friendly boop, never harsh
      this.playTone(349.23, 0.14, 'sine', 0.09, 0);
      this.playTone(329.63, 0.18, 'sine', 0.08, 0.08);
    },

    playCelebrate() {
      const notes = [523.25, 659.25, 783.99, 880.0, 1046.5];
      notes.forEach((n, i) => {
        this.playTone(n, 0.46, 'sine', 0.14, i * 0.085);
      });
      this.playTone(1318.5, 0.55, 'sine', 0.09, 0.44);
    },

    playJarClink() {
      this.playTone(1046.5, 0.22, 'sine', 0.1, 0);
      this.playTone(1318.5, 0.26, 'sine', 0.09, 0.08);
      this.playTone(1567.98, 0.3, 'sine', 0.08, 0.16);
    },

    speak(text, options = {}) {
      if (this.muted) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'tr-TR';
        if (this.trVoice) utter.voice = this.trVoice;
        utter.rate = options.rate || 0.9;
        utter.pitch = options.pitch || 1.16;
        utter.volume = 1;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Silent if speech API blocked
      }
    }
  };

  SoundEngine.init();
  window.SoundEngine = SoundEngine;
})();
