import { useEffect, useState, useMemo } from "react";
import {
    Box,
    Grid,
    Typography,
    Paper,
    Button,
    Chip,
    CircularProgress,
} from "@mui/material";
import {
    AlertTriangle,
    CheckCircle,
    Zap,
    BrainCircuit,
    Activity,
    TrendingUp,
} from "lucide-react";
import { useAfqTheme } from "../../context/ThemeContext";
import { feedRequest } from "../../utils/apiHelperFeed";
import KpiCard from "../../components/KpiCard";
import CountUp from "react-countup";
import KpiCarousel from "../../components/KpiCarousel";
import { useTheme, useMediaQuery } from "@mui/material";
import AiModelPerformanceCard from "../../components/AiModelPerformanceCard";


/* =========================
   NORMALIZATION
   ========================= */
function normalizeRecommendation(r) {
    return {
        id: r.id,
        titre: r.titre,
        description: r.description,
        generatedAt: r.generatedAt,
        departement: r.departement,
        severite: r.severite, // Medium / High / Critical (backend)
        statut: r.statut, // Pending / Applied
        numeroCarte: r.numeroCarte,
        clientId: r.clientId,
        raw: r,
    };
}

/* =========================
   SEVERITY MAP
   ========================= */
const SEVERITY_META = {
    Critical: { label: "Critique", color: "#dc2626" },
    High: { label: "Haute", color: "#f97316" },
    Medium: { label: "Moyenne", color: "#facc15" },
    Low: { label: "Faible", color: "#22c55e" },
};


/* =========================
   MAIN PAGE
   ========================= */
export default function RecommendationsPage() {
    const { mode } = useAfqTheme();
    const isDark = mode === "dark";
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const [loading, setLoading] = useState(true);
    const [recs, setRecs] = useState([]);

    /* ================= FETCH ================= */
    useEffect(() => {
        async function load() {
            const result = await feedRequest(
                "/api/feeds/recommandations/sans-anomalie"
            );

            if (!result?.error && Array.isArray(result)) {
                setRecs(result.map(normalizeRecommendation));
            }

            setLoading(false);
        }

        load();
    }, []);

    const total = recs.length;

    const critical = recs.filter(
        r => r.severite === "Critical"
    ).length;

    const high = recs.filter(
        r => r.severite === "High"
    ).length;

    const pending = recs.filter(
        r => r.statut === "Pending"
    ).length;


    const RecKpis = [
        {
            title: "Recommandations actives",
            value: <CountUp end={total} duration={1} separator=" " />,
            icon: BrainCircuit,
            color: "#0b7abf",
            trend: "Temps réel",
            subtextvalue: total,
            subtext: "au total",
        },
        {
            title: "Priorité critique",
            value: <CountUp end={critical} duration={1} separator=" " />,
            icon: AlertTriangle,
            color: "#dc2626",
            trend: "+ risque élevé",
            subtextvalue: critical,
            subtext: "à traiter",
            subtextcolor: "#dc2626",
        },
        {
            title: "Priorité haute",
            value: <CountUp end={high} duration={1} separator=" " />,
            icon: Activity,
            color: "#ea580c",
            trend: "à surveiller",
            subtextvalue: high,
            subtext: "recommandations",
            subtextcolor: "#ea580c",
        },
        {
            title: "Applicables direct",
            value: <CountUp end={pending} duration={1} separator=" " />,
            icon: TrendingUp,
            color: "#10b981",
            trend: "+ action",
            subtextvalue: pending,
            subtext: "en attente",
            subtextcolor: "#10b981",
        },
    ];

    /* ================= KPIs ================= */
    const kpis = useMemo(() => {
        const total = recs.length;
        const critical = recs.filter(
            (r) => r.severite === "Critical"
        ).length;
        const high = recs.filter(
            (r) => r.severite === "High"
        ).length;
        const applicable = recs.filter(
            (r) => r.statut === "Pending"
        ).length;

        return { total, critical, high, applicable };
    }, [recs]);

    /* ================= RENDER ================= */
    if (loading) {
        return (
            <Box
                sx={{
                    height: 300,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ width: "100%", mt: 20 }}>
        

            {isMobile ? (
                <KpiCarousel kpis={RecKpis} />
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
                    {RecKpis.map((kpi, i) => (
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

            {/* ================= LIST ================= */}

            <Box
                sx={{
                    mt: 5,
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",        
                        md: "2fr 1fr",   
                    },
                    gap: 3,
                    alignItems: "start",
                }}
            >
                <Paper
                    sx={{
                        p: 2,
                        borderRadius: 3,
                        maxHeight: 520,
                        overflowY: "auto",
                        backgroundColor: isDark
                            ? "rgba(12, 28, 46, 0.55)"
                            : "rgba(255,255,255,0.85)",
                        border: isDark
                            ? "1px solid rgba(255,255,255,0.05)"
                            : "1px solid rgba(0,0,0,0.06)",
                        backdropFilter: "blur(6px)",
                    }}
                >
                    {recs.map((r) => {
                        const sev =
                            SEVERITY_META[r.severite] || SEVERITY_META.Medium;

                        return (
                            <Paper
                                key={r.id}
                                elevation={0}
                                sx={{
                                    p: 2,
                                    mb: 2,
                                    borderRadius: 2,
                                    borderLeft: `4px solid ${sev.color}`,
                                    backgroundColor: isDark
                                        ? "rgba(15, 32, 52, 0.65)"
                                        : "rgba(255,255,255,0.9)",
                                    border: isDark
                                        ? "1px solid rgba(255,255,255,0.04)"
                                        : "1px solid rgba(0,0,0,0.05)",
                                    transition: "0.2s ease",
                                    "&:hover": {
                                        backgroundColor: isDark
                                            ? "rgba(18, 38, 60, 0.75)"
                                            : "rgba(248,250,252,1)",
                                    },
                                }}
                            >
                                <Box display="flex" justifyContent="space-between" gap={2}>
                                    <Box>
                                        <Chip
                                            label={sev.label.toUpperCase()}
                                            size="small"
                                            sx={{
                                                mb: 1,
                                                bgcolor: `${sev.color}22`,
                                                color: sev.color,
                                                fontWeight: 700,
                                            }}
                                        />

                                        <Typography fontWeight={700}>
                                            {r.titre}
                                        </Typography>

                                        <Typography
                                            fontSize={13}
                                            opacity={isDark ? 0.8 : 0.75}
                                            mt={0.5}
                                        >
                                            {r.description}
                                        </Typography>

                                        <Typography
                                            fontSize={12}
                                            mt={1}
                                            color="text.secondary"
                                        >
                                            Carte : •••• {r.numeroCarte?.slice(-4)}
                                        </Typography>
                                    </Box>

                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            sx={{
                                                borderColor: isDark
                                                    ? "rgba(255,255,255,0.2)"
                                                    : undefined,
                                            }}
                                        >
                                            Rejeter
                                        </Button>
                                        <Button size="small" variant="contained">
                                            Appliquer
                                        </Button>
                                    </Box>
                                </Box>

                            </Paper>
                        );
                    })}
                </Paper>

                <AiModelPerformanceCard />

            </Box>
        </Box>
    );
}
