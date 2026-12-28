import { ArrowUpRight } from "lucide-react";
import { content } from "../content";
import { SectionHeader } from "./SectionHeader";

function serviceOf(url: string): string | null {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host.endsWith("spotify.com") || host === "spotify.link") return "Spotify";
    if (host.endsWith("youtube.com") || host === "youtu.be") return host.startsWith("music.") ? "YouTube Music" : "YouTube";
    return "Listen";
  } catch {
    return null;
  }
}

export function Playlist({ page }: { page: number }) {
  const p = content.playlist;
  return (
    <section id="playlist" aria-labelledby="playlist-title" className="bg-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader page={page} id="playlist-title" kicker={p.kicker} title={p.title} intro={p.intro} layout="offset" />

        <ol className="border-t-2 border-ink">
          {p.songs.map((song, i) => {
            const service = serviceOf(song.url);
            const inner = (
              <>
                <span className="font-display text-[2.5rem] leading-none text-burgundy tabular sm:text-[3.5rem]" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.75rem] leading-tight break-words sm:text-[2.25rem]">{song.title}</span>
                  <span className="mt-1 block text-base font-semibold text-ink/80">{song.artist}</span>
                  <span className="mt-3 block max-w-[52ch] text-base text-ink/80">{song.why}</span>
                </span>
                <span className="flex flex-col items-end gap-2 pt-1">
                  {service ? (
                    <>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={26}
                        strokeWidth={1.5}
                        className="text-burgundy transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                      <span className="label hidden text-ink/70 sm:block">{service}</span>
                    </>
                  ) : (
                    <span className="label text-ink/60">[LINK]</span>
                  )}
                </span>
              </>
            );
            const rowClass =
              "group grid grid-cols-[3rem_1fr_auto] gap-x-4 border-b border-rule py-6 sm:grid-cols-[5rem_1fr_auto] sm:gap-x-8";
            return (
              <li key={i}>
                {service ? (
                  <a
                    href={song.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${rowClass} transition-colors duration-150 hover:bg-[#EFEBE0]`}
                    aria-label={`${song.title} by ${song.artist}. Opens in ${service}.`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={rowClass}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
