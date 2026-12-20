import { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";

export function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-16">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Contact &amp; Support</h1>
        <p className="mt-2 text-slate-400">
          Need help with TypeFlux by DAKH EDU SOLUTIONS or want to report a bug? Reach out below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <Mail className="h-5 w-5 text-sky-400" />
          <h3 className="mt-3 font-semibold text-white">Email Support</h3>
          <p className="mt-1 text-sm text-slate-400">support@dakh.example (placeholder)</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
          <MessageSquare className="h-5 w-5 text-indigo-400" />
          <h3 className="mt-3 font-semibold text-white">Community</h3>
          <p className="mt-1 text-sm text-slate-400">GitHub Issues &amp; Discussions</p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
      >
        <h2 className="text-lg font-bold text-white">Send a Message</h2>
        {submitted && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-300">
            Message recorded locally (form backend will be connected upon launch).
          </div>
        )}
        <input
          type="text"
          required
          placeholder="Your Name"
          className="w-full rounded-lg border border-slate-700 bg-[#090b10] px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="email"
          required
          placeholder="Your Email"
          className="w-full rounded-lg border border-slate-700 bg-[#090b10] px-3.5 py-2.5 text-sm text-white"
        />
        <textarea
          rows={4}
          required
          placeholder="How can we help?"
          className="w-full rounded-lg border border-slate-700 bg-[#090b10] px-3.5 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
