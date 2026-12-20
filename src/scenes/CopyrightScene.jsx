
export default function CopyrightScene({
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
          COPYRIGHT
        </p>

        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "4.5rem",
            fontWeight: 400,
            margin: 0,
          }}
        >
          COPYRIGHT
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
              01 — COPYRIGHT NOTICE
            </h2>

            <p>
              Unless otherwise stated, all photographs, sculptures,
              artworks, texts, images, graphics and other original
              materials presented on this website are original works
              created by Sofia Santi and are protected by applicable
              copyright and intellectual property laws.
            </p>

            <p>
              The purchase of a physical artwork transfers ownership
              of the purchased piece to the buyer, in accordance
              with the terms of sale. It does not, by itself, transfer
              the copyright or authorship of the work.
            </p>

            <p>
              Sofia Santi remains the author of the works she creates.
              Any transfer or specific licensing of copyright
              exploitation rights must be expressly agreed in writing.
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
              02 — PHOTOGRAPHIC WORKS
            </h2>

            <p>
              The photographic works presented on this website are
              original creations by Sofia Santi and are protected
              by applicable copyright and intellectual property laws.
            </p>

            <p>
              Purchasing a photographic print or other physical
              photographic work gives the buyer ownership of that
              particular piece, according to the agreed terms of sale.
              It does not automatically grant the right to reproduce,
              publish, distribute copies of or commercially exploit
              the photograph.
            </p>

            <p>
              The buyer is free to own, display and enjoy the
              purchased work for personal purposes. Any separate
              reproduction, licensing or commercial use requires
              prior written agreement with the artist, unless
              otherwise provided by law.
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
              03 — SCULPTURAL WORKS AND COMMISSIONS
            </h2>

            <p>
              Sculptures and physical artworks created by Sofia Santi,
              whether independently conceived or made to order,
              remain original artistic creations by the artist.
            </p>

            <p>
              When a customer purchases or commissions a sculpture
              or artwork, ownership of the physical piece belongs
              to the customer in accordance with the agreed sale
              and commission terms. The customer is entitled to
              keep, display and enjoy the purchased work.
            </p>

            <p>
              However, ownership of the physical object is distinct
              from copyright. The artist remains the author of the
              work, and the purchase or commission does not
              automatically transfer copyright or exclusive
              reproduction and exploitation rights to the customer.
            </p>

            <p>
              Any different arrangement, including the grant or
              transfer of specific usage or exploitation rights,
              must be expressly agreed in writing.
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
              04 — WEBSITE CONTENT
            </h2>

            <p>
              Texts, layouts, graphics, photographs, visual
              compositions and other original materials created
              specifically for this website are protected by
              applicable intellectual property laws.
            </p>

            <p>
              No part of this website or its original content may
              be copied, reproduced, modified or redistributed
              without prior permission, except where permitted
              by applicable law.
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
              05 — USE AND REPRODUCTION OF WORKS
            </h2>

            <p>
              The purchase of an original artwork does not grant
              permission to reproduce it, create copies, publish
              reproductions, distribute images for commercial
              purposes or use the work in advertising and
              promotional materials.
            </p>

            <p>
              Any such use requires prior written permission
              from the artist or a separate written licence
              specifying the permitted use and any applicable
              conditions.
            </p>

            <p>
              Nothing in this notice is intended to restrict
              the customer's ordinary ownership, private
              enjoyment or display of the physical artwork
              they have purchased.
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
              06 — PERMISSIONS, LICENSING AND ARTIST PORTFOLIO
            </h2>

            <p>
              Requests to reproduce, publish, distribute,
              license or otherwise commercially use any work
              may be submitted directly to the artist.
              Any permission granted will be subject to
              the scope and conditions agreed in writing.
            </p>

            <p>
              Sofia Santi may present and document her own
              artistic work for portfolio, exhibition and
              professional communication purposes, while
              respecting the customer's privacy and any
              confidentiality arrangements.
            </p>

            <p>
              For commissioned or customised works, any
              specific restrictions on photographing,
              displaying or publishing the finished piece
              should be discussed and agreed with the customer
              as part of the commission arrangements.
            </p>

            <p>
              The artist will respect any written confidentiality
              agreement or specific publication restriction
              agreed with the customer.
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
              07 — THIRD-PARTY CONTENT
            </h2>

            <p>
              Where third-party content, images or references
              appear on this website, the intellectual property
              rights of their respective owners remain unaffected.
            </p>

            <p>
              Such content remains subject to the rights and
              conditions established by its respective owners.
              External platforms and services are also subject
              to their own copyright and intellectual property
              policies.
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
              08 — CONTACT
            </h2>

            <p>
              For questions regarding copyright, permissions,
              licensing, reproduction or the use of any work
              presented on this website, please contact:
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
