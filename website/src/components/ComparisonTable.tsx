import { Check, Minus } from "lucide-react";

const ROWS = [
  {
    feature: "Native OS-Level Keystrokes (Win32 SendInput)",
    typeflux: true,
    legacy: false,
    paste: false,
  },
  {
    feature: "Tamil (தமிழ்) & Full Unicode UTF-16 Support",
    typeflux: true,
    legacy: false,
    paste: true,
  },
  {
    feature: "Auto-Indent IDE Mode (No Doubled Indentation)",
    typeflux: true,
    legacy: false,
    paste: false,
  },
  {
    feature: "Target Window Lock & Focus-Loss Auto-Stop",
    typeflux: true,
    legacy: false,
    paste: false,
  },
  {
    feature: "Global Shortcuts (Ctrl+Alt+V, Shift+Esc)",
    typeflux: true,
    legacy: true,
    paste: false,
  },
  {
    feature: "Microsoft Store Verified & 100% Offline",
    typeflux: true,
    legacy: false,
    paste: true,
  },
];

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121620]">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead className="border-b border-white/[0.08] bg-[#0E121B] text-xs uppercase tracking-wider text-[#98A2B3]">
          <tr>
            <th className="px-6 py-4 font-semibold">Capability</th>
            <th className="px-6 py-4 font-semibold text-[#F59E42]">TypeFlux</th>
            <th className="px-6 py-4 font-semibold">Legacy Auto-Typers</th>
            <th className="px-6 py-4 font-semibold">Standard Paste</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {ROWS.map((row) => (
            <tr key={row.feature} className="transition hover:bg-white/[0.02]">
              <td className="px-6 py-4 font-medium text-white">{row.feature}</td>
              <td className="px-6 py-4">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E42]/15 text-[#F59E42]">
                  <Check className="h-3.5 w-3.5" />
                </span>
              </td>
              <td className="px-6 py-4 text-[#64748B]">
                {row.legacy ? <Check className="h-4 w-4 text-[#98A2B3]" /> : <Minus className="h-4 w-4" />}
              </td>
              <td className="px-6 py-4 text-[#64748B]">
                {row.paste ? <Check className="h-4 w-4 text-[#98A2B3]" /> : <Minus className="h-4 w-4" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
