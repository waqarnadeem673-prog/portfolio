"use client";

import React, { useRef } from "react";

interface MagneticProps {
  children: React.ReactElement;
  strength?: number;
  textStrength?: number;
}

/**
 * Clean magnetic wrapper that maintains rock-solid button positioning
 * without displacing click targets or causing cursor misalignment.
 */
export function Magnetic({ children }: MagneticProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={elementRef}
      className="inline-block transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.98]"
    >
      {children}
    </div>
  );
}
