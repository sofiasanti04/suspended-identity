
const RESEND_API_URL = "https://api.resend.com/emails";

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      cart,
      details,
    } = req.body || {};

    if (
      !Array.isArray(cart) ||
      cart.length === 0 ||
      !details?.name ||
      !details?.email ||
      !details?.country ||
      !details?.city ||
      !details?.postalCode
    ) {
      return res.status(400).json({
        error: "Please complete all required fields and add at least one artwork.",
      });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.QUOTE_REQUEST_EMAIL;

    if (!supabaseUrl || !supabaseKey || !resendKey || !recipient) {
      throw new Error("Missing server environment variables.");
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
      `${supabaseUrl}/rest/v1/quote_requests`,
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
      throw new Error(`Supabase error: ${errorText}`);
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
        subject: "New Quote Request — Suspended Identity",
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      throw new Error(`Resend error: ${errorText}`);
    }

    return res.status(200).json({
      success: true,
      message: "Quote request received successfully.",
    });

  } catch (error) {
    console.error("Quote request error:", error);

    return res.status(500).json({
      error: "Unable to submit your quote request. Please try again.",
    });
  }
}
