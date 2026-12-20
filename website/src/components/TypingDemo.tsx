import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Terminal, ShieldAlert } from "lucide-react";

const SAMPLES = {
  english:
    "TypeFlux by DAKH EDU SOLUTIONS inserts repetitive templates, documentation, and accessibility phrases directly into your chosen window—100% offline.",
  tamil:
    "வணக்கம்! TypeFlux மூலம் தமிழ் மற்றும் ஆங்கில உரைகளை எளிதாக, பாதுகாப்பாக தட்டச்சு செய்யலாம்.",
  code: `export async function insertSnippet(targetHwnd: number) {\n  await setForegroundWindow(targetHwnd);\n  return sendUnicodeStream({ mode: "code", delayMs: 28 });\n}`,
};

export function TypingDemo() {
  const [preset, setPreset] = useState<"english" | "tamil" | "code">("english");
  const [speedMs, setSpeedMs] = useState(28);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);

  const source = SAMPLES[preset];
  const chars = Array.from(source);

  useEffect(() => {
    if (!running) return;
    if (index >= chars.length) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, speedMs);
    return () => clearTimeout(timer);
  }, [running, index, chars.length, speedMs]);

  const handlePreset = (next: "english" | "tamil" | "code") => {
    setRunning(false);
    setPreset(next);
    setIndex(0);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0D12] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0E1117] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-sky-400" />
            typeflux-simulator.exe
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#080A0F] p-1">
          {(["english", "tamil", "code"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handlePreset(key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                preset === key
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {key === "english" ? "English" : key === "tamil" ? "தமிழ்" : "TypeScript"}
            </button>
          ))}
        </div>
      </div>

      {/* Split Pane */}
      <div className="grid divide-y divide-white/[0.07] md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="p-5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            <span>Source Buffer</span>
            <span>{chars.length} chars</span>
          </div>
          <pre
            className="min-h-[128px] whitespace-pre-wrap text-[13px] leading-relaxed text-zinc-400"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {source}
          </pre>
        </div>

        <div className="bg-[#07080C] p-5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            <span>Target Window (Simulated)</span>
            <span className={running ? "text-emerald-400" : "text-zinc-500"}>
              {running ? "● TYPING" : index === chars.length ? "● DONE" : "● IDLE"}
            </span>
          </div>
          <pre
            className="min-h-[128px] whitespace-pre-wrap text-[13px] leading-relaxed text-zinc-100"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {chars.slice(0, index).join("")}
            <span className="inline-block h-4 w-[2px] animate-pulse bg-sky-400 align-middle" />
          </pre>
        </div>
      </div>

      {/* Controls Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] bg-[#0E1117] px-5 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (index >= chars.length) setIndex(0);
              setRunning((r) => !r);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? "Pause" : index >= chars.length ? "Replay" : "Run Stream"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setIndex(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-5 text-xs text-zinc-400">
          <label className="flex items-center gap-2">
            <span>{speedMs} ms/char</span>
            <input
              type="range"
              min={10}
              max={90}
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              className="h-1 w-24 accent-sky-400"
            />
          </label>
          <span className="hidden items-center gap-1 text-zinc-500 sm:inline-flex">
            <ShieldAlert className="h-3.5 w-3.5 text-zinc-500" />
            Shift+Esc Stop
          </span>
        </div>
      </div>
    </div>
  );
}
