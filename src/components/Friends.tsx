import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { content } from "../content";
import type { FriendMessage } from "../messages";
import { useProgress } from "../lib/progress";
import { useDialog } from "../lib/useDialog";
import { SectionHeader } from "./SectionHeader";

const pad = (n: number) => String(n).padStart(2, "0");

interface VoiceApi {
  playingIndex: number | null;
  toggle: (i: number) => void;
}

function VoiceButton({ friend, index, voice, dark }: { friend: FriendMessage; index: number; voice: VoiceApi; dark?: boolean }) {
  if (!friend.voiceNote) return null;
  const playing = voice.playingIndex === index;
  const f = content.friends;
  return (
    <button
      type="button"
      onClick={() => voice.toggle(index)}
      aria-label={`${playing ? f.pauseLabel : f.playLabel}: ${friend.name}`}
      className={`flex h-12 w-12 shrink-0 items-center justify-center border transition-colors duration-150 ${
        dark
          ? playing
            ? "border-gold bg-gold text-ink"
            : "border-gold text-gold hover:bg-gold hover:text-ink"
          : playing
            ? "border-burgundy bg-burgundy text-cream"
            : "border-burgundy text-burgundy hover:bg-burgundy hover:text-cream"
      }`}
    >
      {playing ? (
        <Pause aria-hidden="true" size={20} strokeWidth={1.75} fill="currentColor" />
      ) : (
        <Play aria-hidden="true" size={20} strokeWidth={1.75} fill="currentColor" />
      )}
    </button>
  );
}

/** Photo that hides itself completely when the file is missing, so a friend without a photo gets the text-only layout. */
function useFriendPhoto(src: string | null) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const ok = !!src && !failed[src];
  const markFailed = useCallback(() => src && setFailed((f) => ({ ...f, [src]: true })), [src]);
  return { ok, markFailed };
}

function Reader({
  friends,
  index,
  onIndex,
  onClose,
  voice,
}: {
  friends: FriendMessage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  voice: VoiceApi;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  useDialog(true, dialogRef, onClose, closeRef);
  const friend = friends[index];
  const { ok: hasPhoto, markFailed } = useFriendPhoto(friend.photo);
  const prev = index > 0 ? friends[index - 1] : null;
  const next = index < friends.length - 1 ? friends[index + 1] : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && next) onIndex(index + 1);
      else if (e.key === "ArrowLeft" && prev) onIndex(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, next, prev, onIndex]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-name"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-cream text-ink"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.22 }}
    >
      <div className="pt-safe border-b border-rule">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-5 py-2">
          <p className="label tabular text-ink/70" aria-live="polite">
            {content.friends.title} &nbsp; {pad(index + 1)} / {pad(friends.length)}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close message"
            className="-mr-2 flex h-12 w-12 items-center justify-center"
          >
            <X aria-hidden="true" size={28} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <article className="mx-auto max-w-[720px] px-5 pt-8 pb-16">
          {hasPhoto && friend.photo && (
            <img
              src={friend.photo}
              alt={friend.name}
              onError={markFailed}
              decoding="async"
              className="mb-8 aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
            />
          )}
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-5">
            <h3 id="reader-name" className="font-display text-[clamp(2.75rem,13vw,5rem)] break-words">
              {friend.name}
            </h3>
            <VoiceButton friend={friend} index={index} voice={voice} />
          </div>
          <p className="mt-8 text-[1.1875rem] leading-[1.75] whitespace-pre-line sm:text-[1.3125rem]">
            {friend.message}
          </p>
        </article>
      </div>

      <div className="pb-safe border-t border-rule">
        <div className="mx-auto grid max-w-[720px] grid-cols-2">
          <button
            type="button"
            onClick={() => prev && onIndex(index - 1)}
            disabled={!prev}
            className="flex min-h-16 items-center gap-2 border-r border-rule px-4 text-left disabled:opacity-35"
          >
            <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0" />
            <span className="min-w-0">
              <span className="label block text-ink/70">Previous</span>
              <span className="block truncate font-display text-lg">{prev?.name ?? ""}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => next && onIndex(index + 1)}
            disabled={!next}
            className="flex min-h-16 items-center justify-end gap-2 px-4 text-right disabled:opacity-35"
          >
            <span className="min-w-0">
              <span className="label block text-ink/70">Next</span>
              <span className="block truncate font-display text-lg">{next?.name ?? ""}</span>
            </span>
            <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function FriendSpread({
  friend,
  index,
  total,
  voice,
  onRead,
}: {
  friend: FriendMessage;
  index: number;
  total: number;
  voice: VoiceApi;
  onRead: () => void;
}) {
  const { ok: hasPhoto, markFailed } = useFriendPhoto(friend.photo);
  const nameBlock = (big: boolean) => (
    <div className="flex items-start justify-between gap-4">
      <h3
        className={`font-display break-words ${
          big ? "text-[clamp(3.25rem,17vw,8rem)] leading-[0.9]" : "text-[clamp(2.75rem,13vw,5.5rem)]"
        }`}
      >
        {friend.name}
      </h3>
      <div className="pt-2">
        <VoiceButton friend={friend} index={index} voice={voice} dark />
      </div>
    </div>
  );

  const excerpt = (
    <>
      <p className="mt-6 line-clamp-5 text-lg leading-relaxed text-cream/90">{friend.message}</p>
      <button
        type="button"
        onClick={onRead}
        className="mt-6 inline-flex min-h-12 items-center gap-2 border-b border-gold pb-1 text-base font-semibold text-cream hover:text-gold"
        aria-label={`${content.friends.readMoreLabel}: message from ${friend.name}`}
      >
        {content.friends.readMoreLabel}
        <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />
      </button>
    </>
  );

  if (hasPhoto && friend.photo) {
    return (
      <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
        <div className="md:col-span-5">
          <img
            src={friend.photo}
            alt={friend.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={markFailed}
            className="aspect-[4/5] w-full bg-burgundy object-cover"
          />
        </div>
        <div className="md:col-span-7">
          <p className="label mb-4 text-gold tabular">
            {pad(index + 1)} / {pad(total)}
          </p>
          {nameBlock(false)}
          {excerpt}
        </div>
      </div>
    );
  }

  // Text-only layout for friends without a photo.
  return (
    <div className="border-t border-b border-cream/30 py-10 md:py-16">
      <p className="label mb-6 text-gold tabular">
        {pad(index + 1)} / {pad(total)}
      </p>
      {nameBlock(true)}
      <div className="md:ml-[33%] md:max-w-[60ch]">{excerpt}</div>
    </div>
  );
}

export function Friends({ page }: { page: number }) {
  const f = content.friends;
  const friends = f.messages;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [reading, setReading] = useState<number | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { markVoicePlayed } = useProgress();

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i >= friends.length) return;
      setDir(i > index ? 1 : -1);
      setIndex(i);
    },
    [index, friends.length],
  );

  const toggle = useCallback(
    (i: number) => {
      const a = audioRef.current;
      const src = friends[i]?.voiceNote;
      if (!a || !src) return;
      if (playingIndex === i && !a.paused) {
        a.pause();
        return;
      }
      if (a.dataset.index !== String(i)) {
        a.src = src;
        a.dataset.index = String(i);
      }
      a.play().catch(() => setPlayingIndex(null));
    },
    [friends, playingIndex],
  );

  const voice: VoiceApi = { playingIndex, toggle };

  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 60 || Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
    goTo(info.offset.x < 0 ? index + 1 : index - 1);
  };

  if (friends.length === 0) return null;
  const friend = friends[index];

  return (
    <section id="friends" aria-labelledby="friends-title" className="on-dark bg-deep text-cream">
      <audio
        ref={audioRef}
        preload="none"
        onPlay={(e) => {
          const i = Number(e.currentTarget.dataset.index);
          setPlayingIndex(i);
          const src = friends[i]?.voiceNote;
          if (src) markVoicePlayed(src);
        }}
        onPause={() => setPlayingIndex(null)}
        onEnded={() => setPlayingIndex(null)}
      />
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader page={page} id="friends-title" kicker={f.kicker} title={f.title} intro={f.intro} layout="split" dark />

        <motion.div className="touch-pan-y" onPanEnd={onPanEnd}>
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -24 }}
              transition={{ duration: 0.2 }}
            >
              <FriendSpread
                friend={friend}
                index={index}
                total={friends.length}
                voice={voice}
                onRead={() => setReading(index)}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-cream/30 pt-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous friend"
            className="flex h-12 w-12 items-center justify-center border border-cream/40 disabled:opacity-30"
          >
            <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
          <p className="label tabular text-cream/80" aria-live="polite">
            {pad(index + 1)} / {pad(friends.length)}
          </p>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === friends.length - 1}
            aria-label="Next friend"
            className="flex h-12 w-12 items-center justify-center border border-cream/40 disabled:opacity-30"
          >
            <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="All friends" className="mt-8">
          <ul className="flex flex-wrap gap-x-1">
            {friends.map((fr, i) => (
              <li key={fr.name + i}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === index ? "true" : undefined}
                  className={`min-h-11 px-2 text-base transition-colors ${
                    i === index ? "text-gold underline decoration-1 underline-offset-[6px]" : "text-cream/75 hover:text-cream"
                  }`}
                >
                  {fr.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <AnimatePresence>
        {reading !== null && (
          <Reader
            friends={friends}
            index={reading}
            onIndex={(i) => {
              setReading(i);
              goTo(i);
            }}
            onClose={() => setReading(null)}
            voice={voice}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
