import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Lock, RotateCcw } from "lucide-react";
import { content } from "../content";
import { useProgress } from "../lib/progress";
import { scrollToSection } from "../lib/scroll";
import { Img } from "./Img";
import { SectionHeader } from "./SectionHeader";

const HOLD_MS = 2000;
const RING_R = 46;
const RING_C = 2 * Math.PI * RING_R;

function LockedPanel() {
  const s = content.surprise;
  const { progress, update } = useProgress();
  const steps = [
    { done: progress.videoPlayed, label: s.stepVideo, target: "video" },
    { done: progress.voicesPlayed.length > 0, label: s.stepVoice, target: "voices" },
  ];
  const doneCount = steps.filter((x) => x.done).length;

  return (
    <div className="mx-auto max-w-[560px]">
      <div className="flex items-center gap-3 text-burgundy">
        <Lock aria-hidden="true" size={22} strokeWidth={1.5} />
        <p className="font-display text-3xl">{s.lockedTitle}</p>
      </div>
      <p className="mt-3 text-lg text-ink/80">{s.lockedIntro}</p>

      <div className="mt-8 flex items-center gap-4" aria-hidden="true">
        <div className="flex h-1.5 flex-1 bg-ink/15">
          <div className="h-full bg-burgundy transition-[width] duration-300" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
        </div>
        <span className="label tabular text-ink/70">
          {doneCount} / {steps.length}
        </span>
      </div>

      <ol className="mt-6 border-t border-ink">
        {steps.map((step, i) => (
          <li key={step.target} className="flex items-center gap-4 border-b border-rule py-4">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                step.done ? "border-burgundy bg-burgundy text-cream" : "border-ink/40 text-ink/70"
              }`}
              aria-hidden="true"
            >
              {step.done ? <Check size={18} strokeWidth={2} /> : <span className="font-display text-lg">{i + 1}</span>}
            </span>
            <span className="flex-1 text-base">
              {step.label}
              <span className="sr-only">{step.done ? " (done)" : " (not done yet)"}</span>
            </span>
            {!step.done && (
              <button
                type="button"
                onClick={() => scrollToSection(step.target)}
                className="flex min-h-11 items-center gap-1 px-2 text-base font-semibold text-burgundy underline decoration-1 underline-offset-4"
              >
                {s.goLabel}
                <ArrowRight aria-hidden="true" size={16} />
              </button>
            )}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => update({ surpriseSkipped: true })}
        className="mt-8 min-h-12 border border-ink px-5 text-base font-semibold transition-colors duration-150 hover:bg-ink hover:text-cream"
      >
        {s.skipLabel}
      </button>
    </div>
  );
}

function Envelope({ onOpen }: { onOpen: () => void }) {
  const s = content.surprise;
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const raf = useRef<number | null>(null);
  const startAt = useRef(0);
  const done = useRef(false);

  const stop = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
    setHolding(false);
    if (!done.current) setProgress(0);
  }, []);

  const tick = useCallback(() => {
    const p = Math.min(1, (performance.now() - startAt.current) / HOLD_MS);
    setProgress(p);
    if (p >= 1) {
      done.current = true;
      raf.current = null;
      setHolding(false);
      try {
        navigator.vibrate?.(40);
      } catch {
        /* not supported */
      }
      onOpen();
      return;
    }
    raf.current = requestAnimationFrame(tick);
  }, [onOpen]);

  const start = useCallback(() => {
    if (done.current || raf.current !== null) return;
    startAt.current = performance.now();
    setHolding(true);
    raf.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => () => stop(), [stop]);

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        className="no-callout relative block w-full max-w-[400px] touch-none select-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          start();
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            start();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") stop();
        }}
        onBlur={stop}
        aria-label={`${s.holdLabel}. Press and hold for two seconds.`}
        aria-describedby="hold-status"
      >
        {/* Flat envelope: body, two side folds, the top flap and a gold seal. */}
        <svg viewBox="0 0 400 280" className="block h-auto w-full" aria-hidden="true">
          <rect x="0" y="0" width="400" height="280" fill="#6B1523" />
          <polygon points="0,280 200,140 400,280" fill="#5A1019" />
          <polygon points="0,0 0,280 170,150" fill="#61121E" />
          <polygon points="400,0 400,280 230,150" fill="#61121E" />
          <polygon points="0,0 400,0 200,160" fill="#4A0A0C" />
          <line x1="0" y1="0.5" x2="400" y2="0.5" stroke="#D4AF37" strokeWidth="1" />
        </svg>
        <span className="absolute top-[57%] left-1/2 flex h-[34%] max-h-[128px] min-h-[96px] -translate-x-1/2 -translate-y-1/2 items-center justify-center" style={{ aspectRatio: "1 / 1" }}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r={RING_R} fill="none" stroke="#F8F8F2" strokeOpacity="0.25" strokeWidth="3" />
            <circle
              cx="50"
              cy="50"
              r={RING_R}
              fill="none"
              stroke="#D4AF37"
              strokeWidth="3"
              strokeDasharray={RING_C}
              strokeDashoffset={RING_C * (1 - progress)}
            />
          </svg>
          <span
            className="flex h-[74%] w-[74%] items-center justify-center rounded-full bg-gold font-display text-[2.4rem] leading-none text-deep transition-transform duration-150"
            style={{ transform: `scale(${holding ? 0.94 : 1})` }}
            aria-hidden="true"
          >
            {content.site.herName.charAt(0)}
          </span>
        </span>
      </button>
      <p id="hold-status" className="mt-6 text-center text-base font-semibold text-burgundy" aria-live="polite">
        {holding ? s.holdingLabel : s.holdLabel}
      </p>
    </div>
  );
}

function Letter({ onReadAgain }: { onReadAgain: () => void }) {
  const s = content.surprise;
  const reduce = useReducedMotion();
  const lineDelay = reduce ? 0 : 1.1;
  const after = s.message.length * lineDelay + (reduce ? 0 : 0.4);

  return (
    <div className="mx-auto max-w-[640px]">
      <div className="border-t-2 border-b border-burgundy border-b-rule py-10 sm:py-14">
        {s.message.map((line, i) => (
          <motion.p
            key={i}
            className="font-display mb-6 text-[clamp(1.6rem,7vw,2.4rem)] leading-[1.25] last:mb-0"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: 0.3 + i * lineDelay }}
          >
            {line}
          </motion.p>
        ))}
        <motion.p
          className="mt-10 text-lg font-semibold text-burgundy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: after }}
        >
          {s.signOff}
        </motion.p>
      </div>

      <motion.figure
        className="mt-12"
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.8, delay: after + (reduce ? 0 : 0.6) }}
      >
        <Img
          src={s.closingPhoto}
          alt={s.closingPhotoAlt}
          placeholder="[CLOSING PHOTO]"
          className="aspect-[4/5] w-full object-cover"
        />
        <figcaption className="mt-3 border-t border-rule pt-3 text-base text-ink/80">{s.closingCaption}</figcaption>
      </motion.figure>

      <motion.div
        className="mt-10 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.4, delay: after + (reduce ? 0 : 1.2) }}
      >
        <button
          type="button"
          onClick={onReadAgain}
          className="flex min-h-12 items-center gap-2 border border-burgundy bg-burgundy px-6 text-base font-semibold text-cream transition-colors duration-150 hover:bg-cream hover:text-burgundy"
        >
          <RotateCcw aria-hidden="true" size={18} strokeWidth={1.75} />
          {s.readAgainLabel}
        </button>
      </motion.div>
    </div>
  );
}

export function Surprise({ page }: { page: number }) {
  const s = content.surprise;
  const { surpriseReady } = useProgress();
  const [opened, setOpened] = useState(false);
  const [readKey, setReadKey] = useState(0);
  const letterTop = useRef<HTMLDivElement>(null);

  return (
    <section id="surprise" aria-labelledby="surprise-title" className="bg-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-24 sm:px-10 sm:pt-24 sm:pb-32">
        <SectionHeader page={page} id="surprise-title" kicker={s.kicker} title={s.title} layout="stacked" />

        <AnimatePresence mode="wait" initial={false}>
          {!surpriseReady ? (
            <motion.div key="locked" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <LockedPanel />
            </motion.div>
          ) : !opened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <Envelope onOpen={() => setOpened(true)} />
            </motion.div>
          ) : (
            <motion.div key="letter" ref={letterTop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <Letter
                key={readKey}
                onReadAgain={() => {
                  setReadKey((k) => k + 1);
                  letterTop.current?.scrollIntoView({ block: "start", behavior: "smooth" });
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
