export function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-16">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1117]">TypeFlux Documentation</h1>
        <p className="mt-2 text-[#525B6A]">
          Guide to using TypeFlux by DAKH EDU SOLUTIONS for legitimate productivity, accessibility,
          and multilingual typing.
        </p>
      </div>

      <section className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-white p-7">
        <h2 className="text-xl font-semibold text-[#0D1117]">1. Typing Modes</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[#525B6A]">
          <li>
            <strong className="text-[#0D1117]">Normal Mode:</strong> Types English, Tamil (தமிழ்),
            and Unicode text with configurable min/max delays and punctuation pauses.
          </li>
          <li>
            <strong className="text-[#0D1117]">Code Mode:</strong> Preserves tabs, indentation,
            and multiline line breaks, with optional Auto-Indent IDE stripping.
          </li>
          <li>
            <strong className="text-[#0D1117]">Clean Output Mode:</strong> Clears the destination
            field before typing cleanly.
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-white p-7">
        <h2 className="text-xl font-semibold text-[#0D1117]">2. Safety &amp; Global Shortcuts</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[#525B6A]">
          <li>
            <strong className="text-[#0D1117]">Target Window Lock:</strong> Select a specific
            window; typing automatically stops if that window loses focus.
          </li>
          <li>
            <strong className="text-[#0D1117]">Global Shortcuts:</strong>{" "}
            <kbd className="rounded border border-[#D1D5DB] bg-[#F3F4F7] px-1.5 py-0.5 text-xs text-[#0D1117]">Ctrl+Alt+V</kbd>{" "}
            (Clipboard),{" "}
            <kbd className="rounded border border-[#D1D5DB] bg-[#F3F4F7] px-1.5 py-0.5 text-xs text-[#0D1117]">Ctrl+Alt+T</kbd>{" "}
            (Saved text),{" "}
            <kbd className="rounded border border-[#D1D5DB] bg-[#F3F4F7] px-1.5 py-0.5 text-xs text-[#0D1117]">Ctrl+Alt+P</kbd>{" "}
            (Pause/Resume),{" "}
            <kbd className="rounded border border-[#D1D5DB] bg-[#F3F4F7] px-1.5 py-0.5 text-xs text-[#0D1117]">Shift+Esc</kbd>{" "}
            (Emergency Stop).
          </li>
        </ul>
      </section>
    </div>
  );
}
