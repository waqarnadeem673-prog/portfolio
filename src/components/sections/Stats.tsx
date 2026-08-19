"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { profileData } from "@/data/profile";
import { registerGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGSAP();
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll(".stat-number");
      counters?.forEach((counter) => {
        const targetVal = parseFloat(counter.getAttribute("data-target") || "0");
        const isDecimal = targetVal % 1 !== 0;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (counter) {
              counter.textContent = isDecimal ? obj.val.toFixed(2) : Math.floor(obj.val).toString();
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative w-full border-y border-white/[0.08] bg-[#0A0A0A] py-16 px-6 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {profileData.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col border-l border-white/[0.08] pl-6 transition-colors hover:border-[#00F0FF]/50"
            >
              <div className="flex items-baseline font-mono text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white">
                <span
                  className="stat-number"
                  data-target={metric.value}
                >
                  {metric.value}
                </span>
                <span className="text-[#00F0FF] ml-0.5 text-3xl sm:text-4xl">{metric.suffix}</span>
              </div>
              <div className="mt-2 text-sm font-semibold tracking-wide text-neutral-200">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-neutral-500">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
