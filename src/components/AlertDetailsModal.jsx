import React from "react";
import ReactDOM from "react-dom";
import {
  Box,
  Typography,
  Chip,
  Button,
  TextField,
  IconButton,
  Paper,
} from "@mui/material";
import { X } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function AlertDetailsModal({ open, onClose, data }) {
  if (!open || !data) return null;

  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  /* =====================================================
     🔁 MINIMAL ADAPTER (FLAT API → OLD STRUCTURE)
     ===================================================== */

const adaptedData = {
  alert: {
    // ---- CORE TEXT
    title: data.titre || "Alerte",
    message: data.description || "Aucune description",

    // ---- SEVERITY (normalized)
    severityCode: data.severite || "Moyenne",

    // ---- RECOMMANDATIONS (preserved)
    recommandations: Array.isArray(data.recommandations)
      ? data.recommandations
      : [],

    anomalie: {
      // ---- SCORE (normalized-safe)
      score:
        typeof data.score === "number"
          ? data.score / 100
          : 0,

      // ---- FINANCIAL IMPACT
      impactFinancierMad:
        typeof data.impactFinancier === "number"
          ? data.impactFinancier
          : 0,

      // ---- STATION
      station: {
        name:
          data.nomStation ||
          data.stationName ||
          undefined,
      },
    },
  },
};


  const alert = adaptedData.alert || {};
  const anomalie = alert.anomalie || {};
  const station = anomalie.station || {};

  const bg = isDark ? "#0d1117" : "#ffffff";
  const cardBg = isDark ? "#161b22" : "#ffffff";
  const textColor = isDark ? "#e5e7eb" : "#0B2545";
  const labelColor = isDark ? "#9ca3af" : "#64748b";

  const sevColor = "#f97316";
  const riskScore = (anomalie.score || 0) * 100;
  const impact = anomalie.impactFinancierMad || 0;

  const riskTrend = [
    { label: "il y a 6h", value: riskScore - 30 },
    { label: "il y a 5h", value: riskScore - 25 },
    { label: "il y a 4h", value: riskScore - 22 },
    { label: "il y a 3h", value: riskScore - 20 },
    { label: "il y a 2h", value: riskScore - 12 },
    { label: "il y a 1h", value: riskScore - 5 },
    { label: "Maintenant", value: riskScore },
  ];
  console.log("adapted data",alert.recommandations)

  return ReactDOM.createPortal(
    <>
      {/* BACKDROP */}
      <Box
        onClick={onClose}
        sx={{
          position: "fixed",
          inset: 0,
          backdropFilter: "blur(6px)",
          backgroundColor: isDark
            ? "rgba(0,0,0,0.65)"
            : "rgba(0,0,0,0.45)",
          zIndex: 9999,
        }}
      />

      {/* MODAL */}
      <Box
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          maxWidth: "95vw",
          maxHeight: "87vh",
          overflowY: "auto",
          bgcolor: isDark ? "#0b1220" : "#F8FAFC",
          color: textColor,
          borderRadius: "18px",
          p: 3,
          zIndex: 10000,
          boxShadow: isDark
            ? "0 20px 50px rgba(0,0,0,0.7)"
            : "0 20px 50px rgba(0,0,0,0.25)",

        }}
      >
        {/* HEADER */}
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            px: 3,
            py: 2,

          }}
        >
          <Typography fontWeight={700} sx={{ fontSize: "22px" }}>
            {alert.title}
          </Typography>

          <IconButton
            onClick={onClose}
            sx={{
              bgcolor: isDark ? "#1f2937" : "#ffffff",
              "&:hover": {
                bgcolor: isDark ? "#374151" : "#e5e7eb",
              },
            }}
          >
            <X size={20} color={textColor} />
          </IconButton>
        </Box>


        {/* ⭐ MAIN GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: 2.5,
            mb: 3,
          }}
        >
          {/* DESCRIPTION */}
          <Paper
            sx={{
              p: 2.5,
              borderRadius: 3,
              bgcolor: cardBg,
              boxShadow: isDark
                ? "0 4px 20px rgba(0,0,0,0.4)"
                : "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography
              fontWeight={700}
              sx={{ fontSize: "12px", color: labelColor, mb: 1 }}
            >
              Déscription
            </Typography>
            <Typography sx={{ fontSize: "14px", lineHeight: 1.6 }}>
              {alert.message}
            </Typography>
          </Paper>

          {/* KPI GRID */}
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            {/* Sévérité */}
            <Paper sx={{ p: 2, borderRadius: 3, bgcolor: cardBg }}>
              <Typography fontSize={12} color={labelColor}>
                Sévérité
              </Typography>
              <Chip
                label={alert.severityCode}
                sx={{
                  mt: 1,
                  bgcolor: `${sevColor}22`,
                  color: sevColor,
                  fontWeight: 700,
                  fontSize: "12px",
                  height: "24px",
                }}
              />
            </Paper>

            {/* Station */}
            <Paper sx={{ p: 2, borderRadius: 3, bgcolor: cardBg }}>
              <Typography fontSize={12} color={labelColor}>
                Station
              </Typography>
              <Typography fontSize={14} fontWeight={600} mt={1}>
                {station.name}
              </Typography>
            </Paper>

            {/* Score */}
            <Paper sx={{ p: 2, borderRadius: 3, bgcolor: cardBg }}>
              <Typography fontSize={12} color={labelColor}>
                Score de risque
              </Typography>
              <Typography
                fontSize={22}
                fontWeight={800}
                mt={1}
                color={riskScore > 80 ? "#dc2626" : textColor}
              >
                {riskScore.toFixed(0)} / 100
              </Typography>
            </Paper>

            {/* Impact */}
            <Paper sx={{ p: 2, borderRadius: 3, bgcolor: cardBg }}>
              <Typography fontSize={12} color={labelColor}>
                Impact financier
              </Typography>
              <Typography
                fontSize={20}
                mt={1}
                fontWeight={700}
                sx={{ color: "#dc2626", letterSpacing: "0.3px" }}
              >
                +{impact.toLocaleString("fr-MA")} MAD
              </Typography>
            </Paper>
          </Box>
        </Box>

        {/* GRAPH */}
        <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: cardBg, mb: 3 }}>
          <Typography
            fontWeight={700}
            fontSize={12}
            mb={1}
            sx={{ color: labelColor, textTransform: "uppercase" }}
          >
            Tendance du score de risque (fenêtre récente)
          </Typography>

          <Box sx={{ width: "100%", height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTrend}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? "#374151" : "#e5e7eb"}
                />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#E30613"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        {/* RECOMMANDATIONS IA */}
        {Array.isArray(alert.recommandations) &&
          alert.recommandations.length > 0 && (
            <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: cardBg, mb: 3 }}>
              <Typography
                fontWeight={700}
                fontSize={12}
                sx={{ mb: 2, color: labelColor }}
              >
                Recommandations IA ({alert.recommandations.length})
              </Typography>

              {alert.recommandations.map((rec) => (
                <Box
                  key={rec.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    bgcolor: isDark ? "#0b1120" : "#f9fafb",
                    borderRadius: 2,
                    p: 1.5,
                    mb: 1.2,
                  }}
                >
                  <Typography sx={{ fontSize: 13, flex: 1, mr: 2 }}>
                    { rec.titre}
                  </Typography>

                  <Box
                    sx={{

                      display: "flex",
                      gap: 1.2,
                      ml: 6
                    }}
                  >
                    {/* REJETER */}
                    <Button
                      variant="text"
                      sx={{
                        px: 1.8,
                        py: 0.6,
                        minHeight: 28,
                        borderRadius: "999px",
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: 12,
                        bgcolor: isDark ? "#7f1d1d33" : "#fee2e2",
                        color: isDark ? "#fca5a5" : "#b91c1c",
                        "&:hover": {
                          bgcolor: isDark ? "#7f1d1d55" : "#fecaca",
                        },
                      }}

                    >
                      Rejeter
                    </Button>

                    {/* RÉSOLUE */}
                    <Button
                      variant="text"
                      sx={{
                        px: 1.8,
                        py: 0.6,
                        minHeight: 28,
                        borderRadius: "999px",
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: 12,
                        bgcolor: isDark ? "#14532d33" : "#dcfce7",
                        color: isDark ? "#86efac" : "#166534",
                        "&:hover": {
                          bgcolor: isDark ? "#14532d55" : "#bbf7d0",
                        },
                      }}

                    >
                      Résolue
                    </Button>
                  </Box>
                </Box>
              ))}
            </Paper>
          )}

        {/* COMMENTAIRE */}
        <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: cardBg }}>
          <Typography fontWeight={600} fontSize={13} mb={1}>
            Votre commentaire
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="Saisissez ici votre commentaire…"
            sx={{
              "& textarea": { fontSize: 13 },
              "& .MuiOutlinedInput-root": {
                bgcolor: isDark ? "#0b1120" : "#f9fafb",
              },
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Button
              size="small"
              sx={{
                fontSize: 12,
                px: 2.5,
                py: 0.6,
                bgcolor: isDark ? "#1f2937" : "#0B2545",
                color: "#fff",
                "&:hover": {
                  bgcolor: isDark ? "#374151" : "#133b6f",
                },
              }}
            >
              Enregistrer
            </Button>
          </Box>
        </Paper>
      </Box>
    </>,
    document.body
  );
}
