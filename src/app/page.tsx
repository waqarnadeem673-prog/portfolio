"use client";

import React, { useState, useCallback } from "react";
import { Preloader } from "@/components/animations/Preloader";
import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Philosophy } from "@/components/sections/Philosophy";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Architecture } from "@/components/sections/Architecture";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Services } from "@/components/sections/Services";
import { FutureTech } from "@/components/sections/FutureTech";
import { InteractiveCode } from "@/components/sections/InteractiveCode";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const handleLoadingComplete = useCallback(() => {
    // Finished preloader
  }, []);

  return (
    <>
      {/* Cinematic Startup Preloader (Overlays screen and slides up on completion) */}
      <Preloader onComplete={handleLoadingComplete} />

      {/* Main Experience Content */}
      <div className="relative w-full">
        <Navbar />

        <main className="relative flex flex-col w-full overflow-hidden">
          <Hero />
          <Statement />
          <Stats />
          <About />
          <Philosophy />
          <FeaturedProject />
          <ProjectsShowcase />
          <Architecture />
          <Skills />
          <Experience />
          <Services />
          <FutureTech />
          <InteractiveCode />
          <GitHubActivity />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
