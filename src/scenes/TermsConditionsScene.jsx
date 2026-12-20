
export default function TermsConditionsScene({ onReturn }) {
  const sectionStyle = {
    fontFamily: "Cormorant Garamond",
    fontSize: "2rem",
    fontWeight: 400,
    color: "white",
    marginTop: "3rem",
  };

  const Section = ({ title, children }) => (
    <section>
      <h2 style={sectionStyle}>{title}</h2>
      {children}
    </section>
  );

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
            e.currentTarget.style.transform = "translateX(-4px)";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
            e.currentTarget.style.color = "rgba(255,255,255,0.7)";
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
          TERMS
        </p>

        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "4.5rem",
            fontWeight: 400,
            margin: 0,
          }}
        >
          TERMS &amp; CONDITIONS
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
            Last updated: December 2026
          </p>

          <Section title="01 — USE OF THE WEBSITE">
            <p>
              This website presents the artistic practice, photographic
              works and sculptural works of Sofia Santi.
            </p>
            <p>
              By accessing and using this website, visitors agree to use
              it for lawful purposes and in a way that does not infringe
              the rights of the artist or other users.
            </p>
          </Section>

          <Section title="02 — INTELLECTUAL PROPERTY">
            <p>
              Unless otherwise stated, all photographs, sculptures,
              artworks, texts, images, graphics and other original
              materials presented on this website are the intellectual
              property of Sofia Santi.
            </p>
            <p>
              Website content may not be copied, reproduced, distributed,
              modified, published or commercially used without prior
              written permission from the artist.
            </p>
            <p>
              The purchase of a physical artwork does not, by itself,
              transfer copyright or other intellectual property rights.
              Any additional rights of use must be agreed separately
              in writing.
            </p>
          </Section>

          <Section title="03 — USE OF IMAGES AND ARTWORKS">
            <p>
              Images of artworks and photographs displayed on this website
              are provided for viewing and informational purposes only.
            </p>
            <p>
              Downloading, reproducing, altering, publishing or
              redistributing these materials without permission is not
              permitted.
            </p>
            <p>
              Requests concerning licensing, publication, exhibition,
              reproduction or other authorised uses may be made by
              contacting the artist directly.
            </p>
          </Section>

          <Section title="04 — QUOTATIONS, PURCHASES AND COMMISSIONS">
            <p>
              This website does not currently provide an online checkout
              or direct payment system. Enquiries regarding the purchase
              of existing artworks, photographic works, sculpture
              commissions or other collaborations are handled directly
              with the artist.
            </p>
            <p>
              Submitting an enquiry or requesting a quotation does not
              by itself constitute a confirmed order or an obligation
              to purchase.
            </p>
            <p>
              Before a commission or sale is confirmed, the artist will
              provide the relevant details, which may include the
              artwork description, dimensions, materials, price,
              estimated production time, shipping costs and payment
              arrangements.
            </p>
            <p>
              An agreement is formed when the quotation and its specific
              conditions have been accepted by both parties in writing.
            </p>
          </Section>

          <Section title="05 — ORDERS AND PAYMENTS">
            <p>
              Payment arrangements are agreed individually for each
              purchase or commission and are specified in the relevant
              quotation.
            </p>
            <p>
              For commissioned works, the agreed payment schedule may
              include:
            </p>
            <ul>
              <li>
                An initial advance payment, calculated according to the
                project and intended to cover materials, production
                expenses and part of the initial creative work.
              </li>
              <li>
                An intermediate payment, where appropriate, for projects
                involving multiple production stages.
              </li>
              <li>
                The remaining balance, payable before the artwork is
                shipped or collected, unless otherwise agreed in writing.
              </li>
            </ul>
            <p>
              The amount, payment method and payment deadlines for each
              stage will be clearly stated in the quotation. The initial
              advance and any agreed intermediate payment must be
              received before the corresponding work or production
              stage begins.
            </p>
            <p>
              The artist will begin work on a commission after receiving
              the client's written acceptance of the quotation and the
              agreed initial payment.
            </p>
            <p>
              Any changes to the agreed project that affect its scope,
              materials, price or estimated completion time must be
              discussed and approved in writing before the additional
              work is undertaken.
            </p>
          </Section>

          <Section title="06 — SHIPPING AND DELIVERY">
            <p>
              Shipping arrangements, costs, destination and estimated
              delivery times will be communicated and agreed with the
              client before the order is confirmed.
            </p>
            <p>
              Production and delivery estimates are provided in good
              faith and may be affected by the nature of the work,
              material availability, production requirements or
              circumstances beyond the artist's reasonable control.
              The artist will communicate any significant changes
              as soon as reasonably possible.
            </p>
            <p>
              Unless otherwise agreed, the remaining balance must be
              paid before the artwork is dispatched or made available
              for collection.
            </p>
            <p>
              Any applicable statutory rights concerning delivery,
              damage, loss or non-conformity remain unaffected by
              these Terms &amp; Conditions.
            </p>
          </Section>

          <Section title="07 — CANCELLATIONS, RETURNS AND REFUNDS">
            <p>
              Requests to cancel or modify an order or commission should
              be communicated to the artist in writing as soon as
              possible.
            </p>
            <p>
              If a commission is cancelled or modified after work has
              begun, the consequences will depend on the stage reached,
              the work already performed, materials or expenses already
              incurred, the agreement between the parties and the
              applicable legal requirements.
            </p>
            <p>
              Any amounts due or refundable will be assessed in
              accordance with the applicable law and the specific
              circumstances of the order. An advance payment is not
              automatically treated as a non-refundable deposit.
            </p>
            <p>
              Where a purchase is concluded at a distance with a
              consumer, statutory rights of withdrawal may apply.
              Applicable exceptions may include goods made to the
              consumer's specifications or clearly personalised goods,
              where the legal requirements for the exception are met.
            </p>
            <p>
              Nothing in these Terms &amp; Conditions is intended to
              exclude or limit statutory consumer rights, including
              rights and remedies relating to defective or non-conforming
              goods.
            </p>
          </Section>

          <Section title="08 — EXTERNAL LINKS AND THIRD-PARTY SERVICES">
            <p>
              This website may contain links to external websites and
              platforms, including Instagram.
            </p>
            <p>
              Sofia Santi is not responsible for the content, availability
              or privacy practices of external websites. Visitors who
              follow external links are subject to the terms and policies
              of those websites.
            </p>
          </Section>

          <Section title="09 — WEBSITE CONTENT AND AVAILABILITY">
            <p>
              Reasonable care is taken to ensure that the information
              presented on this website is accurate and up to date.
              However, artistic works, availability and other information
              may change without prior notice.
            </p>
            <p>
              The artist reserves the right to modify, remove or update
              website content at any time.
            </p>
          </Section>

          <Section title="10 — LIMITATION OF LIABILITY">
            <p>
              To the extent permitted by applicable law, Sofia Santi
              shall not be responsible for temporary interruptions,
              unavailability of the website, technical errors or issues
              arising from third-party services.
            </p>
            <p>
              Nothing in these Terms &amp; Conditions is intended to
              exclude or limit any liability or statutory right that
              cannot lawfully be excluded or limited.
            </p>
          </Section>

          <Section title="11 — CHANGES TO THESE TERMS">
            <p>
              These Terms &amp; Conditions may be updated from time to
              time to reflect changes to the website, the artist's
              practice or applicable legal requirements.
            </p>
            <p>
              The updated version will be published on this page with
              a revised date. The terms applicable to an individual
              order or commission are those agreed by the parties
              for that transaction, subject to mandatory legal
              requirements.
            </p>
          </Section>

          <Section title="12 — APPLICABLE LAW AND CONTACT">
            <p>
              These Terms &amp; Conditions are governed by Italian law,
              without prejudice to any mandatory consumer protection
              provisions that may apply under the laws of the
              consumer's country of residence.
            </p>
            <p>
              Where a client qualifies as a consumer, nothing in these
              Terms &amp; Conditions is intended to deprive them of
              protections or rights granted by mandatory applicable
              law, including any applicable rules on jurisdiction.
            </p>
            <p>
              For questions regarding these Terms &amp; Conditions,
              purchases, commissions, permissions or the use of content
              from this website, please contact:
            </p>
            <p>
              Sofia Santi
              <br />
              sofiasantiphoto@gmail.com
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}
