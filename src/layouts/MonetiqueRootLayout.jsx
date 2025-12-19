import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Header from "../components/dashboard/Header";
import AfriquiaAssistant from "../components/AfriquiaAssistant";

import logo from "../assets/logo/header-left-bg-interne-page.png"; // adjust your path

export default function MonetiqueRootLayout() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* ======================================
          BACKGROUND (common for all pages)
      ====================================== */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          zIndex: 0,
          pointerEvents: "none",
          bgcolor: isDark ? "#062C4D" : "background.default",
        }}
      >
        <img
          src={logo}
          alt=""
          style={{
            position: "absolute",
            top: "-120px",
            right: "0px",
            width: "350px",
            height: "450px",
            transform: "rotate(100deg)",
            opacity: isDark ? 0.14 : 0.22,
          }}
        />

        <img
          src={logo}
          alt=""
          style={{
            position: "absolute",
            bottom: "-120px",
            left: "0px",
            width: "350px",
            height: "450px",
            transform: "rotate(-35deg)",
            opacity: isDark ? 0.14 : 0.22,
          }}
        />
      </Box>

      {/* ======================================
          HEADER (common for all pages)
      ====================================== */}
      <Box
        sx={{
          position: "relative",
          zIndex: 20,
          width: "100%",
          px: { xs: 1.2, sm: 3 },
        }}
      >
        <Header />
      </Box>

      {/* ======================================
          PAGE CONTENT (changes per page)
      ====================================== */}
      <Box
        sx={{
          
          position: "relative",
          zIndex: 10,
          mt: 10, // push after header
          px: { xs: 1.2, sm: 3 },
        }}
      >
        <Outlet />
      </Box>
        {/* ----------- CHAT ASSISTANT (FLOATING) ----------- */}
      <AfriquiaAssistant
     />
    </Box>
  );
}
