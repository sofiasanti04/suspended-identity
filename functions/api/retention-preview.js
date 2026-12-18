
const RETENTION_MONTHS = 12;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

function getCutoff() {
  const now = new Date();
  const targetMonth = now.getUTCMonth() - RETENTION_MONTHS;

  const firstDayOfTargetMonth = new Date(Date.UTC(
    now.getUTCFullYear(),
    targetMonth,
    1
  ));

  const lastDay = new Date(Date.UTC(
    firstDayOfTargetMonth.getUTCFullYear(),
    firstDayOfTargetMonth.getUTCMonth() + 1,
    0
  )).getUTCDate();

  return new Date(Date.UTC(
    firstDayOfTargetMonth.getUTCFullYear(),
    firstDayOfTargetMonth.getUTCMonth(),
    Math.min(now.getUTCDate(), lastDay),
    now.getUTCHours(),
    now.getUTCMinutes(),
    now.getUTCSeconds(),
    now.getUTCMilliseconds()
  )).toISOString();
}

export async function onRequestGet({ request, env }) {
  try {
    const expectedSecret = env.QUOTE_CONTACT_SYNC_SECRET;
    const receivedSecret = request.headers.get("Authorization");

    if (!expectedSecret || receivedSecret !== `Bearer ${expectedSecret}`) {
      return json({ success: false, message: "Unauthorized." }, 401);
    }

    const supabaseUrl = env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase environment variables.");
      return json({
        success: false,
        message: "Server configuration error.",
      }, 500);
    }

    const headers = {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    };

    const cutoff = getCutoff();

    async function fetchCandidates(table) {
      const url = new URL(`${supabaseUrl}/rest/v1/${table}`);

      const fields = table === "commission_requests"
        ? "id,customer_name,commission_type,request_status,created_at,last_contact_at,retention_exempt,attachments"
        : "id,customer_name,request_status,created_at,last_contact_at,retention_exempt";

      url.searchParams.set("select", fields);
      url.searchParams.set("retention_exempt", "eq.false");
      url.searchParams.set("request_status", "not.in.(purchased,accepted)");
      url.searchParams.set(
        "or",
        `(last_contact_at.lt.${cutoff},and(last_contact_at.is.null,created_at.lt.${cutoff}))`
      );
      url.searchParams.set("order", "created_at.asc");

      const response = await fetch(url, { headers });

      if (!response.ok) {
        console.error(
          `Supabase ${table} query failed:`,
          await response.text()
        );
        throw new Error(`Could not read ${table}.`);
      }

      return response.json();
    }

    const [quotes, commissions] = await Promise.all([
      fetchCandidates("quote_requests"),
      fetchCandidates("commission_requests"),
    ]);

    const quoteCandidates = quotes.map((row) => ({
      archive: "quote_requests",
      request_type: "Quote request",
      request_id: String(row.id),
      customer_name: row.customer_name,
      request_status: row.request_status,
      created_at: row.created_at,
      last_contact_at: row.last_contact_at,
      retention_reference: row.last_contact_at || row.created_at,
      attachment_count: 0,
    }));

    const commissionCandidates = commissions.map((row) => ({
      archive: "commission_requests",
      request_type: "Commission request",
      commission_type: row.commission_type,
      request_id: String(row.id),
      customer_name: row.customer_name,
      request_status: row.request_status,
      created_at: row.created_at,
      last_contact_at: row.last_contact_at,
      retention_reference: row.last_contact_at || row.created_at,
      attachment_count: Array.isArray(row.attachments)
        ? row.attachments.length
        : 0,
    }));

    const candidates = [
      ...quoteCandidates,
      ...commissionCandidates,
    ].sort(
      (a, b) =>
        new Date(a.retention_reference) -
        new Date(b.retention_reference)
    );

    return json({
      success: true,
      mode: "preview_only",
      cutoff,
      total_candidates: candidates.length,
      quote_candidates: quoteCandidates.length,
      commission_candidates: commissionCandidates.length,
      total_attachments: commissionCandidates.reduce(
        (sum, item) => sum + item.attachment_count,
        0
      ),
      candidates,
    });

  } catch (error) {
    console.error("Retention preview error:", error);

    return json({
      success: false,
      message: "Unable to generate retention preview.",
    }, 500);
  }
}
