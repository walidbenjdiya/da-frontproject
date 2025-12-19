import React from "react";
import { Box } from "@mui/material";
import { useAfqTheme } from "../context/ThemeContext";

export default function RecentAlertsCard({ alerts }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const colorDot = {
    fraude: "#DC2626",
    plafond: "#F97316",
    recommandation: "#0EA5E9",
  };

  return (
    <Box
      sx={{
        background: isDark ? "rgba(255,255,255,0.06)" : "#FFFFFF",
        borderRadius: 4,
        p: 3,
        border: `1px solid ${
          isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.05)"
        }`,
        boxShadow: isDark
          ? "0 6px 18px rgba(0,0,0,0.55)"
          : "0 6px 18px rgba(0,0,0,0.12)",
        transition: "all 0.3s ease",
      }}
    >
      <h3
        style={{
          color: isDark ? "#E5EDF5" : "#0B2545",
          marginBottom: 20,
        }}
      >
        Alertes Récentes
      </h3>

      {alerts.map((a, idx) => (
        <Box
          key={idx}
          sx={{
            background: `${colorDot[a.type]}25`,
            borderLeft: `4px solid ${colorDot[a.type]}`,
            p: 2,
            borderRadius: 2,
            mb: 2,
            color: isDark ? "#E5EDF5" : "#0B2545",
          }}
        >
          <strong style={{ color: colorDot[a.type] }}>{a.title}</strong>
          <div style={{ marginTop: 4 }}>{a.message}</div>
          <small style={{ opacity: 0.75 }}>{a.time}</small>
        </Box>
      ))}
    </Box>
  );
}
