"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDeviceTier } from "@/hooks/useDeviceTier";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const { isTouch } = useDeviceTier();
  const [mounted, setMounted] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    setMounted(true);
    if (reducedMotion || isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Check hovered element
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          "[data-cursor], button, a, input, textarea, [role='button']"
        ) as HTMLElement | null;

        if (interactive) {
          setIsHovered(true);
          const customText = interactive.getAttribute("data-cursor");
          setCursorText(customText || "");
        } else {
          setIsHovered(false);
          setCursorText("");
        }
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Smooth lerp loop with responsive tracking
    let animationFrameId: number;
    const render = () => {
      const ease = 0.35; // Fast responsive tracking
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      animationFrameId = requestAnimationFrame(render);
    };
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion, isTouch]);

  if (!mounted || reducedMotion || isTouch || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Inner Pinpoint Dot */}
      <div
        ref={dotRef}
        className={`pointer-events-none fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#00F0FF] transition-transform duration-100 ${
          isHovered ? "scale-125 bg-white" : "scale-100"
        }`}
        style={{ willChange: "transform" }}
      />

      {/* Outer Magnetic Ring */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 flex items-center justify-center rounded-full border border-[#00F0FF]/40 bg-[#00F0FF]/[0.03] backdrop-blur-[1px] transition-[width,height,background-color,border-color,opacity] duration-150 ease-out ${
          cursorText
            ? "h-16 w-16 -ml-8 -mt-8 bg-[#00F0FF]/15 border-[#00F0FF]/80 text-[#00F0FF]"
            : isHovered
            ? "h-10 w-10 -ml-5 -mt-5 border-[#00F0FF] bg-[#00F0FF]/10 scale-105"
            : isClicking
            ? "h-6 w-6 -ml-3 -mt-3 border-[#00F0FF] scale-90"
            : "h-7 w-7 -ml-3.5 -mt-3.5 opacity-60"
        }`}
        style={{ willChange: "transform" }}
      >
        {cursorText && (
          <span className="pointer-events-none text-[9px] font-mono font-bold tracking-widest uppercase text-white animate-fade-in select-none">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
