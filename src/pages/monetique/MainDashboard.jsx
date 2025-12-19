// MainDashboard.jsx

import { Box, Switch, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import Map from "../../components/Map";
import CountUp from "react-countup";

import KpiCard from "../../components/KpiCard";
import { DollarSign, Users, AlertTriangle, CreditCard } from "lucide-react";
import logo from "../../assets/logo/header-left-bg-interne-page.png"; // adjust path

import { useAfqTheme } from "../../context/ThemeContext";
import ClientConsumptionChart from "../../components/charts/ClientConsumptionChart";
import ClientList from "../../components/ClientList";
import { Building } from "lucide-react";
import { useTheme, useMediaQuery } from "@mui/material";
import KpiCarousel from "../../components/KpiCarousel";
import useSWR from "swr";
import { styled } from "@mui/material/styles";
import { getPageMeta } from "../../utils/pageMeta";
import { request } from "../../utils/apiHelperReporting";





const AfqSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 22,
  padding: 0,

  "& .MuiSwitch-switchBase": {
    padding: 1,
    margin: 1,
    transitionDuration: "250ms",

    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: "#fff",

      "& + .MuiSwitch-track": {
        backgroundColor:
          theme.palette.mode === "dark" ? "#6DBE45" : "#0B2545",
        opacity: 1,
      },
    },
  },

  "& .MuiSwitch-thumb": {
    width: 18,
    height: 18,
    backgroundColor: theme.palette.mode === "dark" ? "#E9F1FA" : "#fff",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 0 4px rgba(255,255,255,0.3)"
        : "0 0 4px rgba(0,0,0,0.25)",
  },

  "& .MuiSwitch-track": {
    borderRadius: 26,
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.15)"
        : "rgba(0,0,0,0.15)",
    opacity: 1,
    boxSizing: "border-box",
    transition: theme.transitions.create(["background-color"], {
      duration: 450,
    }),
  },
}));


export default function MainDashboard() {
  
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [payMode, setPayMode] = useState("post");
  const [kpisGlobal, setKpisGlobal] = useState(null);
  const [kpisClient, setKpisClient] = useState(null);


  // "prepay" | "postpay"
  const { title: resolvedTitle, subtitle: resolvedSubtitle, breadcrumb } =
    getPageMeta(location.pathname);
  // 1️⃣ GLOBAL KPIs
  // const { data: kpisGlobal, error: globalError, isLoading: globalLoading } = useSWR(
  //   "/api/post/kpi-global",
  //   fetcher,
  //   optionsSwr
  // );

  // 2️⃣ CLIENT KPI


  useEffect(() => {
    async function load() {
      const data = await loadKpisGlobal();
      setKpisGlobal(data);
    }
    async function loadKpisGlobal() {
      const result = await request("/api/post/kpi-global");
      const resultListClient = await request("/api/post/kpi-global");
      setKpisClient(resultListClient);
      setKpisGlobal(result);
      if (!result || result.error) {
        console.error("Failed to load KPI Global:", result?.error);
        return null;
      }

      return result;

    }
    load();
    loadKpisGlobal()

  }, []);

  async function loadKpisGlobal() {
    const result = await request("/api/post/kpi-global");
    setKpisGlobal(result);
    if (!result || result.error) {
      console.error("❌ Failed to load KPI Global:", result?.error);
      return null;
    }

    return result;

  }

  // SAFE extraction with fallback values
  const CHIFFRE_AFFAIRE = Number(kpisGlobal?.chiffreAffaire) || 0;
  
  const NB_CARTES_TOTAL = Number(kpisGlobal?.nbCartesTotal) || 0;
  const NB_CLIENTS_ACTIFS = Number(kpisGlobal?.nbClientsActifs) || 0;
  const NB_CLIENTS_NOUVEAUX = Number(kpisGlobal?.nbClientsNouveaux) || 0;
  const NB_CLIENTS_RISQUE = Number(kpisGlobal?.nbClientsRisque) || 0;

  const PCT_ANNEE_VS_ANNEE_PRC = Number(kpisGlobal?.pctAnneeActAnneePrc) || 0;
  const PCT_CARTES_ACTIVES = Number(kpisGlobal?.pctCartesActives) || 0;
  const PCT_CLIENTS_RISQUE = Number(kpisGlobal?.pctClientsRisque) || 0;




  const points = [
    { lat: 40.7128, lng: -74.0060, title: "New York", description: "City in USA" },
    { lat: 34.0522, lng: -118.2437, title: "Los Angeles", description: "City in USA" },
    { lat: 51.5074, lng: -0.1278, title: "London", description: "Capital of UK" },
    { lat: 48.8566, lng: 2.3522, title: "Paris", description: "Capital of France" },
    { lat: 35.6895, lng: 139.6917, title: "Tokyo", description: "Capital of Japan" },
    { lat: 37.7749, lng: -122.4194, title: "San Francisco", description: "City in USA" },
    { lat: -33.8688, lng: 151.2093, title: "Sydney", description: "City in Australia" },
    { lat: 52.5200, lng: 13.4050, title: "Berlin", description: "Capital of Germany" },
    { lat: 41.9028, lng: 12.4964, title: "Rome", description: "Capital of Italy" },
    { lat: 19.4326, lng: -99.1332, title: "Mexico City", description: "Capital of Mexico" }
  ];


  // KPI cards
  const kpis = [
    {
      title: "CARTES TOTALES",
      value: (
        <CountUp
          end={NB_CARTES_TOTAL}
          duration={1.2}
          separator=" "
        />
      ),
      subtext: ` cartes actives`,
      subtextcolor:
        PCT_CARTES_ACTIVES > 0
          ? "#16a34a" // green
          : PCT_CARTES_ACTIVES < 0
            ? "#dc2626" // red
            : undefined,
      icon: CreditCard,
      iconColor: "#FF7A00",
      iconBg: "rgba(255,122,0,0.15)",
      subtextvalue: `+${PCT_CARTES_ACTIVES.toFixed(1)}%`,

    },

    {
      title: "CLIENTS ACTIFS",
      value: (
        <CountUp
          end={NB_CLIENTS_ACTIFS}
          duration={1.2}
          separator=" "
        />
      ),
      subtext: `nouveaux`,
      subtextcolor:
        NB_CLIENTS_NOUVEAUX > 0
          ? "#16a34a" // green
          : NB_CLIENTS_NOUVEAUX < 0
            ? "#dc2626" // red
            : undefined,
      icon: Users,
      iconColor: "#1DA1F2",
      iconBg: "rgba(29,161,242,0.15)",
      subtextvalue: `+${NB_CLIENTS_NOUVEAUX.toLocaleString("fr-FR")} `,

    },

    {
      title: "CLIENTS À RISQUE",
      value: (
        <CountUp
          end={NB_CLIENTS_RISQUE}
          duration={1.2}
          separator=" "
        />
      ),

      subtext: `% du total`,
      subtextvalue: PCT_CLIENTS_RISQUE.toFixed(1),
      icon: AlertTriangle,
      iconColor: "#F4B400",
      iconBg: "rgba(244,180,0,0.15)",
    },

    {
      title: "CHIFFRE D'AFFAIRE",
      value: (
        <CountUp
          end={CHIFFRE_AFFAIRE}
          duration={1.3}
          separator=" "
          decimals={2}
          suffix="MAD"
        />
      ),
      subtext: ` vs année précédente`,
      subtextcolor:
        PCT_ANNEE_VS_ANNEE_PRC > 0
          ? "#16a34a" // green
          : PCT_ANNEE_VS_ANNEE_PRC < 0
            ? "#dc2626" // red
            : undefined,
      icon: DollarSign,
      iconColor: "#FF7A00",
      iconBg: "rgba(255,122,0,0.15)",
      subtextvalue: `${PCT_ANNEE_VS_ANNEE_PRC.toFixed(1)}%`,

    },
  ];


  return (

    <Box sx={{
      width: "100%",
      minHeight: "100vh",
      display: "block",
      position: "relative",
      overflowX: "hidden",

    }}>
      {/* 🔥 DASHBOARD CONTENT ABOVE BACKGROUND */}
      <Box
        sx={{
          mt: isMobile ? 5 : 6,
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          width: "100%",
          bgcolor: "background.default",
          color: "text.primary",
          px: { xs: 1.2, sm: 3 }, // FIX: no squeezing on mobile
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
                mt: isMobile ? 1 : 0,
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

            {/* RIGHT — SWITCH */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.3,
                mt: { xs: 1, sm: 0 }, // space under title on mobile
                p: 1,
                borderRadius: "999px",
                background: isDark
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.04)",

                alignSelf: { xs: "flex-end", sm: "auto" },
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "13px",
                  opacity: payMode === "pre" ? 1 : 0.4,
                  color: isDark ? "#E9F1FA" : "#0B2545",
                  transition: "0.25s",
                }}
              >
                Prépayé
              </Typography>

              <AfqSwitch
                checked={payMode === "post"}
                onChange={(e) =>
                  setPayMode(e.target.checked ? "post" : "pre")
                }
              />

              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "13px",
                  opacity: payMode === "post" ? 1 : 0.4,
                  color: isDark ? "#E9F1FA" : "#0B2545",
                  transition: "0.25s",
                }}
              >
                Postpayé
              </Typography>
            </Box>
          </Box>



        </Box>

        {/* ==========================
        KPI CARDS (GRID + CAROUSEL)
        =========================== */}
        <Box sx={{ width: "100%" }}>
          {isMobile ? (
            <KpiCarousel kpis={kpis} />
          ) : (
            <Box
              sx={{
                display: "flex",
                gap: 5.5,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {kpis && kpis.map((kpi, i) => (
                <Box
                  key={i}
                  sx={{
                    flex: "1 1 calc(23% - 32px)",
                    maxWidth: "360px",
                    minWidth: "280px",
                    display: "flex",
                  }}
                >
                  <KpiCard {...kpi} delay={i * 0.12} />
                </Box>
              ))}
            </Box>
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            mt: 1,
            mb: 2,
            gap: 2,
          }}
        >

        </Box>


        {/* ==========================
        CHART + MAP — RESPONSIVE
    =========================== */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" }, // FIX: vertical on mobile
            justifyContent: "space-between",
            gap: 3,
            mt: 4,
            width: "100%",
          }}
        >
          {/* LEFT — CHART */}
          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              padding: 3,
              backgroundColor: isDark
                ? "rgba(12, 28, 46, 0.55)"
                : "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(0px)",
              border: isDark
                ? "1px solid rgba(255,255,255,0.05)"
                : "1px solid rgba(0,0,0,0.06)",
              color: isDark ? "#E6F1FF" : "text.primary",
              minHeight: { xs: 360, md: 430 },
            }}
          >


            <ClientConsumptionChart />
          </Box>

          {/* RIGHT — MAP */}
          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              overflow: "hidden",
              backgroundColor: isDark
                ? "rgba(12,28,46,0.55)"
                : "rgba(255,255,255,0.9)",
              backdropFilter: "blur(6px)",
              minHeight: { xs: 360, md: 430 },
              height: { xs: "360px", md: "430px" },
              position: "relative",
            }}
          >
            {/* LOADING STATE */}
            {!points && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1,
                }}
              >
                <CircularProgress
                  size={32}
                  thickness={4}
                  sx={{ color: "text.secondary" }}
                />
              </Box>
            )}

            {/* MAP (only when ready) */}
            {Array.isArray(points) && (
              <Map points={points} />
            )}
          </Box>


        </Box>

        {/* CLIENT LIST */}
        <Box
          sx={{
            width: "100%",
            overflowX: { xs: "auto", md: "visible" },
            WebkitOverflowScrolling: "touch",
            px: { xs: 0.5, sm: 0 },
          }}
        >
          <ClientList />
        </Box>
      </Box>
    </Box>


  );
}
