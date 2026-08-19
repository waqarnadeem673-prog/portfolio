"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Sparkles, Terminal } from "lucide-react";
import { profileData } from "@/data/profile";
import { HeroScene } from "@/components/3d/HeroScene";
import { Magnetic } from "@/components/animations/Magnetic";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick } = useSoundEffects();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".hero-title-line",
          {
            opacity: 0,
            y: 50,
            rotateX: -20,
            stagger: 0.12,
            duration: 0.9,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          scrollPromptRef.current,
          {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.2"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    const el = document.querySelector("#work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-28 pb-12 px-6 md:px-12"
    >
      {/* 3D Background Engine Scene */}
      <HeroScene />

      {/* Subtle Gradient Glow Backdrop */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F0FF]/[0.03] blur-[120px]" />

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center my-auto">
        {/* Availability Badge & Eyebrow */}
        <div className="hero-eyebrow mb-6 flex flex-wrap items-center gap-3">
          <Badge variant="accent" dot size="md">
            {profileData.statusBadge}
          </Badge>
          <span className="hidden sm:inline-block font-mono text-xs text-neutral-500">
            // {profileData.eyebrow}
          </span>
        </div>

        {/* Oversized Dynamic Hero Typography */}
        <h1
          ref={headingRef}
          className="font-mono text-4xl sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] font-extrabold tracking-tight uppercase leading-[0.95] text-white"
        >
          <div className="hero-title-line overflow-hidden">
            <span>{profileData.heroHeadingLine1}</span>
          </div>
          <div className="hero-title-line overflow-hidden text-neutral-400">
            <span>{profileData.heroHeadingLine2}</span>
          </div>
          <div className="hero-title-line overflow-hidden bg-gradient-to-r from-white via-[#00F0FF] to-indigo-400 bg-clip-text text-transparent">
            <span>{profileData.heroHeadingLine3}</span>
          </div>
        </h1>

        {/* Supporting Subheading */}
        <p
          ref={subtitleRef}
          className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-neutral-400 font-normal leading-relaxed"
        >
          {profileData.heroSubheading}
        </p>

        {/* Primary Interactive CTAs */}
        <div
          ref={ctaRef}
          className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6"
        >
          <Magnetic strength={0.35} textStrength={0.15}>
            <a
              href="#work"
              onClick={scrollToWork}
              onMouseEnter={playHover}
              data-cursor="VIEW"
              className="group relative inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-mono text-xs font-bold tracking-wider text-black transition-all hover:bg-[#00F0FF] hover:shadow-[0_0_35px_rgba(0,240,255,0.4)] hover:scale-[1.02]"
            >
              <span>VIEW MY WORK</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.35} textStrength={0.15}>
            <a
              href="#contact"
              onClick={scrollToContact}
              onMouseEnter={playHover}
              data-cursor="TALK"
              className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 font-mono text-xs font-bold tracking-wider text-white backdrop-blur-md transition-all hover:border-[#00F0FF]/50 hover:bg-white/[0.08]"
            >
              <span>LET'S BUILD SOMETHING</span>
              <Sparkles className="h-4 w-4 text-[#00F0FF]" />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Bottom Status Bar / Scroll Prompt */}
      <div
        ref={scrollPromptRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-xs text-neutral-500"
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
            <span className="text-neutral-400">STACK:</span>
            <span className="text-neutral-300">NEXT.JS 15 / NODE / K8S / AI AGENTS</span>
          </div>
        </div>

        <a
          href="#statement"
          onClick={(e) => {
            e.preventDefault();
            playClick();
            document.querySelector("#statement")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group flex items-center gap-2 text-neutral-400 hover:text-[#00F0FF] transition-colors"
          data-cursor="SCROLL"
        >
          <span className="tracking-widest uppercase text-[11px]">SCROLL TO EXPLORE</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#00F0FF]" />
        </a>
      </div>
    </section>
  );
}
