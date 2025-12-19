import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { monetiqueBase, gazBase } from "../theme/palette";

// -----------------------------------------------------------
// BRAND CONTEXT (Gaz / Monétique)
// -----------------------------------------------------------
const BrandContext = createContext();

// This hook is what you use in the Header
export const useAppTheme = () => useContext(BrandContext);

// -----------------------------------------------------------
// DARK/LIGHT CONTEXT
// -----------------------------------------------------------
const DarkModeContext = createContext();

export const useAfqTheme = () => useContext(DarkModeContext);

// -----------------------------------------------------------
// PROVIDER WRAPPER
// -----------------------------------------------------------
export function ThemeProviderWrapper({ children }) {

  // -------------------------------
  // BRAND ("gaz" or "monetique")
  // -------------------------------
  const savedBrand = localStorage.getItem("brandMode");
  const [themeMode, setThemeMode] = useState(
    savedBrand === "gaz" ? gazBase : monetiqueBase
  );

  useEffect(() => {
    const brandName = themeMode === gazBase ? "gaz" : "monetique";
    localStorage.setItem("brandMode", brandName);
  }, [themeMode]);

  const setGazTheme = () => setThemeMode(gazBase);
  const setMonetiqueTheme = () => setThemeMode(monetiqueBase);

  const brandValue = {
    themeMode,
    setThemeMode,
    setGazTheme,
    setMonetiqueTheme,
  };

  // -------------------------------
  // DARK / LIGHT MODE
  // -------------------------------
  const savedDark = localStorage.getItem("darkMode");
  const [mode, setMode] = useState(savedDark === "dark" ? "dark" : "light");

  useEffect(() => {
    localStorage.setItem("darkMode", mode);
  }, [mode]);

  const toggleDarkMode = () =>
    setMode((prev) => (prev === "dark" ? "light" : "dark"));

  const darkValue = {
    mode,
    toggleDarkMode,
  };

  // -------------------------------
  // FINAL MUI THEME
  // -------------------------------
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: mode,
          ...themeMode, // gazBase OR monetiqueBase colors
        },
      }),
    [mode, themeMode]
  );

  return (
    <BrandContext.Provider value={brandValue}>
      <DarkModeContext.Provider value={darkValue}>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </DarkModeContext.Provider>
    </BrandContext.Provider>
  );
}
