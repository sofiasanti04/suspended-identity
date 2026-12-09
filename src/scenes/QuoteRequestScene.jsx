
import { useState } from "react";

export default function QuoteRequestScene({
  cart = [],
  onReturn,
  onSubmit,
}) {
  const hasCustomFraming = cart.some(
    (item) => item.finish === "custom-framing"
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    city: "",
    postalCode: "",
    notes: "",
    framingPreferences: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "1rem",
    background: "rgba(255,255,255,.025)",
    border: "1px solid rgba(255,255,255,.2)",
    color: "#e8e4dc",
    fontSize: ".95rem",
    fontFamily: "Inter, sans-serif",
    boxSizing: "border-box",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    color: "#c8bda8",
    fontSize: ".75rem",
    letterSpacing: ".12rem",
    marginBottom: ".7rem",
  };

  return (
    <main
      style={{
        width: "100%",
        position: "fixed",
        inset: 0,
        height: "100dvh",
        maxHeight: "100dvh",
        background: "#02050c",
        color: "#e8e4dc",
        padding: "clamp(28px, 6vw, 80px)",
        boxSizing: "border-box",
        fontFamily: "Inter, sans-serif",
        overflowY: "scroll",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        touchAction: "pan-y",
        overscrollBehaviorY: "contain",
      }}
    >
      <button
        type="button"
        onClick={onReturn}
        style={{
          background: "transparent",
          border: "none",
          color: "rgba(255,255,255,.7)",
          fontSize: ".9rem",
          cursor: "pointer",
          letterSpacing: ".12rem",
          marginBottom: "3rem",
          padding: 0,
        }}
      >
        ← BACK TO QUOTE REQUEST LIST
      </button>

      <h1
        style={{
          fontFamily: "Cormorant Garamond",
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          fontWeight: 400,
          margin: "0 0 1rem",
        }}
      >
        CONTACT & SHIPPING DETAILS
      </h1>

      <p
        style={{
          color: "#aaa",
          lineHeight: 1.8,
          maxWidth: "650px",
          marginBottom: "3.5rem",
        }}
      >
        Please provide your contact information and delivery
        destination. These details will allow us to prepare
        an individual quotation for your selected artworks.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "760px",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "1.8rem",
              fontWeight: 400,
              marginBottom: "1.5rem",
            }}
          >
            01 — CONTACT INFORMATION
          </h2>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>FULL NAME *</label>
            <input
              style={inputStyle}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div>
            <label style={labelStyle}>EMAIL ADDRESS *</label>
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.15)",
            paddingTop: "2rem",
          }}
        >
          <h2
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "1.8rem",
              fontWeight: 400,
              marginBottom: "1.5rem",
            }}
          >
            02 — SHIPPING DESTINATION
          </h2>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>COUNTRY *</label>
            <input
              style={inputStyle}
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              autoComplete="country-name"
              required
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.5rem",
            }}
          >
            <div>
              <label style={labelStyle}>CITY *</label>
              <input
                style={inputStyle}
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                autoComplete="address-level2"
                required
              />
            </div>

            <div>
              <label style={labelStyle}>POSTAL CODE *</label>
              <input
                style={inputStyle}
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                autoComplete="postal-code"
                required
              />
            </div>
          </div>
        </div>

        {hasCustomFraming && (
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,.15)",
              paddingTop: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "Cormorant Garamond",
                fontSize: "1.8rem",
                fontWeight: 400,
                marginBottom: "1rem",
              }}
            >
              03 — CUSTOM FRAMING PREFERENCES
            </h2>

            <p
              style={{
                color: "#aaa",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              If you have any initial ideas regarding materials,
              colours, finishes or the overall aesthetic of your
              custom frame, you can share them below.
              These preferences are optional and will be
              explored further during the personal consultation.
            </p>

            <textarea
              style={{
                ...inputStyle,
                minHeight: "150px",
                resize: "vertical",
              }}
              name="framingPreferences"
              value={formData.framingPreferences}
              onChange={handleChange}
              placeholder="Share your ideas and preferences..."
            />
          </div>
        )}

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.15)",
            paddingTop: "2rem",
          }}
        >
          <h2
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "1.8rem",
              fontWeight: 400,
              marginBottom: "1rem",
            }}
          >
            {hasCustomFraming
              ? "04 — ADDITIONAL NOTES"
              : "03 — ADDITIONAL NOTES"}
          </h2>

          <textarea
            style={{
              ...inputStyle,
              minHeight: "130px",
              resize: "vertical",
            }}
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any additional information you would like to share..."
          />
        </div>

        <p
          style={{
            color: "#999",
            fontSize: ".9rem",
            lineHeight: 1.8,
            margin: 0,
          }}
        >
          Shipping and packaging costs are calculated separately
          according to the delivery destination and included
          in your final quotation.
        </p>

        <p
          style={{
            color: "#c8bda8",
            fontSize: ".9rem",
            lineHeight: 1.8,
          }}
        >
          You will receive your individual quotation by email
          within 24 hours of submitting your request.
        </p>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "1.2rem",
            background: "transparent",
            border: "1px solid rgba(255,255,255,.4)",
            color: "#e8e4dc",
            cursor: "pointer",
            letterSpacing: ".14rem",
            fontSize: ".85rem",
            marginTop: "1rem",
          }}
        >
          SUBMIT QUOTE REQUEST
        </button>
      </form>
    </main>
  );
}
