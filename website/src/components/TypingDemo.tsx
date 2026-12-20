import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Minus, Square, X, Keyboard, FileText, Clock, Settings } from "lucide-react";

const PRESETS: Record<"english" | "tamil" | "code", { label: string; target: string; content: string }> = {
  english: {
    label: "English",
    target: "Notepad",
    content:
      "Thank you for reaching out. Here is the project summary and next steps for our review meeting tomorrow at 10:00 AM.",
  },
  tamil: {
    label: "Tamil (தமிழ்)",
    target: "Tamil Notes",
    content:
      "வணக்கம்! TypeFlux மூலம் தமிழ் மற்றும் ஆங்கில உரைகளை எளிதாக, பாதுகாப்பாக தட்டச்சு செய்யலாம்.",
  },
  code: {
    label: "Code",
    target: "VS Code",
    content: `export function greet(name: string) {\n  return \`Hello, \${name}! Welcome to TypeFlux.\`;\n}`,
  },
};

export function TypingDemo() {
  const [tab, setTab] = useState<"english" | "tamil" | "code">("english");
  const [sourceText, setSourceText] = useState(PRESETS.english.content);
  const [speedMs, setSpeedMs] = useState(45);
  const [index, setIndex] = useState(PRESETS.english.content.length);
  const [state, setState] = useState<"ready" | "typing" | "paused" | "completed">("ready");

  const chars = Array.from(sourceText);

  useEffect(() => {
    if (state !== "typing") return;
    if (index >= chars.length) {
      setState("completed");
      return;
    }
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, speedMs);
    return () => clearTimeout(timer);
  }, [state, index, chars.length, speedMs]);

  const handleSelectTab = (next: "english" | "tamil" | "code") => {
    setTab(next);
    setSourceText(PRESETS[next].content);
    setIndex(0);
    setState("typing");
  };

  const handleStartOrResume = () => {
    if (chars.length === 0) return;
    if (state === "completed" || state === "ready" || index >= chars.length) {
      setIndex(0);
    }
    setState("typing");
  };

  const handlePause = () => {
    if (state === "typing") setState("paused");
  };

  const handleReset = () => {
    setState("ready");
    setIndex(0);
  };

  return (
    <div className="stage-3d relative">
      {/* Warm Desk Lamp Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 60% 35%, rgba(245, 158, 66, 0.22) 0%, rgba(56, 189, 248, 0.08) 55%, transparent 80%)",
        }}
      />

      <div className="laptop-3d">
        {/* Laptop Bezel / Screen */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0F131C] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.9)]">
          {/* Windows Title Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0E14] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[10px] font-bold text-[#38BDF8]">
                T
              </span>
              <span className="text-xs font-semibold text-white">TypeFlux</span>
              <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-[#98A2B3]">
                Live Simulator
              </span>
            </div>
            <div className="flex items-center gap-3 text-[#98A2B3]" aria-hidden="true">
              <Minus className="h-3.5 w-3.5" />
              <Square className="h-3 w-3" />
              <X className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* App Body: Sidebar + Workspace */}
          <div className="grid sm:grid-cols-12">
            {/* Mini Sidebar */}
            <aside className="hidden border-r border-white/[0.07] bg-[#0C1018] p-3 sm:col-span-3 sm:block">
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2 rounded-lg border border-[#F59E42]/30 bg-[#F59E42]/12 px-2.5 py-2 font-medium text-[#F59E42]">
                  <Keyboard className="h-3.5 w-3.5" />
                  Typing
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[#98A2B3]">
                  <FileText className="h-3.5 w-3.5" />
                  Templates
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[#98A2B3]">
                  <Clock className="h-3.5 w-3.5" />
                  History
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[#98A2B3]">
                  <Settings className="h-3.5 w-3.5" />
                  Settings
                </div>
              </div>
            </aside>

            {/* Main Workspace */}
            <div className="p-4 sm:col-span-9">
              {/* Language / Mode Tabs */}
              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                {(["english", "tamil", "code"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectTab(key)}
                    className={`rounded-lg border px-3 py-1 text-[11px] font-medium transition ${
                      tab === key
                        ? "border-[#F59E42]/50 bg-[#F59E42]/15 text-[#F59E42]"
                        : "border-white/[0.08] bg-[#141925] text-[#98A2B3] hover:text-white"
                    }`}
                  >
                    {PRESETS[key].label}
                  </button>
                ))}
              </div>

              {/* Source & Target Panes */}
              <div className="grid gap-3.5 md:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[#98A2B3]">
                    <span>Source Text</span>
                    <span className="font-mono">{chars.length} chars</span>
                  </div>
                  <textarea
                    rows={6}
                    value={sourceText}
                    onChange={(e) => {
                      setSourceText(e.target.value);
                      setIndex(0);
                      setState("ready");
                    }}
                    aria-label="Source text to simulate"
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#0B0E14] p-3 font-mono text-xs leading-relaxed text-[#E2E8F0] focus:border-[#F59E42]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[#98A2B3]">
                    <span>Target: {PRESETS[tab].target}</span>
                    <span className="font-mono text-[#F59E42]">{index}/{chars.length}</span>
                  </div>
                  <div className="min-h-[144px] rounded-xl border border-white/[0.08] bg-[#0B0E14] p-3 font-mono text-xs leading-relaxed text-white whitespace-pre-wrap break-words">
                    {chars.slice(0, index).join("")}
                    <span className="inline-block h-3.5 w-[2px] animate-pulse bg-[#F59E42] align-middle" />
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                <div className="flex items-center gap-2">
                  {state === "typing" ? (
                    <button
                      type="button"
                      onClick={handlePause}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#181E2B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#232B3D] transition"
                    >
                      <Pause className="h-3.5 w-3.5" />
                      Pause
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartOrResume}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E42] px-3.5 py-1.5 text-xs font-semibold text-[#0B0E14] shadow-sm shadow-[#F59E42]/25 hover:bg-[#F7AE5C] transition"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {state === "paused" ? "Resume" : "Start Typing"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#141925] px-2.5 py-1.5 text-xs text-[#98A2B3] hover:text-white transition"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>

                <label className="flex items-center gap-2 text-[11px] text-[#98A2B3]">
                  <span className="font-mono">Speed: {speedMs} ms</span>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={speedMs}
                    onChange={(e) => setSpeedMs(Number(e.target.value))}
                    className="h-1 w-20 accent-[#F59E42]"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Realistic Metallic 3D Laptop Base Lip */}
        <div
          className="mx-auto h-3 w-[94%] rounded-b-xl bg-gradient-to-b from-[#333B4D] via-[#1C212D] to-[#0B0E14] shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
