"use client";

import React, { useState, useEffect } from "react";
import { Menu, Command, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { Magnetic } from "@/components/animations/Magnetic";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { playClick, playHover } = useSoundEffects();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ["hero", "work", "about", "philosophy", "architecture", "skills", "experience", "services", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playClick();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openCommandPalette = () => {
    playClick();
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        metaKey: true,
        bubbles: true,
      })
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Logo / Monogram */}
          <Magnetic strength={0.3}>
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              onMouseEnter={playHover}
              className="group flex items-center gap-3"
              aria-label="Suleman Rafique Home"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-sm font-bold text-white transition-all group-hover:border-[#00F0FF]/60 group-hover:bg-[#00F0FF]/15 group-hover:text-[#00F0FF] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                {siteConfig.shortName}
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs font-bold tracking-wider text-white uppercase group-hover:text-[#00F0FF] transition-colors">
                  {siteConfig.name}
                </span>
                <span className="font-mono text-[10px] text-neutral-500 hidden sm:block">
                  FULL STACK ENGINEER
                </span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-lg">
            {siteConfig.navLinks.slice(0, 6).map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={playHover}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium tracking-wide transition-all ${
                    isActive
                      ? "text-white bg-white/[0.08] shadow-[inset_0_0_8px_rgba(255,255,255,0.05)] border border-white/10"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.03]"
                  }`}
                >
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]" />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Command palette + Sound + CTA */}
          <div className="flex items-center gap-3">
            {/* Quick Cmd+K Button */}
            <button
              onClick={openCommandPalette}
              onMouseEnter={playHover}
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-neutral-400 hover:border-[#00F0FF]/40 hover:text-white transition-all backdrop-blur-md"
              title="Open Command Palette (Cmd+K)"
            >
              <Command className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[10px] uppercase tracking-wider">CMD+K</span>
            </button>

            {/* Audio Toggle */}
            <SoundToggle />

            {/* Magnetic 'Let's Talk' CTA */}
            <div className="hidden md:block">
              <Magnetic strength={0.35} textStrength={0.15}>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  onMouseEnter={playHover}
                  data-cursor="TALK"
                  className="group relative inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#00F0FF] backdrop-blur-md transition-all hover:bg-[#00F0FF] hover:text-black hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]"
                >
                  <span>LET'S TALK</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                playClick();
                setMobileMenuOpen(true);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white lg:hidden hover:border-[#00F0FF]/40"
              aria-label="Open mobile menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
