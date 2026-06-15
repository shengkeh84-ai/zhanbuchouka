/**
 * Web Audio Synthesizer for Eve Oracle
 * Generates high-end mystical and cinematic sound effects procedurally.
 */

let isMuted = true; // Default to muted for reel recording until toggle
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (isMuted) return null;
  if (!audioCtx) {
    // Avoid node warning/errors if running in non-browser env
    if (typeof window !== "undefined") {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export const audioController = {
  isMuted() {
    return isMuted;
  },
  toggleMute() {
    isMuted = !isMuted;
    if (!isMuted) {
      getAudioContext();
    }
    return isMuted;
  },
  setMuted(muted: boolean) {
    isMuted = muted;
    if (!isMuted) {
      getAudioContext();
    }
  },

  // Soft mystical slide sound for card swiping
  playSwipe() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    // Soft sweep from low-mid frequency to represent a whisper / card drag
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.35);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(300, ctx.currentTime);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.08);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  },

  // Magical celestial chime for card reveals (glorious shimmer)
  playReveal() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Beautiful C Major 7 / 9 arpeggio

    // Create a lush reverb/echo delay effect
    const delay = ctx.createDelay();
    const delayGain = ctx.createGain();
    delay.delayTime.value = 0.15;
    delayGain.gain.value = 0.45;

    delay.connect(delayGain);
    delayGain.connect(delay); // Feedback loop

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2000, now + idx * 0.06);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.setValueAtTime(0, now + idx * 0.06);
      gainNode.gain.linearRampToValueAtTime(0.25, now + idx * 0.06 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.2);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Route some to the delay node for extra space / sparkle
      gainNode.connect(delay);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 1.3);
    });

    delayGain.connect(ctx.destination);
  },

  // Tick sound for slot machine reel spinning
  playSpinTick(pitchOffset = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "triangle";
    // Short metallic/wooden high-frequency pop
    osc.frequency.setValueAtTime(800 + pitchOffset, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80 + pitchOffset, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  },

  // Rich mystical impact sound when slot reveals the result
  playResultHit() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    // Play a deep sub-bass vibration for a ritual feel
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(65.41, now); // C2 note
    subOsc.frequency.linearRampToValueAtTime(45.0, now + 1.5);
    subGain.gain.setValueAtTime(0, now);
    subGain.gain.linearRampToValueAtTime(0.6, now + 0.1);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 1.8);

    // Warm chord (C major add9 / Gsus4)
    const chords = [130.81, 196.00, 293.66, 392.00, 587.33, 880.00];
    chords.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Soft triangle for mystical organ/pad quality
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1000, now);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.2, now + 0.2);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.0);
    });
  }
};
