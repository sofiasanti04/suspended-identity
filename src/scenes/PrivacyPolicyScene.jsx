export default function PrivacyPolicyScene({
  onReturn,
}) {
  return (
    <main
  style={{
    width: "100vw",
    height: "100dvh",
    background: "#02050c",
    color: "white",
    padding: "100px 8vw 80px",
    boxSizing: "border-box",
    overflowY: "auto",
    overflowX: "hidden",
  }}
>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >

        <button
          onClick={onReturn}
          style={{
            marginTop: "3rem",
            width: "48px",
            height: "48px",
            background: "transparent",
            border: "none",
            color: "rgba(255,255,255,0.7)",
            fontSize: "2rem",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transition: "0.25s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateX(-4px)";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateX(0)";
            e.currentTarget.style.color =
              "rgba(255,255,255,0.7)";
          }}
        >
          ←
        </button>

        <p
          style={{
            color: "#8f8f8f",
            letterSpacing: "0.35rem",
            fontSize: "0.75rem",
            marginBottom: "1rem",
          }}
        >
          PRIVACY
        </p>

        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "4.5rem",
            fontWeight: 400,
            margin: 0,
          }}
        >
          PRIVACY POLICY
        </h1>

        <div
          style={{
            marginTop: "4rem",
            maxWidth: "850px",
            lineHeight: 1.8,
            fontSize: "1rem",
            color: "#d5d5d5",
          }}
        >

          <p
            style={{
              color: "#8f8f8f",
              fontSize: "0.85rem",
            }}
          >
            Last updated: August 2026
          </p>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              01 — DATA CONTROLLER
            </h2>

            <p>
              Sofia Santi
              <br />
              Email: sofiasantiphoto@gmail.com
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              02 — INFORMATION WE COLLECT
            </h2>

            <p>
  When submitting a quote request through this website,
  visitors are asked to provide personal information
  necessary to prepare an individual quotation.
</p>

<p>
  This information may include full name, email address,
  country, city, postal code, selected artworks and
  requested print specifications. Additional notes may
  also be provided voluntarily. Custom framing preferences
  are collected only when a visitor selects a custom
  framing option.
</p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              03 — HOW PERSONAL DATA IS USED
            </h2>

            <p>
  Personal data submitted through the quote request form
  is used for the following purposes:
</p>

<ul>
  <li>to review the artworks selected by the visitor;</li>
  <li>to prepare an individual quotation based on the
      selected artworks and requested specifications;</li>
  <li>to calculate shipping and packaging costs according
      to the delivery destination;</li>
  <li>to communicate with the visitor and send the
      requested quotation by email;</li>
  <li>to manage any subsequent discussion related to
      the request.</li>
</ul>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              04 — EMAIL COMMUNICATION
            </h2>

            <p>
  Quote requests are submitted directly through the website's
  online form. By submitting a request, visitors provide their
  contact details, shipping destination and information about
  the artworks they have selected.
</p>

<p>
  Submitted information is securely stored using Supabase and
  may be processed through Resend for the delivery of emails
  related to the request.
</p>

<p>
  Email communication is used to acknowledge the submission,
  provide the individual quotation and manage any subsequent
  correspondence concerning the request.
</p>

<p>
  Visitors are not automatically subscribed to marketing
  communications or newsletters by submitting a quote request.
</p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              05 — COOKIES AND TRACKING
            </h2>

            <p>
  This website does not use advertising cookies, profiling
  cookies or third-party analytics tools such as Google
  Analytics, Meta Pixel or Google Tag Manager.
</p>

<p>
  Technical storage technologies may be used where strictly
  necessary to ensure the proper functioning, security and
  delivery of the website and its services.
</p>

<p>
  No personal data is collected through advertising or
  analytics tracking for marketing purposes.
</p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              06 — THIRD-PARTY SERVICES
            </h2>

            <p>
  The website is hosted and deployed using Cloudflare.
  The source code is managed through GitHub.
</p>

<p>
  Quote request information is stored using Supabase.
  Resend is used to deliver emails related to quote requests.
</p>

            <p>
              The website also provides a link to Instagram. When a visitor
              chooses to access Instagram, they leave this website and
              become subject to Instagram's own privacy policy and terms.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              07 — DATA RETENTION
            </h2>

            <p>
  Personal data submitted through the quote request form is
  retained for as long as necessary to manage the request
  and any related correspondence.
</p>

<p>
  Where a quote request does not result in a purchase, the
  related personal data is intended to be retained for up
  to 12 months from the last contact, after which it will
  be deleted, unless a longer retention period is required
  by law or is necessary to establish, exercise or defend
  legal claims.
</p>

<p>
  Where a quote request results in a purchase, relevant
  personal data may be retained for the periods required
  by applicable tax and accounting laws.
</p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              08 — DATA SUBJECT RIGHTS
            </h2>

            <p>
  Under applicable data protection law, individuals may
  have the right to request access to their personal data,
  rectification of inaccurate data, erasure, restriction
  of processing and, where applicable, data portability
  or to object to certain processing activities.
</p>

<p>
  Individuals also have the right to lodge a complaint
  with the competent data protection supervisory authority.
  In Italy, this is the Garante per la protezione dei dati
  personali.
</p>

<p>
  To exercise these rights or ask questions about the
  processing of personal data, please contact:
  sofiasantiphoto@gmail.com.
</p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                marginTop: "3rem",
              }}
            >
              09 — CONTACT
            </h2>

            <p>
              For questions regarding the processing of personal data,
              please contact:
            </p>

            <p>
              Sofia Santi
              <br />
              sofiasantiphoto@gmail.com
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
