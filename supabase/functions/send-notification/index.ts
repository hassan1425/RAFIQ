import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: corsHeaders },
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const publicKey = Deno.env.get("VAPID_PUBLIC_KEY")!;
    const privateKey = Deno.env.get("VAPID_PRIVATE_KEY")!;
    const subject = Deno.env.get("VAPID_SUBJECT")!;
    const publicKeyFingerprint = await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(publicKey),
);

console.log(
  "VAPID PUBLIC KEY FINGERPRINT:",
  Array.from(new Uint8Array(publicKeyFingerprint))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(""),
);

    const authHeader = req.headers.get("Authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401, headers: corsHeaders },
      );
    }

    // Verify the logged-in user
    const authClient = createClient(supabaseUrl, anonKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    const { data: userData, error: userError } =
      await authClient.auth.getUser();

    if (userError || !userData.user) {
      return Response.json(
        { error: "Invalid session" },
        { status: 401, headers: corsHeaders },
      );
    }

    // Verify active admin status
    const { data: admin, error: adminError } = await authClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userData.user.id)
      .eq("is_active", true)
      .maybeSingle();

    if (adminError || !admin) {
      return Response.json(
        { error: "Admin access required" },
        { status: 403, headers: corsHeaders },
      );
    }

    const body = await req.json();

    const title = String(body.title ?? "").trim();
    const message = String(body.body ?? "").trim();
    const url = String(body.url ?? "/").trim();

    if (!title || !message || title.length > 120 || message.length > 500) {
      return Response.json(
        { error: "Invalid notification content" },
        { status: 400, headers: corsHeaders },
      );
    }

    if (
      !url.startsWith("/") &&
      !url.startsWith("https://")
    ) {
      return Response.json(
        { error: "Invalid notification URL" },
        { status: 400, headers: corsHeaders },
      );
    }

    // Server-side database access
    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data: subscriptions, error: dbError } =
      await adminClient
        .from("push_subscriptions")
        .select("endpoint, p256dh, auth");

    if (dbError) throw dbError;

    if (!subscriptions?.length) {
      return Response.json(
        { sent: 0, failed: 0, message: "No subscribers" },
        { headers: corsHeaders },
      );
    }

    webpush.setVapidDetails(subject, publicKey, privateKey);

    const payload = JSON.stringify({
      title,
      body: message,
      url,
    });

    let sent = 0;
    let failed = 0;

    await Promise.all(
      subscriptions.map(async (sub) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: sub.endpoint,
              keys: {
                p256dh: sub.p256dh,
                auth: sub.auth,
              },
            },
            payload,
          );

          sent++;
        } catch (error) {
          failed++;

          const err = error as {
  statusCode?: number;
  message?: string;
  body?: unknown;
};

console.error("Push delivery failed:", {
  host: new URL(sub.endpoint).hostname,
  status: err.statusCode,
  reason: err.message,
  response: err.body,
});

const statusCode = err.statusCode;

if (statusCode === 404 || statusCode === 410) {
  await adminClient
    .from("push_subscriptions")
    .delete()
    .eq("endpoint", sub.endpoint);
}
        }
      }),
    );

    return Response.json(
      { sent, failed },
      { headers: corsHeaders },
    );
    } catch (error) {
    console.error("Notification error:", error);

    return Response.json(
      { error: "Notification sending failed" },
      { status: 500, headers: corsHeaders },
    );
  }
});