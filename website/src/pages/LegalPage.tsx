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
        "TypeFlux Lifetime licenses are a one-time ₹99 purchase with zero recurring charges.",
        "If you experience a verified technical issue that we cannot resolve, contact support@dakhedusolutions.in within 7 days of purchase.",
      ],
    },
  }[type];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-[#0D1117]">{content.title}</h1>
      <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-7 text-sm leading-relaxed text-[#525B6A]">
        {content.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
