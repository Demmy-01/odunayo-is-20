import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, TriangleAlert } from "lucide-react";
import { content, type RandomVideo } from "../content";
import { SectionHeader } from "./SectionHeader";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One card in the deck: a video she taps to play or pause.
 * With no poster set, "#t=0.1" makes phones show the video's first frame instead of a black box.
 */
function VideoCard({
  item,
  index,
  total,
  onDragEnd,
  dir,
  videoRef,
  onPlayingChange,
}: {
  item: RandomVideo;
  index: number;
  total: number;
  onDragEnd: (info: PanInfo) => void;
  dir: 1 | -1;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  onPlayingChange: (playing: boolean) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const dragged = useRef(false); // a swipe must not also count as a tap
  const r = content.randomVideos;
  const src = item.poster ? item.src : `${item.src}#t=0.1`;

  // Stop playback when the card leaves the deck, and tell the deck nothing is playing.
  useEffect(() => {
    const el = videoRef.current;
    return () => {
      el?.pause();
      onPlayingChange(false);
    };
  }, [videoRef, onPlayingChange]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v || error) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  const setPlay = (p: boolean) => {
    setPlaying(p);
    onPlayingChange(p);
  };

  return (
    <motion.article
      custom={dir}
      className="on-dark absolute inset-0 cursor-grab touch-pan-y overflow-hidden border border-ink/20 bg-ink text-cream active:cursor-grabbing"
      drag="x"
      dragSnapToOrigin
      dragElastic={0.7}
      onTapStart={() => (dragged.current = false)}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={(_, info) => onDragEnd(info)}
      onTap={() => {
        if (!dragged.current) toggle();
      }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
      exit={{ x: dir * -360, opacity: 0, rotate: dir * -6, transition: { duration: 0.25 } }}
      transition={{ duration: 0.25 }}
      aria-roledescription="slide"
      aria-label={`${r.title}: ${index + 1} of ${total}${item.caption ? `. ${item.caption}` : ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={item.poster || undefined}
        preload="metadata"
        playsInline
        controlsList="nodownload"
        disablePictureInPicture
        className="pointer-events-none absolute inset-0 h-full w-full bg-ink object-cover"
        onPlay={() => setPlay(true)}
        onPause={() => setPlay(false)}
        onEnded={() => {
          setPlay(false);
          setProgress(0);
        }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
        onError={() => setError(true)}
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
          <Play size={28} strokeWidth={1.75} fill="currentColor" />
        </span>
      )}

      {error && (
        <p className="absolute inset-x-0 top-12 flex items-start gap-2 bg-deep p-4 text-base">
          <TriangleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-gold" />
          <span className="break-all">[VIDEO FILE MISSING: {item.src}]</span>
        </p>
      )}

      {/* Bottom: optional caption and a thin progress line. */}
      <div className="absolute inset-x-0 bottom-0">
        {item.caption && <p className="bg-ink px-4 pt-3 pb-3 font-display text-xl leading-snug">{item.caption}</p>}
        <div className="h-1 bg-cream/20" aria-hidden="true">
          <div className="h-full bg-gold" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </motion.article>
  );
}

export function RandomVideos({ page }: { page: number }) {
  const r = content.randomVideos;
  const total = r.items.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const goTo = (next: number, d: 1 | -1) => {
    if (next < 0 || next >= total) return;
    videoRef.current?.pause();
    setPlaying(false);
    setDir(d);
    setIndex(next);
  };
  const go = (d: 1 | -1) => goTo(index + d, d);

  const onDragEnd = (info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -90) go(1);
    else if (swipe > 90) go(-1);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  if (total === 0) return null;
  const last = index === total - 1;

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
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <div className="relative aspect-[9/16] w-full">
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

            <AnimatePresence initial={false} custom={dir} mode="wait">
              <VideoCard
                key={index}
                item={r.items[index]}
                index={index}
                total={total}
                dir={dir}
                onDragEnd={onDragEnd}
                videoRef={videoRef}
                onPlayingChange={setPlaying}
              />
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous video"
              className="flex h-12 w-12 items-center justify-center border border-cream/50 disabled:opacity-30"
            >
              <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>

            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={togglePlay}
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
              <p className="label mt-1 text-cream/75">{r.swipeHint}</p>
            </div>

            {last ? (
              <button
                type="button"
                onClick={() => goTo(0, -1)}
                aria-label={r.restartLabel}
                className="flex h-12 w-12 items-center justify-center border border-gold text-gold"
              >
                <RotateCcw aria-hidden="true" size={20} strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => go(1)}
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
