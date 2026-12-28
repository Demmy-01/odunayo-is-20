import { motion } from "motion/react";
import { Gift, Heart, Images, Lock, Mail, Mic, Music, SquarePlay, type LucideIcon } from "lucide-react";
import { content } from "../content";
import { useProgress } from "../lib/progress";
import { scrollToSection } from "../lib/scroll";

/** Sections the nav can point to. "covers" lists extra sections that light up the same tab. */
export const NAV_ITEMS: { id: string; label: string; icon: LucideIcon; covers?: string[] }[] = [
  { id: "video", label: content.nav.video, icon: SquarePlay, covers: ["clips"] },
  { id: "gallery", label: content.nav.gallery, icon: Images },
  { id: "voices", label: content.nav.voices, icon: Mic },
  { id: "friends", label: content.nav.friends, icon: Mail },
  { id: "playlist", label: content.nav.playlist, icon: Music },
  { id: "reasons", label: content.nav.reasons, icon: Heart },
  { id: "surprise", label: content.nav.surprise, icon: Gift },
];

export function BottomNav({ active }: { active: string | null }) {
  const { surpriseReady } = useProgress();

  return (
    <motion.nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/20 bg-cream pb-safe"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <ul className="mx-auto grid max-w-[640px] grid-cols-7">
        {NAV_ITEMS.map(({ id, label, icon: Icon, covers }) => {
          const isActive = active === id || (!!active && !!covers?.includes(active));
          const ShownIcon = id === "surprise" && !surpriseReady ? Lock : Icon;
          return (
            <li key={id} className="min-w-0">
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(id);
                }}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex h-[58px] flex-col items-center justify-center gap-1 transition-colors duration-150 ${
                  isActive ? "text-burgundy" : "text-ink/75 hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 top-0 h-[2px] ${isActive ? "bg-burgundy" : "bg-transparent"}`}
                />
                <ShownIcon aria-hidden="true" size={20} strokeWidth={isActive ? 2 : 1.5} />
                <span className="max-w-full truncate text-[11px] leading-none font-semibold">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
