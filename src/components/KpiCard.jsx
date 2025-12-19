// src/components/KpiCard.jsx
import { Box, Typography, Paper } from "@mui/material";
import { useAfqTheme } from "../context/ThemeContext";
import React, { useState } from "react";


const Afriquia = {
  blue: "#0b7abf",
  cyan: "#2ba6df",
  dark: "#08507f",
  lime: "#a8c03a",
  yellow: "#e0e548",
  red: "#dc2626",
  green: "#10b981",
  orange: "#ea580c",
  navy: "#0B2545",
};





/* ------------------ MAIN KPI CARD ------------------ */
export default function KpiCard({
  title,
  value,
  subtext,
  footer,
  icon: Icon,
  color = Afriquia.blue,
  trend,



  subtextcolor,
  subtextvalue,

}) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";
  const [hover, setHover] = useState(false);






  const isPositive =
    typeof trend === "string" ? trend.includes("+") : trend > 0;

  return (
    <Paper
      elevation={0}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        p: 2.2,
        borderRadius: 3,
        width: "100%",
        minHeight: 140,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        backgroundColor: isDark
          ? "rgba(12, 28, 46, 0.55)"
          : "rgba(255,255,255,0.85)",
        border: isDark
          ? "1px solid rgba(255,255,255,0.05)"
          : "1px solid rgba(0,0,0,0.06)",
        backdropFilter: "blur(6px)",
        transition: "0.25s all ease",
      }}
    >
      {/* Hover top border */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 3,
          width: "100%",
          bgcolor: hover ? `${color}` : "transparent",
          transition: "0.3s",
        }}
      />

      {/* Hover overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: hover ? `${color}05` : "transparent",
          transition: "0.3s",
          pointerEvents: "none",
        }}
      />

      {/* LEFT SIDE — VALUES */}
      <Box sx={{ display: "flex", flexDirection: "column", zIndex: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              backgroundColor: `${color}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mr: 1.5,
            }}
          >
            <Icon size={18} color={color} />
          </Box>

          <Typography
            variant="caption"
            sx={{ fontWeight: 600, color: "text.secondary" }}
          >
            {title}
          </Typography>
        </Box >

        <Box >
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {value} 
        </Typography>

        {trend && (
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              px: 1,
              py: 0.3,
              mt: 0.5,
              borderRadius: "12px",
              fontSize: 11,
              fontWeight: "bold",
              color: isPositive ? Afriquia.green : Afriquia.red,
              bgcolor: isPositive ? `${Afriquia.green}15` : `${Afriquia.red}15`,

            }}
          >
            {trend}
          </Box>
        )}

        </Box>
        <Box
          sx={{
            mt: 0.5,
            display: "flex",
            alignItems: "center",
            gap: 0.6,
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 600,
              color: subtextcolor ?? (footer ? "error.main" : "text.secondary")
            }}
          >
            {subtextvalue}
          </Typography>

          <Typography
            sx={{
              fontSize: 13,

            }}
          >
            {footer || subtext}
          </Typography>
        </Box>

      </Box>
    </Paper>
  );
}
