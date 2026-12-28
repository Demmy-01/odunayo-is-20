import { useCallback, useEffect, useState } from "react";
import { Delete } from "lucide-react";
import { motion } from "motion/react";
import { content } from "../content";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"] as const;

export function Passcode({ onUnlock }: { onUnlock: () => void }) {
  const { title, prompt, code, hint, wrongMessage } = content.passcode;
  const length = code.length || 4;
  const [digits, setDigits] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [success, setSuccess] = useState(false);

  const press = useCallback(
    (key: string) => {
      if (success) return;
      if (key === "del") {
        setDigits((d) => d.slice(0, -1));
        return;
      }
      setDigits((d) => (d.length >= length ? d : d + key));
    },
    [length, success],
  );

  // Check once the last digit is in.
  useEffect(() => {
    if (digits.length < length) return;
    if (digits === code) {
      setSuccess(true);
      const t = window.setTimeout(onUnlock, 450);
      return () => window.clearTimeout(t);
    }
    setWrongCount((c) => c + 1);
    setShaking(true);
    try {
      navigator.vibrate?.(80);
    } catch {
      /* not supported */
    }
    const t = window.setTimeout(() => {
      setShaking(false);
      setDigits("");
    }, 380);
    return () => window.clearTimeout(t);
  }, [digits, code, length, onUnlock]);

  // Physical keyboard support.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("del");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  return (
    <motion.main
      className="min-h-screen-d flex flex-col bg-cream px-6 pt-safe pb-safe"
      initial={{ opacity: 0 }}
      animate={{ opacity: success ? 0 : 1 }}
      transition={{ duration: success ? 0.4 : 0.3, delay: success ? 0.05 : 0 }}
    >
      <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
        <div className="flex items-center justify-between border-b border-rule pb-3 label text-ink/70">
          <span>{content.site.dateLine}</span>
          <span className="tabular">P. 00</span>
        </div>

        <h1 className="mt-10 text-[clamp(3.25rem,17vw,5.5rem)] text-burgundy">{title}</h1>
        <p className="mt-5 text-base text-ink/80" id="passcode-prompt">
          {prompt}
        </p>

        <div
          className={`mt-8 flex gap-4 ${shaking ? "animate-shake" : ""}`}
          role="status"
          aria-live="polite"
          aria-label={`${digits.length} of ${length} digits entered`}
        >
          {Array.from({ length }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-4 w-4 border-2 transition-colors duration-150 ${
                i < digits.length ? "border-burgundy bg-burgundy" : "border-ink/60 bg-transparent"
              }`}
            />
          ))}
        </div>

        <div className="mt-4 min-h-[3.25rem] text-base" aria-live="assertive">
          {wrongCount > 0 && !success && (
            <p>
              <span className="font-semibold text-burgundy">{wrongMessage}</span>{" "}
              <span className="text-ink/80">{hint}</span>
            </p>
          )}
        </div>

        <div
          className="mt-4 grid grid-cols-3 border-t border-l border-rule"
          role="group"
          aria-labelledby="passcode-prompt"
        >
          {KEYS.map((key, i) =>
            key === "" ? (
              <span key={i} className="border-r border-b border-rule" aria-hidden="true" />
            ) : (
              <button
                key={i}
                type="button"
                onClick={() => press(key)}
                aria-label={key === "del" ? "Delete last digit" : key}
                className="flex h-[4.25rem] items-center justify-center border-r border-b border-rule text-ink transition-colors duration-100 active:bg-burgundy active:text-cream focus-visible:relative focus-visible:z-10"
              >
                {key === "del" ? (
                  <Delete aria-hidden="true" size={24} strokeWidth={1.5} />
                ) : (
                  <span className="font-display text-[2rem] leading-none">{key}</span>
                )}
              </button>
            ),
          )}
        </div>
      </div>
    </motion.main>
  );
}
