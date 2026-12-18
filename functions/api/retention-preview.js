const RETENTION_MONTHS = 12;
const PROTECTED_STATUSES = ["purchased", "accepted"];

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

function isOlderThanCutoff(row, cutoff) {
  const reference = row.last_contact_at || row.created_at;

  return Boolean(reference) &&
    new Date(reference).getTime() < new Date(cutoff).getTime();
}

function summarize(rows, cutoff) {
  return {
    total: rows.length,
    protected_by_status: rows.filter((row) =>
      PROTECTED_STATUSES.includes(row.request_status)
    ).length,
    retention_exempt: rows.filter((row) =>
      row.retention_exempt === true
    ).length,
    within_retention_period: rows.filter((row) =>
      row.retention_exempt === false &&
      !PROTECTED_STATUSES.includes(row.request_status) &&
      !isOlderThanCutoff(row, cutoff)
    ).length,
  };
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

    async function fetchAll(table) {
      const url = new URL(`${supabaseUrl}/rest/v1/${table}`);

      const fields = table === "commission_requests"
        ? "id,customer_name,commission_type,request_status,created_at,last_contact_at,retention_exempt,attachments"
        : "id,customer_name,request_status,created_at,last_contact_at,retention_exempt";

      url.searchParams.set("select", fields);
      url.searchParams.set("order", "created_at.asc");
      url.searchParams.set("limit", "1000");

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
      fetchAll("quote_requests"),
      fetchAll("commission_requests"),
    ]);

    function mapRow(row, archive) {
      const isCommission = archive === "commission_requests";

      return {
        archive,
        request_type: isCommission
          ? "Commission request"
          : "Quote request",
        request_id: String(row.id),
        customer_name: row.customer_name,
        ...(isCommission
          ? { commission_type: row.commission_type }
          : {}),
        request_status: row.request_status,
        created_at: row.created_at,
        last_contact_at: row.last_contact_at,
        retention_reference: row.last_contact_at || row.created_at,
        attachment_count: isCommission &&
          Array.isArray(row.attachments)
          ? row.attachments.length
          : 0,
        retention_exempt: row.retention_exempt,
      };
    }

    const allQuotes = quotes.map((row) =>
      mapRow(row, "quote_requests")
    );

    const allCommissions = commissions.map((row) =>
      mapRow(row, "commission_requests")
    );

    const allRequests = [...allQuotes, ...allCommissions];

    const candidates = allRequests
      .filter((row) =>
        row.retention_exempt === false &&
        !PROTECTED_STATUSES.includes(row.request_status) &&
        isOlderThanCutoff(row, cutoff)
      )
      .sort((a, b) =>
        new Date(a.retention_reference) -
        new Date(b.retention_reference)
      )
      .map(({ retention_exempt, ...row }) => row);

    const quoteSummary = summarize(allQuotes, cutoff);
    const commissionSummary = summarize(allCommissions, cutoff);

    return json({
      success: true,
      mode: "preview_only",
      cutoff,
      summary: {
        total_requests: allRequests.length,
        total_candidates: candidates.length,
        quote_candidates: candidates.filter(
          (row) => row.archive === "quote_requests"
        ).length,
        commission_candidates: candidates.filter(
          (row) => row.archive === "commission_requests"
        ).length,
        protected_by_status:
          quoteSummary.protected_by_status +
          commissionSummary.protected_by_status,
        retention_exempt:
          quoteSummary.retention_exempt +
          commissionSummary.retention_exempt,
        within_retention_period:
          quoteSummary.within_retention_period +
          commissionSummary.within_retention_period,
        total_attachments: candidates.reduce(
          (sum, row) => sum + row.attachment_count,
          0
        ),
      },
      archives: {
        quote_requests: quoteSummary,
        commission_requests: commissionSummary,
      },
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
