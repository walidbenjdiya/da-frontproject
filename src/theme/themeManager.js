// src/theme/themeManager.js
const THEME_KEY = "afq-theme-mode"; // "light" | "dark" | "system"
const BRAND_KEY = "afq-theme-brand"; // "monetique" | "gaz"

const media =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)");

export const getStoredThemeMode = () => {
  const v = localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" || v === "system" ? v : "system";
};

export const getStoredBrand = () => {
  const v = localStorage.getItem(BRAND_KEY);
  return v === "gaz" || v === "monetique" ? v : "monetique";
};

export const effectiveThemeMode = (mode) => {
  if (mode === "system") return media && media.matches ? "dark" : "light";
  return mode;
};

export const saveThemeMode = (mode) => localStorage.setItem(THEME_KEY, mode);
export const saveBrand = (brand) => localStorage.setItem(BRAND_KEY, brand);
