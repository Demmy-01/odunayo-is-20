import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export interface Progress {
  unlocked: boolean;
  videoPlayed: boolean;
  voicesPlayed: string[];
  surpriseSkipped: boolean;
}

const STORAGE_KEY = "odunayo-20:progress:v1";

const initial: Progress = {
  unlocked: false,
  videoPlayed: false,
  voicesPlayed: [],
  surpriseSkipped: false,
};

/** localStorage can throw (private mode, disabled storage, quota). Never let that break the page. */
function readStored(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<Progress> | null;
    if (!parsed || typeof parsed !== "object") return initial;
    return {
      unlocked: parsed.unlocked === true,
      videoPlayed: parsed.videoPlayed === true,
      voicesPlayed: Array.isArray(parsed.voicesPlayed)
        ? parsed.voicesPlayed.filter((v): v is string => typeof v === "string")
        : [],
      surpriseSkipped: parsed.surpriseSkipped === true,
    };
  } catch {
    return initial;
  }
}

function writeStored(value: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* Storage unavailable: progress simply lives in memory for this visit. */
  }
}

interface ProgressApi {
  progress: Progress;
  update: (patch: Partial<Progress> | ((p: Progress) => Partial<Progress>)) => void;
  markVoicePlayed: (id: string) => void;
  surpriseReady: boolean;
}

const Ctx = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(readStored);

  const update = useCallback<ProgressApi["update"]>((patch) => {
    setProgress((prev) => {
      const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      writeStored(next);
      return next;
    });
  }, []);

  const markVoicePlayed = useCallback(
    (id: string) =>
      update((p) => (p.voicesPlayed.includes(id) ? {} : { voicesPlayed: [...p.voicesPlayed, id] })),
    [update],
  );

  const value = useMemo<ProgressApi>(
    () => ({
      progress,
      update,
      markVoicePlayed,
      surpriseReady:
        progress.surpriseSkipped || (progress.videoPlayed && progress.voicesPlayed.length > 0),
    }),
    [progress, update, markVoicePlayed],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
