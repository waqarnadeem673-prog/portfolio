"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Terminal, Heart } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { profileData } from "@/data/profile";
import { Magnetic } from "@/components/animations/Magnetic";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Footer() {
  const [time, setTime] = useState<string>("");
  const { playClick, playHover } = useSoundEffects();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZoneName: "short",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#050505] border-t border-white/[0.08] py-12 px-6 md:px-12 text-neutral-400 font-mono text-xs">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/[0.06] pb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 font-mono text-sm font-bold text-[#00F0FF]">
              {profileData.initials}
            </div>
            <div>
              <div className="font-bold text-white uppercase tracking-wider">
                {profileData.name}
              </div>
              <div className="text-[10px] text-neutral-500">
                {profileData.role}
              </div>
            </div>
          </div>

          {/* Time and Status */}
          <div className="flex flex-wrap items-center gap-6 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-neutral-300">SYSTEM STATUS: ONLINE</span>
            </div>
            <div className="text-neutral-500">
              TIME: <span className="text-neutral-300">{time || "UTC"}</span>
            </div>
          </div>

          {/* Back to top */}
          <Magnetic strength={0.3}>
            <button
              onClick={scrollToTop}
              onMouseEnter={playHover}
              data-cursor="TOP"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-neutral-300 hover:border-[#00F0FF]/40 hover:text-white transition-all"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#00F0FF]" />
            </button>
          </Magnetic>
        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. Designed & Engineered with intention.
          </div>
          <div className="flex items-center gap-2 text-neutral-400">
            <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
            <span>FUTURISTIC 2026 ARCHITECTURE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
