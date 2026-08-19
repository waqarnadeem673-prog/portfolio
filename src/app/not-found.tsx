import React from "react";
import Link from "next/link";
import { ArrowLeft, Terminal, AlertTriangle } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between">
      <CustomCursor />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-32 text-center">
        <div className="mx-auto max-w-lg space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400 mb-2">
            <AlertTriangle className="h-8 w-8" />
          </div>

          <div className="font-mono text-xs text-[#00F0FF] uppercase tracking-widest">
            ERROR 404 // ROUTE TERMINATED
          </div>

          <h1 className="font-mono text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            SYSTEM NODE NOT FOUND
          </h1>

          <p className="text-sm text-neutral-400 font-mono leading-relaxed">
            The requested route or system address does not exist on this cluster. Verify URI or return to the main orchestration dashboard.
          </p>

          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-mono text-xs font-bold text-black hover:bg-[#00F0FF] transition-all shadow-[0_0_25px_rgba(0,240,255,0.3)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>RETURN TO HOME BASE</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
