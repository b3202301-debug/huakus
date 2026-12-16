import { NoiseType } from '../types';

class AmbientNoiseEngine {
  private ctx: AudioContext | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying = false;

  public start(type: NoiseType) {
    this.stop();
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const bufferSize = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);

      // Generate pink/brown-ish soothing noise
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = output[i];
        output[i] *= 2.8;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      switch (type) {
        case 'wind':
          filter.type = 'bandpass';
          filter.frequency.value = 380;
          filter.Q.value = 1.4;
          gain.gain.value = 0.22;
          break;
        case 'library':
          filter.type = 'lowpass';
          filter.frequency.value = 620;
          filter.Q.value = 0.7;
          gain.gain.value = 0.14;
          break;
        case 'rain':
          filter.type = 'highpass';
          filter.frequency.value = 950;
          filter.Q.value = 0.5;
          gain.gain.value = 0.1;
          break;
        case 'cafe':
          filter.type = 'lowpass';
          filter.frequency.value = 850;
          filter.Q.value = 1.0;
          gain.gain.value = 0.18;
          break;
      }

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();

      this.sourceNode = noise;
      this.filterNode = filter;
      this.gainNode = gain;
      this.isPlaying = true;
    } catch {
      // Fail gracefully if Web Audio is blocked
    }
  }

  public stop() {
    try {
      if (this.sourceNode) {
        this.sourceNode.stop();
        this.sourceNode.disconnect();
      }
      this.filterNode?.disconnect();
      this.gainNode?.disconnect();
    } catch {
      // Ignore cleanup errors
    } finally {
      this.sourceNode = null;
      this.filterNode = null;
      this.gainNode = null;
      this.isPlaying = false;
    }
  }

  public getPlaying() {
    return this.isPlaying;
  }
}

export const ambientNoise = new AmbientNoiseEngine();
