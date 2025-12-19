// src/theme/palette.js
import logoGaz from "../assets/logo/logo-allogaz.png";
import leftGreenEffect from "../assets/patterns/left-green-effect.png";
import intersect from "../assets/patterns/intersect.png";
import intersect2 from "../assets/patterns/intersect-2.png";
import intersect3 from "../assets/patterns/intersect-3.png";
import ribbonBg from "../assets/logo/header-left-bg-interne-page.png"; // Monétique ribbon
import logo from "../assets/logo/LoadingLogo.png"; // Monétique logo


// -------------------- MONÉTIQUE THEME --------------------
export const monetiqueBase = {
  primary: { main: "#134074", contrastText: "#fff" },
  secondary: { main: "#F17526" },
  background: {
    default:
      "radial-gradient(1200px 800px at 20% 20%, #1e60b0 0%, transparent 60%), linear-gradient(135deg, #0B2545 0%, #134074 100%)",
    icons: [
      {
        src: ribbonBg,
        style: {
          position: "absolute",
          top: -300,
          right: -100,
          width: 520,
          height: 520,
          transform: "rotate(35deg)",
          opacity: 0.8,
        },
      },
      {
        src: ribbonBg,
        style: {
          position: "absolute",
          bottom: -200,
          left: -100,
          width: 520,
          height: 520,
          transform: "rotate(215deg)",
          opacity: 0.8,
        },
      },
    ],
    logo,
  },
};

// -------------------- GAZ THEME --------------------
export const gazBase = {
  primary: { main: "#1584C6", contrastText: "#fff" },
  secondary: { main: "#8BC53F" },
  background: {
    default: "#1584C6",
    icons: [
      {
        src: leftGreenEffect,
        style: {
          position: "absolute",
          bottom: -50,
          left: -50,
          width: 400,
          height: 400,
          opacity: 0.5,
        },
      },
      {
        src: intersect,
        style: {
          position: "absolute",
          top: -150,
          right: -50,
          width: 450,
          height: 450,
          opacity: 0.4,
          transform: "rotate(180deg)",
        },
      },
      {
        src: intersect3,
        style: {
          position: "absolute",
          top: 0,
          left: -80,
          width: 400,
          height: 400,
          opacity: 0.35,
          transform: "rotate(90deg)",
        },
      },
      {
        src: intersect2,
        style: {
          position: "absolute",
          bottom: -50,
          right: -50,
          width: 380,
          height: 380,
          opacity: 0.4,
          transform: "rotate(90deg)",
        },
      },
    ],
    logo: logoGaz,
  },
};


export const monetiquePalettes = {
  light: {
    ...monetiqueBase,
    background: { default: "#f9fafb", paper: "#fff" },
    text: { primary: "#0B2545", secondary: "#475569" },
  },
  dark: {
    ...monetiqueBase,
    background: { default: "#0B2545", paper: "#134074" },
    text: { primary: "#fff", secondary: "#E2E8F0" },
  },
};

export const gazPalettes = {
  light: {
    ...gazBase,
    background: { default: "#E9F7FB", paper: "#fff" },
    text: { primary: "#0B2545", secondary: "#334155" },
  },
  dark: {
    ...gazBase,
    background: { default: "#0B2545", paper: "#1E3A5F" },
    text: { primary: "#fff", secondary: "#E2E8F0" },
  },
};
