import { Box, Typography, Paper, Divider } from "@mui/material";
import { Activity, Zap } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";

const colors = {
  green: "#22c55e",
  blue: "#2563eb",
  orange: "#fb923c",
  gray: "#94a3b8",
};

export default function AiModelPerformanceCard() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* ================= Performance Card ================= */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          backgroundColor: isDark
            ? "rgba(12, 28, 46, 0.55)"
            : "rgba(255,255,255,0.85)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid rgba(0,0,0,0.06)",
          backdropFilter: "blur(6px)",
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Activity size={18} />
          <Typography sx={{ fontWeight: 700 }}>
            Performance du Modèle IA
          </Typography>
        </Box>

        {/* Metrics Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 3,
          }}
        >
          <Metric value="94%" label="Précision" color={colors.green} />
          <Metric value="87%" label="Recall" color={colors.blue} />
          <Metric value="2.1s" label="Temps moyen" color={colors.orange} />
          <Metric value="98%" label="Disponibilité" color={colors.blue} />
        </Box>
      </Paper>

      {/* ================= Status Card ================= */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          backgroundColor: isDark
            ? "rgba(12, 28, 46, 0.55)"
            : "rgba(255,255,255,0.85)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Zap size={18} color={colors.green} />
          <Typography sx={{ fontWeight: 700 }}>
            Statut du Système
          </Typography>
        </Box>

        <StatusRow label="Moteur IA" value="ACTIF" valueColor={colors.green} />
        <Divider sx={{ my: 1.2 }} />
        <StatusRow label="Dernière mise à jour" value="11:22:15" />
        <Divider sx={{ my: 1.2 }} />
        <StatusRow label="Alertes traitées" value="12" />
      </Paper>
    </Box>
  );
}

/* ================= Sub Components ================= */

function Metric({ value, label, color }) {
  return (
    <Box>
      <Typography
        sx={{
          fontSize: 22,
          fontWeight: 800,
          color,
        }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          fontSize: 12,
          color: "text.secondary",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

function StatusRow({ label, value, valueColor }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 700,
          color: valueColor ?? "text.primary",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
