export function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-16">
      <div>
        <h1 className="text-3xl font-extrabold text-white">TypeFlux Documentation</h1>
        <p className="mt-2 text-slate-400">
          Guide to using TypeFlux by DAKH EDU SOLUTIONS for legitimate productivity, accessibility, and multilingual typing.
        </p>
      </div>

      <section className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-bold text-white">1. Typing Modes</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
          <li>
            <strong>Normal Mode:</strong> Types English, Tamil (தமிழ்), and Unicode text with
            configurable min/max delays and punctuation pauses.
          </li>
          <li>
            <strong>Code Mode:</strong> Preserves tabs, indentation, and multiline line breaks
            cleanly for editors and documentation.
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-bold text-white">2. Safety &amp; Accessibility Controls</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
          <li>
            <strong>Target Window Lock:</strong> Select a specific window; typing automatically
            stops if that window loses focus.
          </li>
          <li>
            <strong>Emergency Stop:</strong> Press <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-xs">Shift + Esc</kbd> globally to halt immediately.
          </li>
          <li>
            <strong>Respectful Use:</strong> TypeFlux is built for accessibility, template
            insertion, and productivity—never to bypass security or assessment controls.
          </li>
        </ul>
      </section>
    </div>
  );
}
