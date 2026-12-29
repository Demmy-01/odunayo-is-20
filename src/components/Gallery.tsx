import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { content, type PhotoShape } from "../content";
import { Img } from "./Img";
import { Lightbox } from "./Lightbox";
import { SectionHeader } from "./SectionHeader";

/**
 * The automatic layout repeats every twelve photos and is built for portrait (phone) photos.
 * Each slot has a phone layout (6 columns) and a desktop spread (12 columns) planned so rows
 * pair up without big gaps. For a landscape photo, set shape: "wide" on it in content.ts.
 */
const PATTERN: { box: string; ratio: string }[] = [
  { box: "col-span-6 md:col-span-7", ratio: "aspect-[4/5]" },
  { box: "col-span-3 md:col-span-5 md:mt-24", ratio: "aspect-[3/4]" },
  { box: "col-span-3 mt-16 md:col-span-4 md:col-start-2 md:mt-0", ratio: "aspect-[3/4]" },
  { box: "col-span-5 col-start-2 md:col-span-6 md:col-start-7 md:mt-16", ratio: "aspect-[4/5]" },
  { box: "col-span-3 md:col-span-5 md:col-start-1", ratio: "aspect-[3/4]" },
  { box: "col-span-3 mt-16 md:col-span-5 md:col-start-8 md:mt-32", ratio: "aspect-[3/4]" },
  { box: "col-span-5 md:col-span-6 md:col-start-4", ratio: "aspect-[4/5]" },
  { box: "col-span-3 md:col-span-5 md:col-start-1", ratio: "aspect-[3/4]" },
  { box: "col-span-3 mt-16 md:col-span-5 md:col-start-8 md:mt-24", ratio: "aspect-[3/4]" },
  { box: "col-span-6 md:col-span-7 md:col-start-6", ratio: "aspect-[4/5]" },
  { box: "col-span-3 md:col-span-5 md:col-start-1", ratio: "aspect-[3/4]" },
  { box: "col-span-3 mt-16 md:col-span-5 md:col-start-8 md:mt-24", ratio: "aspect-[3/4]" },
];

/** On phones, slots 1, 4, 7 and 10 start a side-by-side pair. If one of them is the last photo it would sit alone, so it gets a wider frame. */
const PHONE_PAIR_STARTS = new Set([1, 4, 7, 10]);
const LONE_LAST = { box: "col-span-5 col-start-2 md:col-span-5 md:col-start-auto md:mt-24", ratio: "aspect-[4/5]" };

/** Used when a photo sets its own shape in content.ts. */
function classesForShape(shape: PhotoShape, secondHalf: boolean) {
  switch (shape) {
    case "full":
      return { box: "col-span-6 md:col-span-8 md:col-start-3", ratio: "aspect-[4/5]" };
    case "wide":
      return { box: "col-span-6 md:col-span-12", ratio: "aspect-[3/2] md:aspect-[16/7]" };
    case "inset-right":
      return { box: "col-span-5 col-start-2 md:col-span-7 md:col-start-6", ratio: "aspect-[4/5]" };
    case "inset-left":
      return { box: "col-span-5 md:col-span-7", ratio: "aspect-[4/5]" };
    case "half":
    default:
      return secondHalf
        ? { box: "col-span-3 mt-16 md:col-span-6 md:mt-24", ratio: "aspect-[3/4]" }
        : { box: "col-span-3 md:col-span-6 md:col-start-1", ratio: "aspect-[3/4]" };
  }
}

export function Gallery({ page }: { page: number }) {
  const g = content.gallery;
  const [open, setOpen] = useState<number | null>(null);

  let halfRun = 0;
  const items = g.photos.map((photo, i) => {
    halfRun = photo.shape === "half" ? halfRun + 1 : 0;
    const slot = i % PATTERN.length;
    const loneLast = i === g.photos.length - 1 && PHONE_PAIR_STARTS.has(slot);
    const cls = photo.shape ? classesForShape(photo.shape, halfRun % 2 === 0) : loneLast ? LONE_LAST : PATTERN[slot];
    return { photo, i, cls };
  });

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
        <SectionHeader
          page={page}
          id="gallery-title"
          kicker={g.kicker}
          title={g.title}
          intro={g.intro}
          layout="stacked"
        />

        <ul className="grid grid-cols-6 gap-x-4 gap-y-12 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
          {items.map(({ photo, i, cls }) => (
            <li key={i} className={cls.box}>
              <figure>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group block w-full overflow-hidden bg-[#E9E6DC]"
                  aria-label={`Open photo ${i + 1} of ${g.photos.length} full screen`}
                >
                  <Img
                    src={photo.src}
                    alt={photo.alt}
                    placeholder={`[PHOTO ${i + 1}]`}
                    style={photo.focus ? { objectPosition: photo.focus } : undefined}
                    className={`${cls.ratio} h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]`}
                  />
                </button>
                <figcaption className="mt-3 flex gap-3 border-t border-rule pt-3 text-base text-ink/85">
                  <span className="font-display text-burgundy tabular">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 break-words">{photo.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox photos={g.photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
