import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { content } from "./content";
import { installExclusivePlayback } from "./lib/media";
import { ProgressProvider, useProgress } from "./lib/progress";
import { scrollToSection } from "./lib/scroll";
import { BottomNav, NAV_ITEMS } from "./components/BottomNav";
import { Passcode } from "./components/Passcode";
import { Cover } from "./components/Cover";
import { FeatureVideo } from "./components/FeatureVideo";
import { Gallery } from "./components/Gallery";
import { Clips } from "./components/Clips";
import { VoiceNotes } from "./components/VoiceNotes";
import { Friends } from "./components/Friends";
import { Playlist } from "./components/Playlist";
import { Reasons } from "./components/Reasons";
import { Surprise } from "./components/Surprise";

function Magazine() {
  const [pastCover, setPastCover] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Show the bottom nav once the cover has scrolled away.
  useEffect(() => {
    const cover = document.getElementById("cover");
    if (!cover || !("IntersectionObserver" in window)) {
      setPastCover(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setPastCover(entry.intersectionRatio < 0.35), {
      threshold: [0, 0.35, 0.6, 1],
    });
    io.observe(cover);
    return () => io.disconnect();
  }, []);

  // Track which section is in the middle of the screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_ITEMS.flatMap(({ id, covers }) => [id, ...(covers ?? [])]).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  let page = 1; // The cover is page 1.
  const next = () => ++page;

  return (
    <>
      <a
        href="#video"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-cream focus:p-3 focus:text-ink"
      >
        Skip to content
      </a>
      <main className={pastCover ? "pb-[calc(58px+env(safe-area-inset-bottom))]" : ""}>
        <Cover onOpen={() => scrollToSection("video")} />
        <FeatureVideo page={next()} />
        <Gallery page={next()} />
        <Clips page={next()} />
        <VoiceNotes page={next()} />
        <Friends page={next()} />
        <Playlist page={next()} />
        <Reasons page={next()} />
        <Surprise page={next()} />
        <footer className="border-t border-rule bg-cream px-5 py-10 text-center">
          <p className="label text-ink/70">
            {content.site.magazineName} &nbsp; {content.site.dateLine}
          </p>
        </footer>
      </main>
      <AnimatePresence>{pastCover && <BottomNav active={active} />}</AnimatePresence>
    </>
  );
}

function Gate() {
  const { progress, update } = useProgress();
  const unlock = useCallback(() => {
    update({ unlocked: true });
    window.scrollTo(0, 0);
  }, [update]);
  return progress.unlocked ? <Magazine /> : <Passcode onUnlock={unlock} />;
}

export default function App() {
  useEffect(() => {
    document.title = content.site.tabTitle;
    return installExclusivePlayback();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <Gate />
      </ProgressProvider>
    </MotionConfig>
  );
}
