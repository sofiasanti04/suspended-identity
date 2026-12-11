
export default function CartScene({
  cart = [],
  onReturn,
  onRemoveItem,
  onContinue,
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
        position: "fixed",
inset: 0,
width: "100%",
height: "100dvh",
overflowY: "auto",
overflowX: "hidden",
WebkitOverflowScrolling: "touch",
        background: "#02050c",
        color: "#e8e4dc",
        padding: "clamp(28px, 6vw, 80px)",
        boxSizing: "border-box",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <button
        onClick={onReturn}
        style={{
          background: "transparent",
          border: "none",
          color: "rgba(255,255,255,.7)",
          fontSize: ".9rem",
          cursor: "pointer",
          letterSpacing: ".12rem",
          marginBottom: "3rem",
        }}
      >
        ← RETURN TO GALLERY
      </button>

      <h1
        style={{
          fontFamily: "Cormorant Garamond",
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          fontWeight: 400,
          marginBottom: "1rem",
        }}
      >
        QUOTE REQUEST LIST
      </h1>

      <p
        style={{
          color: "#aaa",
          lineHeight: 1.8,
          maxWidth: "650px",
          marginBottom: "3.5rem",
        }}
      >
        Review the artworks you would like to enquire about.
        Your final quotation will be prepared individually,
        according to your selected finishes and delivery
        destination.
      </p>

      {cart.length === 0 ? (
        <p
          style={{
            color: "#999",
            fontSize: "1.05rem",
            lineHeight: 1.8,
          }}
        >
          Your quote request list is currently empty.
        </p>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2.5rem",
            }}
          >
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "2rem",
                  paddingBottom: "2.5rem",
                  borderBottom:
                    "1px solid rgba(255,255,255,.15)",
                  flexWrap: "wrap",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "clamp(120px, 22vw, 190px)",
                    height: "150px",
                    objectFit: "contain",
                    background: "#000",
                  }}
                />

                <div style={{ flex: 1, minWidth: "220px" }}>
                  <h2
                    style={{
                      fontFamily: "Cormorant Garamond",
                      fontSize: "1.8rem",
                      fontWeight: 400,
                      margin: "0 0 1.2rem",
                    }}
                  >
                    {item.title}
                  </h2>

                  <p style={{ color: "#aaa", margin: ".5rem 0" }}>
                    SIZE — {item.size}
                  </p>

                  <p style={{ color: "#aaa", margin: ".5rem 0" }}>
                    BASE PRINT PRICE — €{item.price}
                  </p>

                  <p
                    style={{
                      color: "#aaa",
                      margin: ".5rem 0",
                      lineHeight: 1.7,
                    }}
                  >
                    PAPER — Canson Infinity Baryta Prestige II
                    <br />
                    Smooth Baryta · Pure White · 340 gsm
                  </p>

                  <p
                    style={{
                      color: "#c8bda8",
                      margin: "1.2rem 0 .5rem",
                      letterSpacing: ".04rem",
                    }}
                  >
                    FINISH — {getFinishLabel(item.finish)}
                  </p>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#999",
                      textDecoration: "underline",
                      cursor: "pointer",
                      padding: 0,
                      marginTop: "1rem",
                      letterSpacing: ".08rem",
                    }}
                  >
                    REMOVE ARTWORK
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              maxWidth: "650px",
              marginLeft: "auto",
              marginTop: "3rem",
            }}
          >
            <p
              style={{
                color: "#aaa",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Shipping and packaging costs are calculated
              separately according to the delivery destination
              and included in your final quotation.
            </p>

            {onContinue && (
              <button
                onClick={onContinue}
                style={{
                  width: "100%",
                  padding: "1.2rem",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,.4)",
                  color: "#e8e4dc",
                  cursor: "pointer",
                  letterSpacing: ".12rem",
                  fontSize: ".85rem",
                }}
              >
                CONTINUE TO CONTACT & SHIPPING DETAILS
              </button>
            )}
          </div>
        </>
      )}
    </main>
  );
}
