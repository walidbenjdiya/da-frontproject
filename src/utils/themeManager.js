// src/utils/themeManager.js
import { createTheme } from "@mui/material/styles";

// --- 1️⃣  LocalStorage helpers ---
const THEME_KEY = "app-theme";

export const getStoredTheme = () => {
  return localStorage.getItem(THEME_KEY) || "light";
};

export const saveTheme = (mode) => {
  localStorage.setItem(THEME_KEY, mode);
};

// --- 2️⃣  DOM class management (for global styles) ---
export const applyThemeClass = (mode) => {
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("theme-dark");
  } else {
    root.classList.remove("theme-dark");
  }
};

// --- 3️⃣  Material UI theme configuration ---
export const getMuiTheme = (mode = "light") => {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      ...(isDark
        ? {
            primary: { main: "#90caf9" },
            secondary: { main: "#f48fb1" },
            background: { default: "#121212", paper: "#1e1e1e" },
            text: { primary: "#ffffff", secondary: "#b0b0b0" },
          }
        : {
            primary: { main: "#1976d2" },
            secondary: { main: "#d32f2f" },
            background: { default: "#fafafa", paper: "#ffffff" },
            text: { primary: "#212121", secondary: "#555555" },
          }),
    },
    typography: {
      fontFamily: "Roboto, 'Helvetica Neue', Arial, sans-serif",
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: "all 0.3s ease",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: "none",
          },
        },
      },
    },
  });
};

// --- 4️⃣  Combined theme setter ---
export const setAppTheme = (mode) => {
  applyThemeClass(mode);
  saveTheme(mode);
  window.setAfqTheme = setAppTheme; // Optional global hook
};

// --- 5️⃣  Init theme on app load ---
export const initializeTheme = () => {
  const stored = getStoredTheme();
  applyThemeClass(stored);
  return stored;
};
