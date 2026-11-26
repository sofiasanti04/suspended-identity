import { useState } from "react";

export default function CustomBustsScene({
  onReturn,
}) {
  const [showMaterials, setShowMaterials] = useState(false);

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
          COMMISSIONS
        </p>

        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "4.5rem",
            fontWeight: 400,
            margin: 0,
          }}
        >
          CUSTOM SCULPTURES
        </h1>

        <p
          style={{
            marginTop: "1rem",
            fontFamily: "Cormorant Garamond",
            fontSize: "1.5rem",
            color: "#b5b5b5",
          }}
        >
          Personalised sculptural works developed around your identity, ideas and individual expression.
        </p>

        <div
          style={{
            marginTop: "4rem",
            lineHeight: 1.8,
            fontSize: "1rem",
            color: "#d5d5d5",
          }}
        >
        <p>
         The commissions are an extension of Suspended Identity – Female Adaptation,
        a project exploring the relationship between identity and the social environment.
        </p>

        <p>
        Through personalised sculptural works, this research opens up a space for
        individual interpretation and expression. Each commission is an opportunity
        to translate a personal idea, a feeling, an aspect of identity or an imagined
        form into a unique physical object.
        </p>

        <p>
        Every piece is developed individually through a collaborative process
        between the client and the artist. Sculptures can be conceived as objects
        for display or as wearable works, designed specifically around the body.
        </p>

          <section style={{ marginTop: "4rem" }}>
            <p
              style={{
                color: "#777",
                letterSpacing: "0.25rem",
                fontSize: "0.75rem",
              }}
            >
              01 — CONSULTATION
            </p>

           <p>
            Every commission begins with a conversation. You can share an idea,
            personal meanings, requirements or simply describe what you have in mind.
           </p>

           <p>
           You do not need to have a fully developed concept or know which materials
           and construction methods would be suitable. These choices are part of the
           creative development process and will be explored together.
           </p>

           <p>
           Consultation can take place by email or through a call.
          </p>
          </section>

          <section style={{ marginTop: "4rem" }}>
            <p
              style={{
                color: "#777",
                letterSpacing: "0.25rem",
                fontSize: "0.75rem",
              }}
            >
              02 — DEVELOPMENT
            </p>

            <p>
  Each piece is developed specifically for the individual commission.
</p>

<p>
  Dimensions, proportions, materials, colours, textures and finishes
  are discussed together. Preliminary concepts and prototypes may be
  developed according to the requirements of the project before
  construction begins.
</p>

<p>
  No piece is produced before the concept and its main specifications
  have been discussed and agreed upon.
</p>
          </section>

          <section style={{ marginTop: "4rem" }}>
            <p
              style={{
                color: "#777",
                letterSpacing: "0.25rem",
                fontSize: "0.75rem",
              }}
            >
              03 — MATERIALS
            </p>

            <p>
  The sculptures can be created using different materials and construction
  techniques, selected according to the desired form, structure and visual effect.
</p>

<p>
  Materials may include wire, water-based resins such as Plasto Forma,
  epoxy resin, fibreglass tape and platinum-cure silicone.
</p>

<p>
  Silicone can be used in transparent or coloured variations, either on its
  own or in combination with other materials. Its inclusion is optional and
  depends on the concept and requirements of each commission.
</p>

<p>
  Different materials can be combined to explore a wide range of sculptural,
  structural and textural possibilities.
</p>
          </section>

          <section style={{ marginTop: "4rem" }}>
  <p
    style={{
      color: "#777",
      letterSpacing: "0.25rem",
      fontSize: "0.75rem",
    }}
  >
    04 — SCULPTURAL FORMS
  </p>

  <p
    style={{
      color: "#777",
      letterSpacing: "0.2rem",
      fontSize: "0.75rem",
      marginBottom: "0.5rem",
    }}
  >
    DISPLAY SCULPTURES
  </p>

  <p>
    Custom busts and sculptural objects can be developed as individual works
    intended for display. Their dimensions, proportions and overall form
    are determined by the concept and the desired result.
  </p>

  <p
    style={{
      color: "#777",
      letterSpacing: "0.2rem",
      fontSize: "0.75rem",
      marginTop: "2rem",
      marginBottom: "0.5rem",
    }}
  >
    WEARABLE SCULPTURES
  </p>

  <p>
    Some sculptures can be conceived specifically to be worn.
  </p>

  <p>
    These are not garments or conventional accessories, but sculptural works
    designed in relation to the body. Each piece is developed through individual
    measurements and fitting considerations, aiming to create a close relationship
    between the sculpture and the person wearing it.
  </p>

  <p>
    The form can be explored as an expression of personal identity, creativity
    and individual presence. Wearable sculptures may be conceived for a
    particular event, personal experience or artistic context.
  </p>
</section>

          <section style={{ marginTop: "4rem" }}>
  <p
    style={{
      color: "#777",
      letterSpacing: "0.25rem",
      fontSize: "0.75rem",
    }}
  >
    05 — CUSTOM DIMENSIONS & COLOUR
  </p>

  <p>
    Dimensions, proportions and colours are developed according to the
    individual commission.
  </p>

  <p>
    For wearable sculptures, the design takes into account the measurements
    and specific requirements of the person who will wear the piece.
  </p>

  <p>
    Colour combinations, surface treatments and finishes can also be
    discussed as part of the creative process.
  </p>
</section>

          <section style={{ marginTop: "4rem" }}>
  <p
    style={{
      color: "#777",
      letterSpacing: "0.25rem",
      fontSize: "0.75rem",
    }}
  >
    06 — PEDESTAL
  </p>

  <p>
    A custom pedestal can be commissioned alongside a sculpture, allowing
    the work to be displayed when it is not being worn.
  </p>

  <p>
    Materials, dimensions, colours and finishes can be developed to
    complement the sculpture. The pedestal can be conceived as an integral
    part of the commission or as a separate element, either freestanding
    or wall-mounted.
  </p>
</section>
<section style={{ marginTop: "4rem" }}>
  <p
    style={{
      color: "#777",
      letterSpacing: "0.25rem",
      fontSize: "0.75rem",
    }}
  >
    07 — PHOTOGRAPHIC PORTRAIT
  </p>

  <p>
    An optional photographic session can be arranged alongside the commission,
    bringing together the person and the completed sculpture.
  </p>

  <p>
    The session explores the relationship between the individual, the sculptural
    work and their shared presence, through portraiture or environmental photography.
  </p>

  <p>
    It can take place in the artist's studio or at a location chosen in agreement
    with the client, with the setting and photographic approach developed around
    the individual, the sculpture and the intended atmosphere.
  </p>
</section>

          <section style={{ marginTop: "4rem" }}>
            <p
              style={{
                color: "#777",
                letterSpacing: "0.25rem",
                fontSize: "0.75rem",
              }}
            >
              08 — PRICING
            </p>

            <p
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "1.7rem",
                color: "white",
              }}
            >
              Commissions start from €300.
            </p>

            <p>
              Final pricing depends on the dimensions, materials,
              complexity, colour treatment and development time
              required for each individual piece.
            </p>

            <p>
  Wearable sculptures and commissions involving additional
  elements, such as custom pedestals or photographic
  documentation, are evaluated individually.
</p>

            <p>
              The price reflects not only the materials and
              production, but also the creative development,
              prototyping and time dedicated to each commission.
            </p>
          </section>

          <section
            style={{
              marginTop: "5rem",
              paddingTop: "3rem",
              borderTop: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <p
              style={{
                color: "#777",
                letterSpacing: "0.25rem",
                fontSize: "0.75rem",
              }}
            >
              START A COMMISSION
            </p>

           <p>
  If you have an idea you would like to explore, get in touch
  and tell me about it.
</p>

<p>
  You can share references, images, measurements or simply
  describe what you imagine. You do not need to have
  everything figured out before getting in touch.
</p>

<p>
  We can begin with a conversation and explore together
  how your idea could take shape as a sculptural work.
</p>

            <button
              style={{
                marginTop: "2rem",
                padding: "1rem 2rem",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "white",
                cursor: "pointer",
                letterSpacing: "0.2rem",
              }}
              onClick={() =>
                (window.location.href =
                  "mailto:sofiasantiphoto@gmail.com?subject=Custom Sculpture Commission")
              }
            >
              START A COMMISSION
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}

