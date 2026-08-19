"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "FULL" | "REDUCED" | "MINIMAL";

export function useDeviceTier(): { tier: DeviceTier; isTouch: boolean; isWebGLSupported: boolean } {
  const [state, setState] = useState<{ tier: DeviceTier; isTouch: boolean; isWebGLSupported: boolean }>({
    tier: "FULL",
    isTouch: false,
    isWebGLSupported: true,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const width = window.innerWidth;
    
    // Check WebGL availability
    let isWebGLSupported = false;
    try {
      const canvas = document.createElement("canvas");
      isWebGLSupported = Boolean(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      isWebGLSupported = false;
    }

    let tier: DeviceTier = "FULL";
    if (!isWebGLSupported || width < 640) {
      tier = "MINIMAL";
    } else if (width < 1024 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4)) {
      tier = "REDUCED";
    } else {
      tier = "FULL";
    }

    setState({ tier, isTouch, isWebGLSupported });
  }, []);

  return state;
}
