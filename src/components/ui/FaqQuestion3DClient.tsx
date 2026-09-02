"use client";

import dynamic from "next/dynamic";

// The page is a Server Component, and ssr:false is not allowed there — so the
// dynamic import lives here, behind a client boundary.
const Inner = dynamic(
  () => import("@/components/ui/FaqQuestion3D").then((m) => m.FaqQuestion3D),
  { ssr: false },
);

export function FaqQuestion3DClient({ className = "" }: { className?: string }) {
  return <Inner className={className} />;
}

export default FaqQuestion3DClient;
