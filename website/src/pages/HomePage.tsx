import {
  Zap,
  ShieldCheck,
  Gift,
  Monitor,
  Play,
  Edit3,
  AppWindow,
  Code2,
  Gauge,
  Power,
  Award,
  Check,
  Smartphone,
} from "lucide-react";
import { TypingDemo } from "../components/TypingDemo";
import { ComparisonTable } from "../components/ComparisonTable";
import { FaqAccordion } from "../components/FaqAccordion";
import { PageId } from "../components/Navbar";

export function HomePage({ onNavigate }: { onNavigate: (page: PageId, hash?: string) => void }) {
  return (
    <div className="overflow-x-hidden bg-[#0B0E14] text-[#F5F7FA]">
      {/* 1. 3D Cinematic Dark Hero — Full Viewport Width & Height, 45:55 Split */}
      <section className="relative flex min-h-[calc(100svh-var(--navbar-height))] w-full items-center py-10 lg:py-12">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 55% at 72% 35%, rgba(245, 158, 66, 0.14) 0%, transparent 70%), radial-gradient(40% 50% at 18% 15%, rgba(56, 189, 248, 0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative grid w-full items-center gap-10 px-5 lg:grid-cols-[45fr_55fr] lg:gap-12 lg:px-[4.5%]">
          {/* Left Copy (45%) */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#121620] px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1]">
              <Monitor className="h-3.5 w-3.5 text-[#F59E42]" />
              Windows Productivity Tool
            </div>

            <h1 className="mt-5 text-[clamp(2.35rem,4.2vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Automate Typing.
              <br />
              <span className="text-[#F59E42]">Save Time.</span> Stay Focused.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[clamp(0.95rem,1.15vw,1.125rem)] leading-[1.65] text-[#98A2B3]">
              A lightweight, offline tool to insert templates, Tamil text, code and repetitive
              content into any Windows application with natural, human-like typing.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E42] px-5 py-3 text-sm font-semibold text-[#0B0E14] shadow-lg shadow-[#F59E42]/20 transition hover:bg-[#F7AE5C]"
              >
                <Monitor className="h-4 w-4" />
                Download for Windows
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-[#121620] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/[0.25] hover:bg-[#181D2A]"
              >
                <Play className="h-3.5 w-3.5 text-[#F59E42]" />
                Try Live Demo
              </a>
            </div>

            {/* 4 Compact Benefit Icons */}
            <div className="mt-9 grid grid-cols-4 gap-3 border-t border-white/[0.07] pt-6 text-center sm:text-left">
              {[
                { icon: Zap, label: "Works Offline" },
                { textIcon: "அ", label: "Tamil & Unicode" },
                { icon: ShieldCheck, label: "Privacy Focused" },
                { icon: Gift, label: "₹99 One-Time" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5 sm:items-start">
                  {b.icon ? (
                    <b.icon className="h-4 w-4 text-[#F59E42]" />
                  ) : (
                    <span className="text-sm font-bold leading-4 text-[#F59E42]">{b.textIcon}</span>
                  )}
                  <span className="text-[11px] leading-tight text-[#98A2B3]">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D Laptop Interactive Showcase (55%) */}
          <div id="demo" className="w-full min-w-0">
            <TypingDemo />
          </div>
        </div>
      </section>

      {/* 2. Verified Trust & Architecture Strip */}
      <section className="w-full px-5 py-6 lg:px-[4.5%]">
        <div className="grid grid-cols-2 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-[#121620]/85 px-6 py-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 py-2 sm:py-0 sm:pr-4">
            <Award className="h-6 w-6 shrink-0 text-[#F59E42]" />
            <div>
              <p className="text-[11px] text-[#98A2B3]">Built by</p>
              <p className="text-xs font-bold tracking-wide text-white">DAKH EDU SOLUTIONS</p>
            </div>
          </div>
          <div className="py-2 sm:px-6 sm:py-0">
            <p className="font-mono text-lg font-bold text-white">100%</p>
            <p className="text-xs text-[#98A2B3]">Offline Execution</p>
          </div>
          <div className="py-2 sm:px-6 sm:py-0">
            <p className="font-mono text-lg font-bold text-white">UTF-16</p>
            <p className="text-xs text-[#98A2B3]">Tamil &amp; Unicode</p>
          </div>
          <div className="py-2 sm:pl-6 sm:py-0">
            <p className="font-mono text-lg font-bold text-[#F59E42]">₹99</p>
            <p className="text-xs text-[#98A2B3]">One-Time Lifetime</p>
          </div>
        </div>
      </section>

      {/* 3. How It Works — 3 Simple Steps */}
      <section id="how-it-works" className="w-full px-5 py-20 lg:px-[4.5%]">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#F59E42]">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              Get started in{" "}
              <span className="text-[#F59E42]">3 simple steps.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {[
              {
                num: "01",
                icon: Edit3,
                title: "Enter your content",
                desc: "Type or paste your text, template, Tamil content, or code.",
              },
              {
                num: "02",
                icon: AppWindow,
                title: "Choose target app",
                desc: "Select the Windows application where you want to type.",
              },
              {
                num: "03",
                icon: Play,
                title: "Start automation",
                desc: "Hit Start or press Ctrl+Alt+V and let TypeFlux type for you.",
              },
            ].map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-white/[0.08] bg-[#121620] p-5 transition hover:border-[#F59E42]/40"
              >
                <span className="inline-block rounded-md bg-[#F59E42] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B0E14]">
                  {s.num}
                </span>
                <s.icon className="mt-4 h-5 w-5 text-[#CBD5E1]" />
                <h3 className="mt-3 text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#98A2B3]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Features Section — 3D Illuminated Mechanical Keycap + 2x3 Grid */}
      <section id="features" className="w-full border-t border-white/[0.06] bg-[#0E121B] py-24">
        <div className="grid w-full items-center gap-14 px-5 lg:grid-cols-12 lg:px-[4.5%]">
          {/* Left: Photorealistic 3D Illuminated Mechanical Keycap Render */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0E14] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <img
                src="/typeflux-keycap.jpg"
                alt="TypeFlux 3D illuminated mechanical keycap"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E121B]/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right: 6 Features Grid */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#F59E42]">
              FEATURES
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Built for productivity and everyday automation.
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Zap,
                  title: "Smart Typing Automation",
                  desc: "Automate repetitive typing with saved templates and Ctrl+Alt+V clipboard mode.",
                },
                {
                  textIcon: "தழ்",
                  title: "Tamil & Unicode Support",
                  desc: "Type in Tamil and any Unicode language with native UTF-16 accuracy.",
                },
                {
                  icon: Code2,
                  title: "Code & Template Insertion",
                  desc: "Insert code snippets with Auto-Indent IDE mode and clean line breaks.",
                },
                {
                  icon: Gauge,
                  title: "Adjustable Typing Speed",
                  desc: "Control min/max millisecond delays and natural punctuation pauses.",
                },
                {
                  icon: Monitor,
                  title: "Works Completely Offline",
                  desc: "No internet required. Your text and clipboard stay on your device.",
                },
                {
                  icon: Power,
                  title: "Emergency Stop",
                  desc: "Instantly halt typing anytime with Shift + Esc or automatic focus-loss stop.",
                },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F59E42]/25 bg-[#F59E42]/10 text-[#F59E42]">
                    {f.icon ? (
                      <f.icon className="h-4 w-4" />
                    ) : (
                      <span className="text-xs font-bold">{f.textIcon}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#98A2B3]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 Comparison Matrix */}
      <section className="w-full border-t border-white/[0.06] py-20">
        <div className="w-full px-5 lg:px-[4.5%]">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#F59E42]">
              WHY TYPEFLUX
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Engineered beyond legacy auto-typers.
            </h2>
          </div>
          <ComparisonTable />
        </div>
      </section>

      {/* 5. Download & ₹50 One-Time Lifetime Pricing */}
      <section id="pricing" className="w-full border-t border-white/[0.06] py-24">
        <div id="download" className="w-full px-5 lg:px-[4.5%]">
          <div className="grid items-center gap-10 rounded-3xl border border-white/[0.08] bg-[#121620] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#F59E42]">
                LIFETIME LICENSE
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Pay once. Own it for life.
              </h2>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#98A2B3]">
                No monthly subscriptions, no annual renewals. Download TypeFlux v1.2.0 from the
                Microsoft Store and unlock lifetime access for ₹99 one-time.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://rzp.io/rzp/5dzDWEe"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F59E42] px-6 py-3 text-sm font-semibold text-[#0B0E14] shadow-lg shadow-[#F59E42]/20 transition hover:bg-[#F7AE5C]"
                >
                  Buy Lifetime License — ₹99
                </a>
                <a
                  href="https://apps.microsoft.com/detail/9PNVLPJQCSC0"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-[#0B0E14] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#F59E42]/40"
                >
                  <Monitor className="h-4 w-4 text-[#F59E42]" />
                  Microsoft Store
                </a>
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0E14]/60 px-5 py-3 text-sm font-medium text-[#98A2B3]"
                >
                  <Smartphone className="h-4 w-4" />
                  Android — Coming Soon
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F59E42]/30 bg-[#0B0E14] p-7 lg:col-span-5">
              <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <span className="text-sm font-semibold text-white">Lifetime Access</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-bold text-[#F59E42]">₹99</span>
                  <span className="text-xs text-[#98A2B3]">one-time</span>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-xs text-[#CBD5E1]">
                {[
                  "Full offline Windows 10/11 typing engine",
                  "Tamil (தமிழ்) & Unicode UTF-16 support",
                  "Human, Code IDE, Tamil & Clean profiles",
                  "Global hotkeys & Shift + Esc emergency stop",
                  "Transferable license key via Supabase",
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#F59E42]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://rzp.io/rzp/5dzDWEe"
                target="_blank"
                rel="noreferrer"
                className="mt-6 block w-full rounded-xl bg-[#F59E42] py-2.5 text-center text-xs font-semibold text-[#0B0E14] shadow-md shadow-[#F59E42]/20 transition hover:bg-[#F7AE5C]"
              >
                Buy Lifetime License — ₹99
              </a>
              <button
                type="button"
                onClick={() => onNavigate("docs")}
                className="mt-2.5 w-full rounded-xl border border-white/[0.1] bg-[#121620] py-2 text-xs font-medium text-[#98A2B3] transition hover:text-white"
              >
                Read Documentation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive FAQ Accordion */}
      <section id="faq" className="w-full border-t border-white/[0.06] bg-[#0E121B] py-24">
        <div className="grid w-full gap-10 px-5 lg:grid-cols-12 lg:px-[4.5%]">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#F59E42]">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Common questions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#98A2B3]">
              Everything you need to know about offline privacy, Tamil Unicode support, and the ₹99
              Lifetime license.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </div>
  );
}
