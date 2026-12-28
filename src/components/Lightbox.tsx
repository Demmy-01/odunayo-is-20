import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "motion/react";
import type { Photo } from "../content";
import { useDialog } from "../lib/useDialog";
import { prefersReducedMotion } from "../lib/scroll";
import { Img } from "./Img";

interface Props {
  photos: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

interface Zoom {
  s: number;
  x: number;
  y: number;
}

type Gesture =
  | { type: "none" }
  | { type: "swipe"; startX: number; startY: number; t0: number; moved: boolean }
  | { type: "pan"; startX: number; startY: number; tx: number; ty: number; t0: number; moved: boolean }
  | { type: "pinch"; dist: number; midX: number; midY: number; s: number; tx: number; ty: number };

const MAX_SCALE = 4;
const SLIDE_MS = 260;
const pad = (n: number) => String(n).padStart(2, "0");

export function Lightbox({ photos, index, onIndex, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useDialog(true, dialogRef, onClose, closeRef);

  const [dx, setDx] = useState(0);
  const [sliding, setSliding] = useState(false); // track is animating
  const [zoom, setZoom] = useState<Zoom>({ s: 1, x: 0, y: 0 });
  const [zoomAnimated, setZoomAnimated] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<Gesture>({ type: "none" });
  const lastTap = useRef<{ t: number; x: number; y: number } | null>(null);

  const count = photos.length;
  const photo = photos[index];

  useEffect(() => {
    setZoom({ s: 1, x: 0, y: 0 });
  }, [index]);

  const stageSize = () => {
    const r = stageRef.current?.getBoundingClientRect();
    return { w: r?.width ?? window.innerWidth, h: r?.height ?? window.innerHeight, left: r?.left ?? 0, top: r?.top ?? 0 };
  };

  const clampZoom = useCallback((z: Zoom): Zoom => {
    const { w, h } = stageSize();
    const s = Math.min(MAX_SCALE, Math.max(1, z.s));
    const mx = ((s - 1) * w) / 2;
    const my = ((s - 1) * h) / 2;
    return { s, x: Math.min(mx, Math.max(-mx, z.x)), y: Math.min(my, Math.max(-my, z.y)) };
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const target = index + dir;
      if (sliding || target < 0 || target >= count) {
        setSliding(true);
        setDx(0);
        window.setTimeout(() => setSliding(false), SLIDE_MS);
        return;
      }
      if (prefersReducedMotion()) {
        setDx(0);
        onIndex(target);
        return;
      }
      const { w } = stageSize();
      setSliding(true);
      setDx(-dir * w);
      window.setTimeout(() => {
        setSliding(false);
        setDx(0);
        onIndex(target);
      }, SLIDE_MS);
    },
    [index, count, onIndex, sliding],
  );

  // Arrow keys and zoom keys.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") {
        setZoomAnimated(true);
        setZoom((z) => clampZoom({ ...z, s: z.s * 1.5 }));
      } else if (e.key === "-") {
        setZoomAnimated(true);
        setZoom((z) => clampZoom({ ...z, s: z.s / 1.5 }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, clampZoom]);

  const relToCenter = (clientX: number, clientY: number) => {
    const { w, h, left, top } = stageSize();
    return { x: clientX - left - w / 2, y: clientY - top - h / 2 };
  };

  const startPinch = () => {
    const [a, b] = Array.from(pointers.current.values());
    const mid = relToCenter((a.x + b.x) / 2, (a.y + b.y) / 2);
    gesture.current = {
      type: "pinch",
      dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      midX: mid.x,
      midY: mid.y,
      s: zoom.s,
      tx: zoom.x,
      ty: zoom.y,
    };
  };

  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (sliding) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setZoomAnimated(false);
    if (pointers.current.size === 2) {
      setDx(0);
      startPinch();
    } else if (pointers.current.size === 1) {
      gesture.current =
        zoom.s > 1.01
          ? { type: "pan", startX: e.clientX, startY: e.clientY, tx: zoom.x, ty: zoom.y, t0: performance.now(), moved: false }
          : { type: "swipe", startX: e.clientX, startY: e.clientY, t0: performance.now(), moved: false };
    }
  };

  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;

    if (g.type === "pinch" && pointers.current.size >= 2) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = relToCenter((a.x + b.x) / 2, (a.y + b.y) / 2);
      const s = Math.min(MAX_SCALE, Math.max(0.8, (g.s * dist) / g.dist));
      // Keep the point that was under the fingers under the fingers.
      const px = (g.midX - g.tx) / g.s;
      const py = (g.midY - g.ty) / g.s;
      setZoom({ s, x: mid.x - s * px, y: mid.y - s * py });
      return;
    }

    if (g.type === "swipe") {
      let d = e.clientX - g.startX;
      if (Math.abs(d) > 8 || Math.abs(e.clientY - g.startY) > 8) g.moved = true;
      const atEdge = (d > 0 && index === 0) || (d < 0 && index === count - 1);
      if (atEdge) d *= 0.3;
      setDx(d);
      return;
    }

    if (g.type === "pan") {
      const ddx = e.clientX - g.startX;
      const ddy = e.clientY - g.startY;
      if (Math.abs(ddx) > 6 || Math.abs(ddy) > 6) g.moved = true;
      setZoom((z) => clampZoom({ s: z.s, x: g.tx + ddx, y: g.ty + ddy }));
    }
  };

  const handleTap = (clientX: number, clientY: number) => {
    const now = performance.now();
    const prev = lastTap.current;
    if (prev && now - prev.t < 320 && Math.hypot(prev.x - clientX, prev.y - clientY) < 40) {
      lastTap.current = null;
      setZoomAnimated(true);
      if (zoom.s > 1.01) {
        setZoom({ s: 1, x: 0, y: 0 });
      } else {
        const p = relToCenter(clientX, clientY);
        setZoom(clampZoom({ s: 2.5, x: -1.5 * p.x, y: -1.5 * p.y }));
      }
      return;
    }
    lastTap.current = { t: now, x: clientX, y: clientY };
  };

  const onPointerEnd = (e: RPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const g = gesture.current;

    if (g.type === "pinch") {
      setZoomAnimated(true);
      setZoom((z) => (z.s < 1.05 ? { s: 1, x: 0, y: 0 } : clampZoom(z)));
      const remaining = Array.from(pointers.current.values())[0];
      if (remaining) {
        gesture.current = {
          type: "pan",
          startX: remaining.x,
          startY: remaining.y,
          tx: zoom.x,
          ty: zoom.y,
          t0: performance.now(),
          moved: true,
        };
      } else {
        gesture.current = { type: "none" };
      }
      return;
    }

    if (pointers.current.size > 0) return;

    if (g.type === "swipe") {
      const d = e.clientX - g.startX;
      const elapsed = performance.now() - g.t0;
      const { w } = stageSize();
      const fast = Math.abs(d) > 40 && elapsed < 280;
      if (e.type !== "pointercancel" && (Math.abs(d) > w * 0.18 || fast) && Math.abs(d) > Math.abs(e.clientY - g.startY)) {
        go(d < 0 ? 1 : -1);
      } else {
        if (dx !== 0) {
          setSliding(true);
          setDx(0);
          window.setTimeout(() => setSliding(false), SLIDE_MS);
        }
        if (!g.moved && elapsed < 300) handleTap(e.clientX, e.clientY);
      }
    } else if (g.type === "pan") {
      if (!g.moved && performance.now() - g.t0 < 300) handleTap(e.clientX, e.clientY);
    }
    gesture.current = { type: "none" };
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const p = relToCenter(e.clientX, e.clientY);
    setZoomAnimated(false);
    setZoom((z) => {
      const s = Math.min(MAX_SCALE, Math.max(1, z.s * Math.exp(-e.deltaY * 0.0025)));
      const px = (p.x - z.x) / z.s;
      const py = (p.y - z.y) / z.s;
      return s <= 1.001 ? { s: 1, x: 0, y: 0 } : clampZoom({ s, x: p.x - s * px, y: p.y - s * py });
    });
  };

  const slots = [index - 1, index, index + 1];

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      className="on-dark fixed inset-0 z-50 flex flex-col bg-ink text-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="pt-safe">
        <div className="flex items-center justify-between px-4 py-2 sm:px-8">
          <p className="label tabular text-cream/85" aria-live="polite">
            {pad(index + 1)} / {pad(count)}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="-mr-2 flex h-12 w-12 items-center justify-center text-cream"
          >
            <X aria-hidden="true" size={28} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="no-callout relative flex-1 touch-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onWheel={onWheel}
      >
        <div
          className="flex h-full"
          style={{
            transform: `translate3d(calc(-100% + ${dx}px), 0, 0)`,
            transition: sliding ? `transform ${SLIDE_MS}ms cubic-bezier(0.2, 0.7, 0.2, 1)` : "none",
          }}
        >
          {slots.map((i, slot) => {
            const p = photos[i];
            const isCurrent = slot === 1;
            return (
              <div
                key={p ? `photo-${i}` : `empty-${slot}`}
                className="flex h-full w-full shrink-0 items-center justify-center"
                aria-hidden={!isCurrent}
              >
                {p && (
                  <div
                    className="flex h-full w-full items-center justify-center"
                    style={
                      isCurrent
                        ? {
                            transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.s})`,
                            transition: zoomAnimated ? "transform 220ms ease-out" : "none",
                          }
                        : undefined
                    }
                  >
                    <Img
                      src={p.src}
                      alt={p.alt}
                      placeholder={`[PHOTO ${i + 1}]`}
                      tone="dark"
                      loading={Math.abs(slot - 1) <= 1 ? "eager" : "lazy"}
                      className="max-h-full max-w-full object-contain [&:not(img)]:h-[60%] [&:not(img)]:w-[80%]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pb-safe">
        <div className="flex items-start gap-3 border-t border-cream/20 px-4 pt-3 pb-4 sm:px-8">
          <p className="min-h-12 flex-1 text-base text-cream/90">
            <span className="font-display mr-3 text-gold">{pad(index + 1)}</span>
            {photo?.caption}
          </p>
          <div className="flex shrink-0">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous photo"
              className="flex h-12 w-12 items-center justify-center text-cream disabled:opacity-30"
            >
              <ChevronLeft aria-hidden="true" size={26} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={index === count - 1}
              aria-label="Next photo"
              className="flex h-12 w-12 items-center justify-center text-cream disabled:opacity-30"
            >
              <ChevronRight aria-hidden="true" size={26} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
