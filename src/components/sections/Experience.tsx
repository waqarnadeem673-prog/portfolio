"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, MapPin, CheckCircle2, FileText, Download } from "lucide-react";
import { experienceData } from "@/data/experience";
import { siteConfig } from "@/data/siteConfig";
import { registerGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { Magnetic } from "@/components/animations/Magnetic";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { playHover, playClick } = useSoundEffects();

  useEffect(() => {
    registerGSAP();
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-[#070707] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 06 CAREER TRAJECTORY & IMPACT
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              10+ YEARS EXPERIENCE
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Magnetic strength={0.3}>
              <a
                href={siteConfig.links.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClick()}
                onMouseEnter={playHover}
                data-cursor="RESUME"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-bold text-white hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/10 transition-all"
              >
                <Download className="h-4 w-4 text-[#00F0FF]" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="relative pl-6 md:pl-10">
          {/* Vertical Continuous Progress Line */}
          <div
            ref={lineRef}
            className="absolute left-0 top-3 bottom-0 w-[2px] bg-gradient-to-b from-[#00F0FF] via-indigo-500 to-transparent"
          />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => (
              <div
                key={exp.id}
                onMouseEnter={playHover}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-7 md:p-9 transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)]"
              >
                {/* Glowing Node on the line */}
                <div className="absolute -left-[31px] md:-left-[47px] top-8 h-4 w-4 rounded-full border-2 border-[#00F0FF] bg-[#050505] transition-all group-hover:scale-125 group-hover:bg-[#00F0FF] group-hover:shadow-[0_0_12px_#00F0FF]" />

                {/* Top Row: Period & Type */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#00F0FF] flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                    <span className="text-neutral-600">•</span>
                    <span className="font-mono text-xs text-neutral-400 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-neutral-500" />
                      {exp.location}
                    </span>
                  </div>
                  <Badge variant="outline" size="sm">
                    {exp.type}
                  </Badge>
                </div>

                {/* Role & Company */}
                <h3 className="font-mono text-xl md:text-2xl font-bold uppercase text-white group-hover:text-[#00F0FF] transition-colors">
                  {exp.role}
                </h3>
                <div className="mt-1 font-mono text-sm font-semibold text-neutral-300">
                  @ {exp.company}
                </div>

                {/* Summary */}
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Key Achievements Bullet points */}
                <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 font-mono text-xs text-neutral-300">
                  {exp.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00F0FF] mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Stack Chips */}
                <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                  {exp.technologies.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded bg-white/[0.02] border border-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-neutral-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
