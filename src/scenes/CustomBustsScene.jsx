import { useState } from "react";
import CommissionRequestScene from "./CommissionRequestScene";

export default function CustomBustsScene({
  onReturn,
}) {
  const [showMaterials, setShowMaterials] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
const [showCommissionForm, setShowCommissionForm] = useState(false);


if (showCommissionForm) {
  return (
    <CommissionRequestScene
      commissionType={activeSection}
      onReturn={() => setShowCommissionForm(false)}
    />
  );
}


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
        {activeSection === "overview" && (
          <>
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

       <div
  style={{
    marginTop: "2rem",
    marginBottom: "3rem",
    maxWidth: "900px",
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
</div>

<div
  style={{
    marginTop: "3rem",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "3rem",
  }}
>
    <button
    onClick={() => setActiveSection("display")}
    style={{
      textAlign: "left",
      background: "transparent",
      color: "white",
      border: "1px solid rgba(255,255,255,0.3)",
      padding: "1.5rem",
      cursor: "pointer",
      transition: "0.3s",
      width: "100%",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = "#ffffff";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
    }}
  >
    <p
      style={{
        color: "#8f8f8f",
        letterSpacing: "0.2rem",
        fontSize: "0.75rem",
      }}
    >
      01 / DISPLAY
    </p>

    <h2
      style={{
        fontFamily: "Cormorant Garamond",
        fontSize: "2rem",
        fontWeight: 400,
        margin: "1rem 0",
      }}
    >
      Sculptures conceived to inhabit a space.
    </h2>

    <p>
      Sculptural objects developed as individual works for display,
with the possibility of custom dimensions, materials, colours
and a custom pedestal designed to complement the work.
    </p>
    </button>

    <button
    onClick={() => setActiveSection("wearable")}
    style={{
      textAlign: "left",
      background: "transparent",
      color: "white",
      border: "1px solid rgba(255,255,255,0.3)",
      padding: "1.5rem",
      cursor: "pointer",
      transition: "0.3s",
      width: "100%",
    }}
    onMouseEnter={(e) => {
    e.currentTarget.style.borderColor = "#ffffff";
    }}
    onMouseLeave={(e) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
    }}
  >
    <p
      style={{
        color: "#8f8f8f",
        letterSpacing: "0.2rem",
        fontSize: "0.75rem",
      }}
    >
      02 / WEARABLE
    </p>

    <h2
      style={{
        fontFamily: "Cormorant Garamond",
        fontSize: "2rem",
        fontWeight: 400,
        margin: "1rem 0",
      }}
    >
      Sculptures conceived in relation to the body.
    </h2>

    <p>
      Sculptural works designed to be worn, developed around
      the individual's measurements and personal expression.
      A custom pedestal can also be created to display the work
      when it is not being worn.
    </p>
   </button>
</div>
          </>
        )}
                {activeSection === "display" && (
  <>
    <button
      onClick={() => setActiveSection("overview")}
      style={{
        marginTop: "3rem",
        background: "transparent",
        border: "none",
        color: "rgba(255,255,255,0.7)",
        fontSize: "1rem",
        cursor: "pointer",
        letterSpacing: "0.15rem",
      }}
    >
      ← BACK
    </button>

    <p
      style={{
        color: "#8f8f8f",
        letterSpacing: "0.35rem",
        fontSize: "0.75rem",
        marginTop: "3rem",
      }}
    >
      CUSTOM SCULPTURES / 01
    </p>

    <h1
      style={{
        fontFamily: "Cormorant Garamond",
        fontSize: "4rem",
        fontWeight: 400,
        margin: "1rem 0",
      }}
    >
      DISPLAY SCULPTURES
    </h1>

    <p
  style={{
    fontFamily: "Cormorant Garamond",
    fontSize: "1.7rem",
    color: "#b5b5b5",
    lineHeight: 1.4,
    maxWidth: "750px",
  }}
>
  Each piece can explore the relationship between the body, identity
  and the surrounding environment, giving physical expression to
  personal experiences, ideals or individual ways of understanding
  and expressing oneself.
</p>

    <div
      style={{
        marginTop: "3rem",
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#d5d5d5",
      }}
    >
      <section style={{ marginTop: "3rem" }}>
        <p
          style={{
            color: "#777",
            letterSpacing: "0.25rem",
            fontSize: "0.75rem",
          }}
        >
          01 — CUSTOM DIMENSIONS & FORM
        </p>

        <p>
  Dimensions, proportions and overall shape are defined according
  to the concept and the individual commission.
</p>

<p>
  Each sculpture can take inspiration from the human body, its
  characteristics, proportions or symbolic representations, as well
  as from personal ideals, abstract ideas and individual interpretations
  of identity.
</p>

<p>
  The sculpture's overall shape is developed to translate the original
  concept into a physical presence, taking into account both the intended
  artistic expression and its relationship with the surrounding space.
</p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p
          style={{
            color: "#777",
            letterSpacing: "0.25rem",
            fontSize: "0.75rem",
          }}
        >
          02 — MATERIALS & TECHNIQUES
        </p>

        <p>
          Sculptures can be created using different materials and
          construction techniques, selected according to the desired
          form, structure and visual effect.
        </p>

        <p>
  Materials may include water-based resins such as Plasto Forma,
  epoxy resin, wire, fibreglass tape and platinum-cure silicone.
</p>

        <p>
          Different materials can be combined to explore a wide
          range of sculptural, structural and textural possibilities.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p
          style={{
            color: "#777",
            letterSpacing: "0.25rem",
            fontSize: "0.75rem",
          }}
        >
          03 — COLOUR & FINISHES
        </p>

        <p>
  Colours, textures, surface treatments and finishes can be
  developed according to the individual commission and the
  artistic concept behind each piece.
</p>

<p>
  Different combinations can be explored as part of the
  creative process, contributing to the final appearance,
  atmosphere and character of each sculpture.
</p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p
          style={{
            color: "#777",
            letterSpacing: "0.25rem",
            fontSize: "0.75rem",
          }}
        >
          04 — CUSTOM PEDESTAL
        </p>

        <p>
  A custom pedestal can be commissioned alongside the sculpture.
</p>

<p>
  It can be conceived as an integral part of the artwork or as a
  separate display element, complementing the sculpture and
  contributing to its overall presentation.
</p>

<p>
  Materials, dimensions, colours and finishes can be developed
  in relation to the artwork's concept and visual character.
</p>

<p>
  Pedestals can be designed as freestanding, wall-mounted or
  ceiling-mounted elements.
</p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p
          style={{
            color: "#777",
            letterSpacing: "0.25rem",
            fontSize: "0.75rem",
          }}
        >
          05 — PRICING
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
          The price reflects not only the materials and production,
          but also the creative development, prototyping and time
          dedicated to each commission.
        </p>
      </section>
    </div>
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
        onClick={() => setShowCommissionForm(true)}
      >
        START A COMMISSION
      </button>
    </section>
  </>
)}

{activeSection === "wearable" && (
  <>
    <button
      onClick={() => setActiveSection("overview")}
      style={{
        marginTop: "3rem",
        background: "transparent",
        border: "none",
        color: "rgba(255,255,255,0.7)",
        fontSize: "1rem",
        cursor: "pointer",
        letterSpacing: "0.15rem",
      }}
    >
      ← BACK
    </button>

    <p
      style={{
        color: "#8f8f8f",
        letterSpacing: "0.35rem",
        fontSize: "0.75rem",
        marginTop: "3rem",
      }}
    >
      CUSTOM SCULPTURES / 02
    </p>

    <h1
      style={{
        fontFamily: "Cormorant Garamond",
        fontSize: "4rem",
        fontWeight: 400,
        margin: "1rem 0",
      }}
    >
      WEARABLE SCULPTURES
    </h1>

    <p
      style={{
        fontFamily: "Cormorant Garamond",
        fontSize: "1.7rem",
        color: "#b5b5b5",
        lineHeight: 1.4,
        maxWidth: "750px",
      }}
    >
      Wearable sculptures are sculptural works conceived in direct
      relation to the human body. Each piece is individually created
      as a work of art to be worn, offering a personal way to express
      creativity, identity and individual perspectives.
    </p>

    <div
      style={{
        marginTop: "3rem",
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#d5d5d5",
      }}
    >
      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          01 — A SCULPTURE TO WEAR
        </p>

        <p>
          These works are not garments or conventional accessories,
          but sculptures specifically designed to be worn.
        </p>

        <p>
          Rather than being made simply to occupy a space, each piece
          becomes part of the person wearing it. Conceived almost as
          a second skin, it offers the possibility of carrying and
          expressing something personal through a unique sculptural form.
        </p>

        <p>
          A wearable sculpture can give physical expression to an idea,
          an aspect of identity, a personal experience or simply the
          desire to create and wear something entirely one's own.
          It can also become an individual's contribution and personal
          voice within Female Adaptation.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          02 — CUSTOM FIT & DEVELOPMENT
        </p>

        <p>
          Each sculpture is developed individually around the person
          who will wear it. Measurements, proportions and the specific
          characteristics of the body are considered from the beginning,
          so that the form and structure respond to both the artistic
          concept and the practical requirements of wearing it.
        </p>

        <p>
          Fittings and adjustments are part of the development process,
          allowing the relationship between the body and the sculpture
          to be carefully explored and refined.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          03 — MATERIALS & TECHNIQUES
        </p>

        <p>
          Materials and construction techniques are selected according
          to the concept, the desired form and the way the sculpture
          will interact with the body.
        </p>

        <p>
          Possible materials include wire, water-based resins such as
          Plasto Forma, epoxy resin, fibreglass tape and platinum-cure
          silicone.
        </p>

        <p>
          Silicone can be used in transparent or coloured variations,
          either on its own or combined with other materials. Its
          flexibility offers additional possibilities for creating
          sculptural forms intended to be worn.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          04 — COLOUR & FINISHES
        </p>

        <p>
          Colours, textures and surface finishes are developed in
          relation to the concept and visual character of each piece.
        </p>

        <p>
          Different combinations can be explored to create a work
          that reflects the individual's vision and the kind of
          expression they wish to bring into the world.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          05 — CUSTOM PEDESTAL
        </p>

        <p>
          A custom pedestal can be commissioned alongside the wearable
          sculpture, giving the work a place of its own when it is not
          being worn.
        </p>

        <p>
          It can be conceived as an integral part of the artwork or as
          a separate display element. Materials, dimensions, colours
          and finishes are developed to complement the sculpture and
          its overall presentation.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          06 — PHOTOGRAPHIC PORTRAIT
        </p>

        <p>
          An optional photographic session can be arranged alongside
          the commission, bringing together the person and the
          completed sculpture.
        </p>

        <p>
          Through portraiture or environmental photography, the
          session explores the relationship between the individual
          and the artwork, creating images in which both become
          part of the artistic expression.
        </p>

        <p>
          The session can take place in the artist's studio or at
          a location agreed upon with the client.
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{
          color: "#777",
          letterSpacing: "0.25rem",
          fontSize: "0.75rem",
        }}>
          07 — PRICING
        </p>

        <p style={{
          fontFamily: "Cormorant Garamond",
          fontSize: "1.7rem",
          color: "white",
        }}>
          Commissions start from €300.
        </p>

        <p>
          Final pricing depends on the materials, dimensions,
          complexity, fitting requirements, colour treatment and
          development time involved in each individual piece.
        </p>

        <p>
          Additional elements, such as a custom pedestal or a
          photographic session, are evaluated and quoted separately.
        </p>
      </section>
    </div>

    <section
      style={{
        marginTop: "5rem",
        paddingTop: "3rem",
        borderTop: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <p style={{
        color: "#777",
        letterSpacing: "0.25rem",
        fontSize: "0.75rem",
      }}>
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
        onClick={() => setShowCommissionForm(true)}
      >
        START A COMMISSION
      </button>
    </section>
  </>
)}
      </div>
    </main>
  );
}

