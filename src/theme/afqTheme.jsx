// src/theme/afqTheme.js
import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getMuiTheme } from "./muiTheme";
import {
  getStoredThemeMode,
  getStoredBrand,
  saveThemeMode,
  saveBrand,
  effectiveThemeMode,
} from "./themeManager";
import { GlobalStyles } from "./globalStyles";

const ThemeContext = createContext();

export const AfqThemeProvider = ({ children }) => {
  const [brand, setBrand] = useState(getStoredBrand());
  const [mode, setMode] = useState(getStoredThemeMode());
  const [systemMode, setSystemMode] = useState(effectiveThemeMode(mode));

  // Update system mode when system theme changes
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => setSystemMode(effectiveThemeMode("system"));
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  
    useLayoutEffect(() => {
      if (containerRef.current) {
        const observer = new ResizeObserver(() => {
          setHeaderHeight(containerRef.current.offsetHeight);
        });
        observer.observe(containerRef.current);
        return () => observer.disconnect();
      }
    }, []);

  const effectiveMode = mode === "system" ? systemMode : mode;

  const theme = useMemo(() => getMuiTheme(brand, effectiveMode), [brand, effectiveMode]);

  const toggleMode = () => {
    const next =
      mode === "light" ? "dark" : mode === "dark" ? "system" : "light";
    saveThemeMode(next);
    setMode(next);
  };

  const toggleBrand = () => {
    const next = brand === "monetique" ? "gaz" : "monetique";
    saveBrand(next);
    setBrand(next);
  };

  return (
    <ThemeContext.Provider value={{ brand, mode, effectiveMode, toggleMode, toggleBrand }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useAfqTheme = () => useContext(ThemeContext);
