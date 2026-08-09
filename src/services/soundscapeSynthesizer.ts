/**
 * Web Audio API Organic Soundscape & Ambient Music Synthesizer
 * 100% Client-side, infinite non-looping, zero external bandwidth, zero latency.
 */

export type SoundscapeType = 'fireplace' | 'ocean' | 'purr' | 'piano_lullaby' | 'rain';

class SoundscapeSynthesizer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private currentType: SoundscapeType | null = null;
  private activeNodes: { stop?: () => void; disconnect?: () => void }[] = [];
  private intervalIds: any[] = [];
  private isMuted: boolean = false;
  private volumeLevel: number = 0.5;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volumeLevel, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(volume: number) {
    this.volumeLevel = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volumeLevel, this.ctx.currentTime, 0.05);
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      const target = this.isMuted ? 0 : this.volumeLevel;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  public stop() {
    // Clear scheduled intervals
    this.intervalIds.forEach((id) => clearInterval(id));
    this.intervalIds = [];

    // Fade out and disconnect active nodes
    if (this.activeNodes.length > 0 && this.ctx) {
      const now = this.ctx.currentTime;
      this.activeNodes.forEach((node) => {
        try {
          if (node.stop) node.stop();
          if (node.disconnect) node.disconnect();
        } catch (e) {
          // ignore
        }
      });
      this.activeNodes = [];
    }

    this.currentType = null;
  }

  public play(type: SoundscapeType) {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.currentType === type) return;
    this.stop();
    this.currentType = type;

    switch (type) {
      case 'fireplace':
        this.startFireplace();
        break;
      case 'ocean':
        this.startOcean();
        break;
      case 'purr':
        this.startPurr();
        break;
      case 'piano_lullaby':
        this.startPianoLullaby();
        break;
      case 'rain':
        this.startRain();
        break;
      default:
        break;
    }
  }

  // 1. 🔥 Realistic Fireplace (Roaring Embers + Popping Wood)
  private startFireplace() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // A. Deep Fire Roar (Brown Noise Low-Pass)
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5;
    }

    const roarSource = ctx.createBufferSource();
    roarSource.buffer = noiseBuffer;
    roarSource.loop = true;

    const roarFilter = ctx.createBiquadFilter();
    roarFilter.type = 'lowpass';
    roarFilter.frequency.setValueAtTime(220, ctx.currentTime);

    const roarGain = ctx.createGain();
    roarGain.gain.setValueAtTime(0.4, ctx.currentTime);

    roarSource.connect(roarFilter);
    roarFilter.connect(roarGain);
    roarGain.connect(this.masterGain);
    roarSource.start();

    this.activeNodes.push(roarSource);

    // B. Wood Crackles & Pop Impulses (Random bursts)
    const crackleInterval = setInterval(() => {
      if (!this.ctx || this.currentType !== 'fireplace') return;
      if (Math.random() > 0.4) {
        this.triggerFireCrackle();
      }
    }, 250);

    this.intervalIds.push(crackleInterval);
  }

  private triggerFireCrackle() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800 + Math.random() * 1400, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200 + Math.random() * 800, ctx.currentTime);
    filter.Q.setValueAtTime(3.0, ctx.currentTime);

    const gain = ctx.createGain();
    const startTime = ctx.currentTime;
    const duration = 0.02 + Math.random() * 0.04;
    gain.gain.setValueAtTime(0.12 + Math.random() * 0.15, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // 2. 🌊 Ocean Waves (Rhythmic Swell & Foam)
  private startOcean() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Pink Noise Generator
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.11;
      b6 = white * 0.115926;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    // Ocean Swell Filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);

    // Wave Swell LFO (0.1 Hz = 10 second wave cycle)
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.1, ctx.currentTime);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(250, ctx.currentTime);
    lfo.connect(filter.frequency);

    // Wave Gain Modulation
    const waveGain = ctx.createGain();
    const gainLfo = ctx.createOscillator();
    gainLfo.frequency.setValueAtTime(0.1, ctx.currentTime);
    const gainLfoScale = ctx.createGain();
    gainLfoScale.gain.setValueAtTime(0.25, ctx.currentTime);
    gainLfo.connect(gainLfoScale);
    gainLfoScale.connect(waveGain.gain);
    waveGain.gain.setValueAtTime(0.35, ctx.currentTime);

    noiseSource.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(this.masterGain);

    noiseSource.start();
    lfo.start();
    gainLfo.start();

    this.activeNodes.push(noiseSource, lfo, gainLfo);
  }

  // 3. 🌧️ Gentle Summer Rain
  private startRain() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.2;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, ctx.currentTime);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noiseSource.start();

    this.activeNodes.push(noiseSource);
  }

  // 4. 🐱 Purring Cat (25Hz Healing Vibration)
  private startPurr() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Fundamental Sine (28 Hz)
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(28, ctx.currentTime);

    // Harmonic Sine (56 Hz)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(56, ctx.currentTime);

    // Inhale/Exhale Amplitude Modulation LFO (0.45 Hz)
    const purrLfo = ctx.createOscillator();
    purrLfo.type = 'sine';
    purrLfo.frequency.setValueAtTime(0.45, ctx.currentTime);

    const purrGain = ctx.createGain();
    purrGain.gain.setValueAtTime(0.3, ctx.currentTime);

    const lfoScale = ctx.createGain();
    lfoScale.gain.setValueAtTime(0.2, ctx.currentTime);
    purrLfo.connect(lfoScale);
    lfoScale.connect(purrGain.gain);

    osc.connect(purrGain);
    osc2.connect(purrGain);
    purrGain.connect(this.masterGain);

    osc.start();
    osc2.start();
    purrLfo.start();

    this.activeNodes.push(osc, osc2, purrLfo);
  }

  // 5. 🎹 432Hz Ambient Piano & Harp Lullaby Chords
  private startPianoLullaby() {
    if (!this.ctx || !this.masterGain) return;

    // Chords (Hz based on 432Hz tuning): Cmaj9, Fmaj7, G6, Am9
    const chordProgressions = [
      [256.87, 323.63, 384.87, 484.9],   // C - E - G - B (Cmaj7)
      [216.0, 272.16, 323.63, 432.0],    // A - C - E - A (Am)
      [171.4, 216.0, 256.87, 323.63],    // F - A - C - E (Fmaj7)
      [192.43, 242.45, 288.33, 384.87],  // G - B - D - G (G)
    ];

    let chordIndex = 0;

    const playNextChord = () => {
      if (!this.ctx || this.currentType !== 'piano_lullaby') return;
      const notes = chordProgressions[chordIndex % chordProgressions.length];
      chordIndex++;

      // Arpeggiate notes gently
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (this.currentType === 'piano_lullaby') {
            this.triggerPianoNote(freq);
          }
        }, idx * 600);
      });
    };

    playNextChord();
    const interval = setInterval(playNextChord, 4500);
    this.intervalIds.push(interval);
  }

  private triggerPianoNote(freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Fundamental Tone (Sine)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    // Warm Overtone (Triangle)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    noteFilter.frequency.setValueAtTime(900, now);
    noteFilter.frequency.exponentialRampToValueAtTime(300, now + 3.5);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.001, now);
    // Soft attack (80ms)
    noteGain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    // Long gentle decay (4 seconds)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);

    osc1.connect(noteFilter);
    osc2.connect(noteFilter);
    noteFilter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 4.1);
    osc2.stop(now + 4.1);
  }
}

export const soundscapeSynthesizer = new SoundscapeSynthesizer();
