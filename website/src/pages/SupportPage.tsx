import { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";

export function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-16">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1117]">Contact &amp; Support</h1>
        <p className="mt-2 text-[#525B6A]">
          Need help with TypeFlux by DAKH EDU SOLUTIONS or want to report a bug? Reach out below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <Mail className="h-5 w-5 text-[#2563EB]" />
          <h3 className="mt-3 font-semibold text-[#0D1117]">Email Support</h3>
          <p className="mt-1 text-sm text-[#525B6A]">support@dakhedusolutions.in</p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <MessageSquare className="h-5 w-5 text-[#2563EB]" />
          <h3 className="mt-3 font-semibold text-[#0D1117]">GitHub</h3>
          <p className="mt-1 text-sm text-[#525B6A]">github.com/dakh524/typeflow</p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-7"
      >
        <h2 className="text-lg font-semibold text-[#0D1117]">Send a Message</h2>
        {submitted && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            Message recorded locally.
          </div>
        )}
        <input
          type="text"
          required
          placeholder="Your Name"
          className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#0D1117]"
        />
        <input
          type="email"
          required
          placeholder="Your Email"
          className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#0D1117]"
        />
        <textarea
          rows={4}
          required
          placeholder="How can we help?"
          className="w-full rounded-xl border border-[#D1D5DB] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#0D1117]"
        />
        <button
          type="submit"
          className="rounded-full bg-[#0D1117] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F2937] transition"
        >
          Send message
        </button>
      </form>
    </div>
  );
}
