
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });

export async function onRequestPost({ request, env }) {
  try {
    const expectedSecret = env.QUOTE_CONTACT_SYNC_SECRET;
    const receivedSecret = request.headers.get("Authorization");

    if (!expectedSecret || receivedSecret !== `Bearer ${expectedSecret}`) {
      return json({ success: false, message: "Unauthorized." }, 401);
    }

    const { commissionRequestId, contactedAt } = await request.json();

    const validId =
      typeof commissionRequestId === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        commissionRequestId
      );

    if (
      !validId ||
      typeof contactedAt !== "string" ||
      !Number.isFinite(Date.parse(contactedAt))
    ) {
      return json({ success: false, message: "Invalid request data." }, 400);
    }

    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase environment variables.");
      return json({ success: false, message: "Server configuration error." }, 500);
    }

    const updateResponse = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/commission_requests?id=eq.${encodeURIComponent(commissionRequestId)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          last_contact_at: new Date(contactedAt).toISOString(),
        }),
      }
    );

    if (!updateResponse.ok) {
      console.error("Supabase commission contact update failed:", await updateResponse.text());
      return json({ success: false, message: "Database update failed." }, 502);
    }

    const updatedRows = await updateResponse.json();

    if (!Array.isArray(updatedRows) || updatedRows.length !== 1) {
      return json({
        success: false,
        message: "The matching commission request was not found.",
      }, 404);
    }

    return json({ success: true });
  } catch (error) {
    console.error("Commission contact sync error:", error);
    return json({ success: false, message: "Unable to update contact date." }, 500);
  }
}
