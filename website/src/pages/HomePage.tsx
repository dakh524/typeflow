import {
  ShieldCheck,
  Languages,
  Code2,
  Keyboard,
  Zap,
  Monitor,
  Smartphone,
  Check,
  ArrowRight,
} from "lucide-react";
import { TypingDemo } from "../components/TypingDemo";
import { PRICING_PLANS, MONETIZATION_CONFIG } from "../config/pricing";
import { PageId } from "../components/Navbar";

export function HomePage({ onNavigate }: { onNavigate: (page: PageId, hash?: string) => void }) {
  return (
    <div className="space-y-28 pb-24">
      {/* Hero */}
      <section className="relative border-b border-white/[0.06] pt-16 pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Smart Typing. Seamless Productivity.
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
              Native keystroke automation,{" "}
              <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                without the cloud.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              TypeFlux by DAKH EDU SOLUTIONS injects saved templates, Tamil &amp; Unicode text, and
              formatted code directly into your chosen Windows application—with zero telemetry,
              focus-loss protection, and a hardware-level{" "}
              <kbd className="rounded border border-white/10 bg-zinc-900 px-1.5 py-0.5 text-xs text-zinc-200">
                Shift + Esc
              </kbd>{" "}
              kill switch.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition"
              >
                Windows &amp; Android
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.07] transition"
              >
                View Pricing (Free)
              </a>
            </div>
          </div>

          <div id="demo" className="lg:col-span-6">
            <TypingDemo />
          </div>
        </div>
      </section>

      {/* Bento Features */}
      <section id="features" className="mx-auto max-w-5xl px-4">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">Architecture</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Engineered for precision and safety
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Languages,
              title: "Unicode & Tamil (தமிழ்)",
              desc: "UTF-16 SendInput injection types Tamil, English, and multilingual scripts regardless of active keyboard layout.",
            },
            {
              icon: Code2,
              title: "Code & Multiline Mode",
              desc: "Normalizes CRLF/LF and preserves tabs and indentation cleanly for editors and documentation.",
            },
            {
              icon: ShieldCheck,
              title: "100% Offline & Private",
              desc: "Zero cloud sync, zero accounts, and zero keystroke logging. Everything stays on your machine.",
            },
            {
              icon: Zap,
              title: "Adjustable Rhythm",
              desc: "Configure min/max millisecond delays and natural punctuation pauses to match your workflow.",
            },
            {
              icon: Monitor,
              title: "Target Window Lock",
              desc: "Bind typing to a specific window handle; execution halts automatically if focus leaves.",
            },
            {
              icon: Keyboard,
              title: "Global Emergency Stop",
              desc: "Dedicated Win32 Shift + Esc hotkey listener stops typing instantaneously at any moment.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-white/[0.07] bg-[#0B0D12] p-5 transition hover:border-white/[0.15]"
            >
              <f.icon className="h-5 w-5 text-sky-400" />
              <h3 className="mt-4 text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Downloads */}
      <section id="download" className="mx-auto max-w-5xl px-4">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">Releases</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Desktop &amp; Mobile
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0D12] p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Monitor className="h-5 w-5 text-sky-400" />
                <h3 className="text-lg font-semibold text-white">Windows 10 / 11</h3>
              </div>
              <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                Coming Soon
              </span>
            </div>
            <p className="mt-3 text-sm text-zinc-400">
              Completing Microsoft Store MSIX certification for native Smart App Control trust.
            </p>
            <button
              type="button"
              disabled
              className="mt-5 w-full cursor-not-allowed rounded-lg border border-white/[0.06] bg-zinc-900 py-2 text-xs font-medium text-zinc-500"
            >
              Microsoft Store — Coming Soon
            </button>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B0D12] p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Smartphone className="h-5 w-5 text-indigo-400" />
                <h3 className="text-lg font-semibold text-white">Android (IME Keyboard)</h3>
              </div>
              <span className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                Coming Soon
              </span>
            </div>
            <p className="mt-3 text-sm text-zinc-400">
              Native Kotlin Input Method Editor with offline Tamil/English snippet typing (Milestone 3).
            </p>
            <button
              type="button"
              disabled
              className="mt-5 w-full cursor-not-allowed rounded-lg border border-white/[0.06] bg-zinc-900 py-2 text-xs font-medium text-zinc-500"
            >
              Android — Coming Soon
            </button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-5xl px-4">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">Pricing</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Free at launch. Affordable later.
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Payment collection is currently disabled. Core offline typing remains free.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-xl border p-5 ${
                plan.id === "free"
                  ? "border-sky-500/40 bg-sky-500/[0.04]"
                  : "border-white/[0.07] bg-[#0B0D12]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                  {plan.badge && (
                    <span className="rounded bg-sky-500/15 px-2 py-0.5 text-[11px] font-medium text-sky-300">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-white">₹{plan.priceInr}</span>
                  <span className="text-xs text-zinc-500">{plan.periodLabel}</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">{plan.description}</p>
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={!plan.checkoutEnabled || !MONETIZATION_CONFIG.paymentCollectionEnabled}
                className="mt-5 w-full cursor-not-allowed rounded-lg border border-white/[0.06] bg-zinc-900 py-2 text-xs font-medium text-zinc-500"
              >
                {plan.id === "free" ? "Free at Launch" : "Payments Disabled"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-5xl px-4">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">FAQ</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">Common Questions</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("docs")}
            className="text-xs font-medium text-sky-400 hover:underline"
          >
            Full Documentation →
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              q: "Does TypeFlux send my keystrokes to the cloud?",
              a: "No. Everything runs 100% locally on your device with zero telemetry or keystroke logging.",
            },
            {
              q: "Does it support Tamil (தமிழ்) and Unicode?",
              a: "Yes. UTF-16 Unicode injection types Tamil and multilingual scripts accurately.",
            },
            {
              q: "How do I stop typing immediately?",
              a: "Press Shift + Esc anywhere, or click Stop. Typing also halts if the target window loses focus.",
            },
            {
              q: "When is the Microsoft Store release?",
              a: "We are completing Partner Center registration and private beta testing first.",
            },
          ].map((item) => (
            <div key={item.q} className="rounded-xl border border-white/[0.07] bg-[#0B0D12] p-5">
              <h3 className="text-sm font-semibold text-white">{item.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
