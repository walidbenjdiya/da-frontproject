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
  hoverBubble,
  hoverBubbleText,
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
      {hover && hoverBubble && (
        <Box
          sx={{
            position: "absolute",
            top: -14,
            right: 12,
            zIndex: 20,

            px: 2.5,
            py: 1.8,
            minWidth: 220,

            borderRadius: 3,
            lineHeight: 1.4,

            color: isDark ? "#e5e7eb" : "#0f172a",

            background: isDark
              ? "linear-gradient(180deg, rgba(18,38,60,0.98), rgba(12,26,42,0.96))"
              : "linear-gradient(180deg, #ffffff, #f8fafc)",

            border: isDark
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid rgba(0,0,0,0.08)",

            boxShadow: isDark
              ? "0 14px 40px rgba(0,0,0,0.55)"
              : "0 14px 36px rgba(0,0,0,0.2)",

            backdropFilter: "blur(14px)",

            animation: "fadeUpScale 0.22s ease-out forwards",
            transformOrigin: "top right",

            pointerEvents: "none",

            /* 🔥 KEYFRAMES INLINE */
            "@keyframes fadeUpScale": {
              from: {
                opacity: 0,
                transform: "translateY(6px) scale(0.96)",
              },
              to: {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
            },
          }}
        >
          {/* Glow */}
          <Box
            sx={{
              position: "absolute",
              inset: -1,
              borderRadius: 3,
              boxShadow: isDark
                ? "0 0 0 1px rgba(255,255,255,0.05)"
                : "0 0 0 1px rgba(0,0,0,0.05)",
              pointerEvents: "none",
            }}
          />

          {/* Arrow */}
          <Box
            sx={{
              position: "absolute",
              top: -7,
              right: 26,
              width: 14,
              height: 14,
              transform: "rotate(45deg)",
              background: isDark
                ? "linear-gradient(180deg, rgba(18,38,60,0.98), rgba(12,26,42,0.96))"
                : "linear-gradient(180deg, #ffffff, #f8fafc)",
              borderLeft: isDark
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid rgba(0,0,0,0.08)",
              borderTop: isDark
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid rgba(0,0,0,0.08)",
            }}
          />

          {/* Content */}
          <Typography
            sx={{
              fontSize: 12,
              opacity: 0.75,
              fontWeight: 600,
              mb: 0.5,
            }}
          >
            {hoverBubbleText}
          </Typography>

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "-0.5px",
            }}
          >
            {typeof hoverBubble === "number"
              ? hoverBubble.toLocaleString("fr-FR")
              : hoverBubble}
          </Typography>
        </Box>
      )}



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
