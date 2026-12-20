
export default function PrivacyPolicyScene({ onReturn }) {
  const sectionStyle = {
    fontFamily: "Cormorant Garamond",
    fontSize: "2rem",
    fontWeight: 400,
    color: "white",
    marginTop: "3rem",
  };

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
          <p style={{ color: "#8f8f8f", fontSize: "0.85rem" }}>
            Last updated: December 2026
          </p>

          <section>
            <h2 style={sectionStyle}>01 — DATA CONTROLLER</h2>
            <p>
              The data controller responsible for the processing of
              personal data through Suspended Identity is:
            </p>
            <p>
              Sofia Santi — Suspended Identity
              <br />
              Email: sofiasantiphoto@gmail.com
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>02 — PERSONAL DATA WE COLLECT</h2>

            <p>
              Personal data is collected directly from visitors when
              they use the forms and services available on this website.
            </p>

            <p>
              <strong>Quote requests</strong>
              <br />
              When submitting a quote request, visitors may be asked
              to provide their name, email address, country, city,
              postal code, selected artworks, print specifications,
              delivery information and any additional notes they
              choose to provide. Custom framing preferences are
              collected when that option is selected.
            </p>

            <p>
              <strong>Commission requests</strong>
              <br />
              When submitting a commission request, visitors may
              provide their name, email address, country, city,
              commission type, project description and additional
              notes. Visitors may also voluntarily upload supporting
              files, such as images or PDF documents, relevant to
              their project.
            </p>

            <p>
              Visitors are invited to provide only information
              relevant to their request and to avoid uploading
              unnecessary sensitive personal data or information
              relating to other people.
            </p>

            <p>
              <strong>Technical information</strong>
              <br />
              When the website is accessed, technical information
              necessary for its operation and security may be
              processed by the hosting and infrastructure providers.
              This may include IP address, browser and device
              information, and technical access data.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>03 — PURPOSES AND LEGAL BASES</h2>

            <p>
              Personal data is processed only for purposes connected
              with the operation of Suspended Identity and the
              services requested by visitors.
            </p>

            <ul>
              <li>
                To receive, review and manage quote requests and
                commission proposals.
              </li>
              <li>
                To prepare individual quotations and assess project
                requirements.
              </li>
              <li>
                To calculate relevant production, packaging and
                shipping costs.
              </li>
              <li>
                To communicate with visitors and respond to their
                requests.
              </li>
              <li>
                To manage subsequent discussions and, where
                applicable, purchases or commissioned work.
              </li>
              <li>
                To maintain appropriate technical security and
                prevent misuse of the website.
              </li>
            </ul>

            <p>
              Depending on the purpose, the legal bases for processing
              may include:
            </p>

            <ul>
              <li>
                <strong>Pre-contractual measures:</strong> processing
                necessary to take steps requested by the visitor
                before entering into a contract, under Article 6(1)(b)
                GDPR.
              </li>
              <li>
                <strong>Legal obligations:</strong> processing
                necessary to comply with applicable legal and
                accounting obligations, under Article 6(1)(c) GDPR.
              </li>
              <li>
                <strong>Legitimate interests:</strong> processing
                necessary for website security, administration and
                the establishment, exercise or defence of legal
                claims, where such interests are not overridden by
                the individual's rights and freedoms, under
                Article 6(1)(f) GDPR.
              </li>
            </ul>

            <p>
              Providing the information marked as required in a form
              is necessary to process the relevant request. If that
              information is not provided, the request may not be
              processed.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>04 — EMAIL COMMUNICATION</h2>

            <p>
              When a visitor submits a quote or commission request,
              the website processes the submitted information in
              order to manage the request and communicate with the
              visitor by email.
            </p>

            <p>
              Resend is used to deliver transactional emails
              generated by the website, such as notifications
              concerning submitted requests.
            </p>

            <p>
              Email correspondence with visitors is managed through
              a personal Gmail account. Google Apps Script is also
              used to assist with tracking the date of sent replies
              associated with individual requests.
            </p>

            <p>
              This automated contact-tracking process uses email
              metadata, including sender, subject, date and message
              identifier, to associate a sent reply with the
              relevant request. It does not retrieve or process
              the body or attachments of those sent messages for
              this tracking purpose.
            </p>

            <p>
              Submitting a quote or commission request does not
              automatically subscribe visitors to newsletters or
              promotional communications. No marketing emails are
              sent on the basis of a request submission alone.
            </p>
          </section>

                    <section>
            <h2 style={sectionStyle}>05 — COOKIES AND LOCAL STORAGE</h2>

            <p>
              Suspended Identity does not intentionally use
              advertising cookies, profiling cookies or third-party
              analytics tools for marketing or behavioural
              advertising purposes.
            </p>

            <p>
              The website uses local storage, a browser storage
              technology distinct from cookies, to remember
              visitors' selected favourites and shopping cart
              contents. This information is stored locally in
              the visitor's browser to support these website
              features and is not, through this storage mechanism
              alone, transmitted to the website's servers.
            </p>

            <p>
              Visitors can remove locally stored information
              through their browser settings. Clearing this
              information may remove saved favourites and cart
              contents.
            </p>

            <p>
              During website checks carried out in December
              2026, no cookies were detected on the pages tested.
              Technical storage or similar technologies may
              nevertheless be used where necessary for the
              proper functioning, security and delivery of
              the website.
            </p>

            <p>
              If additional cookies or tracking technologies
              requiring consent are introduced in the future,
              the appropriate information and consent mechanism
              will be provided before they are used.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>06 — THIRD-PARTY SERVICES</h2>

            <p>
              Suspended Identity relies on third-party providers
              to host, operate and maintain the website and to
              manage the services requested by visitors.
            </p>

            <ul>
              <li>
                <strong>Cloudflare:</strong> website hosting,
                deployment, infrastructure and security services.
              </li>
              <li>
                <strong>GitHub:</strong> source-code repository
                and software development management.
              </li>
              <li>
                <strong>Google Fonts:</strong> delivery of website
                fonts, including Cormorant Garamond. When fonts
                are loaded from Google's servers, the visitor's
                browser connects directly to Google and may
                transmit technical information such as the IP
                address and browser information.
              </li>
             <li>
                <strong>Supabase:</strong> storage and management
                of quote and commission request information,
                including uploaded commission attachments.
              </li>
              <li>
                <strong>Resend:</strong> delivery of transactional
                emails generated by the website.
              </li>
              <li>
                <strong>Google Gmail and Google Apps Script:</strong>
                management of email correspondence and automated
                tracking of sent-reply dates associated with
                requests.
              </li>
            </ul>

            <p>
              These providers may process personal data on behalf
              of the data controller or in accordance with their
              own applicable terms and privacy policies, depending
              on the service involved.
            </p>

            <p>
              The Supabase project used for the website is hosted
              in the EU region (Ireland). This does not necessarily
              mean that every service provider or every technical
              processing operation takes place exclusively within
              the European Economic Area.
            </p>

            <p>
              Some providers may process data outside the European
              Economic Area. Where such transfers take place,
              the relevant provider's applicable transfer
              mechanisms and safeguards, where required by law,
              apply.
            </p>

            <p>
              The website also contains a link to Instagram.
              If a visitor chooses to access Instagram, they
              leave this website and become subject to Instagram's
              own privacy policy and terms.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>07 — DATA RETENTION</h2>

            <p>
              Personal data is retained only for as long as
              necessary for the purposes for which it was
              collected, taking into account the nature of the
              request and any applicable legal obligations.
            </p>

            <p>
              Where a quote or commission request does not result
              in a purchase or agreement, the related information
              is generally intended to be retained for up to
              12 months from the last contact concerning the
              request. It may be retained for longer where
              necessary to establish, exercise or defend legal
              claims or where otherwise required by law.
            </p>

            <p>
              Where a request results in a purchase or commissioned
              work, information relevant to the resulting
              transaction may be retained for the periods
              required by applicable tax, accounting and other
              legal obligations.
            </p>

            <p>
              Uploaded files associated with commission requests
              are subject to the same retention considerations
              as the related request, unless a different period
              is required for a specific legal or operational
              reason.
            </p>

            <p>
              Technical logs and information held by third-party
              infrastructure providers may be subject to the
              retention policies of those providers.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>08 — DATA SUBJECT RIGHTS</h2>

            <p>
              Under the GDPR and applicable data protection law,
              individuals may have the right to:
            </p>

            <ul>
              <li>Request access to their personal data.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>Request erasure of personal data where applicable.</li>
              <li>
                Request restriction of processing in the
                circumstances provided by law.
              </li>
              <li>
                Receive personal data in a portable format,
                where the right to data portability applies.
              </li>
              <li>
                Object to processing based on legitimate
                interests, where applicable.
              </li>
              <li>
                Withdraw consent at any time where processing
                is based on consent.
              </li>
            </ul>

            <p>
              Individuals also have the right to lodge a complaint
              with the competent supervisory authority. In Italy,
              this is the Garante per la protezione dei dati
              personali.
            </p>

            <p>
              Requests concerning personal data can be sent to:
              sofiasantiphoto@gmail.com.
            </p>
            <p>
              The controller may need to verify the identity
              of the person making a request before responding.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>09 — AUTOMATED DECISION-MAKING</h2>

            <p>
              Personal data submitted through this website is not
              used for automated decision-making or profiling
              producing legal effects or similarly significant
              effects on visitors.
            </p>
          </section>

          <section>
            <h2 style={sectionStyle}>10 — CONTACT</h2>

            <p>
              For questions about this Privacy Policy or the
              processing of personal data, please contact:
            </p>

            <p>
              Sofia Santi — Suspended Identity
              <br />
              sofiasantiphoto@gmail.com
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
