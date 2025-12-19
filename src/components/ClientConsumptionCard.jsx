import React from "react";
import { Box } from "@mui/material";
import { useAfqTheme } from "../context/ThemeContext";

export default function ClientConsumptionCard({ data }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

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
          marginBottom: 20,
          color: isDark ? "#E5EDF5" : "#0B2545",
        }}
      >
        Consommation par Client
      </h3>

      {data.map((item, idx) => (
        <Box key={idx} sx={{ mb: 2 }}>
          <Box
            sx={{
              fontSize: 14,
              mb: 0.5,
              color: isDark ? "rgba(229,237,245,0.7)" : "#64748b",
            }}
          >
            {item.label}
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                background: isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.05)",
              }}
            >
              <Box
                sx={{
                  width: `${item.value}%`,
                  height: "100%",
                  borderRadius: 3,
                  background: item.color,
                }}
              ></Box>
            </Box>

            <Box
              sx={{
                minWidth: 40,
                color: isDark ? "#E5EDF5" : "#0B2545",
                textAlign: "right",
              }}
            >
              {item.value}%
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
