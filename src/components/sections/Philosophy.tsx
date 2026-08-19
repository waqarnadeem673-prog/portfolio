"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { engineeringPrinciples } from "@/data/philosophy";
import { registerGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { playHover } = useSoundEffects();

  useEffect(() => {
    registerGSAP();
    if (reducedMotion || !trackRef.current || !triggerRef.current) return;

    // Only apply horizontal pin on desktop screens (width >= 1024px)
    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      const scrollWidth = trackRef.current ? trackRef.current.scrollWidth - window.innerWidth + 120 : 0;

      gsap.to(trackRef.current, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full bg-[#070707] text-white border-t border-white/[0.08]"
    >
      <div ref={triggerRef} className="overflow-hidden">
        <div className="py-20 px-6 md:px-12">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-[1px] w-6 bg-[#00F0FF]" />
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                    // 02 HOW I THINK
                  </span>
                </div>
                <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
                  ENGINEERING PHILOSOPHY
                </h2>
              </div>
              <div className="font-mono text-xs text-neutral-400">
                Foundational tenets guiding 10+ years of software craft.
              </div>
            </div>
          </div>

          {/* Cards Track: Horizontally scrollable on desktop, grid on mobile */}
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row gap-6 lg:w-max lg:pl-12"
          >
            {engineeringPrinciples.map((principle) => (
              <div
                key={principle.number}
                onMouseEnter={playHover}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-8 transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_35px_rgba(0,240,255,0.12)] w-full lg:w-[420px] shrink-0"
              >
                <div>
                  {/* Card Number */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                    <span className="font-mono text-3xl font-black text-[#00F0FF]">
                      {principle.number}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
                      TENET
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-mono text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    {principle.title}
                  </h3>
                  <div className="mt-1 text-xs font-mono text-neutral-400">
                    {principle.subtitle}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                {/* Quote & Tags */}
                <div className="mt-8 pt-6 border-t border-white/[0.08]">
                  <blockquote className="font-mono text-xs italic text-[#00F0FF]/90 mb-4 border-l-2 border-[#00F0FF]/40 pl-3">
                    "{principle.quote}"
                  </blockquote>
                  <div className="flex flex-wrap gap-1.5">
                    {principle.tags.map((t, idx) => (
                      <Badge key={idx} variant="outline" size="sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
