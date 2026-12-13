import { useState } from "react";
import PrivacyPolicyScene from "./PrivacyPolicyScene";

export default function CommissionRequestScene({
  commissionType = "display",
  onReturn,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    city: "",
    description: "",
    notes: "",
  });

  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notificationWarning, setNotificationWarning] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const isDisplay = commissionType === "display";

  if (showPrivacyPolicy) {
  return (
    <PrivacyPolicyScene
      onReturn={() => setShowPrivacyPolicy(false)}
    />
  );
}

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

  const sectionStyle = {
    borderTop: "1px solid rgba(255,255,255,.15)",
    paddingTop: "2rem",
  };

  const headingStyle = {
    fontFamily: "Cormorant Garamond",
    fontSize: "1.8rem",
    fontWeight: 400,
    marginBottom: "1.5rem",
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleFiles = (event) => {
  const selected = Array.from(event.target.files || []);

  event.target.value = "";
  setError("");

  if (files.length + selected.length > 8) {
    setError("You can upload a maximum of 8 files in total.");
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
  ];

  const invalidFile = selected.find(
    (file) =>
      !allowedTypes.includes(file.type) ||
      file.size > 10 * 1024 * 1024
  );

  if (invalidFile) {
    setError(
      "Please use JPG, PNG, WEBP or PDF files, up to 10 MB each."
    );
    return;
  }

  setFiles((current) => [...current, ...selected]);
};

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("country", formData.country);
      data.append("city", formData.city);
      data.append("commissionType", commissionType);
      data.append("description", formData.description);
      data.append("notes", formData.notes);

      files.forEach((file) => {
        data.append("attachments", file);
      });

      const response = await fetch("/api/submit-commission", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (result.saved === true) {
  setNotificationWarning(true);
  setSubmitted(true);
  return;
}

if (!response.ok || !result.success) {
  throw new Error(
    result.message || "Unable to submit your request."
  );
}

setSubmitted(true);
    } catch (err) {
      setError(
        err.message ||
        "Something went wrong. Please try again later."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main
        style={{
          minHeight: "100dvh",
          background: "#02050c",
          color: "white",
          padding: "100px 8vw 80px",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ maxWidth: "650px", textAlign: "center" }}>
          <p
            style={{
              color: "#8f8f8f",
              letterSpacing: ".3rem",
              fontSize: ".75rem",
            }}
          >
            SUSPENDED IDENTITY
          </p>

          <h1
            style={{
              fontFamily: "Cormorant Garamond",
              fontWeight: 400,
              fontSize: "3rem",
            }}
          >
            Thank you for getting in touch.
          </h1>

          <p style={{ color: "#bbb", lineHeight: 1.8 }}>
            Your commission enquiry has been received.
            I will review your idea and get back to you by email
            to continue the conversation.
          </p>

{notificationWarning && (
  <p style={{ color: "#e6c28a", lineHeight: 1.8 }}>
    Your request has been saved successfully. However, the
    notification email could not be sent. Please do not submit
    the form again.
  </p>
)}

          <button
            type="button"
            onClick={onReturn}
            style={{
              marginTop: "2rem",
              padding: "1rem 2rem",
              background: "transparent",
              border: "1px solid rgba(255,255,255,.3)",
              color: "white",
              cursor: "pointer",
              letterSpacing: ".15rem",
            }}
          >
            RETURN
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100dvh",
        background: "#02050c",
        color: "white",
        padding: "100px 8vw 80px",
        boxSizing: "border-box",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
          ← BACK
        </button>

        <p
          style={{
            color: "#8f8f8f",
            letterSpacing: ".3rem",
            fontSize: ".75rem",
          }}
        >
          CUSTOM SCULPTURES / COMMISSIONS
        </p>

        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
            fontWeight: 400,
            margin: "1rem 0",
          }}
        >
          START A COMMISSION
        </h1>

        <p
          style={{
            color: "#bbb",
            lineHeight: 1.8,
            maxWidth: "700px",
            marginBottom: "1rem",
          }}
        >
          Every commission begins with a conversation.
          Tell me about your idea and what you would like to explore.
          You do not need to have all the details figured out yet.
        </p>

        <p
          style={{
            color: "#c8bda8",
            letterSpacing: ".12rem",
            fontSize: ".8rem",
            marginBottom: "3rem",
          }}
        >
          {isDisplay ? "DISPLAY SCULPTURES" : "WEARABLE SCULPTURES"}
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
          <section>
            <h2 style={headingStyle}>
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
                maxLength={200}
                required
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={labelStyle}>EMAIL ADDRESS *</label>
              <input
                style={inputStyle}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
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
            </div>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>
              02 — YOUR IDEA
            </h2>

            <p style={{ color: "#aaa", lineHeight: 1.8 }}>
              Describe the idea behind your commission and what
              you would like to create. You can share an initial
              concept, an inspiration, a feeling or simply the
              kind of sculptural work you have in mind.
            </p>

            <textarea
              style={{
                ...inputStyle,
                minHeight: "180px",
                resize: "vertical",
              }}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell me about your idea..."
              maxLength={10000}
              required
            />
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>
              03 — VISUAL REFERENCES
            </h2>

            <p style={{ color: "#aaa", lineHeight: 1.8 }}>
              If you have any visual references, sketches or images
              that could help communicate your idea, you are welcome
              to share them here. They can be useful starting points
              for our conversation and the development of your commission.
            </p>

            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
              onChange={handleFiles}
              style={{
                ...inputStyle,
                padding: ".8rem",
              }}
            />

            <p style={{ color: "#888", fontSize: ".8rem", lineHeight: 1.7 }}>
              Optional · Maximum 8 files · 10 MB per file
              <br />
              Accepted formats: JPG, PNG, WEBP and PDF.
            </p>

            {files.length > 0 && (
  <ul
    style={{
      color: "#bbb",
      lineHeight: 1.8,
      listStyle: "none",
      padding: 0,
      marginTop: "1.5rem",
    }}
  >
    {files.map((file, index) => (
      <li
        key={`${file.name}-${index}`}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginBottom: ".8rem",
          padding: ".7rem",
          border: "1px solid rgba(255,255,255,.15)",
        }}
      >
        <span style={{ overflowWrap: "anywhere" }}>
          {file.name}
        </span>

        <button
          type="button"
          onClick={() =>
            setFiles((current) =>
              current.filter((_, fileIndex) => fileIndex !== index)
            )
          }
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,.3)",
            color: "#e6c28a",
            padding: ".4rem .7rem",
            cursor: "pointer",
            fontSize: ".7rem",
            letterSpacing: ".08rem",
            flexShrink: 0,
          }}
        >
          REMOVE
        </button>
      </li>
    ))}
  </ul>
)}
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>
              04 — ADDITIONAL NOTES
            </h2>

            <p style={{ color: "#aaa", lineHeight: 1.8 }}>
              Is there anything else you would like to share?
              You can include further thoughts, questions or
              details that may be useful at this initial stage.
            </p>

            <textarea
              style={{
                ...inputStyle,
                minHeight: "130px",
                resize: "vertical",
              }}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes (optional)..."
              maxLength={10000}
            />
          </section>

                    <p style={{ color: "#aaa", lineHeight: 1.8, fontSize: ".85rem" }}>
            By submitting this enquiry, you acknowledge that you have read our{" "}
            <button
              type="button"
              onClick={() => setShowPrivacyPolicy(true)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                color: "#e8e4dc",
                textDecoration: "underline",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Privacy Policy
            </button>
            .
          </p>

          {error && (
            <p
              role="alert"
              style={{
                color: "#e6a3a3",
                lineHeight: 1.7,
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%",
              padding: "1.2rem",
              background: "transparent",
              border: "1px solid rgba(255,255,255,.4)",
              color: "#e8e4dc",
              cursor: submitting ? "wait" : "pointer",
              letterSpacing: ".14rem",
              fontSize: ".85rem",
              marginTop: "1rem",
              opacity: submitting ? 0.6 : 1,
            }}
          >
            {submitting ? "SENDING..." : "SUBMIT COMMISSION ENQUIRY"}
          </button>
        </form>
      </div>
    </main>
  );
}
