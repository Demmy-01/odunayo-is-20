import { content } from "../content";

export type HeaderLayout = "stacked" | "split" | "centered" | "offset";

interface Props {
  page: number;
  kicker: string;
  title: string;
  intro?: string;
  id: string;
  layout?: HeaderLayout;
  dark?: boolean;
}

export function pageLabel(page: number) {
  return `P. ${String(page).padStart(2, "0")}`;
}

/** Running folio: magazine name on the left, page number on the right, thin rule beneath. */
export function Folio({ page, dark }: { page: number; dark?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between border-b pb-3 label ${
        dark ? "border-cream/30 text-cream/80" : "border-rule text-ink/70"
      }`}
    >
      <span className="truncate pr-4">{content.site.magazineName}</span>
      <span className="tabular shrink-0">{pageLabel(page)}</span>
    </div>
  );
}

export function SectionHeader({ page, kicker, title, intro, id, layout = "stacked", dark }: Props) {
  const introColor = dark ? "text-cream/85" : "text-ink/80";
  const kickerColor = dark ? "text-gold" : "text-burgundy";

  return (
    <header className="mb-10 sm:mb-14">
      <Folio page={page} dark={dark} />

      {layout === "stacked" && (
        <div className="pt-8">
          <p className={`label mb-4 ${kickerColor}`}>{kicker}</p>
          <h2 id={id} className="text-[clamp(3rem,14vw,7.5rem)]">{title}</h2>
          {intro && <p className={`mt-6 max-w-[34ch] text-lg ${introColor}`}>{intro}</p>}
        </div>
      )}

      {layout === "split" && (
        <div className="grid gap-6 pt-8 md:grid-cols-12 md:items-end">
          <h2 id={id} className="text-[clamp(3rem,14vw,7.5rem)] md:col-span-8">{title}</h2>
          <div className="md:col-span-4 md:pb-2">
            <p className={`label mb-3 ${kickerColor}`}>{kicker}</p>
            {intro && <p className={`text-lg ${introColor}`}>{intro}</p>}
          </div>
        </div>
      )}

      {layout === "centered" && (
        <div className="pt-10 text-center">
          <p className={`label mb-5 ${kickerColor}`}>{kicker}</p>
          <h2 id={id} className="mx-auto max-w-[12ch] text-[clamp(3rem,15vw,8rem)]">{title}</h2>
          {intro && <p className={`mx-auto mt-6 max-w-[34ch] text-lg ${introColor}`}>{intro}</p>}
        </div>
      )}

      {layout === "offset" && (
        <div className="grid grid-cols-6 gap-x-4 pt-8 md:grid-cols-12">
          <p
            aria-hidden="true"
            className={`font-display col-span-2 text-[clamp(3.5rem,18vw,9rem)] leading-none md:col-span-3 ${kickerColor}`}
          >
            {String(page).padStart(2, "0")}
          </p>
          <div className="col-span-4 self-end md:col-span-9">
            <p className={`label mb-3 ${kickerColor}`}>{kicker}</p>
            <h2 id={id} className="text-[clamp(2.5rem,11vw,7rem)]">{title}</h2>
          </div>
          {intro && (
            <p className={`col-span-6 mt-6 max-w-[34ch] text-lg md:col-span-6 md:col-start-4 ${introColor}`}>
              {intro}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
