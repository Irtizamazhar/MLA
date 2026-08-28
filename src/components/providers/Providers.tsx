"use client";

import { ThemeProvider } from "next-themes";

import { silenceThreeWarnings } from "@/lib/silence-three-warnings";

import { SmoothScroll } from "./SmoothScroll";

// Runs at module scope so the filter is installed before any <Canvas> mounts
// and constructs fiber's internal THREE.Clock.
silenceThreeWarnings();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="mla-theme"
      // Transitions are wanted here: the palette cross-fades on theme change.
      disableTransitionOnChange={false}
    >
      <SmoothScroll>{children}</SmoothScroll>
    </ThemeProvider>
  );
}
