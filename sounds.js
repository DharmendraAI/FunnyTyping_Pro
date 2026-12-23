// SpeedType Pro - Zero-Dependency Web Audio API Sound Engine
// Includes: Funny Cartoon Pack, Mechanical Keyboard Pack, Retro 8-Bit Arcade Pack, and Mute

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.pack = localStorage.getItem("speedtype_sound_pack") || "funny";
    this.combo = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setPack(packName) {
    this.pack = packName;
    localStorage.setItem("speedtype_sound_pack", packName);
    if (packName !== "mute") {
      this.playPreview();
    }
  }

  playTone(freq, type, duration, volume = 0.12, endFreq = null, delay = 0) {
    this.init();
    if (!this.ctx || this.pack === "mute") return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playNoiseClick(duration = 0.025, volume = 0.14) {
    this.init();
    if (!this.ctx || this.pack === "mute") return;

    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800 + Math.random() * 400;

    const gain = this.ctx.createGain();
    gain.gain.value = volume;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  // Called on every correct character
  playCorrect() {
    if (this.pack === "mute") return;
    this.combo++;

    if (this.pack === "funny") {
      // Playful bubble-pop / cartoon boing that rises slightly with combo
      const base = 320 + (this.combo % 10) * 28;
      this.playTone(base, "sine", 0.07, 0.12, base * 1.45);
      // Every 15 correct chars in a row -> mini celebration ding!
      if (this.combo % 15 === 0) {
        this.playTone(880, "triangle", 0.12, 0.12, 1175, 0.03);
      }
    } else if (this.pack === "mechanical") {
      // Crisp tactile mechanical switch click
      this.playNoiseClick(0.028, 0.18);
      this.playTone(190 + Math.random() * 35, "triangle", 0.025, 0.06, 90);
    } else if (this.pack === "arcade") {
      // 8-bit coin/laser blip
      const notes = [523, 587, 659, 784, 880];
      const note = notes[this.combo % notes.length];
      this.playTone(note, "square", 0.055, 0.06, note * 1.15);
    }
  }

  // Called on every typing mistake
  playMistake() {
    if (this.pack === "mute") return;
    this.combo = 0;

    if (this.pack === "funny") {
      // Funny cartoon "Quack / Womp" slip sound!
      this.playTone(280, "sawtooth", 0.13, 0.11, 110);
      this.playTone(210, "triangle", 0.14, 0.1, 85, 0.06);
    } else if (this.pack === "mechanical") {
      // Dull thud buzzer
      this.playTone(130, "sawtooth", 0.09, 0.08, 95);
    } else if (this.pack === "arcade") {
      // Retro 8-bit error buzz
      this.playTone(180, "square", 0.1, 0.08, 90);
      this.playTone(120, "square", 0.1, 0.08, 70, 0.08);
    }
  }

  // Called on Backspace
  playBackspace() {
    if (this.pack === "mute") return;
    if (this.pack === "funny") {
      this.playTone(420, "sine", 0.06, 0.08, 220);
    } else if (this.pack === "mechanical") {
      this.playNoiseClick(0.02, 0.12);
    } else if (this.pack === "arcade") {
      this.playTone(300, "square", 0.05, 0.05, 180);
    }
  }

  // Last 5 seconds countdown tick
  playTick() {
    if (this.pack === "mute") return;
    if (this.pack === "funny") {
      this.playTone(750, "triangle", 0.05, 0.09, 500);
    } else {
      this.playTone(900, "sine", 0.04, 0.06);
    }
  }

  // Test finished fanfare!
  playFinish(isNewRecord = false) {
    if (this.pack === "mute") return;

    if (this.pack === "funny") {
      // Comedic victory fanfare (Ta-da-da-DAAA!)
      const melody = isNewRecord
        ? [523, 659, 784, 1046, 1318]
        : [440, 554, 659, 880];
      melody.forEach((freq, i) => {
        this.playTone(freq, "triangle", 0.16, 0.14, freq * 1.05, i * 0.11);
      });
    } else if (this.pack === "mechanical") {
      this.playTone(587, "sine", 0.15, 0.1, null, 0);
      this.playTone(880, "sine", 0.25, 0.12, null, 0.12);
    } else if (this.pack === "arcade") {
      // Classic 8-bit level complete jingle
      const notes = [523, 659, 784, 659, 1046];
      notes.forEach((n, i) => {
        this.playTone(n, "square", 0.12, 0.07, null, i * 0.09);
      });
    }
  }

  // Preview sound when user switches sound pack
  playPreview() {
    this.playCorrect();
    setTimeout(() => this.playCorrect(), 110);
  }
}

const soundEngine = new SoundEngine();
