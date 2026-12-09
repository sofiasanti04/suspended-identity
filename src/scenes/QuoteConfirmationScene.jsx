
export default function QuoteConfirmationScene({
  cart = [],
  details = {},
  onReturn,
}) {
  const getFinishLabel = (finish) => {
    switch (finish) {
      case "mounted":
        return "Mounted on Rigid Panel";
      case "custom-framing":
        return "Custom Framing";
      default:
        return "Unmounted Fine Art Print";
    }
  };

  return (
    <main
      style={{
        width: "100%",
        position: "fixed",
        inset: 0,
        height: "100dvh",
        maxHeight: "100dvh",
        minHeight: "100dvh",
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
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "4rem 0 3rem",
          }}
        >
          <p
            style={{
              color: "#b9a98e",
              fontSize: ".8rem",
              letterSpacing: ".22rem",
              marginBottom: "1.5rem",
            }}
          >
            SUSPENDED IDENTITY
          </p>

          <h1
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: 400,
              margin: "0 0 1.5rem",
            }}
          >
            REQUEST RECEIVED
          </h1>

          <p
            style={{
              color: "#aaa",
              lineHeight: 1.9,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Thank you for your interest in the collection.
            Your quote request has been submitted successfully.
            Each selected artwork will be carefully reviewed
            before preparing your individual quotation.
          </p>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.18)",
            borderBottom: "1px solid rgba(255,255,255,.18)",
            padding: "2rem 0",
            marginBottom: "3rem",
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
            REQUEST SUMMARY
          </h2>

          {cart.map((item, index) => (
            <div
              key={item.id || index}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr",
                gap: "1.5rem",
                padding: "1.5rem 0",
                borderTop:
                  index === 0
                    ? "none"
                    : "1px solid rgba(255,255,255,.1)",
              }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title || "Selected artwork"}
                  style={{
                    width: "100%",
                    aspectRatio: "3 / 4",
                    objectFit: "cover",
                  }}
                />
              )}

              <div>
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond",
                    fontSize: "1.4rem",
                    fontWeight: 400,
                    margin: "0 0 .7rem",
                  }}
                >
                  {item.title || "Selected Artwork"}
                </h3>

                <p style={{ color: "#aaa", lineHeight: 1.8 }}>
                  Size: {item.size}
                  <br />
                  Base print price: €{item.price}
                  <br />
                  Finish: {getFinishLabel(item.finish)}
                  <br />
                  Paper: Canson Infinity Baryta Prestige II
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "3rem" }}>
          <h2
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "1.8rem",
              fontWeight: 400,
              marginBottom: "1.5rem",
            }}
          >
            WHAT HAPPENS NEXT
          </h2>

          <p style={{ color: "#aaa", lineHeight: 1.9 }}>
            Your individual quotation will be prepared according
            to the selected artworks, finishes and delivery
            destination.
          </p>

          <p style={{ color: "#aaa", lineHeight: 1.9 }}>
            Shipping and packaging costs will be calculated
            separately and included in the final quotation.
          </p>

          <p style={{ color: "#c8bda8", lineHeight: 1.9 }}>
            You will receive your personalised quotation by email
            within 24 hours.
          </p>
        </div>

        {details.email && (
          <p
            style={{
              color: "#aaa",
              textAlign: "center",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            Quotation recipient:
            <br />
            <strong style={{ color: "#e8e4dc" }}>
              {details.email}
            </strong>
          </p>
        )}

        <button
          type="button"
          onClick={onReturn}
          style={{
            display: "block",
            width: "100%",
            padding: "1.2rem",
            background: "transparent",
            border: "1px solid rgba(255,255,255,.4)",
            color: "#e8e4dc",
            cursor: "pointer",
            letterSpacing: ".14rem",
            fontSize: ".85rem",
          }}
        >
          RETURN TO THE EXHIBITION
        </button>
      </div>
    </main>
  );
}
