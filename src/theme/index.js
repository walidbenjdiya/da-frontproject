// src/theme/index.js
import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import  GlobalStyles  from "./globalStyles";
import { getStoredTheme, applyTheme, toggleTheme, effectiveTheme } from "./themeManager";
import afqTheme from "./afqTheme";

const AfqThemeContext = createContext();

export const AfqThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(effectiveTheme(getStoredTheme()));
  const [brand, setBrand] = useState("monetique"); // "monetique" | "gaz"

  // Apply the theme mode to the DOM
  useEffect(() => {
    applyTheme(mode);
  }, [mode]);

  const theme = useMemo(() => createTheme(afqTheme(mode, brand)), [mode, brand]);

  const toggleMode = () => {
    const next = toggleTheme();
    setMode(next);
  };

  const toggleBrand = () => {
    setBrand((prev) => (prev === "monetique" ? "gaz" : "monetique"));
  };

  const value = { mode, brand, toggleMode, toggleBrand, effectiveMode: mode };

  return (
    <AfqThemeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </AfqThemeContext.Provider>
  );
};

export const useAfqTheme = () => useContext(AfqThemeContext);
