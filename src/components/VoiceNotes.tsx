import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Pause, Play } from "lucide-react";
import { content, type VoiceNote } from "../content";
import { formatTime } from "../lib/media";
import { useProgress } from "../lib/progress";
import { Img } from "./Img";
import { SectionHeader } from "./SectionHeader";

const BARS = 30;

/** Deterministic bar heights from the file name, so each note has its own steady shape. */
function barsFor(seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const out: number[] = [];
  for (let i = 0; i < BARS; i++) {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    const r = ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    const envelope = 0.55 + 0.45 * Math.sin((i / (BARS - 1)) * Math.PI);
    out.push(Math.max(0.14, Math.min(1, (0.25 + r * 0.75) * envelope)));
  }
  return out;
}

function VoiceRow({
  note,
  index,
  highlighted,
  onEnded,
  onStart,
}: {
  note: VoiceNote;
  index: number;
  highlighted: boolean;
  onEnded: () => void;
  onStart: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const rowRef = useRef<HTMLLIElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState(false);
  const { markVoicePlayed } = useProgress();
  const bars = useMemo(() => barsFor(note.src), [note.src]);
  const progress = duration > 0 ? current / duration : 0;

  useEffect(() => {
    if (highlighted) rowRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [highlighted]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setError(true));
    else a.pause();
  };

  const seekTo = (fraction: number) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    a.currentTime = Math.max(0, Math.min(duration - 0.05, fraction * duration));
    setCurrent(a.currentTime);
    if (a.paused) a.play().catch(() => setError(true));
  };

  const onWaveClick = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seekTo((e.clientX - r.left) / r.width);
  };

  const onWaveKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    const step = e.key === "ArrowRight" ? 5 : e.key === "ArrowLeft" ? -5 : 0;
    if (e.key === "Home") a.currentTime = 0;
    else if (e.key === "End") a.currentTime = Math.max(0, duration - 0.05);
    else if (step) a.currentTime = Math.max(0, Math.min(duration - 0.05, a.currentTime + step));
    else return;
    e.preventDefault();
    setCurrent(a.currentTime);
  };

  return (
    <li
      ref={rowRef}
      className={`grid grid-cols-[64px_1fr] gap-x-4 gap-y-3 border-b border-rule py-6 pl-3 transition-colors duration-200 sm:grid-cols-[88px_1fr] sm:gap-x-6 ${
        highlighted ? "border-l-4 border-l-burgundy bg-[#EFEBE0]" : "border-l-4 border-l-transparent"
      }`}
    >
      <audio
        ref={audioRef}
        src={note.src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => {
          setPlaying(true);
          markVoicePlayed(note.src);
          onStart();
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setCurrent(0);
          onEnded();
        }}
        onError={() => setError(true)}
      />

      <Img
        src={note.photo}
        alt={note.photoAlt}
        placeholder={`[PHOTO]`}
        className="row-span-2 aspect-square w-full object-cover [&:not(img)]:p-1 [&_span.break-all]:hidden"
      />

      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          {highlighted && <p className="label mb-1 text-burgundy">{content.voices.upNextLabel}</p>}
          <h3 className="font-display text-[1.75rem] leading-tight break-words sm:text-[2.25rem]">{note.name}</h3>
          {error && <p className="mt-1 text-sm text-burgundy">[VOICE FILE MISSING: {note.src}]</p>}
        </div>
        <span className="label tabular shrink-0 pt-2 text-ink/70" aria-hidden="true">
          {pad(index + 1)}
        </span>
      </div>

      <div className="col-start-2 flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} voice note from ${note.name}`}
          className={`flex h-12 w-12 shrink-0 items-center justify-center border transition-colors duration-150 ${
            playing ? "border-burgundy bg-burgundy text-cream" : "border-ink text-ink hover:bg-ink hover:text-cream"
          }`}
        >
          {playing ? (
            <Pause aria-hidden="true" size={20} strokeWidth={1.75} fill="currentColor" />
          ) : (
            <Play aria-hidden="true" size={20} strokeWidth={1.75} fill="currentColor" />
          )}
        </button>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Position in voice note from ${note.name}`}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(current)}
          aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
          onClick={onWaveClick}
          onKeyDown={onWaveKey}
          className="flex h-12 min-w-0 flex-1 cursor-pointer touch-manipulation items-center gap-[3px]"
        >
          {bars.map((b, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`min-w-0 flex-1 ${i / BARS < progress ? "bg-burgundy" : "bg-ink/35"}`}
              style={{ height: `${Math.round(b * 100)}%` }}
            />
          ))}
        </div>

        <span className="tabular w-11 shrink-0 text-right text-sm text-ink/80">
          {playing || current > 0 ? formatTime(current) : duration ? formatTime(duration) : "--:--"}
        </span>
      </div>
    </li>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export function VoiceNotes({ page }: { page: number }) {
  const v = content.voices;
  const [highlight, setHighlight] = useState<number | null>(null);

  return (
    <section id="voices" aria-labelledby="voices-title" className="bg-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader page={page} id="voices-title" kicker={v.kicker} title={v.title} intro={v.intro} layout="centered" />
        <ol className="mx-auto max-w-[760px] border-t border-ink">
          {v.items.map((note, i) => (
            <VoiceRow
              key={note.src + i}
              note={note}
              index={i}
              highlighted={highlight === i}
              onStart={() => setHighlight(null)}
              onEnded={() => setHighlight(i + 1 < v.items.length ? i + 1 : null)}
            />
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          {highlight !== null ? `${v.upNextLabel}: ${v.items[highlight]?.name}` : ""}
        </p>
      </div>
    </section>
  );
}
