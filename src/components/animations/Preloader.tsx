"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { profileData } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING ARCHITECTURE");
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Handle immediate skip / exit
  const handleExit = () => {
    if (isExiting || isDone) return;
    setIsExiting(true);

    if (containerRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true);
          if (onCompleteRef.current) onCompleteRef.current();
        },
      });

      tl.to(textRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      })
        .to(
          barRef.current,
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.2,
            ease: "power2.in",
          },
          "-=0.15"
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: "power4.inOut",
        });
    } else {
      setIsDone(true);
      if (onCompleteRef.current) onCompleteRef.current();
    }
  };

  useEffect(() => {
    if (reducedMotion) {
      setIsDone(true);
      if (onCompleteRef.current) onCompleteRef.current();
      return;
    }

    const steps = [
      { threshold: 25, text: "INITIALIZING ARCHITECTURE" },
      { threshold: 50, text: "COMPILING NEURAL INTERFACES" },
      { threshold: 75, text: "LOADING PROJECT REPOSITORIES" },
      { threshold: 95, text: "OPTIMIZING SHADER PIPELINES" },
      { threshold: 100, text: "ENTERING PORTFOLIO" },
    ];

    let current = 0;
    const interval = setInterval(() => {
      // Progressively increment progress
      const increment = Math.floor(Math.random() * 8) + 4;
      current = Math.min(100, current + increment);
      setProgress(current);

      const step = steps.find((s) => current <= s.threshold) || steps[steps.length - 1];
      setStatusText(step.text);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          handleExit();
        }, 150);
      }
    }, 45);

    return () => {
      clearInterval(interval);
    };
  }, [reducedMotion]);

  if (isDone || reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleExit}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505] text-white select-none cursor-pointer"
      title="Click anywhere to enter immediately"
    >
      <div
        ref={textRef}
        className="flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Monogram / Name Branding */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00F0FF]/50 bg-[#00F0FF]/15 font-mono text-lg font-black text-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.35)]">
            {profileData.initials}
          </div>
          <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-300">
            {profileData.name}
          </span>
        </div>

        {/* Counter */}
        <div className="my-6">
          <span className="font-mono text-7xl md:text-9xl font-black tracking-tighter text-white">
            {String(progress).padStart(2, "0")}
            <span className="text-3xl md:text-4xl text-[#00F0FF] font-light ml-1">%</span>
          </span>
        </div>

        {/* Status ticker */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-300">
          <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-ping" />
          <span>{statusText}</span>
        </div>

        <div className="mt-5 font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
          [ CLICK ANYWHERE TO ENTER ]
        </div>
      </div>

      {/* Loading Progress Bar */}
      <div
        ref={barRef}
        className="absolute bottom-16 h-[3px] w-64 md:w-96 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full bg-gradient-to-r from-[#00F0FF] via-indigo-500 to-[#00F0FF] transition-all duration-75 ease-out shadow-[0_0_15px_#00F0FF]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
