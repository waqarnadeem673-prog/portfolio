import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Terminal,
  Server,
  Layers,
  CheckCircle2,
  Cpu,
  Zap,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPalette } from "@/components/navigation/CommandPalette";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study | Suleman Rafique`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <ScrollProgress />
      <CustomCursor />
      <CommandPalette />
      <Navbar />

      <main className="relative pt-32 pb-24 px-6 md:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Back button */}
          <div className="mb-10">
            <Link
              href="/#work"
              data-cursor="BACK"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-neutral-400 hover:border-[#00F0FF]/40 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#00F0FF]" />
              <span>RETURN TO WORK SHOWCASE</span>
            </Link>
          </div>

          {/* Hero Header */}
          <div className="border-b border-white/[0.08] pb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="accent" dot size="md">
                {project.category}
              </Badge>
              <span className="font-mono text-xs text-neutral-400">
                {project.year} // {project.role}
              </span>
            </div>

            <h1 className="font-mono text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight leading-[1.05]">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-lg sm:text-xl text-[#00F0FF]/90 font-mono">
              {project.tagline}
            </p>

            {/* Metrics Bar */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 shadow-xl font-mono">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">
                    {m.value}
                  </span>
                  <span className="text-[11px] text-neutral-500 uppercase mt-1">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Case Study Content Grid: Spec Sidebar + Narrative */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-12">
              {/* Section 1: Overview */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-[#00F0FF]" />
                  <h2 className="font-mono text-xs font-bold text-[#00F0FF] uppercase tracking-widest">
                    01 // SYSTEM OVERVIEW & ARCHITECTURE GOAL
                  </h2>
                </div>
                <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                  {project.caseStudy.overview}
                </p>
              </section>

              {/* Section 2: Challenge */}
              <section className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6 md:p-8">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-amber-400" />
                  <h2 className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                    02 // THE CORE BOTTLENECK & TECHNICAL CHALLENGE
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </section>

              {/* Section 3: Approach */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-[#00F0FF]" />
                  <h2 className="font-mono text-xs font-bold text-[#00F0FF] uppercase tracking-widest">
                    03 // ARCHITECTURAL SOLUTION & IMPLEMENTATION
                  </h2>
                </div>
                <p className="text-base text-neutral-300 leading-relaxed">
                  {project.caseStudy.approach}
                </p>

                {/* Architecture Highlights Bullets */}
                <div className="space-y-3 pt-4">
                  {project.caseStudy.architectureDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-xs font-mono text-neutral-300"
                    >
                      <Zap className="h-4 w-4 shrink-0 text-[#00F0FF] mt-0.5" />
                      <span className="leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4: System Flow Step-by-Step */}
              <section className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-indigo-400" />
                  <h2 className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest">
                    04 // SYSTEM EXECUTION FLOW
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.caseStudy.systemFlow.map((flow, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/[0.08] bg-[#090909] p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-xs">
                        <span className="font-bold text-[#00F0FF]">STEP {flow.step}</span>
                        <span className="text-neutral-500 uppercase">NODE EXECUTION</span>
                      </div>
                      <div className="font-mono text-sm font-bold text-white">
                        {flow.title}
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed font-mono">
                        {flow.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 5: Code Snippet */}
              {project.caseStudy.codeSnippet && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="h-[1px] w-4 bg-[#00F0FF]" />
                    <h2 className="font-mono text-xs font-bold text-[#00F0FF] uppercase tracking-widest">
                      05 // CORE EXECUTION SNIPPET
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#070707] px-4 py-2.5 font-mono text-xs text-neutral-400">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
                        <span>{project.caseStudy.codeSnippet.filename}</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 uppercase">
                        {project.caseStudy.codeSnippet.language}
                      </span>
                    </div>
                    <div className="p-5 overflow-x-auto bg-[#070707]">
                      <pre className="font-mono text-xs text-neutral-300 leading-relaxed">
                        <code>{project.caseStudy.codeSnippet.code}</code>
                      </pre>
                    </div>
                  </div>
                </section>
              )}

              {/* Section 6: Key Outcomes */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-emerald-400" />
                  <h2 className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    06 // VERIFIED PRODUCTION OUTCOMES
                  </h2>
                </div>

                <div className="space-y-3">
                  {project.caseStudy.keyOutcomes.map((outcome, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 text-xs font-mono text-emerald-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span className="leading-relaxed">{outcome}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Sticky Sidebar Specs */}
            <div className="lg:col-span-4 sticky top-28 space-y-6">
              <div className="rounded-3xl border border-white/15 bg-[#0c0c0c] p-6 shadow-2xl space-y-6 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-bold text-white uppercase tracking-wider">
                    SPECIFICATION SHEET
                  </span>
                  <Badge variant="outline" size="sm">
                    {project.number}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">ROLE</div>
                    <div className="font-bold text-white mt-0.5">{project.role}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">TIMELINE</div>
                    <div className="font-bold text-white mt-0.5">{project.year}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">TECHNOLOGY STACK</div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 text-[10px] text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Technical Highlights */}
                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div className="text-[10px] text-[#00F0FF] uppercase tracking-wider">
                    ARCHITECTURE HIGHLIGHTS
                  </div>
                  {project.caseStudy.techHighlights.map((th, idx) => (
                    <div key={idx} className="flex justify-between text-[11px] border-b border-white/[0.04] pb-1.5">
                      <span className="text-neutral-500">{th.label}:</span>
                      <span className="text-neutral-200 text-right">{th.value}</span>
                    </div>
                  ))}
                </div>

                {/* Action Links */}
                <div className="border-t border-white/10 pt-4 space-y-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-mono text-xs font-bold text-black hover:bg-[#00F0FF] transition-colors"
                    >
                      <span>LAUNCH LIVE DEMO</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 font-mono text-xs text-white hover:border-[#00F0FF]/40 transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>VIEW CODE REPOSITORY</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Next Case study preview card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#090909] p-6 space-y-3">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">
                  UP NEXT
                </div>
                <h4 className="font-mono text-sm font-bold text-white uppercase">
                  {nextProject.title}
                </h4>
                <Link
                  href={`/work/${nextProject.slug}`}
                  data-cursor="NEXT"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#00F0FF] hover:underline pt-2"
                >
                  <span>PROCEED TO NEXT CASE STUDY</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
