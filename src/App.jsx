// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProviderWrapper } from "./context/ThemeContext";
import { useAppTheme } from "./context/ThemeContext";
import { showLoader, hideLoader } from "./utils/LoadingScreenManager";

import Login from "./pages/auth/Login";
import PersonaSelectionMonetique from "./pages/monetique/PersonaSelectionMonetique";
import MainDashboard from "./pages/monetique/MainDashboard";
import MonetiqueRootLayout from "./layouts/MonetiqueRootLayout";
import AfriquiaMonetiqueRoutes from "./routes/AfriquiaMonetiqueRoutes";
import { PayModeProvider } from "./context/PayModeContext";

// in main.jsx or App.jsx
import "leaflet/dist/leaflet.css";


function AppContent() {
  const location = useLocation();
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    // 1. Block rendering
    setIsPageReady(false);

    // 2. Detect brand
    const isGaz = location.pathname.includes("gaz");

    // 3. Show correct loader
    showLoader(isGaz ? "gaz" : "afriquia");

    // 4. Delay page render
    const timer = setTimeout(() => {
      hideLoader();
      setIsPageReady(true); // 🔥 page only appears now
    }, 1000);

    return () => clearTimeout(timer);
  }, [location]);

  // LOADER BLOCKS ALL ROUTES
  if (!isPageReady) {
    return <div id="global-loader" />; // Your animated loader element
  }

  return (
      <Routes>
        <Route path="/" element={<Navigate to="/monetique" replace />} />

        {/* {AfriquiaGazRoutes()} */}
        {AfriquiaMonetiqueRoutes()}
      </Routes>
  );
}

export default function App() {
  return (
    <ThemeProviderWrapper>
      <PayModeProvider>
        <AppContent />
      </PayModeProvider>
    </ThemeProviderWrapper>
  );
}
