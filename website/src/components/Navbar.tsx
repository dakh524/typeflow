import { useState } from "react";
import { Menu, X, Monitor, Headphones } from "lucide-react";
import { DakhLogo } from "./DakhLogo";

export type PageId = "home" | "docs" | "support" | "transfer" | "privacy" | "terms" | "refund";

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const navTo = (page: PageId, hash?: string) => {
    setOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-50 h-[var(--navbar-height)] w-full border-b border-white/[0.07] bg-[#0B0E14]/85 backdrop-blur-xl">
      <div className="flex h-full w-full items-center justify-between px-5 lg:px-[4.5%]">
        {/* Left: TypeFlux + by DAKH EDU SOLUTIONS */}
        <button
          type="button"
          onClick={() => navTo("home")}
          className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E42]"
        >
          <DakhLogo className="h-8 w-8" />
          <div className="leading-tight">
            <span
              className="block text-[16px] font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              TypeFlux
            </span>
            <span className="block text-[9px] font-medium tracking-wider text-[#98A2B3]">
              by DAKH EDU SOLUTIONS
            </span>
          </div>
        </button>

        {/* Center: Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {[
            { label: "Features", action: () => navTo("home", "#features"), active: false },
            { label: "How It Works", action: () => navTo("home", "#how-it-works"), active: false },
            { label: "Live Demo", action: () => navTo("home", "#demo"), active: false },
            { label: "Pricing", action: () => navTo("home", "#pricing"), active: false },
            { label: "Docs", action: () => navTo("docs"), active: currentPage === "docs" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`text-[13px] font-medium transition-colors ${
                item.active ? "text-[#F59E42]" : "text-[#98A2B3] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Support & Warm Amber Download */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => navTo("support")}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#98A2B3] transition hover:text-white"
          >
            <Headphones className="h-3.5 w-3.5" />
            Support
          </button>
          <button
            type="button"
            onClick={() => navTo("home", "#download")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F59E42] px-4 py-2 text-[13px] font-semibold text-[#0B0E14] shadow-md shadow-[#F59E42]/20 transition hover:bg-[#F7AE5C]"
          >
            <Monitor className="h-3.5 w-3.5" />
            Download
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-[#98A2B3] hover:bg-white/[0.06] md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.08] bg-[#10141D] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2 text-sm">
            <button type="button" onClick={() => navTo("home", "#features")} className="py-1.5 text-left text-[#98A2B3]">Features</button>
            <button type="button" onClick={() => navTo("home", "#how-it-works")} className="py-1.5 text-left text-[#98A2B3]">How It Works</button>
            <button type="button" onClick={() => navTo("home", "#demo")} className="py-1.5 text-left text-[#98A2B3]">Live Demo</button>
            <button type="button" onClick={() => navTo("home", "#pricing")} className="py-1.5 text-left text-[#98A2B3]">Pricing</button>
            <button type="button" onClick={() => navTo("docs")} className="py-1.5 text-left text-[#98A2B3]">Docs</button>
            <button type="button" onClick={() => navTo("support")} className="py-1.5 text-left text-[#98A2B3]">Support</button>
            <button
              type="button"
              onClick={() => navTo("home", "#download")}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-4 py-2.5 font-semibold text-[#0B0E14]"
            >
              <Monitor className="h-4 w-4" />
              Download for Windows
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
