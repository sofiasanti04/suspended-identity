const RESEND_API_URL = "https://api.resend.com/emails";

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
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export async function onRequestPost({ request, env }) {
  try {
    const { cart, details } = await request.json();

    if (
      !Array.isArray(cart) ||
      cart.length === 0 ||
      !details?.name ||
      !details?.email ||
      !details?.country ||
      !details?.city ||
      !details?.postalCode
    ) {
      return json({
        success: false,
        message: "Please complete all required fields and add at least one artwork.",
      }, 400);
    }

    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;
    const resendKey = env.RESEND_API_KEY;
    const recipient = env.QUOTE_REQUEST_EMAIL;

    if (!supabaseUrl || !supabaseKey || !resendKey || !recipient) {
      console.error("Missing one or more required server environment variables.");
      return json({
        success: false,
        message: "The quote service is not configured correctly. Please contact the gallery.",
      }, 500);
    }

    const quoteItems = cart.map((item) => ({
      title: item.title || "",
      code: item.code || "",
      size: item.size || "",
      price: item.price ?? null,
      finish: item.finish || "unmounted",
      image: item.image || "",
    }));

    const databaseResponse = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/quote_requests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          customer_name: details.name,
          customer_email: details.email,
          customer_country: details.country,
          customer_city: details.city,
          customer_postal_code: details.postalCode,
          customer_notes: details.notes || "",
          quote_items: quoteItems,
          framing_preferences: details.framingPreferences || "",
        }),
      }
    );

    if (!databaseResponse.ok) {
      const errorText = await databaseResponse.text();
      console.error("Supabase error:", errorText);
      return json({
        success: false,
        message: "We could not save your request. Please try again later.",
      }, 502);
    }

    const savedRows = await databaseResponse.json();
    const quoteRequestId = savedRows?.[0]?.id;

    if (!quoteRequestId) {
      console.error("Quote request saved, but its ID was not returned.");
      return json({
        success: false,
        saved: true,
        message: "Your request was saved, but its reference could not be retrieved.",
      }, 502);
    }

    const artworkHtml = quoteItems.map((item, index) => `
      <div style="margin-bottom:24px;padding-bottom:18px;border-bottom:1px solid #ddd;">
        <h3>Artwork ${index + 1}: ${escapeHtml(item.title)}</h3>
        <p>Reference: ${escapeHtml(item.code)}</p>
        <p>Size: ${escapeHtml(item.size)}</p>
        <p>Base print price: ${escapeHtml(item.price)} EUR</p>
        <p>Finish: ${escapeHtml(item.finish)}</p>
      </div>
    `).join("");

    const emailHtml = `
      <h2>New Quote Request — Suspended Identity</h2>

      <p><strong>Request reference:</strong> QR:${quoteRequestId}</p>

      <h3>Customer details</h3>
      <p><strong>Name:</strong> ${escapeHtml(details.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(details.email)}</p>
      <p><strong>Country:</strong> ${escapeHtml(details.country)}</p>
      <p><strong>City:</strong> ${escapeHtml(details.city)}</p>
      <p><strong>Postal code:</strong> ${escapeHtml(details.postalCode)}</p>

      <h3>Requested artworks</h3>
      ${artworkHtml}

      <h3>Additional notes</h3>
      <p>${escapeHtml(details.notes || "None")}</p>

      <h3>Custom framing preferences</h3>
      <p>${escapeHtml(details.framingPreferences || "None")}</p>

      <p>Shipping and packaging costs will be calculated separately.</p>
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
        reply_to: details.email,
        subject: `New Quote Request [QR:${quoteRequestId}] — Suspended Identity`,
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend error:", errorText);
      return json({
        success: false,
        saved: true,
        message: "Your request was saved, but the notification email could not be sent. Please contact the gallery directly and do not submit the form again.",
      }, 502);
    }

    return json({
      success: true,
      message: "Quote request received successfully.",
    });
  } catch (error) {
    console.error("Quote request error:", error);
    return json({
      success: false,
      message: "Unable to submit your quote request. Please try again.",
    }, 500);
  }
}
