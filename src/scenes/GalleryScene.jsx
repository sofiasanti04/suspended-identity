import * as THREE from "three";


import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Text,
  Environment,
  useProgress
} from "@react-three/drei";

import {
  EffectComposer,
  Bloom,
  Vignette
} from "@react-three/postprocessing";


import { useRef, useState, useEffect } from "react";

import useResponsive from "../hooks/useResponsive";

import ExhibitionPedestal from "../components/ExhibitionPedestal";
import GallerySpotLight from "../components/GallerySpotLight";
import PedestalFillLight from "../components/PedestalFillLight";
import GalleryRoomLights from "../components/GalleryRoomLights";
import GalleryPostProcessing from "../components/GalleryPostProcessing";

function HintText() {
  const textRef = useRef();


  useFrame(({ clock }) => {
    if (textRef.current) {
      textRef.current.material.opacity =
        0.45 + Math.sin(clock.elapsedTime * 2) * 0.25;
    }
  });


  return (
    <>
  <Text
    ref={textRef}
    position={[0, 6.5, 5]}
    fontSize={0.35}
    font="/fonts/CormorantGaramond-Regular.ttf"
    color="#cfcfcf"
    anchorX="center"
    anchorY="middle"
    material-transparent
  >
    EXPLORE
  </Text>

  <Text
    position={[0, 6.1, 5]}
    fontSize={0.25}
    font="/fonts/CormorantGaramond-Regular.ttf"
    color="#7d828a"
    anchorX="center"
    anchorY="middle"
    material-transparent
  >
    click and drag
  </Text>
</>
  );
}

const PEDESTAL_LAYOUT = [
  // ==========================
  // DAVANTI
  // ==========================

  {
    code: "FA-001",
    position: [-2.9, 0, 8.4],
  },

  {
    code: "FA-002",
    position: [3.2, 0, 9],
  },

  // ==========================
  // SINISTRA
  // ==========================

  {
    code: "FA-006" ,
    position: [-8.5, 0, 5],
  },

  {
  code: "FA-004",
  position: [-6.8, 0, 0.5],
},

  // ==========================
  // CENTRO
  // ==========================

  {
  code: "FA-005",
  position: [-0.4, 0, 5],
},

  {
  code: "FA-003",
  position: [1.3, 0, 0.8],
},

  // ==========================
  // DESTRA
  // ==========================
  
{
  code: "FA-007",
  position: [6.1, 0, 4.6],
},



  {
    position: [9.5, 0, 0.8],
  },

  // ==========================
// FONDO
// ==========================

{
  code: "FA-008",
  position: [-3, 0, -2.8],
},

  {
    position: [4.0, 0, -3.5],
  },
];

const LIGHT_LAYOUT = [
  {
  code: "FA-001",
  position: [-2.9, 6.2, 8.5],
  intensity: 55,
  enabled: true,
  angle: 0.28,
  distance: 18,
  color: "#fffaf2"
},


  {
  code: "FA-002",
  position: [3.2, 6.2, 9],
  intensity: 55,
  enabled: true,
  angle: 0.28,
  distance: 18,
  color: "#fffaf2"
},
  
{
    code: "FA-003",
    position: [1.3, 6.2, 0.8],
    intensity: 32,
    enabled: true,
    angle: 0.28,
    distance: 18,
    color: "#fffaf2"
  },

  {
  code: "FA-004",
  position: [-6.8, 6.8, 0.5],
  intensity: 20,
  enabled: true,
  angle: 0.28,
  distance: 18,
  color: "#fffaf2"
},

  {
  code: "FA-005",
  position: [-0.3, 6.3, 5],
  intensity: 30,
  enabled: true,
  angle: 0.28,
  distance: 18,
  color: "#fffaf2"
},


{
  code: "FA-006",
  position: [-8.3, 6.7, 5],
  intensity: 30,
  enabled: true,
  angle: 0.28,
  distance: 15,
  color: "#fffaf2"
},


{
  code: "FA-007",
  position: [6.0, 6.2, 4.6],
  intensity: 25,
  enabled: true,
  angle: 0.28,
  distance: 30,
  color: "#fffaf2"
},


  {
    code: "FA-008",
    position: [-3, 6.5, -2.7],
    intensity: 25,
    enabled: true,
    angle: 0.28,
    distance: 18,
    color: "#fffaf2"
  },

];

const FILL_LIGHT_LAYOUT = [
  {
    code: "FA-001",
    position: [-3.0, 2.5, 11],
    target: [-2.9, 1.8, 8.4],
    intensity: 4,
    enabled: true,
    angle: 0.6,
    distance: 5,
    color: "#fff8ef"
  },

  {
  code: "FA-001",
  position: [2.0, 1.3, 11],
  target: [-2.9, 1.2, 8.4],
  intensity: 2.0,
  enabled: true,
  angle: 0.7,
  distance: 5,
  color: "#fff8ef"
},

  {
    code: "FA-002",
    position: [3.4, 1, 12],
    target: [3.2, 1.8, 9],
    intensity: 4,
    enabled: true,
    angle: 0.6,
    distance: 5,
    color: "#fff8ef"
  },

  {
  code: "FA-002",
  position: [3.5, 4.2, 11],
  target: [3.2, 1.3, 9],
  intensity: 7,
  enabled: true,
  angle: 0.8,
  distance: 5,
  color: "#fff8ef"
},

  {
    code: "FA-003",
    position: [1.3, 0.35, 0.8],
    target: [1.3, 1.8, 0.8],
    intensity: 4,
    enabled: true,
    angle: 0.6,
    distance: 5,
    color: "#fff8ef"
  },

  
  {
  code: "FA-003",
  position: [1.3, 3.0, 2.8],
  target: [1.3, 1.5, 0.8],
  intensity: 5,
  enabled: true,
  angle: 0.7,
  distance: 5,
  color: "#fff8ef"
},

{
  code: "FA-004",
  position: [-6.8, 3.5, 5],
  target: [-7.0, 3.2, 2.0],
  intensity: 20,
  enabled: true,
  angle: 0.3,
  distance: 8,
  color: "#fff8ef"
},

{
  code: "FA-005",
  position: [-0.3, 3.5, 8],
  target: [-0.1, 1.25, -2.2],
  intensity: 14,
  enabled: true,
  angle: 0.8,
  distance: 8,
  color: "#fff8ef"
},


{
  code: "FA-006",
  position: [-8.0, 1.4, 8.2],
  target: [-8.5, 1.5, 5],
  intensity: 7,
  enabled: true,
  angle: 0.6,
  distance: 27,
  color: "#fff8ef"
},


{
  code: "FA-007",
  position: [6.1, 2.8, 8.0],
  target: [6.1, 2.0, 4.6],
  intensity: 25,
  enabled: true,
  angle: 0.38,
  distance: 10,
  color: "#fff8ef"
},


{
  code: "FA-008",
  position: [-3, 4.5, -1.5],
  target: [-3, 1.5, -2.8],
  intensity: 3,
  enabled: true,
  angle: 0.6,
  distance: 8,
  color: "#fff8ef"
},
  
];

function GalleryLoadingOverlay() {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "#030405",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "rgba(255,255,255,0.85)",
        fontFamily: "inherit",
        pointerEvents: "none",
        transition: "opacity 0.6s ease",
      }}
    >
      <div
        style={{
          fontSize: "0.72rem",
          letterSpacing: "0.28rem",
          marginBottom: "18px",
        }}
      >
        ENTERING EXHIBITION
      </div>

      <div
        style={{
          width: "120px",
          height: "1px",
          background: "rgba(255,255,255,0.15)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "rgba(255,255,255,0.7)",
            transition: "width 0.25s ease",
          }}
        />
      </div>

      <div
        style={{
          marginTop: "12px",
          fontSize: "0.58rem",
          letterSpacing: "0.15rem",
          color: "rgba(255,255,255,0.38)",
        }}
      >
        {Math.round(progress)}%
      </div>
    </div>
  );
}

export default function GalleryScene({
  onBustClick,
  onOpenCustomBusts,
  onOpenAbout,
  onOpenPrivacyPolicy,
  onOpenTermsConditions,
  onOpenCopyright,
  onOpenFavorites,
  favoritesCount = 0,
  onOpenCart,
    cartCount = 0,
  openMenuOnMount = false,
  onMenuOpened,
}) {


  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(openMenuOnMount);

useEffect(() => {
  if (openMenuOnMount) {
    onMenuOpened?.();
  }
}, [openMenuOnMount]);

  const SCULPTURE_LOAD_ORDER = [
  "FA-001",
  "FA-002",
  "FA-003",
  "FA-004",
  "FA-005",
  "FA-006",
  "FA-007",
  "FA-008",
];

const [loadedSculptures, setLoadedSculptures] = useState(SCULPTURE_LOAD_ORDER);  const {
  isMobile,
  isTablet,
  isDesktop,
  isPortrait,
  isLandscape,
} = useResponsive();

let cameraSettings = {
  position: [0, 1.55, 22],
  fov: 42,
};

if (isMobile && isPortrait) {
  cameraSettings = {
    position: [0, 1.55, 14],
    fov: 58,
  };
}

// 📱 Telefono orizzontale
if (isMobile && isLandscape) {
  cameraSettings = {
    position: [0, 1.55, 17],
    fov: 48,
  };
}

// 📲 Tablet
if (isTablet) {
  cameraSettings = {
    position: [0, 1.55, 19],
    fov: 45,
  };
}

console.log({
  isMobile,
  isTablet,
  isPortrait,
  isLandscape,
  cameraSettings,
});

  const handleBustClick = (archiveCode) => {


    if (isTransitioning) return;


  
    setIsTransitioning(true);


    setTimeout(() => {
      onBustClick(archiveCode);
    }, 800);


  };


  return (
  <>
    <GalleryLoadingOverlay />

    <div
    style={{
      width: "100vw",
      height: "100dvh",
      overflow: "hidden",
    }}
  >

    
      {/* CART BUTTON */}
      <button
        type="button"
        aria-label={`Open cart (${cartCount})`}
        onClick={onOpenCart}
        onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "rgba(255,255,255,0.9)";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)";
  e.currentTarget.style.background = "rgba(2,5,12,0.55)";
}}
        style={{
          position: "fixed",
          zIndex: 1001,
          top: isMobile ? "20px" : "80px",
          right: isMobile ? "216px" : "332px",
          width: "46px",
          height: "46px",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(2,5,12,0.55)",
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: "50%",
          color: "rgba(255,255,255,0.9)",
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          fontSize: "22px",
          fontWeight: 300,
        }}
      >
<svg
  width="21"
  height="21"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.3"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M5 8h14l1 13H4L5 8Z" />
  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
</svg>        {cartCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              fontSize: "9px",
              color: "#fff",
            }}
          >
            {cartCount}
          </span>
        )}
      </button>

      {/* FAVORITES BUTTON */}
      <button
        type="button"
        aria-label={`Open favorites (${favoritesCount})`}
        onClick={onOpenFavorites}
        onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "rgba(255,255,255,0.9)";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)";
  e.currentTarget.style.background = "rgba(2,5,12,0.55)";
}}
        style={{
          position: "fixed",
          zIndex: 1001,
          top: isMobile ? "20px" : "80px",
          right: isMobile ? "160px" : "276px",
          width: "46px",
          height: "46px",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(2,5,12,0.55)",
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: "50%",
          color: "rgba(255,255,255,0.9)",
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          fontSize: "23px",
          fontWeight: 300,
        }}
      >
        <span>
          {favoritesCount > 0 ? "♥" : "♡"}
        </span>
        {favoritesCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              fontSize: "9px",
              color: "#fff",
            }}
          >
            {favoritesCount}
          </span>
        )}
      </button>

    {/* ===================== */}
    {/* MENU */}
    {/* ===================== */}

    <div
      style={{
        position: "fixed",
        top: isMobile ? "20px" : "80px",
        right: isMobile ? "50px" : "110px",
        zIndex: 1000,
      }}
    >
            <button
        type="button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "rgba(255,255,255,0.9)";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
  e.currentTarget.style.background = "rgba(2,5,12,0.35)";
}}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
        style={{
          width: isMobile ? "76px" : "88px",
          height: "46px",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(2,5,12,0.35)",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "3px",
          color: "rgba(255,255,255,0.9)",
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          fontFamily: "inherit",
          fontSize: "0.68rem",
          letterSpacing: "0.18rem",
          fontWeight: 400,
        }}
      >
        MENU
      </button>

      
      {/* FULLSCREEN MENU OVERLAY */}
      <div
        onClick={() => setIsMenuOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          background: "rgba(3,4,6,0.58)",
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
          opacity: isMenuOpen ? 1 : 0,
          visibility: isMenuOpen ? "visible" : "hidden",
          transition: "opacity 0.6s ease, visibility 0.6s",
        }}
      />

      {/* CENTERED MENU CONTENT */}
      <div
  onClick={() => setIsMenuOpen(false)}
  style={{
    position: "fixed",
    inset: 0,
    zIndex: 1001,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: isMenuOpen ? "auto" : "none",
    visibility: isMenuOpen ? "visible" : "hidden",
    overflowY: "auto",
    overflowX: "hidden",
    WebkitOverflowScrolling: "touch",
    boxSizing: "border-box",
    padding: "90px 20px 40px",
  }}
>
          <button
          type="button"
          aria-label="Close menu"
          onClick={(e) => {
            e.stopPropagation();
            setIsMenuOpen(false);
          }}
          onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "rgba(255,255,255,0.9)";
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
  e.currentTarget.style.background = "rgba(2,5,12,0.35)";
}}
          style={{
            position: "fixed",
            top: isMobile ? "55px" : "130px",
            left: isMobile ? "60px" : "200px",
            zIndex: 1002,
            width: "46px",
            height: "46px",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(2,5,12,0.35)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "3px",
            color: "rgba(255,255,255,0.9)",
            cursor: "pointer",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>

        <nav
          aria-label="Gallery menu"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: isMobile ? "27px" : "34px",
            flexShrink: 0,
          }}
        >
          {["CUSTOM SCULPTURES", "ABOUT", "INSTAGRAM"].map(
            (item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);

                  if (item === "CUSTOM SCULPTURES") {
                    onOpenCustomBusts();
                  } else if (item === "ABOUT") {
                    onOpenAbout();
                  } else if (item === "INSTAGRAM") {
                    window.open(
                      "https://www.instagram.com/suspendedidentity/",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
                onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.textShadow =
    "0 0 8px rgba(255,255,255,0.8), 0 0 18px rgba(255,255,255,0.4)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.textShadow =
    "0 1px 8px rgba(0,0,0,0.9), 0 0 12px rgba(255,255,255,0.12)";
}}
                style={{
                  padding: "8px 12px",
                  background: "transparent",
                  border: "none",
                  color: "#ffffff",
                  textShadow: "0 1px 8px rgba(0,0,0,0.9), 0 0 12px rgba(255,255,255,0.12)",
                  fontFamily: "inherit",
                  fontSize: isMobile ? "0.78rem" : "0.9rem",
                  letterSpacing: "0.24rem",
                  cursor: "pointer",
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen
                    ? "translateY(0)"
                    : "translateY(18px)",
                  transition: `opacity 0.65s ease ${index * 0.14}s, transform 0.65s ease ${index * 0.14}s`,
                }}
              >
                {item}
              </button>
            )
          )}

          <div
            style={{
              width: "90px",
              height: "1px",
              margin: "15px 0 5px",
              background: "rgba(255,255,255,0.35)",
            }}
          />

          {["PRIVACY POLICY", "TERMS & CONDITIONS", "COPYRIGHT"].map(
            (item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);

                  if (item === "PRIVACY POLICY") {
                    onOpenPrivacyPolicy();
                  } else if (item === "TERMS & CONDITIONS") {
                    onOpenTermsConditions();
                  } else if (item === "COPYRIGHT") {
                    onOpenCopyright();
                  }
                }}
                onMouseEnter={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.textShadow =
    "0 0 8px rgba(255,255,255,0.8), 0 0 18px rgba(255,255,255,0.4)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.color = "#ffffff";
  e.currentTarget.style.textShadow =
    "0 1px 8px rgba(0,0,0,0.9), 0 0 12px rgba(255,255,255,0.12)";
}}
                style={{
                  padding: "6px 12px",
                  background: "transparent",
                  border: "none",
                  color: "#ffffff",
                  textShadow: "0 1px 8px rgba(0,0,0,0.9), 0 0 12px rgba(255,255,255,0.12)",
                  fontFamily: "inherit",
                  fontSize: isMobile ? "0.62rem" : "0.68rem",
                  letterSpacing: "0.18rem",
                  cursor: "pointer",
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen
                    ? "translateY(0)"
                    : "translateY(18px)",
                  transition: `opacity 0.65s ease ${(index + 3) * 0.14}s, transform 0.65s ease ${(index + 3) * 0.14}s`,
                }}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </div>
    </div>

    <Canvas
    style={{
  width: "100vw",
  height: "100dvh",
  display: "block"
}}
      shadows
      camera={cameraSettings}
      gl={{
        antialias: true
      }}
      dpr={[1, 2]}
      onCreated={({ gl }) => {
        gl.shadowMap.enabled = true;
        gl.shadowMap.type = THREE.PCFShadowMap;

        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.82;
      }}
    >
      {/* ===================== */}
      {/* ATMOSFERA */}
      {/* ===================== */}


      <color attach="background" args={["#030405"]} />
<fog attach="fog" args={["#030405", 14, 55]} />


      {/* ===================== */}
{/* LUCE GENERALE */}
{/* ===================== */}

<GalleryRoomLights />


      {/* ===================== */}
{/* TESTO */}
{/* ===================== */}

<HintText />

{/* ===================== */}
{/* LUCI ESPOSITIVE */}
{/* ===================== */}


{/* FA-001 */}


{LIGHT_LAYOUT.map((light, index) => (
  <GallerySpotLight
    key={`${light.code}-spot-${index}`}
    position={light.position}
    intensity={light.enabled ? light.intensity : 0}
    angle={light.angle}
    distance={light.distance}
    color={light.color}
  />
))}

{FILL_LIGHT_LAYOUT.map((light, index) => (
  <PedestalFillLight
    key={`${light.code}-fill-${index}`}
    position={light.position}
    target={light.target}
    intensity={light.enabled ? light.intensity : 0}
    angle={light.angle}
    distance={light.distance}
    color={light.color}
  />
))}

           {/* ===================== */}
{/* PAVIMENTO */}
{/* ===================== */}

<mesh
  rotation={[-Math.PI / 2, 0, 0]}
  receiveShadow
>
  <planeGeometry args={[400, 400]} />

  <meshStandardMaterial
    color="#050505"
    roughness={1}
    metalness={0}
    envMapIntensity={0}
  />
</mesh>

{/* ===================== */}
{/* EXHIBITION */}
{/* ===================== */}


{PEDESTAL_LAYOUT.map((pedestal, index) => {
  const shouldLoad =
    !pedestal.code || loadedSculptures.includes(pedestal.code);

  return (
    <ExhibitionPedestal
      key={pedestal.code ?? `pedestal-${index}`}
      code={shouldLoad ? pedestal.code : undefined}
      position={pedestal.position}
      onBustClick={
        shouldLoad && pedestal.code
          ? handleBustClick
          : undefined
      }
    />
  );
})}



            {/* ===================== */}
      {/* POST PROCESSING */}
      {/* ===================== */}


      <GalleryPostProcessing />


{/* <CameraMotion /> */}


<OrbitControls
  target={[0, 1.4, 2]}

  enablePan={false}
  enableRotate={!isTransitioning}
enableZoom={!isTransitioning}


  enableDamping
  dampingFactor={0.08}


  rotateSpeed={0.45}
  zoomSpeed={0.8}


  minDistance={6}
maxDistance={28}

  minPolarAngle={0.95}
  maxPolarAngle={1.45}


  minAzimuthAngle={-1.2}
  maxAzimuthAngle={1.2}
/>
        </Canvas>
      </div>
  </>
);
}
