"use client";

import React, { useState } from "react";
import {
  Globe,
  Code2,
  FileCode2,
  Palette,
  Box,
  Sparkles,
  Server,
  Terminal,
  Cpu,
  Layers,
  Network,
  Radio,
  Database,
  Zap,
  BarChart3,
  HardDrive,
  Workflow,
  Cloud,
  Container,
  Boxes,
  GitBranch,
  Navigation,
  Bot,
  Binary,
  Sparkle,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { skillCategories, SkillCategory } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Skills() {
  const [activeCat, setActiveCat] = useState<string>("frontend");
  const { playHover, playClick } = useSoundEffects();

  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="h-4 w-4 text-[#00F0FF]" />,
    Code2: <Code2 className="h-4 w-4 text-[#00F0FF]" />,
    FileCode2: <FileCode2 className="h-4 w-4 text-blue-400" />,
    Palette: <Palette className="h-4 w-4 text-cyan-400" />,
    Box: <Box className="h-4 w-4 text-violet-400" />,
    Sparkles: <Sparkles className="h-4 w-4 text-amber-400" />,
    Server: <Server className="h-4 w-4 text-indigo-400" />,
    Terminal: <Terminal className="h-4 w-4 text-emerald-400" />,
    Cpu: <Cpu className="h-4 w-4 text-cyan-400" />,
    Layers: <Layers className="h-4 w-4 text-blue-400" />,
    Network: <Network className="h-4 w-4 text-amber-400" />,
    Radio: <Radio className="h-4 w-4 text-rose-400" />,
    Database: <Database className="h-4 w-4 text-emerald-400" />,
    Zap: <Zap className="h-4 w-4 text-amber-400" />,
    BarChart3: <BarChart3 className="h-4 w-4 text-violet-400" />,
    HardDrive: <HardDrive className="h-4 w-4 text-blue-400" />,
    Workflow: <Workflow className="h-4 w-4 text-cyan-400" />,
    Cloud: <Cloud className="h-4 w-4 text-indigo-400" />,
    Container: <Container className="h-4 w-4 text-blue-400" />,
    Boxes: <Boxes className="h-4 w-4 text-violet-400" />,
    GitBranch: <GitBranch className="h-4 w-4 text-emerald-400" />,
    Navigation: <Navigation className="h-4 w-4 text-cyan-400" />,
    Bot: <Bot className="h-4 w-4 text-[#00F0FF]" />,
    Binary: <Binary className="h-4 w-4 text-indigo-400" />,
    Sparkle: <Sparkle className="h-4 w-4 text-amber-400" />,
    BrainCircuit: <BrainCircuit className="h-4 w-4 text-violet-400" />,
  };

  const selectedCategory = skillCategories.find((c) => c.id === activeCat) || skillCategories[0];

  return (
    <section
      id="skills"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 05 TECHNICAL ARSENAL & ECOSYSTEM
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              TECHNICAL PROFICIENCY MATRIX
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            Curated toolkit refined across a decade of production deployments.
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {skillCategories.map((cat) => {
            const isSelected = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  playClick();
                  setActiveCat(cat.id);
                }}
                onMouseEnter={playHover}
                className={`flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                  isSelected
                    ? "bg-white text-black shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                    : "border border-white/10 bg-white/[0.02] text-neutral-400 hover:border-[#00F0FF]/40 hover:text-white"
                }`}
              >
                <span>{cat.name}</span>
                <span className="rounded-full bg-black/10 px-2 py-0.5 text-[10px] text-neutral-400">
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Subtitle */}
        <div className="mb-8 font-mono text-xs text-neutral-400 border-l-2 border-[#00F0FF] pl-3">
          {selectedCategory.description}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {selectedCategory.skills.map((skill, idx) => (
            <div
              key={idx}
              onMouseEnter={playHover}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6 transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-[#00F0FF]/40 group-hover:bg-[#00F0FF]/10 transition-colors">
                      {iconMap[skill.icon] || <Wrench className="h-4 w-4 text-[#00F0FF]" />}
                    </div>
                    <span className="font-mono text-sm font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <Badge
                    variant={skill.proficiency === "Expert" ? "accent" : "outline"}
                    size="sm"
                  >
                    {skill.proficiency}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-4">
                  <span>EXPERIENCE DEPTH</span>
                  <span className="text-white font-bold">{skill.years}</span>
                </div>

                {/* Sub-tags */}
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-neutral-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
