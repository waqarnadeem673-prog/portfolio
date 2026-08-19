"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileData } from "@/data/profile";
import { registerGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Statement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGSAP();
    if (reducedMotion || !containerRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll(".statement-word");
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          {
            color: "#333333",
            opacity: 0.35,
          },
          {
            color: "#FFFFFF",
            opacity: 1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 45%",
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="statement"
      ref={containerRef}
      className="relative w-full border-t border-white/[0.08] bg-[#070707] py-24 md:py-36 px-6 md:px-12 overflow-hidden"
    >
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#00F0FF]" />
          <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
            // CORE VALUE PROPOSITION
          </span>
        </div>

        <p
          ref={textRef}
          className="font-mono text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-tight"
        >
          {profileData.statementWords.map((word, idx) => (
            <span
              key={idx}
              className={`statement-word inline-block mr-[0.3em] transition-colors duration-200 ${
                word.includes("lightning") || word.includes("fast") || word.includes("effortless")
                  ? "text-[#00F0FF]"
                  : "text-white"
              }`}
            >
              {word}
            </span>
          ))}
        </p>

        <div className="mt-12 flex items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-xs text-neutral-500">
          <span>ARCHITECTURAL INTEGRITY</span>
          <span className="text-[#00F0FF]">ZERO COMPROMISE SPEED</span>
        </div>
      </div>
    </section>
  );
}
