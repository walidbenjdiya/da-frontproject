// src/pages/Feed.jsx
import { TrendingUp, Activity, AlertTriangle, BrainCircuit, Sliders, Globe, Shield, Clock } from "lucide-react";
import KpiCard from "../../components/KpiCard";
import { Box, Grid, IconButton, Typography } from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";
import KpiCarousel from "../../components/KpiCarousel";
import { useAfqTheme } from "../../context/ThemeContext";
import MonetiqueFeedFilter from "../../components/MonetiqueFeedFilter";
import { useEffect, useState } from "react";
import FeedCard from "../../components/FeedCard";
import AlertDetailsModal from "../../components/AlertDetailsModal";
import { feedRequest } from "../../utils/apiHelperFeed";
import CountUp from "react-countup";
import { getPageMeta } from "../../utils/pageMeta";
import { CircularProgress } from "@mui/material";
import FeedCardRec from "../../components/FeedCardRec";




export default function Feed() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    typeFlux: ["Tous"],
    departement: ["Tous"],
    severite: ["Tous"],
    categorie: ["Tous"],
  });

  const { mode } = useAfqTheme();
  const isDark = mode === "dark";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [selectedAlert, setSelectedAlert] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [feeds, setFeeds] = useState([]);
  const [dashboard, setDashboard] = useState(null);


  function normalizeAnomalie(feed) {
    const title = feed.titre?.toLowerCase() || "";

    return {
      /* ================= CORE IDENTITY ================= */
      id: feed.id,
      source: "anomalie",

      /* ================= COMMON FEED CONTRACT ================= */
      date: feed.detectedAt,            // unified timeline key
      typeFlux: "Alertes",

      departement: (() => {
        switch (feed.departement) {
          case "Direction":
            return "Monétique";
          case "Station":
            return "Station";
          case "On site":
          case "OnSite":
            return "On site";
          default:
            return feed.departement || "Monétique";
        }
      })(),

      severite: feed.severite || "Moyenne",

      categorie: (() => {
        if (title.includes("plafond") || title.includes("conformité"))
          return "Conformité & Réglementation";
        if (title.includes("performance"))
          return "Performance & Efficacité";
        if (title.includes("santé"))
          return "Santé opérationnelle";
        return "Anomalie";
      })(),

      /* ================= BUSINESS DATA (PRESERVED) ================= */
      titre: feed.titre,
      description: feed.description,

      detectedAt: feed.detectedAt,
      statut: feed.statut,
      score: feed.score,
      impactFinancier: feed.impactFinancier,
      sla: feed.sla,

      /* ================= CARD / CLIENT ================= */
      numeroCarte: feed.numeroCarte,
      clientId: feed.clientId,
      nomClient: feed.nomClient,

      /* ================= STATION / GEO ================= */
      station: feed.station,
      stationId: feed.stationId,
      nomStation: feed.nomStation,
      ville: feed.ville,
      latitude: feed.latitude,
      longitude: feed.longitude,

      /* ================= RECOMMENDATIONS LINK ================= */
      recommandations: Array.isArray(feed.recommandations)
        ? feed.recommandations
        : [],

      /* ================= RAW ================= */
      raw: feed
    };
  }



  function normalizeRecommendation(feed) {
    return {
      id: feed.id,
      titre: feed.titre,
      description: feed.description,

      date: feed.generatedAt, // 🔥 clé commune

      typeFlux: "Recommandations",
      departement: "Monétique",
      severite: "Moyenne",
      categorie: "Performance & Efficacité",

      source: "recommandation",
      raw: feed
    };
  }

  async function loadAnomalies() {
    const result = await feedRequest("/api/feeds/anomalies");

    if (result && !result.error) {
      return result.map(normalizeAnomalie);
    }

    console.error("Anomalies error:", result?.error);
    return [];
  }

  async function loadRecommendations() {
    const result = await feedRequest(
      "/api/feeds/recommandations/sans-anomalie"
    );

    if (result && !result.error) {
      return result.map(normalizeRecommendation);
    }

    console.error("Recs error:", result?.error);
    return [];
  }


  async function loadAllFeeds() {


    const [anomalies, recommendations] = await Promise.all([
      loadAnomalies(),
      loadRecommendations()
    ]);

    const merged = [...anomalies, ...recommendations].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    console.log("anomalie", anomalies)
    console.log("recommandation", recommendations)


    setFeeds(merged);
    console.log("ALL FEEDS MERGED:", merged);

  }




  // Apply filters to alerts
  const filteredFeeds = feeds.filter((feed) => {
    const f1 =
      filters.typeFlux.includes("Tous") ||
      filters.typeFlux.includes(feed.typeFlux);

    const f2 =
      filters.departement.includes("Tous") ||
      filters.departement.includes(feed.departement);

    const f3 =
      filters.severite.includes("Tous") ||
      filters.severite.includes(feed.severite);

    const f4 =
      filters.categorie.includes("Tous") ||
      filters.categorie.includes(feed.categorie);

    return f1 && f2 && f3 && f4;
  });


  const { title: resolvedTitle, subtitle: resolvedSubtitle, breadcrumb } =
    getPageMeta(location.pathname);


  async function fetchDashboard() {
    const result = await feedRequest("/api/dashboard/kpis");

    if (!result.error) {
      setDashboard(result);
    } else {
      console.error("Dashboard fetch error:", result.error);
    }


  }

  useEffect(() => {
    loadAllFeeds();
    fetchDashboard();

  }, []);
  // --- SAFE KPIS EXTRACTION ---
  const safeCritical = Number(dashboard?.criticalAlerts) || 0;

  const safeImpact = dashboard?.totalImpact ?? 0;
  const safeRecommendations = Number(dashboard?.recommendations) || 0;

  const safeBlocked = Number(dashboard?.blockedCards) || 0;


  // --- FEED KPIS ---
  const feedKpis = [
    {
      title: "Alertes critiques",
      value: (
        <CountUp
          end={safeCritical}
          duration={1}
          separator=" "
        />
      ),
      raw: safeCritical,
      trend: "+12% vs last week",
      chartType: "line",
      color: "#dc2626",
      icon: AlertTriangle,
    },
    {
      title: "Impact financier",
      value: (
        <CountUp
          end={safeImpact}
          duration={1.2}
          separator=" "
          suffix=" MAD"
        />
      ),
      raw: safeImpact,
      trend: "-5% vs last week",
      chartType: "line",
      color: "#ea580c",
      icon: Activity,
    },
    {
      title: "Recommandations IA",
      value: (
        <CountUp
          end={safeRecommendations}
          duration={1}
          separator=" "
        />
      ),
      raw: safeRecommendations,
      trend: "-8% vs last week",
      chartType: "line",
      color: "#7c3aed",
      icon: BrainCircuit,
    },
    {
      title: "Nombre de carte bloqué",
      value: (
        <CountUp
          end={safeBlocked}
          duration={1}
          separator=" "
        />
      ),
      raw: safeBlocked,
      trend: "-2% vs last week",
      chartType: "line",
      color: "#22c55e",
      icon: TrendingUp,
      progress: 68,
    },
  ]

  const alertList = Array.isArray(feeds)
    ? feeds
    : [];
  console.log("ACTIVE FILTERS:", filters);

  console.log(
    "ANOMALIES AFTER FILTER:",
    filteredFeeds.filter(f => f.typeFlux === "Alertes").length
  );

  console.log(
    "RECS AFTER FILTER:",
    filteredFeeds.filter(f => f.typeFlux === "Recommandations").length
  );

  return (
    <Box sx={{ width: "100%", mt: 20 }}>
      <Box sx={{ mb: 3, display: { xs: "block", md: "none" } }}>
        <Box
          sx={{

            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            width: "100%",
            gap: { xs: 1, sm: 0 },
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
        </Box>
      </Box>


      {isMobile ? (
        <KpiCarousel kpis={feedKpis} />
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4,
            px: 3,
          }}
        >
          {feedKpis.map((kpi, i) => (
            <Box
              key={i}
              sx={{
                flex: "1 1 calc(25% - 32px)",
                maxWidth: "330px",
                minWidth: "260px",
                display: "flex",
              }}
            >
              <KpiCard {...kpi} delay={i * 0.12} />
            </Box>
          ))}
        </Box>
      )}


      <Box
        sx={{
          width: "100%",
          display: "flex",

          mt: 5, // PERFECT spacing like Afriquia design
          mb: 1, justifyContent: "flex-end",
        }}
      >
        <IconButton
          onClick={() => setFilterOpen(true)}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "12px",
            backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#f5f5f7",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "#e0e0e0"}`,
            backdropFilter: "blur(8px)",
            "&:hover": { opacity: 0.8 },

          }}
        >
          <Sliders size={20} color={isDark ? "#fff" : "#0B2545"} />
        </IconButton>
      </Box>

      <MonetiqueFeedFilter
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
      />



      <Box
        sx={{

          mb: 4,

          pt: 2,
          height: "400px",
          overflowY: "auto",
          px: 2,
          pb: 3,
          background: isDark
            ? "rgba(255,255,255,0.02)"
            : "rgba(255,255,255,0.5)",
          backdropFilter: "blur(8px)",
          borderRadius: 3,
          border: isDark
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid rgba(0,0,0,0.08)",
          boxShadow: isDark
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "0 4px 20px rgba(0,0,0,0.08)",

          // Smooth scrollbar styling
          "&::-webkit-scrollbar": {
            width: "8px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(0,0,0,0.2)",
            borderRadius: "8px",
          },
        }}
      >

        {/* FEEDS TIMELINE */}
        {filteredFeeds && filteredFeeds.length > 0 ? (
          filteredFeeds.map((feed) => {
            switch (feed.source) {
              case "anomalie":
                return <FeedCard key={feed.id} data={feed} onOpen={(feed) => {
                  setSelectedAlert(feed);
                  setDetailsOpen(true);
                }} />;

              case "recommandation":
                return <FeedCardRec key={feed.id} feed={feed} />;

              default:
                return null;
            }
          })
        ) : (
          <Box
            sx={{
              minHeight: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <CircularProgress size={32} />
          </Box>
        )}


      </Box>
      <AlertDetailsModal
        open={detailsOpen}
        data={selectedAlert}
        onClose={() => {
          setDetailsOpen(false);
          setSelectedAlert(null);

        }}
      />

    </Box>
  );



}
