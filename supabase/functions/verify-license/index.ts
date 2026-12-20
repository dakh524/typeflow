// Supabase Edge Function: verify-license
// Called by TypeFlux desktop / Android app to activate & verify a TFLUX-XXXX license key.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const { license_key, device_id } = await req.json().catch(() => ({}));
  if (!license_key || !device_id) {
    return new Response(JSON.stringify({ valid: false, error: "Missing license_key or device_id" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const { data, error } = await supabase
    .from("licenses")
    .select("*")
    .eq("license_key", String(license_key).trim().toUpperCase())
    .maybeSingle();

  if (error || !data) {
    return new Response(JSON.stringify({ valid: false, error: "Invalid license key" }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  if (data.status !== "active") {
    return new Response(JSON.stringify({ valid: false, error: "License is revoked" }), {
      status: 403,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  if (!data.device_id) {
    await supabase
      .from("licenses")
      .update({ device_id: String(device_id), activated_at: new Date().toISOString() })
      .eq("id", data.id);
  } else if (data.device_id !== String(device_id)) {
    return new Response(
      JSON.stringify({
        valid: false,
        error: "License is active on another device. Use the Transfer License page to move it.",
      }),
      { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ valid: true, plan: data.plan, email: data.email }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
});
