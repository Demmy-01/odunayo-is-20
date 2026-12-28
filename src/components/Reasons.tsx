import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { content } from "../content";
import { SectionHeader } from "./SectionHeader";

const pad = (n: number) => String(n).padStart(2, "0");

export function Reasons({ page }: { page: number }) {
  const r = content.reasons;
  const total = r.items.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);

  const go = (d: 1 | -1) => {
    const next = index + d;
    if (next < 0 || next >= total) return;
    setDir(d);
    setIndex(next);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -90) go(1);
    else if (swipe > 90) go(-1);
  };

  const last = index === total - 1;

  return (
    <section id="reasons" aria-labelledby="reasons-title" className="on-dark overflow-hidden bg-burgundy text-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader page={page} id="reasons-title" kicker={r.kicker} title={r.title} intro={r.intro} layout="centered" dark />

        <div
          className="mx-auto max-w-[420px]"
          role="group"
          aria-roledescription="carousel"
          aria-label={r.title}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <div className="relative aspect-[4/5] w-full">
            {/* The two cards waiting underneath. */}
            {[2, 1].map((depth) =>
              index + depth < total ? (
                <div
                  key={`under-${depth}`}
                  aria-hidden="true"
                  className={`absolute inset-0 border border-ink/15 ${depth === 2 ? "bg-[#E4DFD2]" : "bg-[#EFEBE0]"}`}
                  style={{ transform: `translate(${depth * 8}px, ${depth * 8}px) rotate(${depth === 1 ? 1.5 : -1.5}deg)` }}
                />
              ) : null,
            )}

            <AnimatePresence initial={false} custom={dir}>
              <motion.article
                key={index}
                custom={dir}
                className="absolute inset-0 flex cursor-grab touch-pan-y flex-col border border-ink/15 bg-cream p-6 text-ink active:cursor-grabbing sm:p-8"
                drag="x"
                dragSnapToOrigin
                dragElastic={0.7}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
                exit={{ x: dir * -360, opacity: 0, rotate: dir * -6, transition: { duration: 0.25 } }}
                whileDrag={{ rotate: 0 }}
                transition={{ duration: 0.25 }}
                aria-roledescription="slide"
                aria-label={`Reason ${index + 1} of ${total}`}
              >
                <div className="flex items-center justify-between border-b border-rule pb-3">
                  <span className="label text-burgundy">{r.kicker}</span>
                  <span className="label tabular text-ink/70">
                    {pad(index + 1)} / {pad(total)}
                  </span>
                </div>
                <p
                  aria-hidden="true"
                  className="font-display mt-4 text-[clamp(4rem,22vw,6.5rem)] leading-none text-burgundy"
                >
                  {pad(index + 1)}
                </p>
                <p className="font-display mt-auto text-[clamp(1.75rem,8vw,2.5rem)] leading-[1.15] break-words">
                  {r.items[index]}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous reason"
              className="flex h-12 w-12 items-center justify-center border border-cream/50 disabled:opacity-30"
            >
              <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>
            <div className="text-center">
              <p className="font-display text-2xl tabular" aria-live="polite">
                {pad(index + 1)} <span className="text-cream/60">/ {pad(total)}</span>
              </p>
              <p className="label mt-1 text-cream/75">{r.swipeHint}</p>
            </div>
            {last ? (
              <button
                type="button"
                onClick={() => {
                  setDir(-1);
                  setIndex(0);
                }}
                aria-label={r.restartLabel}
                className="flex h-12 w-12 items-center justify-center border border-gold text-gold"
              >
                <RotateCcw aria-hidden="true" size={20} strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next reason"
                className="flex h-12 w-12 items-center justify-center border border-cream/50"
              >
                <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
