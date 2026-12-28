import { useRef, useState } from "react";
import { Play, TriangleAlert } from "lucide-react";
import { content } from "../content";
import { useProgress } from "../lib/progress";
import { Img } from "./Img";
import { SectionHeader } from "./SectionHeader";

export function FeatureVideo({ page }: { page: number }) {
  const v = content.video;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const { update } = useProgress();
  const portrait = v.orientation === "portrait";

  const start = () => {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    el.muted = false;
    const p = el.play();
    if (p) p.catch(() => {
      /* Playback refused (rare after a tap). Native controls stay visible so she can try again. */
    });
  };

  return (
    <section id="video" aria-labelledby="video-title" className="on-dark bg-ink text-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader
          page={page}
          id="video-title"
          kicker={v.kicker}
          title={v.title}
          intro={v.intro}
          layout="split"
          dark
        />

        <div
          className={`relative mx-auto bg-deep ${
            portrait ? "aspect-[9/16] w-full max-w-[min(100%,calc(78svh*9/16))]" : "aspect-video w-full"
          }`}
        >
          <video
            ref={videoRef}
            src={v.src}
            preload="metadata"
            playsInline
            controls={started}
            controlsList="nodownload"
            className="absolute inset-0 h-full w-full bg-ink object-contain"
            onPlay={() => update({ videoPlayed: true })}
            onError={() => setError(true)}
            aria-label={v.title}
          />

          {!started && (
            <button
              type="button"
              onClick={start}
              className="group absolute inset-0 flex h-full w-full items-center justify-center"
              aria-label={v.playLabel}
            >
              <Img
                src={v.poster}
                alt={v.posterAlt}
                placeholder="[VIDEO POSTER]"
                tone="dark"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute bottom-0 left-0 flex items-center gap-4 bg-burgundy py-4 pr-6 pl-4 text-cream transition-colors duration-150 group-hover:bg-deep">
                <span className="flex h-14 w-14 items-center justify-center border border-gold text-gold">
                  <Play aria-hidden="true" size={26} strokeWidth={1.75} fill="currentColor" />
                </span>
                <span className="text-left">
                  <span className="block label text-gold">{content.site.yourName}</span>
                  <span className="mt-1 block font-display text-2xl leading-none">{v.playLabel}</span>
                </span>
              </span>
            </button>
          )}

          {error && (
            <p className="absolute top-0 right-0 left-0 flex items-start gap-2 bg-deep p-4 text-base text-cream">
              <TriangleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>[VIDEO FILE MISSING: {v.src}]</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
