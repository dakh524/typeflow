import { useState } from "react";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090b10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <button
          type="button"
          onClick={() => navTo("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <DakhLogo className="h-8 w-8" />
          <span className="text-lg font-bold tracking-tight text-white">
            TypeFlux <span className="text-xs font-medium text-sky-400">by DAKH</span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <button type="button" onClick={() => navTo("home", "#features")} className="hover:text-white">
            Features
          </button>
          <button type="button" onClick={() => navTo("home", "#demo")} className="hover:text-white">
            Demo
          </button>
          <button type="button" onClick={() => navTo("home", "#pricing")} className="hover:text-white">
            Pricing
          </button>
          <button type="button" onClick={() => navTo("home", "#faq")} className="hover:text-white">
            FAQ
          </button>
          <button
            type="button"
            onClick={() => navTo("docs")}
            className={currentPage === "docs" ? "text-sky-400 font-medium" : "hover:text-white"}
          >
            Docs
          </button>
          <button
            type="button"
            onClick={() => navTo("support")}
            className={currentPage === "support" ? "text-sky-400 font-medium" : "hover:text-white"}
          >
            Support
          </button>
          <button
            type="button"
            onClick={() => navTo("home", "#download")}
            className="rounded-lg bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            Download
          </button>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#090b10] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm text-slate-300">
            <button type="button" onClick={() => navTo("home", "#features")} className="text-left hover:text-white">
              Features
            </button>
            <button type="button" onClick={() => navTo("home", "#demo")} className="text-left hover:text-white">
              Interactive Demo
            </button>
            <button type="button" onClick={() => navTo("home", "#pricing")} className="text-left hover:text-white">
              Pricing
            </button>
            <button type="button" onClick={() => navTo("home", "#faq")} className="text-left hover:text-white">
              FAQ
            </button>
            <button type="button" onClick={() => navTo("docs")} className="text-left hover:text-white">
              Documentation
            </button>
            <button type="button" onClick={() => navTo("support")} className="text-left hover:text-white">
              Contact &amp; Support
            </button>
            <button
              type="button"
              onClick={() => navTo("home", "#download")}
              className="rounded-lg bg-sky-500 px-3.5 py-2 text-center font-semibold text-slate-950"
            >
              Download (Coming Soon)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
