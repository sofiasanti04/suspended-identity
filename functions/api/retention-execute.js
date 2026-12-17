
const RETENTION_MONTHS = 12;
const MAX_REQUESTS_PER_RUN = 100;
const CONFIRMATION_PHRASE = "CONFIRM_RETENTION_DELETION";

// Blocco di sicurezza: nessuna cancellazione reale consentita.
const EXECUTION_ENABLED = false;

const ALLOWED_TABLES = new Set([
  "quote_requests",
  "commission_requests",
]);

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

function isEligible(row, cutoff) {
  if (row.retention_exempt !== false) return false;

  if (["purchased", "accepted"].includes(row.request_status)) {
    return false;
  }

  const reference = row.last_contact_at || row.created_at;

  return Boolean(reference) &&
    new Date(reference).getTime() < new Date(cutoff).getTime();
}

function validAttachmentPath(path, requestId) {
  return (
    typeof path === "string" &&
    path.startsWith(`${requestId}/`) &&
    !path.includes("..") &&
    !path.startsWith("/") &&
    !path.includes("\\")
  );
}

export async function onRequestPost({ request, env }) {
  try {
    const expectedSecret = env.QUOTE_CONTACT_SYNC_SECRET;
    const receivedSecret = request.headers.get("Authorization");

    if (!expectedSecret || receivedSecret !== `Bearer ${expectedSecret}`) {
      return json({ success: false, message: "Unauthorized." }, 401);
    }

    const supabaseUrl = env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return json({
        success: false,
        message: "Server configuration error.",
      }, 500);
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return json({
        success: false,
        message: "Invalid JSON body.",
      }, 400);
    }

    if (body.confirmation !== CONFIRMATION_PHRASE) {
      return json({
        success: false,
        message: "Explicit confirmation is required.",
      }, 400);
    }

    if (
      !Array.isArray(body.candidates) ||
      body.candidates.length === 0 ||
      body.candidates.length > MAX_REQUESTS_PER_RUN
    ) {
      return json({
        success: false,
        message: "Provide between 1 and 100 candidates.",
      }, 400);
    }

    const seen = new Set();

    for (const candidate of body.candidates) {
      if (
        !candidate ||
        !ALLOWED_TABLES.has(candidate.archive) ||
        typeof candidate.request_id !== "string" ||
        !candidate.request_id.trim()
      ) {
        return json({
          success: false,
          message: "Invalid candidate format.",
        }, 400);
      }

      const key = `${candidate.archive}:${candidate.request_id}`;

      if (seen.has(key)) {
        return json({
          success: false,
          message: "Duplicate candidates are not allowed.",
        }, 400);
      }

      seen.add(key);
    }

    const cutoff = getCutoff();

    const headers = {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
    };

    async function fetchCandidates(table) {
      const url = new URL(`${supabaseUrl}/rest/v1/${table}`);

      const fields = table === "commission_requests"
        ? "id,request_status,created_at,last_contact_at,retention_exempt,attachments"
        : "id,request_status,created_at,last_contact_at,retention_exempt";

      url.searchParams.set("select", fields);
      url.searchParams.set("retention_exempt", "eq.false");
      url.searchParams.set("request_status", "not.in.(purchased,accepted)");
      url.searchParams.set(
        "or",
        `(last_contact_at.lt.${cutoff},and(last_contact_at.is.null,created_at.lt.${cutoff}))`
      );

      const response = await fetch(url, { headers });

      if (!response.ok) {
        console.error(
          `Candidate query failed for ${table}:`,
          await response.text()
        );
        throw new Error("Could not verify retention candidates.");
      }

      return response.json();
    }

    const [quotes, commissions] = await Promise.all([
      fetchCandidates("quote_requests"),
      fetchCandidates("commission_requests"),
    ]);

    const currentRows = [
      ...quotes.map((row) => ({ archive: "quote_requests", row })),
      ...commissions.map((row) => ({ archive: "commission_requests", row })),
    ];

    const eligibleMap = new Map(
      currentRows
        .filter(({ row }) => isEligible(row, cutoff))
        .map(({ archive, row }) => [
          `${archive}:${row.id}`,
          { archive, row },
        ])
    );

    const eligible = body.candidates.map((candidate) =>
      eligibleMap.get(`${candidate.archive}:${candidate.request_id}`)
    );

    if (eligible.some((item) => !item)) {
      return json({
        success: false,
        message: "One or more candidates changed or are no longer eligible. Generate a new preview.",
      }, 409);
    }

    // Modalità protetta: verifica tutto, ma non scrive e non cancella.
    if (!EXECUTION_ENABLED) {
      return json({
        success: true,
        mode: "dry_run",
        deletion_enabled: false,
        cutoff,
        verified_candidates: eligible.length,
        message: "All candidates passed validation. No database or storage changes were made.",
        results: eligible.map(({ archive, row }) => ({
          archive,
          request_id: String(row.id),
          status: "validated_only",
          attachment_count: archive === "commission_requests" &&
            Array.isArray(row.attachments)
            ? row.attachments.length
            : 0,
        })),
      });
    }

    return json({
      success: false,
      message: "Execution mode requires a separately reviewed implementation.",
    }, 403);

  } catch (error) {
    console.error("Retention execution error:", error);

    return json({
      success: false,
      message: "Unable to execute retention process.",
    }, 500);
  }
}
