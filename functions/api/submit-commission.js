
const RESEND_API_URL = "https://api.resend.com/emails";
const BUCKET = "commission-attachments";
const MAX_FILES = 8;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });

const safeFilename = (name) =>
  String(name || "attachment")
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(-100) || "attachment";

export async function onRequestPost({ request, env }) {
  const uploadedPaths = [];
  let databaseSaved = false;

  try {
    const supabaseUrl = env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;
    const resendKey = env.RESEND_API_KEY;
    const recipient = env.QUOTE_REQUEST_EMAIL;

    if (!supabaseUrl || !supabaseKey || !resendKey || !recipient) {
      console.error("Missing required server environment variables.");
      return json({
        success: false,
        message: "The commission service is not configured correctly.",
      }, 500);
    }

    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const country = String(formData.get("country") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const commissionType = String(formData.get("commissionType") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (
      !name || name.length > 200 ||
      !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !country || country.length > 100 ||
      !city || city.length > 100 ||
      !["display", "wearable"].includes(commissionType) ||
      !description || description.length > 10000 ||
      notes.length > 10000
    ) {
      return json({
        success: false,
        message: "Please check the required fields and try again.",
      }, 400);
    }

    const files = formData.getAll("attachments").filter(
      (file) => file && typeof file === "object" && "size" in file && file.size > 0
    );

    if (files.length > MAX_FILES) {
      return json({
        success: false,
        message: "You can upload a maximum of 8 files.",
      }, 400);
    }

    for (const file of files) {
      if (
        file.size > MAX_FILE_SIZE ||
        !ALLOWED_TYPES.has(file.type)
      ) {
        return json({
          success: false,
          message: "Each file must be JPG, PNG, WEBP or PDF and no larger than 10 MB.",
        }, 400);
      }
    }

    const requestId = crypto.randomUUID();
    const attachmentRecords = [];

    // Upload attachments to the private Supabase bucket.
    for (const file of files) {
      const path = `${requestId}/${crypto.randomUUID()}-${safeFilename(file.name)}`;

      const uploadResponse = await fetch(
        `${supabaseUrl}/storage/v1/object/${BUCKET}/${path}`,
        {
          method: "POST",
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": file.type,
            "x-upsert": "false",
          },
          body: file,
        }
      );

      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        console.error("Storage upload error:", errorText);
        throw new Error("ATTACHMENT_UPLOAD_FAILED");
      }

      uploadedPaths.push(path);

      attachmentRecords.push({
        name: safeFilename(file.name),
        path,
        type: file.type,
        size: file.size,
      });
    }

    // Save the commission request.
    const databaseResponse = await fetch(
      `${supabaseUrl}/rest/v1/commission_requests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          id: requestId,
          customer_name: name,
          customer_email: email,
          customer_country: country,
          customer_city: city,
          commission_type: commissionType,
          project_description: description,
          customer_notes: notes,
          attachments: attachmentRecords,
        }),
      }
    );

    if (!databaseResponse.ok) {
      const errorText = await databaseResponse.text();
      console.error("Supabase database error:", errorText);
      throw new Error("DATABASE_SAVE_FAILED");
    }

    databaseSaved = true;

    const attachmentHtml = attachmentRecords.length
      ? attachmentRecords.map((file) => `
          <li>
            ${escapeHtml(file.name)}
            (${escapeHtml(file.type)}, ${Math.round(file.size / 1024)} KB)
          </li>
        `).join("")
      : "<li>No attachments</li>";

    const emailHtml = `
      <h2>New Commission Request — Suspended Identity</h2>

      <h3>Customer details</h3>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Country:</strong> ${escapeHtml(country)}</p>
      <p><strong>City:</strong> ${escapeHtml(city)}</p>

      <h3>Commission type</h3>
      <p>${commissionType === "display" ? "Display Sculptures" : "Wearable Sculptures"}</p>

      <h3>Project description</h3>
      <p>${escapeHtml(description).replace(/\n/g, "<br>")}</p>

      <h3>Additional notes</h3>
      <p>${escapeHtml(notes || "None").replace(/\n/g, "<br>")}</p>

      <h3>Attachments</h3>
      <ul>${attachmentHtml}</ul>

      <p><strong>Request ID:</strong> ${requestId}</p>
      <p>Attachments are stored privately in Supabase Storage.</p>
    `;

    const emailResponse = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Suspended Identity <quotes@suspendedidentity.com>",
        to: [recipient],
        reply_to: email,
        subject: `New Commission Request [CR:${requestId}] — Suspended Identity`,
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend error:", errorText);

      return json({
        success: false,
        saved: true,
        message: "Your commission request was saved, but the notification email could not be sent. Please contact the gallery directly and do not submit the form again.",
      }, 502);
    }

    return json({
      success: true,
      message: "Commission request received successfully.",
    });

  } catch (error) {
    console.error("Commission request error:", error);

    if (databaseSaved) {
      return json({
        success: false,
        saved: true,
        message: "Your commission request was saved, but the notification email could not be sent. Please contact the gallery directly and do not submit the form again.",
      }, 502);
    }

    // Remove uploaded files if saving the database record failed.
    if (!databaseSaved && uploadedPaths.length > 0) {
      try {
        const cleanupResponse = await fetch(
          `${env.SUPABASE_URL?.replace(/\/$/, "")}/storage/v1/object/${BUCKET}`,
          {
            method: "DELETE",
            headers: {
              apikey: env.SUPABASE_SERVICE_ROLE_KEY,
              Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ prefixes: uploadedPaths }),
          }
        );

        if (!cleanupResponse.ok) {
          console.error("Storage cleanup failed:", await cleanupResponse.text());
        }
      } catch (cleanupError) {
        console.error("Storage cleanup error:", cleanupError);
      }
    }

    return json({
      success: false,
      message: "Unable to submit your commission request. Please try again later.",
    }, 500);
  }
}
