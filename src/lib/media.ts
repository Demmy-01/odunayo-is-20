/**
 * Only one video or audio clip plays at a time.
 * "play" events do not bubble, so listen in the capture phase on the document
 * and pause every other media element on the page.
 */
export function installExclusivePlayback(): () => void {
  const onPlay = (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLMediaElement)) return;
    document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((el) => {
      if (el !== target && !el.paused) el.pause();
    });
  };
  document.addEventListener("play", onPlay, true);
  return () => document.removeEventListener("play", onPlay, true);
}

export function pauseAllMedia() {
  document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((el) => {
    if (!el.paused) el.pause();
  });
}


export function isPlaceholder(text: string): boolean {
  return /^\s*\[.*\]\s*$/.test(text);
}
