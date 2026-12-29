import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, TriangleAlert, Volume2, VolumeX } from "lucide-react";
import { content } from "../content";
import { SectionHeader } from "./SectionHeader";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A deck of video cards that plays like stories:
 * - starts by itself when she scrolls to it, and pauses when she scrolls away
 * - when a video ends, the card slides away and the next one plays
 * - swiping or tapping next plays the next video straight away
 *
 * There is a single <video> element for the whole deck; only its source changes.
 * iPhones only allow sound after a tap, and they remember that per element, so one
 * tap on "Tap for sound" keeps sound on for every video after it.
 * With no poster set, "#t=0.1" makes phones show the video's first frame instead of a black box.
 */
export function RandomVideos({ page }: { page: number }) {
  const r = content.randomVideos;
  const total = r.items.length;
  const reduceMotion = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [nearView, setNearView] = useState(false); // start downloading only when she is close

  const videoRef = useRef<HTMLVideoElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const autoMode = useRef(false); // the deck should be playing whenever it is on screen
  const userPaused = useRef(false); // she pressed pause herself: do not resume on scroll
  const inView = useRef(false);
  const userAction = useRef(false); // the next card change came from her tap or swipe
  const sliding = useRef(false);
  const dragged = useRef(false); // a swipe must not also count as a tap
  const indexRef = useRef(0);
  indexRef.current = index;

  // Card motion: drag sideways, tilt slightly while dragging.
  const x = useMotionValue(0);
  const opacity = useMotionValue(1);
  const rotate = useTransform(x, [-300, 0, 300], [-8, 0, 8]);

  const item = r.items[index];
  const src = item ? (item.poster ? item.src : `${item.src}#t=0.1`) : "";

  /** Play, falling back to muted playback if the phone blocks sound without a tap. */
  const tryPlay = useCallback(async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      await v.play();
    } catch (err) {
      if ((err as DOMException)?.name === "NotAllowedError" && !v.muted) {
        v.muted = true;
        setMuted(true);
        try {
          await v.play();
        } catch {
          /* still blocked: the play button remains */
        }
      }
    }
  }, []);

  const goTo = useCallback(
    async (next: number, dir: 1 | -1) => {
      if (sliding.current || next < 0 || next >= total || next === indexRef.current) {
        void animate(x, 0, { duration: 0.2 });
        return;
      }
      sliding.current = true;
      videoRef.current?.pause();
      if (!reduceMotion) {
        const width = deckRef.current?.offsetWidth ?? 360;
        await Promise.all([
          animate(x, -dir * width * 1.2, { duration: 0.22, ease: "easeIn" }),
          animate(opacity, 0, { duration: 0.22 }),
        ]);
      }
      setError(false);
      setProgress(0);
      setIndex(next);
      x.set(0);
      if (!reduceMotion) {
        opacity.set(0);
        void animate(opacity, 1, { duration: 0.2 });
      } else {
        opacity.set(1);
      }
      sliding.current = false;
    },
    [total, reduceMotion, x, opacity],
  );

  // A new card: play it straight away if the deck is in playing mode.
  useEffect(() => {
    // She chose this card herself, so she is looking at it: play even if the deck is partly scrolled off.
    if (autoMode.current && (inView.current || userAction.current)) void tryPlay();
    userAction.current = false;
  }, [index, tryPlay]);

  // Start when the deck comes on screen, pause when it leaves.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || !("IntersectionObserver" in window)) {
      setNearView(true);
      return;
    }
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setNearView(true), { rootMargin: "800px 0px" });
    const seen = new IntersectionObserver(
      ([e]) => {
        // "On screen" means at least 40% of the deck is visible.
        const visible = e.isIntersecting && e.intersectionRatio >= 0.4;
        inView.current = visible;
        if (visible) {
          if (!userPaused.current && (autoMode.current || !reduceMotion)) {
            autoMode.current = true;
            void tryPlay();
          }
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: [0, 0.4] },
    );
    near.observe(deck);
    seen.observe(deck);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, [reduceMotion, tryPlay]);

  // The source only appears once she is near; if the deck is already on screen by then, start it.
  useEffect(() => {
    if (nearView && autoMode.current && inView.current && !userPaused.current) void tryPlay();
  }, [nearView, tryPlay]);

  /** She moved to another card herself: that video plays immediately. */
  const userGo = (dir: 1 | -1) => {
    autoMode.current = true;
    userPaused.current = false;
    userAction.current = true;
    void goTo(index + dir, dir);
  };

  const restart = () => {
    autoMode.current = true;
    userPaused.current = false;
    userAction.current = true;
    if (index === 0) {
      const v = videoRef.current;
      if (v) v.currentTime = 0;
      void tryPlay();
    } else {
      void goTo(0, -1);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v || error) return;
    if (v.paused) {
      autoMode.current = true;
      userPaused.current = false;
      void tryPlay();
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    // Calling play() inside this tap is what unlocks sound on iPhone for every later video,
    // so call it even when the video is already playing (then it changes nothing).
    if (!nextMuted && !error) {
      autoMode.current = true;
      userPaused.current = false;
      void tryPlay();
    }
  };

  const onDragEnd = (info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -90 && index < total - 1) userGo(1);
    else if (swipe > 90 && index > 0) userGo(-1);
    else void animate(x, 0, { type: "spring", stiffness: 500, damping: 35 });
  };

  if (total === 0) return null;
  const last = index === total - 1;
  const finished = last && progress >= 1 && !playing;

  return (
    <section id="random" aria-labelledby="random-title" className="on-dark overflow-hidden bg-burgundy text-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader page={page} id="random-title" kicker={r.kicker} title={r.title} intro={r.intro} layout="centered" dark />

        <div
          className="mx-auto w-full max-w-[min(400px,calc(68svh*9/16))]"
          role="group"
          aria-roledescription="carousel"
          aria-label={r.title}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" && !last) userGo(1);
            if (e.key === "ArrowLeft" && index > 0) userGo(-1);
          }}
        >
          <div ref={deckRef} className="relative aspect-[9/16] w-full">
            {/* The cards waiting underneath. */}
            {[2, 1].map((depth) =>
              index + depth < total ? (
                <div
                  key={`under-${depth}`}
                  aria-hidden="true"
                  className={`absolute inset-0 border border-ink/20 ${depth === 2 ? "bg-[#E4DFD2]" : "bg-[#EFEBE0]"}`}
                  style={{ transform: `translate(${depth * 8}px, ${depth * 8}px) rotate(${depth === 1 ? 1.5 : -1.5}deg)` }}
                />
              ) : null,
            )}

            <motion.article
              className="on-dark absolute inset-0 cursor-grab touch-pan-y overflow-hidden border border-ink/20 bg-ink text-cream active:cursor-grabbing"
              style={{ x, rotate, opacity }}
              drag="x"
              dragElastic={0.7}
              onTapStart={() => (dragged.current = false)}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={(_, info) => onDragEnd(info)}
              onTap={() => {
                if (!dragged.current) togglePlay();
              }}
              aria-roledescription="slide"
              aria-label={`${r.title}: ${index + 1} of ${total}${item?.caption ? `. ${item.caption}` : ""}`}
            >
              <video
                ref={videoRef}
                src={nearView ? src : undefined}
                poster={item?.poster || undefined}
                preload={nearView ? "auto" : "none"}
                playsInline
                controlsList="nodownload"
                disablePictureInPicture
                className="pointer-events-none absolute inset-0 h-full w-full bg-ink object-cover"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                onEnded={() => {
                  setPlaying(false);
                  if (indexRef.current < total - 1) void goTo(indexRef.current + 1, 1);
                  else setProgress(1);
                }}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration) setProgress(v.currentTime / v.duration);
                }}
                onError={() => {
                  // Skip a broken file automatically while the deck is playing.
                  setError(true);
                  const at = indexRef.current;
                  if (autoMode.current && inView.current && at < total - 1) {
                    window.setTimeout(() => {
                      if (indexRef.current === at) void goTo(at + 1, 1);
                    }, 1200);
                  }
                }}
              />

              {/* Top strip: counter. */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-ink px-4 py-3">
                <span className="label text-gold">{r.kicker}</span>
                <span className="label tabular text-cream/85">
                  {pad(index + 1)} / {pad(total)}
                </span>
              </div>

              {!playing && !error && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-cream text-burgundy"
                >
                  {finished ? (
                    <RotateCcw size={26} strokeWidth={1.75} />
                  ) : (
                    <Play size={28} strokeWidth={1.75} fill="currentColor" />
                  )}
                </span>
              )}

              {error && (
                <p className="absolute inset-x-0 top-12 flex items-start gap-2 bg-deep p-4 text-base">
                  <TriangleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-gold" />
                  <span className="break-all">[VIDEO FILE MISSING: {item?.src}]</span>
                </p>
              )}

              {/* Bottom: optional caption and a thin progress line. */}
              <div className="absolute inset-x-0 bottom-0">
                {item?.caption && <p className="bg-ink px-4 pt-3 pb-3 font-display text-xl leading-snug">{item.caption}</p>}
                <div className="h-1 bg-cream/20" aria-hidden="true">
                  <div className="h-full bg-gold" style={{ width: `${progress * 100}%` }} />
                </div>
              </div>
            </motion.article>

            {/* Sound switch. Sits outside the card so tapping it never pauses or swipes. */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? r.soundOnLabel : r.soundOffLabel}
              aria-pressed={!muted}
              className={`absolute top-14 right-3 z-10 flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 text-base font-semibold transition-colors duration-150 ${
                muted ? "bg-gold text-ink" : "bg-ink text-cream"
              }`}
            >
              {muted ? (
                <>
                  <VolumeX aria-hidden="true" size={18} strokeWidth={2} />
                  <span>{r.tapForSoundLabel}</span>
                </>
              ) : (
                <Volume2 aria-hidden="true" size={18} strokeWidth={2} />
              )}
            </button>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => userGo(-1)}
              disabled={index === 0}
              aria-label="Previous video"
              className="flex h-12 w-12 items-center justify-center border border-cream/50 disabled:opacity-30"
            >
              <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>

            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={finished ? restart : togglePlay}
                aria-label={`${playing ? r.pauseLabel : r.playLabel}: video ${index + 1} of ${total}`}
                className="flex h-12 min-w-12 items-center justify-center gap-2 border border-gold px-4 text-gold"
              >
                {playing ? (
                  <Pause aria-hidden="true" size={18} strokeWidth={1.75} fill="currentColor" />
                ) : (
                  <Play aria-hidden="true" size={18} strokeWidth={1.75} fill="currentColor" />
                )}
                <span className="font-display text-xl tabular" aria-live="polite">
                  {pad(index + 1)} <span className="text-gold/60">/ {pad(total)}</span>
                </span>
              </button>
              <p className="label mt-1 text-center text-cream/75">{r.swipeHint}</p>
            </div>

            {last ? (
              <button
                type="button"
                onClick={restart}
                aria-label={r.restartLabel}
                className="flex h-12 w-12 items-center justify-center border border-gold text-gold"
              >
                <RotateCcw aria-hidden="true" size={20} strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => userGo(1)}
                aria-label="Next video"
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
