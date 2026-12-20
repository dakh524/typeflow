export function LegalPage({ type }: { type: "privacy" | "terms" | "refund" }) {
  const content = {
    privacy: {
      title: "Privacy Policy",
      body: [
        "TypeFlux by DAKH EDU SOLUTIONS operates 100% offline on your local device.",
        "We do not collect, log, transmit, or store any keystrokes, clipboard contents, or personal text.",
        "No analytics or third-party tracking SDKs are bundled in the desktop application.",
      ],
    },
    terms: {
      title: "Terms & Conditions",
      body: [
        "TypeFlux is provided for legitimate productivity, accessibility, and template-insertion workflows.",
        "Users are responsible for complying with the terms of service of any target application.",
        "TypeFlux must not be used to circumvent security controls or academic/employment assessments.",
      ],
    },
    refund: {
      title: "Refund Policy",
      body: [
        "TypeFlux is currently 100% free during launch; no payments are collected.",
        "When optional paid passes are introduced in the future, a clear, fair refund policy will apply before any checkout is enabled.",
      ],
    },
  }[type];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16">
      <h1 className="text-3xl font-extrabold text-white">{content.title}</h1>
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-sm leading-relaxed text-slate-300">
        {content.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
