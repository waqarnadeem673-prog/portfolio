"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({ isOpen, onClose, activeSection }: MobileMenuProps) {
  const { playClick, playHover } = useSoundEffects();

  const handleNavClick = (href: string) => {
    playClick();
    onClose();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
          exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#050505] p-6 text-white md:hidden"
        >
          {/* Header in Menu */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 font-mono text-sm font-bold text-[#00F0FF]">
                {siteConfig.shortName}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-neutral-300 uppercase">
                {siteConfig.name}
              </span>
            </div>
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-neutral-300 transition-colors hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4 py-8">
            {siteConfig.navLinks.map((link, idx) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    onMouseEnter={playHover}
                    className={`flex w-full items-center justify-between py-2 text-left font-mono text-2xl font-bold tracking-tight transition-colors ${
                      isActive ? "text-[#00F0FF]" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="font-mono text-xs text-neutral-500">
                      0{idx + 1}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Actions & Social */}
          <div className="space-y-4 border-t border-white/10 pt-6">
            <button
              onClick={() => handleNavClick("#contact")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/15 py-3.5 font-mono text-xs font-bold tracking-wider text-[#00F0FF] uppercase shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            >
              <span>LET'S BUILD SOMETHING</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-between text-neutral-400">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs hover:text-white"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" /> LinkedIn
              </a>
              <a
                href={siteConfig.links.resume}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs hover:text-white"
              >
                <FileText className="h-4 w-4 text-amber-400" /> Resume
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
