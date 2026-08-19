"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Mail, Send, CheckCircle2, ArrowRight, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";
import { socialLinks } from "@/data/socials";
import { Magnetic } from "@/components/animations/Magnetic";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Full Stack Product Architecture",
    budget: "$25k - $50k",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { playClick, playHover, playSuccess } = useSoundEffects();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please complete all required fields (Name, Email, Message).");
      return;
    }

    setStatus("submitting");

    // Simulated API dispatch with realistic latency
    setTimeout(() => {
      setStatus("success");
      playSuccess();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#00F0FF", "#6366F1", "#10B981", "#ffffff"],
        });
      } catch {
        // Confetti fallback
      }
    }, 1200);
  };

  const iconMap: Record<string, React.ReactNode> = {
    Github: <GithubIcon className="h-4 w-4" />,
    Linkedin: <LinkedinIcon className="h-4 w-4 text-blue-400" />,
    Twitter: <TwitterIcon className="h-4 w-4 text-cyan-400" />,
    Mail: <Mail className="h-4 w-4 text-[#00F0FF]" />,
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#00F0FF]/[0.03] blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#00F0FF]" />
            <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
              // 11 INITIATE DIALOGUE
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-6xl lg:text-7xl font-black uppercase text-white tracking-tight leading-[0.95]">
            BUILD SOMETHING <br />
            <span className="bg-gradient-to-r from-white via-[#00F0FF] to-indigo-400 bg-clip-text text-transparent">
              WORTH REMEMBERING.
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-neutral-400">
            Have a mission-critical platform, distributed system, or ambitious digital product that needs serious full-stack engineering? Let's connect.
          </p>
        </div>

        {/* 2 Column: Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6 md:p-8 space-y-6">
              <div className="font-mono text-xs text-neutral-400 uppercase tracking-wider border-b border-white/[0.06] pb-3">
                DIRECT CHANNELS
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  onMouseEnter={playHover}
                  className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/[0.04]"
                >
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <Mail className="h-4 w-4 text-[#00F0FF]" />
                    <span className="text-white font-bold">{siteConfig.author.email}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-neutral-600 group-hover:text-[#00F0FF] transition-all group-hover:translate-x-1" />
                </a>

                {socialLinks.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3 font-mono text-xs text-neutral-300 group-hover:text-white">
                      <span>{s.name}</span>
                      <span className="text-neutral-500 font-normal">({s.handle})</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-neutral-600 group-hover:text-white transition-all group-hover:translate-x-1" />
                  </a>
                ))}
              </div>
            </div>

            {/* Current Status Box */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0c] p-6 font-mono text-xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-400 font-bold">ONLINE & ACCESSIBLE</span>
              </div>
              <p className="text-neutral-400 leading-relaxed">
                Response time: usually under 24 hours. Available for remote architecture advisory, product engineering contracts, and senior technical leadership.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-[#0a0a0a] p-8 md:p-10 shadow-2xl">
              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-mono text-2xl font-bold text-white uppercase">
                    MESSAGE TRANSMITTED
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-neutral-400 leading-relaxed">
                    Thank you, {formData.name}. Your inquiry has been received. I will review your project parameters and follow up shortly.
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        projectType: "Full Stack Product Architecture",
                        budget: "$25k - $50k",
                        message: "",
                      });
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white hover:border-[#00F0FF]/40"
                  >
                    <span>SEND ANOTHER TRANSMISSION</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 font-mono text-xs text-red-300">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="font-mono text-xs font-semibold text-neutral-300 uppercase">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 focus:border-[#00F0FF] focus:bg-white/[0.06] focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="font-mono text-xs font-semibold text-neutral-300 uppercase">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. alex@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 focus:border-[#00F0FF] focus:bg-white/[0.06] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Company / Organization */}
                    <div className="space-y-2">
                      <label className="font-mono text-xs font-semibold text-neutral-300 uppercase">
                        COMPANY / VENTURE
                      </label>
                      <input
                        type="text"
                        name="company"
                        placeholder="e.g. NextCorp AI"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 focus:border-[#00F0FF] focus:bg-white/[0.06] focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Project Type */}
                    <div className="space-y-2">
                      <label className="font-mono text-xs font-semibold text-neutral-300 uppercase">
                        PROJECT SCOPE
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-[#0c0c0c] px-4 py-3 font-sans text-sm text-white focus:border-[#00F0FF] focus:outline-none transition-colors"
                      >
                        <option value="Full Stack Product Architecture">Full Stack Product Architecture</option>
                        <option value="AI & Autonomous Agent Workflows">AI & Autonomous Agent Workflows</option>
                        <option value="Distributed Backend & APIs">Distributed Backend & APIs</option>
                        <option value="Modern Next.js Frontend & WebGL">Modern Next.js Frontend & WebGL</option>
                        <option value="Technical Advisory & Code Audit">Technical Advisory & Code Audit</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="font-mono text-xs font-semibold text-neutral-300 uppercase">
                      PROJECT PARAMETERS / MESSAGE *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Describe your architecture goals, timeline, and technical challenges..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 focus:border-[#00F0FF] focus:bg-white/[0.06] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <Magnetic strength={0.3}>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      data-cursor="TRANSMIT"
                      className="group relative inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white py-4 font-mono text-xs font-bold tracking-wider text-black transition-all hover:bg-[#00F0FF] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] disabled:opacity-50"
                    >
                      {status === "submitting" ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>TRANSMITTING MESSAGE...</span>
                        </>
                      ) : (
                        <>
                          <span>TRANSMIT MESSAGE</span>
                          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
