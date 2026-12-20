import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const EXPECTED_AMOUNT_PAISE = 9900; // ₹99 INR

function generateLicenseKey(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `TFLUX-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyHmacSha256(body: string, signature: string, secret: string): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  const expected = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return timingSafeEqualHex(expected, signature.toLowerCase());
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  const webhookSecret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET") ?? "";
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const rawBody = await req.text();

  if (!webhookSecret || !signature || !(await verifyHmacSha256(rawBody, signature, webhookSecret))) {
    return new Response(JSON.stringify({ error: "Invalid webhook signature" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON payload" }), { status: 400 });
  }

  // Only process verified payment.captured events (handle failed payments gracefully)
  if (payload.event !== "payment.captured") {
    return new Response(JSON.stringify({ ignored: true, reason: "non_captured_event" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // deno-lint-ignore no-explicit-any
  const payment = (payload as any).payload?.payment?.entity;
  const paymentId: string = String(payment?.id ?? "").trim();
  const email: string = String(payment?.email ?? "").toLowerCase().trim();
  const amountPaise: number = Number(payment?.amount ?? 0);
  const currency: string = String(payment?.currency ?? "").toUpperCase();
  const status: string = String(payment?.status ?? "").toLowerCase();

  if (status !== "captured" || currency !== "INR" || amountPaise !== EXPECTED_AMOUNT_PAISE) {
    return new Response(
      JSON.stringify({
        ignored: true,
        reason: "amount_or_currency_mismatch",
        expected_paise: EXPECTED_AMOUNT_PAISE,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!paymentId || !email) {
    return new Response(JSON.stringify({ error: "Missing paymentId or email" }), { status: 400 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  // Strict idempotency check for webhook retries
  const { data: existing } = await supabase
    .from("licenses")
    .select("license_key")
    .eq("razorpay_payment_id", paymentId)
    .maybeSingle();

  if (existing) {
    return new Response(
      JSON.stringify({ ok: true, duplicate_retry: true, license_key: existing.license_key }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const licenseKey = generateLicenseKey();
  const { error } = await supabase.from("licenses").insert({
    license_key: licenseKey,
    email,
    razorpay_payment_id: paymentId,
    amount_inr: 99,
    plan: "lifetime",
    status: "active",
  });

  if (error) {
    // Handle race-condition unique constraint gracefully
    if (error.code === "23505") {
      const { data: raced } = await supabase
        .from("licenses")
        .select("license_key")
        .eq("razorpay_payment_id", paymentId)
        .maybeSingle();
      return new Response(
        JSON.stringify({ ok: true, duplicate_retry: true, license_key: raced?.license_key }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  const resendKey = Deno.env.get("RESEND_API_KEY");
  let emailSent = false;
  if (resendKey) {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TypeFlux <noreply@dakhedusolutions.in>",
        to: [email],
        subject: "Your TypeFlux Lifetime License Key",
        text: `Thank you for purchasing TypeFlux Lifetime License (₹99)!\n\nYour Lifetime License Key:\n${licenseKey}\n\nOpen TypeFlux on Windows, paste this key into the License Activation bar, and click Activate.\n\nNeed to move to another PC later? Visit the Transfer License page on our website.\n\n— DAKH EDU SOLUTIONS`,
      }),
    });
    emailSent = mailRes.ok;
  }

  return new Response(JSON.stringify({ ok: true, license_key: licenseKey, email_sent: emailSent }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
