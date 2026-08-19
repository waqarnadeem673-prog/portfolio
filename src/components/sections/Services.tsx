"use client";

import React, { useRef } from "react";
import {
  Layers,
  Sparkles,
  Server,
  Bot,
  Cloud,
  Compass,
  ArrowRight,
  Check,
} from "lucide-react";
import { servicesData, ServiceItem } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

function ServiceCard({ service }: { service: ServiceItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { playHover } = useSoundEffects();

  const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers className="h-5 w-5 text-[#00F0FF]" />,
    Sparkles: <Sparkles className="h-5 w-5 text-blue-400" />,
    Server: <Server className="h-5 w-5 text-indigo-400" />,
    Bot: <Bot className="h-5 w-5 text-violet-400" />,
    Cloud: <Cloud className="h-5 w-5 text-emerald-400" />,
    Compass: <Compass className="h-5 w-5 text-amber-400" />,
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    glowRef.current.style.left = `${x}px`;
    glowRef.current.style.top = `${y}px`;
    glowRef.current.style.opacity = "1";
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-8 transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_35px_rgba(0,240,255,0.08)]"
    >
      {/* Dynamic Cursor-Following Radial Glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#00F0FF]/15 blur-[60px] opacity-0 transition-opacity duration-300"
      />

      <div className="relative z-10">
        {/* Number & Icon Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
          <span className="font-mono text-3xl font-black text-[#00F0FF]">
            {service.number}
          </span>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] group-hover:border-[#00F0FF]/40 group-hover:bg-[#00F0FF]/10 transition-colors">
            {iconMap[service.icon]}
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-mono text-xl font-bold uppercase text-white group-hover:text-[#00F0FF] transition-colors leading-snug">
          {service.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-neutral-400">
          {service.subtitle}
        </p>

        {/* Description */}
        <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
          {service.description}
        </p>

        {/* Capabilities Checklist */}
        <div className="mt-6 space-y-2 border-t border-white/[0.06] pt-4 font-mono text-xs text-neutral-400">
          {service.capabilities.map((cap, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#00F0FF] shrink-0" />
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-neutral-500 uppercase">
        <span>DELIVERABLE SPEC</span>
        <ArrowRight className="h-4 w-4 text-neutral-600 transition-all group-hover:text-[#00F0FF] group-hover:translate-x-1" />
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 07 SERVICES & CAPABILITIES
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              WHAT I BUILD & ARCHITECT
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            From technical discovery and architecture design to high-throughput deployment.
          </div>
        </div>

        {/* 6 Grid Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
