// import React from "react";
import { Box, useTheme } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useAfqTheme } from "../../context/ThemeContext";

// ---- Animations ----
const float = keyframes`
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

export default function KpiOrbit({ logo, motif, kpis }) {
  const theme = useTheme();
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  // Orbit positions (increased spacing)
  const relPos = {
    top:         { x:   0,  y: -330 },
    topRight:    { x: 310,  y: -170 },
    bottomRight: { x: 285,  y:  220 },
    bottom:      { x:   0,  y:  340 },
    bottomLeft:  { x: -300, y:  200 },
    topLeft:     { x: -310, y: -170 },
  };

  // SVG geometry
  const centerSvg = 350;
  const innerRadius = 180;
  const outerRadius = 310;
  const curveOffset = 40;

  // ---- Connector paths ----
  const connectorPaths = kpis
    .map((kpi) => {
      const pos = relPos[kpi.position];
      if (!pos) return null;

      const dx = pos.x;
      const dy = pos.y;
      const len = Math.sqrt(dx * dx + dy * dy) || 1;

      const sxRel = (dx / len) * innerRadius;
      const syRel = (dy / len) * innerRadius;
      const exRel = (dx / len) * outerRadius;
      const eyRel = (dy / len) * outerRadius;

      const mxRel = (sxRel + exRel) / 2;
      const myRel = (syRel + eyRel) / 2;

      const oxRel = (-dy / len) * curveOffset;
      const oyRel = (dx / len) * curveOffset;

      const cxRel = mxRel + oxRel;
      const cyRel = myRel + oyRel;

      const sx = centerSvg + sxRel;
      const sy = centerSvg + syRel;
      const ex = centerSvg + exRel;
      const ey = centerSvg + eyRel;
      const cx = centerSvg + cxRel;
      const cy = centerSvg + cyRel;

      return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
    })
    .filter(Boolean);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pt: "300px",
        position: "relative",
      }}
    >
      <Box sx={{ position: "relative", width: 0, height: 0 }}>
        
        {/* Connectors */}
        <Box
          component="svg"
          viewBox="0 0 700 700"
          sx={{
            position: "absolute",
            left: -350,
            top: -350,
            width: 700,
            height: 700,
            pointerEvents: "none",
          }}
        >
          {/* {connectorPaths.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={
                isDark
                  ? "rgba(255,255,255,0.25)"
                  : "rgba(0,0,0,0.25)"
              }
              strokeWidth={1}
              strokeLinecap="round"
            />
          ))} */}
        </Box>

        {/* Rotating motif */}
        <Box
          component="img"
          src={motif}
          alt=""
          sx={{
            width: 520,
            height: 520,
            position: "absolute",
            left: -260,
            top: -260,
            opacity: isDark ? 0.08 : 0.14,
            filter: isDark
              ? "brightness(0.5) invert(1)"
              : "brightness(0.95)",
            animation: `${rotate} 20s linear infinite`,
          }}
        />

        {/* Center logo */}
        <Box
          component="img"
          src={logo}
          alt="logo"
          sx={{
            position: "absolute",
            width: 160,
            left: -80,
            top: -50,
            zIndex: 5,
          }}
        />

        {/* KPI Cards */}
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          const pos = relPos[kpi.position];
          if (!pos) return null;

          const circumference = 2 * Math.PI * 90;
          const offset = circumference - (kpi.progress / 100) * circumference;

          return (
            <Box
              key={kpi.id}
              sx={{
                position: "absolute",
                left: pos.x - 100,
                top: pos.y - 100,
                width: 200,
                height: 200,
                animation: `${float} 4s ease-in-out infinite`,
                animationDelay: `${idx * 0.4}s`,
              }}
            >
              {/* Card */}
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: isDark
                    ? "rgba(255,255,255,0.06)"
                    : "#FFFFFF",
                  border: `1px solid ${
                    isDark
                      ? "rgba(255,255,255,0.12)"
                      : "rgba(0,0,0,0.05)"
                  }`,
                  boxShadow: isDark
                    ? "0 6px 18px rgba(0,0,0,0.55)"
                    : "0 6px 18px rgba(0,0,0,0.12)",
                  transition: "all 0.3s ease",
                  position: "relative",
                }}
              >
                {/* Progress ring */}
                <Box
                  component="svg"
                  viewBox="0 0 200 200"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    transform: "rotate(-90deg)",
                  }}
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke={isDark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.06)"
                    }
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke={kpi.color}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="none"
                  />
                </Box>

                {/* Content */}
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "80%",
                    textAlign: "center",
                  }}
                >
                  {/* Icon */}
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      background: `${kpi.color}22`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 1,
                    }}
                  >
                    <Icon size={20} color={kpi.color} />
                  </Box>

                  {/* Title */}
                  <Box
                    sx={{
                      fontSize: 10,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      color: isDark
                        ? "rgba(229,237,245,0.7)"
                        : "#64748b",
                      mb: 0.5,
                    }}
                  >
                    {kpi.title}-{kpi.subtitle}
                  </Box>

                  {/* Value */}
                  <Box
                    sx={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: isDark ? "#E5EDF5" : "#0B2545",
                      mb: kpi.trend || kpi.badge ? 1 : 0,
                    }}
                  >
                    {kpi.value}
                  </Box>

                  {/* Trend */}
                  {kpi.trend && (
                    <Box
                      sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: kpi.isPositive
                          ? "#10b981"
                          : "#ef4444",
                      }}
                    >
                      {kpi.trend}
                    </Box>
                  )}

                  {/* Badge */}
                  {kpi.badge && (
                    <Box
                      sx={{
                        mt: 1,
                        px: 1,
                        py: "2px",
                        fontSize: 11,
                        fontWeight: 600,
                        borderRadius: "6px",
                        display: "inline-block",
                        background: `${kpi.badgeColor}22`,
                        color: kpi.badgeColor,
                      }}
                    >
                      {kpi.badge}
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
