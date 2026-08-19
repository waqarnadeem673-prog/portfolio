"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projectsData, Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick } = useSoundEffects();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-7 md:p-8 transition-all duration-300 ease-out hover:border-[#00F0FF]/40 hover:shadow-[0_15px_45px_rgba(0,240,255,0.08)]"
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {/* Background Gradient */}
      <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

      <div className="relative z-10">
        {/* Top bar: Number & Category */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
          <span className="font-mono text-2xl font-black text-white group-hover:text-[#00F0FF] transition-colors">
            {project.number}
          </span>
          <Badge variant="outline" size="sm">
            {project.category}
          </Badge>
        </div>

        {/* Project Title */}
        <h3 className="font-mono text-xl md:text-2xl font-bold uppercase text-white tracking-tight leading-snug group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="mt-2 text-xs font-mono text-[#00F0FF]/90">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="mt-4 text-sm text-neutral-400 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Metrics Grid */}
        <div className="my-6 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-3 font-mono text-xs">
          {project.metrics.slice(0, 2).map((m, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-bold text-white text-sm">{m.value}</span>
              <span className="text-[10px] text-neutral-500 uppercase">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-neutral-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between">
        <Link
          href={`/work/${project.slug}`}
          onClick={() => playClick()}
          data-cursor="CASE STUDY"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#00F0FF] group-hover:underline"
        >
          <span>VIEW CASE STUDY</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              title="GitHub Repository"
              className="rounded-lg p-2 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              title="Live Demo"
              className="rounded-lg p-2 text-neutral-400 hover:bg-white/10 hover:text-[#00F0FF] transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const { playClick } = useSoundEffects();

  const categories = ["ALL", "Distributed Systems", "AI & Cloud Platform", "FinTech Infrastructure", "Modern Frontend & WebGL"];

  const filtered = selectedCategory === "ALL"
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 03 SELECTED WORK & CASE STUDIES
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              ENGINEERED DIGITAL SYSTEMS
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            Deep-dive architectures, high-throughput engines, and full-stack digital platforms.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClick();
                setSelectedCategory(cat);
              }}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-[#00F0FF] text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                  : "border border-white/10 bg-white/[0.02] text-neutral-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </div>
    </section>
  );
}
