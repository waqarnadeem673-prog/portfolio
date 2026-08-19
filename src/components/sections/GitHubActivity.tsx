"use client";

import React from "react";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function GitHubActivity() {
  const { playHover } = useSoundEffects();

  const repos = [
    {
      name: "distributed-agent-core",
      desc: "High-throughput DAG multi-agent workflow scheduler for autonomous LLM systems.",
      language: "TypeScript",
      langColor: "#3178c6",
      stars: 428,
      forks: 54,
      url: "https://github.com",
    },
    {
      name: "zero-lock-ledger",
      desc: "Double-entry distributed ledger engine backed by Kafka event streams and Redis caching.",
      language: "Go",
      langColor: "#00ADD8",
      stars: 312,
      forks: 38,
      url: "https://github.com",
    },
    {
      name: "webgl-telemetry-canvas",
      desc: "Hardware-accelerated 60fps GPU visualizer for million-point real-time sensor streams.",
      language: "GLSL / TypeScript",
      langColor: "#00F0FF",
      stars: 245,
      forks: 29,
      url: "https://github.com",
    },
    {
      name: "vortex-ui-tokens",
      desc: "Zero-runtime headless design token compiler for enterprise design systems.",
      language: "TypeScript",
      langColor: "#3178c6",
      stars: 189,
      forks: 22,
      url: "https://github.com",
    },
  ];

  return (
    <section
      id="opensource"
      className="relative w-full bg-[#070707] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 10 OPEN SOURCE & EXPERIMENTS
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              OPEN SOURCE REPOSITORIES
            </h2>
          </div>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-mono text-xs font-bold text-[#00F0FF] hover:underline"
          >
            <span>EXPLORE GITHUB PROFILE</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo, idx) => (
            <a
              key={idx}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6 transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4">
                  <div className="flex items-center gap-2 font-mono text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    <GithubIcon className="h-4 w-4" />
                    <span>{repo.name}</span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-neutral-500 group-hover:text-white" />
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-mono text-xs">
                  {repo.desc}
                </p>
              </div>

              <div className="flex items-center justify-between font-mono text-xs text-neutral-400 border-t border-white/[0.06] pt-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  <span>{repo.language}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5 text-neutral-500" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
