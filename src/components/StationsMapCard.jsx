import React from "react";
import { Box } from "@mui/material";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { useAfqTheme } from "../context/ThemeContext";

export default function StationsMapCard({ stations }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const getMarkerColor = (value) => {
    if (value >= 80) return "#EAB308";     // Haute
    if (value >= 60) return "#0EA5E9";     // Moyenne
    return "#6366F1";                      // Faible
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
          marginBottom: 10,
          color: isDark ? "#E5EDF5" : "#0B2545",
        }}
      >
        📍 Stations Afriquia Utilisées
      </h3>

      <MapContainer
        center={[31.7917, -7.0926]}
        zoom={6}
        style={{
          height: "300px",
          width: "100%",
          borderRadius: 8,
        }}
        dragging={true}
      >
          <TileLayer url="https://basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />


        {stations.map((s, idx) => (
          <CircleMarker
            key={idx}
            center={[s.lat, s.lng]}
            radius={10}
            weight={2}
            fillOpacity={0.85}
            color={getMarkerColor(s.value)}
            fillColor={getMarkerColor(s.value)}
          >
            <Popup>
              <strong>{s.name}</strong>
              <br />
              Consommation: {s.value}%
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Legend */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 1.5,
          fontSize: "12px",
          opacity: 0.8,
          color: isDark ? "#E5EDF5" : "#0B2545",
        }}
      >
        <span style={{ color: "#EAB308" }}>🟡 Haute (&gt;80%)</span>
        <span style={{ color: "#0EA5E9" }}>🔵 Moyenne (60–79%)</span>
        <span style={{ color: "#6366F1" }}>🟣 Faible (&lt;60%)</span>
      </Box>
    </Box>
  );
}

