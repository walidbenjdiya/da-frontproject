// src/pages/PrevisionPage.jsx
import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import KpiCard from "../../components/KpiCard";
import KpiCarousel from "../../components/KpiCarousel";
import { TrendingUp, DollarSign, Target } from "lucide-react";
import { useAfqTheme } from "../../context/ThemeContext";
import PrevisionChart from "../../components/charts/PrevisionConsommationChart";
import ScenarioSimulation from "../../components/ScenarioSimulation";
import { getPageMeta } from "../../utils/pageMeta";

export default function PrevisionPage() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const previsionData = [
  { month: "Fév", _real: 2400000, _prev: 2400000, _budget: 2550000 },
  { month: "Mar", _real: 2600000, _prev: 2600000, _budget: 2600000 },
  { month: "Avr", _real: 2580000, _prev: 2580000, _budget: 2550000 },
  { month: "Mai", _real: 2720000, _prev: 2720000, _budget: 2760000 },
  { month: "Juin", _real: 2800000, _prev: 2800000, _budget: 2800000 },
  { month: "Juil", _real: 2940000, _prev: 2940000, _budget: 2930000 },
];
  const { title: resolvedTitle, subtitle: resolvedSubtitle, breadcrumb } =
    getPageMeta(location.pathname);

  // KPI DATA
  const kpis = [
    {
      title: "PRÉVISION NOVEMBRE",
      value: "2.65M DH",
      subtext: "+4.2% vs Septembre",
      icon: TrendingUp,
      color: "#ea580c",
      chartType: "area",
      chartData: [
        { value: 45 }, { value: 52 }, { value: 48 },
        { value: 60 }, { value: 58 }, { value: 66 }
      ],
    },
    {
      title: "BUDGET PRÉVU",
      value: "2.60M DH",
      subtext: "Dépassement: +55K DH",
      icon: DollarSign,
      color: "#0b7abf",
      chartType: "line",
      chartData: [
        { value: 55 }, { value: 48 }, { value: 52 },
        { value: 50 }, { value: 54 }, { value: 57 }
      ],
    },
    {
      title: "CONFIANCE",
      value: "94%",
      subtext: "Modèle ARIMA",
      icon: Target,
      color: "#f4c430",
      chartType: "circle",
      progress: 94,
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        mt: 5,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
        <Box sx={{ mb: 3, display: { xs: "block", md: "none" } }}>
          <Box
            sx={{

              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              width: "100%",
              gap: { xs: 1, sm: 0 }, // small spacing on mobile
            }}
          >
            <Box
              sx={{
                mt: isMobile ? 10 : 0,
                px: 3,
                py: 2,
              }}
            >
              <Box
                sx={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: isDark ? "#F3F4F6" : "#0B2545",
                  mb: 0.5,
                  textTransform: "capitalize",
                }}
              >
                {resolvedTitle}
              </Box>

              {resolvedSubtitle && (
                <Box
                  sx={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: isDark
                      ? "rgba(255,255,255,0.6)"
                      : "rgba(11,37,69,0.6)",
                  }}
                >
                  {resolvedSubtitle}
                </Box>
              )}
            </Box>

          
          </Box>



        </Box>
      {/* MOBILE → SHOW CAROUSEL */}
      {isMobile && (
        <Box sx={{ width: "100%", mt: 2 }}>
          <KpiCarousel kpis={kpis} />
        </Box>
      )}

      {/* DESKTOP → SHOW GRID */}
      {!isMobile && (
        <Box
          sx={{
            mt:10,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 4,
          }}
        >
          {kpis.map((k, i) => (
            <KpiCard key={i} {...k} delay={i * 0.15} />
          ))}
        </Box>
      )}
       <Box sx={{ p: 3 }}>
      <PrevisionChart  />
      <ScenarioSimulation/>
    </Box>
    </Box>
  );
}
