import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { content, type Clip } from "../content";
import { useDialog } from "../lib/useDialog";
import { Img } from "./Img";
import { SectionHeader } from "./SectionHeader";

const pad = (n: number) => String(n).padStart(2, "0");

function ClipPlayer({ clip, index, total, onClose }: { clip: Clip; index: number; total: number; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState(false);
  useDialog(true, dialogRef, onClose, closeRef);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={clip.title}
      tabIndex={-1}
      className="on-dark fixed inset-0 z-50 flex flex-col bg-ink text-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="pt-safe">
        <div className="flex items-center justify-between px-4 py-2 sm:px-8">
          <p className="label tabular text-cream/85">
            {pad(index + 1)} / {pad(total)}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="-mr-2 flex h-12 w-12 items-center justify-center"
          >
            <X aria-hidden="true" size={28} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        <video
          key={clip.src}
          src={clip.src}
          poster={clip.poster}
          preload="metadata"
          playsInline
          controls
          autoPlay
          controlsList="nodownload"
          onError={() => setError(true)}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {error && (
          <p className="absolute inset-x-0 top-0 bg-deep p-4 text-base">[CLIP FILE MISSING: {clip.src}]</p>
        )}
      </div>
      <div className="pb-safe">
        <p className="border-t border-cream/20 px-4 pt-3 pb-5 font-display text-2xl sm:px-8">{clip.title}</p>
      </div>
    </motion.div>
  );
}

export function Clips({ page }: { page: number }) {
  const c = content.clips;
  const [open, setOpen] = useState<number | null>(null);
  const rowRef = useRef<HTMLUListElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: dir * row.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <section id="clips" aria-labelledby="clips-title" className="on-dark bg-burgundy text-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 sm:px-10 sm:pt-24">
        <SectionHeader page={page} id="clips-title" kicker={c.kicker} title={c.title} intro={c.intro} layout="offset" dark />
      </div>

      <div className="relative mx-auto max-w-[1200px] pb-20 sm:pb-28">
        <ul
          ref={rowRef}
          className="no-scrollbar flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 sm:scroll-px-10 sm:gap-6 sm:px-10"
          aria-label={c.items.length > 1 ? `${c.items.length} clips. Scroll sideways for more.` : "Clips"}
        >
          {c.items.map((clip, i) => {
            const wide = i % 2 === 1;
            return (
              <li
                key={i}
                className={`shrink-0 snap-start ${wide ? "mt-10 w-[64%] sm:w-[300px]" : "w-[76%] sm:w-[360px]"}`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group block w-full text-left"
                  aria-label={`Play clip ${i + 1}: ${clip.title}`}
                >
                  <span className="relative block overflow-hidden bg-deep">
                    <Img
                      src={clip.poster}
                      alt={clip.posterAlt}
                      placeholder={`[CLIP ${i + 1} POSTER]`}
                      tone="dark"
                      className={`${wide ? "aspect-[4/5]" : "aspect-[3/4]"} w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]`}
                    />
                    <span className="absolute bottom-0 left-0 flex h-14 w-14 items-center justify-center bg-cream text-burgundy">
                      <Play aria-hidden="true" size={22} strokeWidth={1.75} fill="currentColor" />
                    </span>
                  </span>
                  <span className="mt-3 flex gap-3 border-t border-cream/30 pt-3">
                    <span className="font-display text-gold tabular">{pad(i + 1)}</span>
                    <span className="font-display text-xl leading-snug">{clip.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
          <li aria-hidden="true" className="w-1 shrink-0" />
        </ul>

        {c.items.length > 1 && (
        <div className="mt-6 flex justify-end gap-2 px-5 sm:px-10">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll clips left"
            className="flex h-12 w-12 items-center justify-center border border-cream/40"
          >
            <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll clips right"
            className="flex h-12 w-12 items-center justify-center border border-cream/40"
          >
            <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>
        )}
      </div>

      <AnimatePresence>
        {open !== null && (
          <ClipPlayer clip={c.items[open]} index={open} total={c.items.length} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
