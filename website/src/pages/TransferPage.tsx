import { useState } from "react";
import { KeyRound, ArrowRightLeft } from "lucide-react";

export function TransferPage() {
  const [licenseKey, setLicenseKey] = useState("");
  const [email, setEmail] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;

    if (!supabaseUrl) {
      setMessage(
        "Supabase endpoint (VITE_SUPABASE_URL) is not configured yet. Deploy the Supabase Edge Functions and set VITE_SUPABASE_URL to enable live license transfer."
      );
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/transfer-license`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          license_key: licenseKey,
          email,
          new_device_id: deviceId || null,
        }),
      });
      const data = await res.json();
      setMessage(data.message || data.error || "Transfer request processed.");
    } catch {
      setMessage("Network error while contacting the TypeFlux license server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-16">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
          <KeyRound className="h-3.5 w-3.5" />
          License &amp; Device Transfer
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0D1117]">
          Transfer your TypeFlux license
        </h1>
        <p className="mt-2 text-sm text-[#525B6A]">
          Unbind your old PC and move your <code className="font-semibold text-[#2563EB]">TFLUX-XXXX</code>{" "}
          Lifetime license to a new Windows or Android device.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-7"
      >
        {message && (
          <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-xs text-[#1E3A8A]">
            {message}
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#525B6A]">License Key</label>
          <input
            type="text"
            required
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
            placeholder="TFLUX-XXXX-XXXX-XXXX"
            className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 font-mono text-sm text-[#0D1117]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#525B6A]">
            Registered Purchase Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#0D1117]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#525B6A]">
            New Device Name (optional)
          </label>
          <input
            type="text"
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            placeholder="Leave blank to unbind and activate on next launch"
            className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#0D1117]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-[#0D1117] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#1F2937] transition disabled:opacity-50"
        >
          <ArrowRightLeft className="h-3.5 w-3.5" />
          {loading ? "Processing..." : "Transfer License"}
        </button>
      </form>
    </div>
  );
}
