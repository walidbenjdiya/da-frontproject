// // src/pages/anomalies/AnomalieKpiHeader.jsx

// import React,{useState} from "react";
// import { Box, Typography } from "@mui/material";
// import KpiCard from "../../components/KpiCard";

// import { ShieldAlert, AlertTriangle, Activity, LockKeyhole } from "lucide-react";
// import { useAfqTheme } from "../../context/ThemeContext";
// import { useMediaQuery, useTheme } from "@mui/material";
// import { getPageMeta } from "../../utils/pageMeta";
// import KpiCarousel from "../../components/KpiCarousel";
// import FilterTabs from "../../components/FilterTabs";
// import AnomalieCard from "../../components/AnomalieCard";

// export default function Anomalie() {

//     // anomaliesData.js
//     const severity = {
//   CRITIQUE: { label: "Critique", color: "#dc2626" },
//   ÉLEVÉE: { label: "Élevée", color: "#f97316" },
//   MOYENNE: { label: "Moyenne", color: "#3b82f6" },
//   FAIBLE: { label: "Faible", color: "#10b981" },
// };

//     const anomalies = [
//   {
//     id: 1,
//     title: "Tentative de transaction après blocage",
//     description: "Tentative après blocage de la carte - Montant: 36067 EUR - Merchant: Station Afriquia - Canal: Mobile",
//     date: "8 déc.",
//     time: "13:31",
//     severity: "critique",
//     likes: 6,
//     comments: 0,
//     views: 44,
//     status: "Nouveau",
//     riskColor: "#dc2626" // red
//   },
//   {
//     id: 2,
//     title: "Tentative de transaction après blocage",
//     description: "Tentative après blocage de la carte - Montant: 51976 MAD - Merchant: Marjane Hypermarché - Canal: POS",
//     date: "8 déc.",
//     time: "12:31",
//     severity: "critique",
//     likes: 1,
//     comments: 0,
//     views: 49,
//     status: "Résolu",
//     riskColor: "#16a34a" // green
//   },
//   {
//     id: 3,
//     title: "Tentative de transaction après blocage",
//     description: "Tentative après blocage de la carte - Montant: 36067 EUR - Merchant: Station Afriquia - Canal: Mobile",
//     date: "8 déc.",
//     time: "13:31",
//     severity: "critique",
//     likes: 6,
//     comments: 0,
//     views: 44,
//     status: "Nouveau",
//     riskColor: "#dc2626" // red
//   },
//     {
//     id: 4,
//     title: "Tentative de transaction après blocage",
//     description: "Tentative après blocage de la carte - Montant: 51976 MAD - Merchant: Marjane Hypermarché - Canal: POS",
//     date: "8 déc.",
//     time: "12:31",
//     severity: "critique",
//     likes: 1,
//     comments: 0,
//     views: 49,
//     status: "Résolu",
//     riskColor: "#16a34a" // green
//   },
//   {
//     id: 5,
//     title: "Montant inhabituel",
//     description: "5 fois supérieur à la moyenne - Montant: 76184 MAD - Merchant: Virement International - Canal: Mobile",
//     date: "8 déc.",
//     time: "11:40",
//     severity: "élevée",
//     likes: 0,
//     comments: 0,
//     views: 30,
//     status: "Nouveau",
//     riskColor: "#f97316" // orange
//   },
//   {
//     id: 6,
//     title: "Montant inhabituel",
//     description: "5 fois supérieur à la moyenne - Montant: 76184 MAD - Merchant: Virement International - Canal: Mobile",
//     date: "8 déc.",
//     time: "11:40",
//     severity: "élevée",
//     likes: 0,
//     comments: 0,
//     views: 30,
//     status: "Nouveau",
//     riskColor: "#f97316" // orange
//   }
// ];


//     // ---- STATIC VALUES (replace with API later) ----
//  const kpi = [
//   {
//     title: "Tentatives d'Anomalie (24h)",
//     value: "25",
//     subtext: "+6% vs last week",
//     icon: ShieldAlert,
//     color: "#ea580c", // orange
//     chartType: "line",
//     chartData: [
//       { value: 12 }, { value: 18 }, { value: 22 },
//       { value: 25 }, { value: 20 }, { value: 25 }
//     ],
//   },
//   {
//     title: "Critiques",
//     value: "12",
//     subtext: "-2% vs last week",
//     icon: AlertTriangle,
//     color: "#dc2626", // red
//     chartType: "area",
//     chartData: [
//       { value: 10 }, { value: 11 }, { value: 12 },
//       { value: 13 }, { value: 12 }, { value: 12 }
//     ],
//   },
//   {
//     title: "Non résolues",
//     value: "16",
//     subtext: "+4% vs last week",
//     icon: Activity,
//     color: "#0ea5e9", // neon blue
//     chartType: "line",
//     chartData: [
//       { value: 14 }, { value: 15 }, { value: 16 },
//       { value: 17 }, { value: 15 }, { value: 16 }
//     ],
//   },
//   {
//     title: "Cartes bloquées",
//     value: "20",
//     subtext: "-1% vs last week",
//     icon: LockKeyhole,
//     color: "#16a34a", // green
//     chartType: "circle",
//     progress: 20, // OR a confidence/ratio metric
//   },
// ];


//     const { mode } = useAfqTheme();
//     const isDark = mode === "dark";
//     const theme = useTheme();
//     const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
//     const { title: resolvedTitle, subtitle: resolvedSubtitle, breadcrumb } =
//         getPageMeta(location.pathname);
//      const [filter, setFilter] = useState("all");

//   const filtered = anomalies.filter((a) => {
//     if (filter === "critique") return a.severity === "critique";
//     if (filter === "unresolved") return a.status !== "Résolu";
//     return true;});

//     return (
//         <Box
//             sx={{
//                  mt: isMobile ? 5 : 20,
//                 width: "100%",
                
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: 4,
//             }}
//         >
//             <Box sx={{  display: { xs: "block", md: "none" } }}>
//                 <Box
//                     sx={{
//                         display: "flex",
//                         flexDirection: { xs: "column", sm: "row" },
//                         justifyContent: "space-between",
//                         alignItems: { xs: "flex-start", sm: "center" },
//                         width: "100%",
//                         gap: { xs: 1, sm: 0 }, // small spacing on mobile
//                     }}
//                 >
//                     <Box
//                         sx={{
//                             mt: isMobile ? 10 : 0,
//                             px: 3,
//                             py: 2,
//                         }}
//                     >
//                         <Box
//                             sx={{
//                                 fontSize: 28,
//                                 fontWeight: 700,
//                                 color: isDark ? "#F3F4F6" : "#0B2545",
//                                 mb: 0.5,
//                                 textTransform: "capitalize",
//                             }}
//                         >
//                             {resolvedTitle}
//                         </Box>
//                         {resolvedSubtitle && (
//                             <Box
//                                 sx={{
//                                     fontSize: 15,
//                                     fontWeight: 500,
//                                     color: isDark
//                                         ? "rgba(255,255,255,0.6)"
//                                         : "rgba(11,37,69,0.6)",
//                                 }}
//                             >
//                                 {resolvedSubtitle}
//                             </Box>
//                         )}
//                     </Box>
//                 </Box>
//             </Box>
//            <Box sx={{ width: "100%" }}>
//                     {isMobile ? (
//                       <KpiCarousel kpis={kpi} />
//                     ) : (
//                       <Box
//                         sx={{
//                           display: "flex",
//                           gap: 5.5,
//                           flexWrap: "wrap",
//                           justifyContent: "center",
//                         }}
//                       >
//                         {kpi && kpi.map((kpi, i) => (
//                           <Box
//                             key={i}
//                             sx={{
//                               flex: "1 1 calc(23% - 32px)",
//                               maxWidth: "360px",
//                               minWidth: "280px",
//                               display: "flex",
//                             }}
//                           >
//                             <KpiCard {...kpi} delay={i * 0.12} />
//                           </Box>
//                         ))}
//                       </Box>
//                     )}
//                   </Box>
//                   <Box sx={{ width: "100%", maxWidth: 650 }}>
//       <Typography sx={{ mb: 1, fontWeight: 700 }}>
//         Alertes d’anomalie monétique
//       </Typography>

//       <FilterTabs active={filter} onChange={setFilter} />

//      {/* SCROLLABLE LIST */}
//       <Box
//         sx={{
//           mt: 1.5,
//           maxHeight: "70vh",        // you can adjust
//           overflowY: "auto",
//           pr: 1,
//           "&::-webkit-scrollbar": {
//             width: "6px",
//           },
//           "&::-webkit-scrollbar-thumb": {
//             backgroundColor: "rgba(0,0,0,0.25)",
//             borderRadius: "12px",
//           },
//           "&::-webkit-scrollbar-track": {
//             background: "transparent",
//           },
//         }}
//       >
//         {filtered.map((item) => (
//           <AnomalieCard key={item.id} item={item} />
//         ))}
//       </Box>
//     </Box>
//         </Box>
//     );
// }


import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";

import { ShieldAlert, AlertTriangle, Activity, LockKeyhole } from "lucide-react";

import KpiCard from "../../components/KpiCard";
import KpiCarousel from "../../components/KpiCarousel";
import FilterTabs from "../../components/FilterTabs";
import AnomalieCard from "../../components/AnomalieCard";

import { useAfqTheme } from "../../context/ThemeContext";
import { getPageMeta } from "../../utils/pageMeta";
import { feedRequest } from "../../utils/apiHelperFeed";

/* =====================
   SEVERITY COLOR MAP
===================== */
const SEVERITY_COLOR_MAP = {
  Critique: "#dc2626",
  Élevée: "#f97316",
  Moyenne: "#3b82f6",
  Faible: "#10b981",
};

/* =====================
   NORMALIZATION
===================== */
function normalizeAnomaly(a) {
  const detected = new Date(a.detectedAt);

  return {
    id: a.id,
    title: a.titre,
    description: a.description,
    date: detected.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
    }),
    time: detected.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    severity: a.severite?.toLowerCase(), // critique | élevée | moyenne | faible
    likes: 0,
    comments: 0,
    views: 0,
    status: a.statut === "NEW" ? "Nouveau" : "Résolu",
    riskColor:
      SEVERITY_COLOR_MAP[a.severite] ??
      SEVERITY_COLOR_MAP.MOYENNE,
  };
}

/* =====================
   MAIN COMPONENT
===================== */
export default function Anomalie() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { title: resolvedTitle, subtitle: resolvedSubtitle } =
    getPageMeta(location.pathname);

  const [anomalies, setAnomalies] = useState([]);
  const [filter, setFilter] = useState("all");

  /* ---------- FETCH ANOMALIES ---------- */
  useEffect(() => {
    async function load() {
      const result = await feedRequest("/api/feeds/anomalies");

      if (Array.isArray(result)) {
        setAnomalies(result.map(normalizeAnomaly));
      } else {
        setAnomalies([]);
      }
    }

    load();
  }, []);

  /* ---------- FILTER ---------- */
  const filtered = anomalies.filter((a) => {
    if (filter === "critique") return a.severity === "critique";
    if (filter === "unresolved") return a.status !== "Résolu";
    return true;
  });

  /* ---------- KPIs (DERIVED FROM SAME ARRAY) ---------- */
  const kpi = [
    {
      title: "Tentatives d'Anomalie (24h)",
      value: anomalies.length.toString(),
      subtext: "Temps réel",
      icon: ShieldAlert,
      color: "#ea580c",
    },
    {
      title: "Critiques",
      value: anomalies.filter(
        (a) => a.severity === "critique"
      ).length.toString(),
      subtext: "Risque élevé",
      icon: AlertTriangle,
      color: "#dc2626",
    },
    {
      title: "Non résolues",
      value: anomalies.filter(
        (a) => a.status !== "Résolu"
      ).length.toString(),
      subtext: "À traiter",
      icon: Activity,
      color: "#0ea5e9",
    },
    {
      title: "Cartes bloquées",
      value: "0",
      subtext: "—",
      icon: LockKeyhole,
      color: "#16a34a",
    },
  ];

  return (
    <Box
      sx={{
        mt: isMobile ? 5 : 20,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* HEADER (mobile only) */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Box sx={{ px: 3, py: 2 }}>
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

      {/* KPI HEADER */}
      <Box sx={{ width: "100%" }}>
        {isMobile ? (
          <KpiCarousel kpis={kpi} />
        ) : (
          <Box
            sx={{
              display: "flex",
              gap: 5.5,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {kpi.map((k, i) => (
              <Box
                key={i}
                sx={{
                  flex: "1 1 calc(23% - 32px)",
                  maxWidth: "360px",
                  minWidth: "280px",
                  display: "flex",
                }}
              >
                <KpiCard {...k} delay={i * 0.12} />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* LIST */}
      <Box sx={{ width: "100%", maxWidth: 650 }}>
        <Typography sx={{ mb: 1, fontWeight: 700 }}>
          Alertes d’anomalie monétique
        </Typography>

        <FilterTabs active={filter} onChange={setFilter} />

        <Box
          sx={{
            mt: 1.5,
            maxHeight: "70vh",
            overflowY: "auto",
            pr: 1,
          }}
        >
          {filtered.map((item) => (
            <AnomalieCard key={item.id} item={item} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
