"use client";

import { silenceThreeWarnings } from "@/lib/silence-three-warnings";

import { SmoothScroll } from "./SmoothScroll";
import { ThemeProvider } from "./ThemeProvider";

// Runs at module scope so the filter is installed before any <Canvas> mounts
// and constructs fiber's internal THREE.Clock.
silenceThreeWarnings();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll>{children}</SmoothScroll>
    </ThemeProvider>
  );
}
