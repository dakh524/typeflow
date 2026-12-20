import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Does TypeFlux send my text or keystrokes to the cloud?",
    a: "Never. TypeFlux runs 100% offline on your Windows PC with zero telemetry, zero analytics, and zero background keystroke logging.",
  },
  {
    q: "Does it support Tamil (தமிழ்) and other Unicode scripts?",
    a: "Yes. TypeFlux uses native Win32 UTF-16 Unicode injection so Tamil, English, and multilingual text type accurately regardless of your active keyboard layout.",
  },
  {
    q: "How do the global keyboard shortcuts work?",
    a: "Keep TypeFlux minimized and press Ctrl+Alt+V to type directly from your clipboard, Ctrl+Alt+T to type your saved text, Ctrl+Alt+P to pause/resume, or Shift+Esc to stop immediately.",
  },
  {
    q: "Is the ₹99 Lifetime License really a one-time payment?",
    a: "Yes. Pay ₹99 once with zero monthly or yearly renewals. If you switch PCs later, use the Transfer License page to move your key.",
  },
  {
    q: "Why is TypeFlux distributed on the Microsoft Store?",
    a: "Microsoft Store distribution provides verified Microsoft code signing so TypeFlux runs cleanly on Windows 11 with Smart App Control enabled.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#121620]">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white/[0.02]"
            >
              <span className="text-sm font-semibold text-white">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#F59E42] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#98A2B3]">{item.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
