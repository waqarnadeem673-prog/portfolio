"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function SoundToggle() {
  const { soundEnabled, toggleSound, playClick } = useSoundEffects();

  return (
    <button
      onClick={() => {
        toggleSound();
      }}
      className="group relative flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-mono text-neutral-400 backdrop-blur-md transition-all hover:border-[#00F0FF]/40 hover:text-white"
      aria-label={soundEnabled ? "Mute audio effects" : "Enable futuristic sound effects"}
      title={soundEnabled ? "Audio FX: ON" : "Audio FX: OFF"}
    >
      <span className="relative flex h-2 w-2 items-center justify-center">
        {soundEnabled ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
        ) : null}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
            soundEnabled ? "bg-[#00F0FF]" : "bg-neutral-500"
          }`}
        />
      </span>
      {soundEnabled ? (
        <Volume2 className="h-3.5 w-3.5 text-[#00F0FF]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-neutral-500 group-hover:text-neutral-300" />
      )}
      <span className="hidden sm:inline text-[10px] tracking-wider uppercase">
        {soundEnabled ? "SFX ON" : "SFX OFF"}
      </span>
    </button>
  );
}
