import { useState } from "react";
import { KeyRound, ArrowRightLeft } from "lucide-react";

export function TransferPage() {
  const [licenseKey, setLicenseKey] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(
      `TypeFlux is currently 100% Free at launch. License transfer for "${licenseKey || "TFLUX-XXXX"}" will activate once paid plans are enabled.`
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-16">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
          <KeyRound className="h-3.5 w-3.5" />
          License &amp; Device Transfer
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-white">Transfer Your TypeFlux License</h1>
        <p className="mt-2 text-sm text-slate-400">
          Move your <code className="text-sky-300">TFLUX-XXXX</code> pass to a new Windows PC or
          Android device.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-6"
      >
        {message && (
          <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-xs text-sky-200">
            {message}
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">License Key</label>
          <input
            type="text"
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
            placeholder="TFLUX-XXXX-XXXX-XXXX"
            className="w-full rounded-lg border border-white/[0.08] bg-[#050608] px-3.5 py-2.5 font-mono text-sm text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            New Device Name / ID
          </label>
          <input
            type="text"
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            placeholder="e.g. Work-Laptop-Win11"
            className="w-full rounded-lg border border-white/[0.08] bg-[#050608] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition"
        >
          <ArrowRightLeft className="h-3.5 w-3.5" />
          Transfer License
        </button>
      </form>
    </div>
  );
}
