"use client";

import { GALLERY_INTRO } from "@/lib/gallery";
import { GalleryGlobeScene } from "@/components/three/GalleryGlobeScene";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GoldDust } from "@/components/ui/GoldDust";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryHero({ plateCount }: { plateCount: number }) {
  return (
    // lg:min-h only gives the globe vertical room. The copy below is untouched
    // and still starts at the top — the extra height falls after it.
    <section className="relative overflow-hidden pb-6 lg:min-h-[34rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      {/* `invisible lg:visible`, NOT `hidden lg:block` — display:none gives the
          canvas a 0x0 buffer and spawns a fresh WebGL context on every
          breakpoint cross, which is what blocked the page in MlaLogoSpin3D. */}
      <GalleryGlobeScene
        plateCount={plateCount}
        className="pointer-events-none invisible absolute -right-12 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 opacity-95 lg:visible"
      />

      <GoldDust density={0.6} />

      <div className="shell !mx-auto relative w-full max-w-[76rem]">
        <div className="mb-5 flex items-center gap-4 sm:mb-6">
          <div className="inline-block">
            <span className="eyebrow text-[var(--gold)]">{GALLERY_INTRO.eyebrow}</span>
            <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
          </div>
        </div>

        <div className="max-w-[48rem]">
          <AnimatedText
            as="h1"
            variant="char"
            mode="mount"
            text={GALLERY_INTRO.title}
            accent={[...GALLERY_INTRO.accent]}
            className="display-lg text-ink-strong"
          />

          <Reveal
            as="p"
            delay={0.3}
            className="mt-5 max-w-[44rem] text-[0.9375rem] leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 md:text-lg"
          >
            {GALLERY_INTRO.description}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
