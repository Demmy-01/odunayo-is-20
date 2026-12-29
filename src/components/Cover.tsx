import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { content } from "../content";
import { Img } from "./Img";
import { pageLabel } from "./SectionHeader";

export function Cover({ onOpen }: { onOpen: () => void }) {
  const { cover, site } = content;
  return (
    <section
      id="cover"
      aria-labelledby="cover-title"
      className="on-dark relative isolate flex h-screen-d min-h-[560px] flex-col overflow-hidden bg-ink text-cream lg:bg-deep"
    >
      <Img
        src={cover.image}
        alt={cover.imageAlt}
        placeholder="[COVER PHOTO]"
        tone="dark"
        loading="eager"
        fetchPriority="high"
        style={{ objectPosition: cover.imageFocus }}
        className="absolute inset-0 -z-20 h-full w-full object-cover lg:left-auto lg:w-[50%]"
      />
      {/* Flat, even scrim so the type stays readable on any photo. On wide screens the photo becomes a portrait panel on the right. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/35 lg:left-auto lg:w-[50%] lg:bg-ink/10" />

      <div className="pt-safe px-5 sm:px-10">
        <div className="flex items-center justify-between border-b border-cream/40 py-4 label">
          <span className="truncate pr-4">{site.magazineName || site.dateLine}</span>
          <span className="tabular shrink-0">{pageLabel(1)}</span>
        </div>
        {site.magazineName && <p className="mt-3 label text-cream/90">{site.dateLine}</p>}
      </div>

      <div className="mt-auto px-5 pb-safe sm:px-10">
        <motion.h1
          id="cover-title"
          className="font-display -ml-[0.04em] text-[clamp(4rem,21vw,15rem)] leading-[0.82] lg:text-[clamp(8rem,13vw,13rem)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {cover.name}
        </motion.h1>
        <div className="mt-5 flex items-end justify-between gap-4 border-t border-cream/40 pt-4 pb-8 sm:pb-12">
          <motion.p
            className="font-display text-[clamp(1.6rem,7vw,3rem)] leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {cover.line}
          </motion.p>
          <button
            type="button"
            onClick={onOpen}
            className="flex min-h-12 shrink-0 items-center gap-2 border border-cream bg-cream px-5 text-base font-semibold text-burgundy transition-colors duration-150 hover:bg-transparent hover:text-cream active:bg-transparent active:text-cream"
          >
            {cover.openLabel}
            <ArrowDown aria-hidden="true" size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
