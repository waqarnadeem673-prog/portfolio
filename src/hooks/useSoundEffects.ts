"use client";

import { useCallback, useEffect, useRef, useState } from "react";

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = false;

  constructor() {
    // Initialized on user interaction to comply with browser autoplay policies
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled && !this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public playHover() {
    if (!this.isEnabled || !this.ctx) return;
    try {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // AudioContext failure gracefully ignored
    }
  }

  public playClick() {
    if (!this.isEnabled || !this.ctx) return;
    try {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Gracefully ignore
    }
  }

  public playSuccess() {
    if (!this.isEnabled || !this.ctx) return;
    try {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.07);

        gain.gain.setValueAtTime(0.03, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.15);
      });
    } catch {
      // Gracefully ignore
    }
  }
}

const synthInstance = new AudioSynthesizer();

export function useSoundEffects() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("sr_sound_enabled");
    if (stored === "true") {
      synthInstance.setEnabled(true);
      setSoundEnabled(true);
    }
  }, []);

  const toggleSound = useCallback(() => {
    const next = !synthInstance.getEnabled();
    synthInstance.setEnabled(next);
    setSoundEnabled(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("sr_sound_enabled", String(next));
    }
    if (next) {
      synthInstance.playClick();
    }
  }, []);

  const playHover = useCallback(() => {
    synthInstance.playHover();
  }, []);

  const playClick = useCallback(() => {
    synthInstance.playClick();
  }, []);

  const playSuccess = useCallback(() => {
    synthInstance.playSuccess();
  }, []);

  return { soundEnabled, toggleSound, playHover, playClick, playSuccess };
}
