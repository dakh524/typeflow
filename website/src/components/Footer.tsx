import { DakhLogo } from "./DakhLogo";
import { PageId } from "./Navbar";

export function Footer({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <footer className="border-t border-slate-800 bg-[#07090d] py-12 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <DakhLogo className="h-7 w-7" />
            <span className="text-base font-bold text-white">TypeFlux <span className="text-xs font-normal text-sky-400">by DAKH EDU SOLUTIONS</span></span>
          </div>
          <p className="mt-3 max-w-md leading-relaxed">
            Smart Typing. Seamless Productivity. 100% offline, privacy-first typing software for
            Windows (and Android coming soon).
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Product</h4>
          <ul className="space-y-2">
            <li>
              <button type="button" onClick={() => onNavigate("docs")} className="hover:text-white">
                Documentation
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("transfer")} className="hover:text-white">
                Transfer License
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("support")} className="hover:text-white">
                Contact &amp; Support
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Legal</h4>
          <ul className="space-y-2">
            <li>
              <button type="button" onClick={() => onNavigate("privacy")} className="hover:text-white">
                Privacy Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("terms")} className="hover:text-white">
                Terms &amp; Conditions
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("refund")} className="hover:text-white">
                Refund Policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-slate-800/80 px-4 pt-6 text-xs text-slate-500">
        © {new Date().getFullYear()} DAKH. Designed for legitimate productivity and accessibility workflows.
      </div>
    </footer>
  );
}
