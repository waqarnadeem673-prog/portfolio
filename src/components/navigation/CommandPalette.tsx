"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Layers,
  User,
  Compass,
  Code,
  Briefcase,
  Wrench,
  Mail,
  FileText,
  Volume2,
  X,
  ArrowRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Navigation" | "Projects" | "Actions" | "Social";
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { soundEnabled, toggleSound, playClick } = useSoundEffects();

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    playClick();
  }, [playClick]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const scrollTo = (hash: string) => {
    handleClose();
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commandItems: CommandItem[] = [
    {
      id: "nav-work",
      title: "Featured Projects & Showcase",
      subtitle: "Jump to portfolio case studies and engineering deep dives",
      category: "Navigation",
      icon: <Layers className="h-4 w-4 text-[#00F0FF]" />,
      action: () => scrollTo("#work"),
    },
    {
      id: "nav-about",
      title: "About Suleman Rafique",
      subtitle: "10+ years engineering profile, background & core competencies",
      category: "Navigation",
      icon: <User className="h-4 w-4 text-indigo-400" />,
      action: () => scrollTo("#about"),
    },
    {
      id: "nav-philosophy",
      title: "Engineering Philosophy",
      subtitle: "How I think: 6 core architecture and product principles",
      category: "Navigation",
      icon: <Compass className="h-4 w-4 text-emerald-400" />,
      action: () => scrollTo("#philosophy"),
    },
    {
      id: "nav-architecture",
      title: "Interactive System Architecture",
      subtitle: "Explore live distributed system diagram and data flows",
      category: "Navigation",
      icon: <Code className="h-4 w-4 text-cyan-400" />,
      action: () => scrollTo("#architecture"),
    },
    {
      id: "nav-skills",
      title: "Skills & Technical Ecosystem",
      subtitle: "Explore frontend, backend, cloud, databases, and AI matrix",
      category: "Navigation",
      icon: <Wrench className="h-4 w-4 text-amber-400" />,
      action: () => scrollTo("#skills"),
    },
    {
      id: "nav-experience",
      title: "Career & Experience Timeline",
      subtitle: "Chronological milestone trajectory and technical leadership",
      category: "Navigation",
      icon: <Briefcase className="h-4 w-4 text-blue-400" />,
      action: () => scrollTo("#experience"),
    },
    {
      id: "nav-contact",
      title: "Start a Conversation / Contact",
      subtitle: "Send a message or reach out for high-impact engineering",
      category: "Navigation",
      icon: <Mail className="h-4 w-4 text-[#00F0FF]" />,
      action: () => scrollTo("#contact"),
    },
    {
      id: "act-resume",
      title: "Download Resume / CV (PDF)",
      subtitle: "Access verified engineering resume and credentials",
      category: "Actions",
      icon: <FileText className="h-4 w-4 text-neutral-300" />,
      action: () => {
        handleClose();
        window.open(siteConfig.links.resume, "_blank");
      },
    },
    {
      id: "act-sound",
      title: soundEnabled ? "Mute Sound Effects (SFX)" : "Enable Sound Effects (SFX)",
      subtitle: "Toggle Web Audio API UI acoustic feedback",
      category: "Actions",
      icon: <Volume2 className="h-4 w-4 text-neutral-300" />,
      action: () => {
        toggleSound();
        handleClose();
      },
    },
    {
      id: "soc-github",
      title: "GitHub Profile",
      subtitle: "Explore open source repositories & code architectures",
      category: "Social",
      icon: <GithubIcon className="h-4 w-4 text-white" />,
      action: () => {
        handleClose();
        window.open(siteConfig.links.github, "_blank");
      },
    },
    {
      id: "soc-linkedin",
      title: "LinkedIn Profile",
      subtitle: "Connect with Suleman Rafique professionally",
      category: "Social",
      icon: <LinkedinIcon className="h-4 w-4 text-blue-400" />,
      action: () => {
        handleClose();
        window.open(siteConfig.links.linkedin, "_blank");
      },
    },
  ];

  const filtered = commandItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100000] flex items-start justify-center pt-20 md:pt-28 px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-[0_20px_70px_rgba(0,0,0,0.8)] z-10"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-5 w-5 text-neutral-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a command or jump to section..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent font-sans text-sm text-white placeholder-neutral-500 focus:outline-none"
                />
                <button
                  onClick={handleClose}
                  className="rounded p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* List of actions */}
              <div className="max-h-[380px] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className="py-12 text-center text-xs font-mono text-neutral-500">
                    NO MATCHING COMMANDS FOUND
                  </div>
                ) : (
                  filtered.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        playClick();
                        item.action();
                      }}
                      className="group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-white/[0.06] focus:bg-white/[0.06] focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-[#00F0FF]/40">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white group-hover:text-[#00F0FF]">
                            {item.title}
                          </div>
                          <div className="text-xs text-neutral-400">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-neutral-600 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1 group-hover:text-[#00F0FF]" />
                    </button>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-[11px] font-mono text-neutral-500">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-neutral-300">
                    ESC
                  </span>
                  <span>to close</span>
                </div>
                <div>
                  <span className="text-[#00F0FF]">SULEMAN RAFIQUE</span> OS v2.6
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
