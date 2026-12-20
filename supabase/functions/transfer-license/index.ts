// Supabase Edge Function: transfer-license
// Allows a buyer to unbind their old device and move their TFLUX-XXXX key to a new device.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const { license_key, email, new_device_id } = await req.json().catch(() => ({}));
  if (!license_key || !email) {
    return new Response(JSON.stringify({ ok: false, error: "License key and email are required" }), {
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
    .select("id, status")
    .eq("license_key", String(license_key).trim().toUpperCase())
    .eq("email", String(email).trim().toLowerCase())
    .maybeSingle();

  if (error || !data || data.status !== "active") {
    return new Response(JSON.stringify({ ok: false, error: "Matching active license not found" }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  await supabase
    .from("licenses")
    .update({
      device_id: new_device_id ? String(new_device_id).trim() : null,
      activated_at: new_device_id ? new Date().toISOString() : null,
    })
    .eq("id", data.id);

  return new Response(
    JSON.stringify({ ok: true, message: "License device binding reset. You can now activate on your new device." }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
});
