import { DakhLogo } from "./DakhLogo";
import { PageId } from "./Navbar";

export function Footer({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#080A0F] py-14 text-sm text-[#98A2B3]">
      <div className="grid w-full gap-10 px-5 md:grid-cols-4 lg:px-[4.5%]">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <DakhLogo className="h-7 w-7" />
            <div className="leading-tight">
              <span
                className="block text-base font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                TypeFlux
              </span>
              <span className="text-[10px] text-[#98A2B3]">by DAKH EDU SOLUTIONS</span>
            </div>
          </div>
          <p className="mt-3 max-w-[44ch] text-xs leading-relaxed text-[#98A2B3]">
            Lightweight, 100% offline typing productivity software for Windows. Designed for
            legitimate template, Tamil, and code workflows without cloud tracking.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold text-white">Product</h4>
          <ul className="space-y-2 text-xs">
            <li><button type="button" onClick={() => onNavigate("home")} className="hover:text-white transition-colors">Home</button></li>
            <li><button type="button" onClick={() => onNavigate("docs")} className="hover:text-white transition-colors">Documentation</button></li>
            <li><button type="button" onClick={() => onNavigate("support")} className="hover:text-white transition-colors">Support</button></li>
            <li><button type="button" onClick={() => onNavigate("transfer")} className="hover:text-white transition-colors">Transfer License</button></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold text-white">Legal</h4>
          <ul className="space-y-2 text-xs">
            <li><button type="button" onClick={() => onNavigate("privacy")} className="hover:text-white transition-colors">Privacy Policy</button></li>
            <li><button type="button" onClick={() => onNavigate("terms")} className="hover:text-white transition-colors">Terms &amp; Conditions</button></li>
            <li><button type="button" onClick={() => onNavigate("refund")} className="hover:text-white transition-colors">Refund Policy</button></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex w-full flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-5 pt-6 text-xs text-[#64748B] lg:px-[4.5%]">
        <span>© {new Date().getFullYear()} DAKH EDU SOLUTIONS. All rights reserved.</span>
        <span>TypeFlux for Windows</span>
      </div>
    </footer>
  );
}
