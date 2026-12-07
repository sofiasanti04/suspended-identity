import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import "./style.css";

import GalleryScene from "./scenes/GalleryScene";
import ExhibitionLoading from "./components/ExhibitionLoading";
import ExhibitionPreloader from "./components/ExhibitionPreloader";
import CustomBustsScene from "./scenes/CustomBustsScene";
import AboutScene from "./scenes/AboutScene";
import PrivacyPolicyScene from "./scenes/PrivacyPolicyScene";
import TermsConditionsScene from "./scenes/TermsConditionsScene";
import CopyrightScene from "./scenes/CopyrightScene";
import ArchiveScene from "./scenes/ArchiveScene";
import SculptureScene from "./scenes/SculptureScene";
import GalleryArchiveScene from "./scenes/GalleryArchiveScene";
import FavoritesScene from "./scenes/FavoritesScene";
import CartScene from "./scenes/CartScene";
import QuoteRequestScene from "./scenes/QuoteRequestScene";
import QuoteConfirmationScene from "./scenes/QuoteConfirmationScene";
import RotatePhone from "./components/RotatePhone";

function App() {
  const [scene, setScene] = useState("landing");
  const [reopenMenuOnReturn, setReopenMenuOnReturn] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedBust, setSelectedBust] = useState(null);
  const [favorites, setFavorites] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("suspended-favorites")) || [];
  } catch {
    return [];
  }
});
const [initialPhotoIndex, setInitialPhotoIndex] = useState(0);
const [cart, setCart] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("suspended-cart")) || [];
  } catch {
    return [];
  }
});
const [quoteDetails, setQuoteDetails] = useState({});
const [submittedQuoteItems, setSubmittedQuoteItems] = useState([]);
const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

const submitQuoteRequest = async (details) => {
  if (isSubmittingQuote) return;

  setIsSubmittingQuote(true);

  try {
    const response = await fetch("/api/submit-quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart, details }),
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "The request could not be sent. Please try again."
      );
    }

    setQuoteDetails(details);
    setSubmittedQuoteItems(cart);
    setCart([]);
    setScene("quote-confirmation");
  } catch (error) {
    console.error("Quote request error:", error);
    window.alert(
      error.message || "An error occurred while sending your request. Please try again."
    );
  } finally {
    setIsSubmittingQuote(false);
  }
};
  const [isMobile, setIsMobile] = useState(false);
  const [isPortrait, setIsPortrait] = useState(
  window.matchMedia("(orientation: portrait)").matches
);
const [isInstagram, setIsInstagram] = useState(false);
const transitionTo = (nextScene) => {
  if (document.startViewTransition) {
    document.startViewTransition(() => {
      setScene(nextScene);
    });
  } else {
    setScene(nextScene);
  }
};

const returnToGalleryWithMenu = () => {
  setReopenMenuOnReturn(true);
  setScene("gallery");
};

useEffect(() => {
  localStorage.setItem(
    "suspended-favorites",
    JSON.stringify(favorites)
  );
}, [favorites]);

useEffect(() => {
  localStorage.setItem(
    "suspended-cart",
    JSON.stringify(cart)
  );
}, [cart]);

useEffect(() => {
  const media = window.matchMedia("(orientation: portrait)");

  const handleChange = (e) => {
    setIsPortrait(e.matches);
  };

  media.addEventListener("change", handleChange);

  return () => {
    media.removeEventListener("change", handleChange);
  };
}, []);

useEffect(() => {
  const ua = navigator.userAgent || navigator.vendor || window.opera;

  setIsInstagram(/Instagram/i.test(ua));
}, []);

const toggleFavorite = (item) => {
  setFavorites((current) => {
    const exists = current.some(
      (saved) =>
        saved.type === item.type &&
        saved.code === item.code &&
        (saved.index ?? null) === (item.index ?? null)
    );

    if (exists) {
      return current.filter(
        (saved) =>
          !(
            saved.type === item.type &&
            saved.code === item.code &&
            (saved.index ?? null) === (item.index ?? null)
          )
      );
    }

    return [...current, item];
  });
};

const removeFavorite = (item) => {
  setFavorites((current) =>
    current.filter(
      (saved) =>
        !(
          saved.type === item.type &&
          saved.code === item.code &&
          (saved.index ?? null) === (item.index ?? null)
        )
    )
  );
};

const addToCart = (item) => {
  setCart((current) => [
    ...current,
    {
      ...item,
      id: `${item.code}-${item.index}-${Date.now()}`,
    },
  ]);
};

const removeFromCart = (itemId) => {
  setCart((current) =>
    current.filter((item) => item.id !== itemId)
  );
};

const openFavorite = (item) => {
  setSelectedBust(item.code);

  if (item.type === "photo") {
    setInitialPhotoIndex(item.index);
    setScene("galleryArchive");
  } else {
    setScene("sculpture");
  }
};
  
useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 900);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () =>
      window.removeEventListener("resize", checkMobile);
  }, []);

  /* ===================== */
  /* MOBILE */
  /* ===================== */
/*
  
  if (isMobile) {
    return (
      <main
        style={{
          width: "100vw",
          height: "100vh",
          background: "#02050c",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "420px" }}>
          <h1
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: "2.8rem",
              fontWeight: 400,
              marginBottom: "1.5rem",
            }}
          >
            SUSPENDED IDENTITY
          </h1>

          <p
            style={{
              color: "#bbbbbb",
              lineHeight: "1.8",
              fontSize: "1.1rem",
            }}
          >
            This virtual exhibition has been designed exclusively for desktop viewing.
          </p>

          <p
            style={{
              marginTop: "2rem",
              color: "#777",
            }}
          >
            Please visit using a computer for the complete immersive experience.
          </p>
        </div>
      </main>
    );
  }
    */

/* ===================== */
/* GALLERY LOADING */
/* ===================== */

if (scene === "gallery-loading") {
  return (
    <>
      <ExhibitionPreloader />

      <ExhibitionLoading
        onLoaded={() => setScene("gallery")}
      />
    </>
  );
}

  /* ===================== */
  /* GALLERY */
  /* ===================== */

  if (scene === "gallery") {
  if (isMobile && isPortrait) {

    if (isInstagram) {
      return (
    <main
      style={{
        width: "100vw",
        height: "100dvh",
        background: "#02050c",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontFamily: "Cormorant Garamond",
          fontWeight: 400,
          fontSize: "2.3rem",
          letterSpacing: "0.15em",
          marginBottom: "3rem",
        }}
      >
        OPEN IN YOUR BROWSER
      </h1>

      <div
        style={{
          width: "180px",
          border: "1px solid rgba(255,255,255,.18)",
          borderRadius: "22px",
          padding: "18px",
          marginBottom: "3rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.2rem",
            color: "#d6d6d6",
            fontSize: ".95rem",
            letterSpacing: ".08em",
          }}
        >
          <span>Instagram</span>
          <span
  style={{
    fontSize: "1.3rem",
    animation: "pulseDots 1.8s ease-in-out infinite",
  }}
>
  •••
</span>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.12)",
            paddingTop: "1rem",
            color: "white",
            fontSize: ".95rem",
            letterSpacing: ".06em",
          }}
        >
          Open in Browser
        </div>
      </div>

      <p
        style={{
          maxWidth: "320px",
          color: "#9b9b9b",
          lineHeight: "1.9",
          fontSize: ".95rem",
        }}
      >
        Instagram's built-in browser does not fully support this virtual exhibition.
        <br />
        <br />
        Tap <strong style={{ color: "white" }}>⋯</strong> and select
        <br />
        <strong style={{ color: "white" }}>Open in Browser</strong>.
      </p>
    </main>
  );
}
    return (
      <main
        style={{
          width: "100vw",
          height: "100dvh",
          background: "#02050c",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          overflow: "hidden",
        }}
      >
        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontWeight: 400,
            fontSize: "2.2rem",
            letterSpacing: "0.12em",
            marginBottom: "3rem",
          }}
        >
          ROTATE YOUR DEVICE
        </h1>

        <RotatePhone />
      </main>
    );
  }

  return (
    <GalleryScene
  onBustClick={(bustName) => {
    setSelectedBust(bustName);
    setScene("archive");
  }}
      onOpenCustomBusts={() => {
      setReopenMenuOnReturn(true);
      transitionTo("custom-busts");
    }}
    onOpenAbout={() => {
      setReopenMenuOnReturn(true);
      transitionTo("about");
    }}
    onOpenPrivacyPolicy={() => {
      setReopenMenuOnReturn(true);
      transitionTo("privacy-policy");
    }}
    onOpenTermsConditions={() => {
      setReopenMenuOnReturn(true);
      transitionTo("terms-conditions");
    }}
    onOpenCopyright={() => {
      setReopenMenuOnReturn(true);
      transitionTo("copyright");
    }}
  onOpenFavorites={() => setScene("favorites")}
  favoritesCount={favorites.length}
  onOpenCart={() => setScene("cart")}
  cartCount={cart.length}
  openMenuOnMount={reopenMenuOnReturn}
onMenuOpened={() => setReopenMenuOnReturn(false)}
/>
  );
}

if (scene === "custom-busts") {
  return (
    <CustomBustsScene
      onReturn={returnToGalleryWithMenu}
    />
  );
}

if (scene === "about") {
  return (
    <AboutScene
     onReturn={returnToGalleryWithMenu}
    />
  );
}

if (scene === "privacy-policy") {
  return (
    <PrivacyPolicyScene
     onReturn={returnToGalleryWithMenu}
    />
  );
}

if (scene === "terms-conditions") {
  return (
    <TermsConditionsScene
      onReturn={returnToGalleryWithMenu}
    />
  );
}

if (scene === "copyright") {
  return (
    <CopyrightScene
     onReturn={returnToGalleryWithMenu}
    />
  );
}

/* ===================== */
/* CART */
/* ===================== */

if (scene === "cart") {
  return (
    <CartScene
      cart={cart}
      onReturn={() => setScene("gallery")}
      onRemoveItem={removeFromCart}
      onContinue={() => setScene("quote-request")}
    />
  );
}

/* ===================== */
/* QUOTE REQUEST DETAILS */
/* ===================== */

if (scene === "quote-request") {
  return (
    <QuoteRequestScene
      cart={cart}
      onReturn={() => setScene("cart")}
      onSubmit={submitQuoteRequest}
    />
  );
}

if (scene === "quote-confirmation") {
  return (
    <QuoteConfirmationScene
      cart={submittedQuoteItems}
      details={quoteDetails}
      onReturn={() => setScene("gallery")}
    />
  );
}

/* ===================== */
/* FAVOURITES */
/* ===================== */

if (scene === "favorites") {
  return (
    <FavoritesScene
      favorites={favorites}
      onReturn={() => setScene("gallery")}
      onOpenArtwork={openFavorite}
      onRemoveFavorite={removeFavorite}
    />
  );
}

  /* ===================== */
  /* ARCHIVE */
  /* ===================== */

  if (scene === "archive") {
    return (
      <ArchiveScene
        selectedBust={selectedBust}
        onReturn={() => setScene("gallery")}
        onOpenSculpture={() => setScene("sculpture")}
        onOpenGallery={() => setScene("galleryArchive")}
      />
    );
  }

  /* ===================== */
  /* SCULPTURE */
  /* ===================== */

  if (scene === "sculpture") {
    return (
      <SculptureScene
        selectedBust={selectedBust}
        onReturn={() => setScene("archive")}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    );
  }

  /* ===================== */
  /* GALLERY ARCHIVE */
  /* ===================== */

  if (scene === "galleryArchive") {
  return (
    <GalleryArchiveScene
      selectedBust={selectedBust}
      initialImageIndex={initialPhotoIndex}
      onReturn={() => setScene("archive")}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      addToCart={addToCart}
      onOpenCart={() => setScene("cart")}
    />
  );
}

  /* ===================== */
/* PROJECT STATEMENT */
/* ===================== */

if (scene === "statement") {

  if (isMobile) {
    return (
      <main
        style={{
          width: "100vw",
          height: "100dvh",
          background: "#02050c",
          color: "white",
          padding: "2.5rem 1.6rem 4rem",
          boxSizing: "border-box",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          lineHeight: "1.9",
        }}
      >
<h1
  style={{
    fontFamily: "Cormorant Garamond",
    fontWeight: 400,
    fontSize: "3.2rem",
    textAlign: "center",
    lineHeight: "1",
    margin: "0 0 1rem",
  }}
>
  FEMALE
  <br />
  ADAPTATION
</h1>

<p
  style={{
    color: "#8f8f8f",
    letterSpacing: "0.12rem",
    fontSize: ".82rem",
    textAlign: "center",
    marginBottom: "3rem",
  }}
>
  The first investigation within Suspended Identity
</p>

<div
  style={{
    maxWidth: "650px",
    margin: "0 auto",
    fontSize: "1.05rem",
  }}
>

  <p>
  <i>Female Adaptation</i> explores the gradual loss of individual identity through sculpture and photography, focusing on the female experience within a society shaped by constantly shifting aesthetic, ideological and behavioural models.
</p>

<p>
  The project emerged from the observation that, rather than shaping the systems we create around human complexity and diversity, individuals increasingly find themselves adapting to structures that demand uniformity and constant transformation, creating a growing distance between who we are and who we feel we must become in order to be accepted.
</p>

<p>
  The sculptural works materialize this tension through wearable busts derived from the same mold yet individually transformed. Functioning as cultural masks rather than protective shells, their surfaces appear solid yet fragile, marked by fractures, irregularities and transparencies through which traces of an authentic identity remain visible.
</p>

<p>
  Photography explores the emotional consequences of this adaptation. Bodies are placed within carefully selected environments where familiarity and estrangement, presence and absence, coexist in quiet tension.
</p>

<p>
  Together, sculpture and photography explore the fragile balance between individuality and conformity, revealing the tension between the identity we possess and the identity we are encouraged to perform.
</p>

<p>
  At its core, <i>Female Adaptation</i> is not a critique of the individual, but of the social mechanisms that transform uniqueness into deviation and conformity into virtue, encouraging forms of self-erasure in exchange for acceptance and belonging.
</p>

<button
  onClick={() => setScene("landing")}
  style={{
    marginTop: "2.5rem",
    marginBottom: "2rem",
    width: "100%",
    padding: "1rem",
    background: "transparent",
    border: "1px solid rgba(255,255,255,.25)",
    color: "white",
    letterSpacing: ".15rem",
    cursor: "pointer",
  }}
>
  RETURN TO ENTRANCE
</button>

</div>
      </main>
    );
  }

  return (
    <main
        style={{
          width: "100vw",
          minHeight: "100vh",
          background: "#02050c",
          color: "white",
          padding: "3.5rem 20vw 4rem",
          boxSizing: "border-box",
          overflowY: "auto",
          lineHeight: "1.9",
        }}
      >
        <h1
          style={{
            fontFamily: "Cormorant Garamond",
            fontSize: "4rem",
            fontWeight: 400,
            marginBottom: "1rem",
          }}
        >
          FEMALE ADAPTATION
        </h1>

        <p
          style={{
            color: "#8f8f8f",
            letterSpacing: "0.2rem",
            marginBottom: "5rem",
          }}
        >
          The first investigation within Suspended Identity
        </p>

        <p>
  <i>Female Adaptation</i> explores the gradual loss of individual identity through sculpture and photography, focusing on the female experience within a society shaped by constantly shifting aesthetic, ideological and behavioural models.
</p>

<p>
  The project emerged from the observation that, rather than shaping the systems we create around human complexity and diversity, individuals increasingly find themselves adapting to structures that demand uniformity and constant transformation, creating a growing distance between who we are and who we feel we must become in order to be accepted.
</p>

<p>
  The sculptural works materialize this tension through wearable busts derived from the same mold yet individually transformed. Their form draws from classical sculpture, particularly the Greek tradition of idealising the human figure. This reflects an interest in the way we create images of what we imagine ourselves to be, and then begin to measure ourselves against those ideals. Functioning as cultural masks rather than protective shells, their surfaces appear solid yet fragile, marked by fractures, irregularities and transparencies through which traces of an authentic identity remain visible.
</p>

<p>
  Photography explores the emotional consequences of this adaptation. Bodies are placed within carefully selected environments where familiarity and estrangement, presence and absence, coexist in quiet tension.
</p>

<p>
  Together, sculpture and photography explore the fragile balance between individuality and conformity, revealing the tension between the identity we possess and the identity we are encouraged to perform.
</p>

<p>
  At its core, <i>Female Adaptation</i> is not a critique of the individual, but of the social mechanisms that transform uniqueness into deviation and conformity into virtue, encouraging forms of self-erasure in exchange for acceptance and belonging.
</p>

        <button
          onClick={() => setScene("landing")}
          style={{
            marginTop: "3rem",
            padding: "1rem 2rem",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "white",
            cursor: "pointer",
            letterSpacing: "0.2rem",
          }}
        >
          RETURN TO ENTRANCE
        </button>
      </main>
    );
  }

  /* ===================== */
  /* LANDING */
  /* ===================== */

  return (
    <main className="landing">
      <div className="fog"></div>

      <h1>SUSPENDED IDENTITY</h1>

      <p className="subtitle">
        FEMALE ADAPTATION
      </p>

      <button
        className="enter-button"
        style={{ marginBottom: "0.5rem" }}
        onClick={() => setScene("statement")}
      >
        PROJECT STATEMENT
      </button>

      <button
  className="enter-button"
  onClick={() => setScene("gallery-loading")}
>
  ENTER THE EXHIBITION
</button>
    </main>
  );
}

export default App;
