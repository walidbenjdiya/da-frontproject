import {
  Paper,
  Box,
  Typography,
  Chip,
  Divider,
  Button
} from "@mui/material";
import { Sparkles,Lightbulb , Clock, ShieldCheck, Play } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";

export default function FeedCardRec({ feed, onExecute }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  return (
    <Paper
      sx={{
        mb: 3,
        p: 3,
        borderRadius: 3,
        background: isDark
          ? "rgba(255,255,255,0.04)"
          : "rgba(255,255,255,0.9)",
        border: `1px solid ${
          isDark
            ? "rgba(255,255,255,0.06)"
            : "rgba(0,0,0,0.08)"
        }`,
        position: "relative",
      }}
    >
      {/* ================= HEADER ================= */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 2.5,
        }}
      >
        <Box sx={{ display: "flex", gap: 2 }}>
         <Box
  sx={{
    width: 38,
    height: 38,
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    bgcolor: isDark
      ? "rgba(250,204,21,0.22)"
      : "rgba(250,204,21,0.18)",

    border: "1px solid rgba(250,204,21,0.45)",
    color: "#facc15",

    animation: "ideaGlow 2.5s ease-in-out infinite",

    "@keyframes ideaGlow": {
      "0%": { boxShadow: "0 0 6px rgba(250,204,21,0.25)" },
      "50%": { boxShadow: "0 0 14px rgba(250,204,21,0.45)" },
      "100%": { boxShadow: "0 0 6px rgba(250,204,21,0.25)" },
    },
  }}
>
  <Lightbulb size={18} strokeWidth={2.2} />
</Box>


          <Box>
            <Typography
              sx={{
                fontSize: 12,
                opacity: 0.7,
              }}
            >
              Recommandation IA 
            </Typography>

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 700,
                mt: 0.25,
              }}
            >
               {feed.titre}
            </Typography>
          </Box>
        </Box>

        <Chip
          label="Moyenne"
          sx={{
            bgcolor: isDark ? "#92400e33" : "#fef3c7",
            color: isDark ? "#fbbf24" : "#92400e",
            fontWeight: 600,
            fontSize: 12,
            height: 22,
          }}
        />
      </Box>

      {/* ================= DESCRIPTION ================= */}
      <Typography
        sx={{
          fontSize: 14,
          lineHeight: 1.6,
          opacity: 0.85,
          mb: 2.5,
        }}
      >
        {feed.description}
      </Typography>

      {/* ================= META ================= */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
          mb: 2.5,
        }}
      >
        <Meta label="Responsable" value="Monétique" isDark={isDark} />
        <Meta label="SLA" value="1h" isDark={isDark} />
        <Meta
          label="Fiabilité"
          value="Fiable (83%)"
          isDark={isDark}
          highlight
        />
      </Box>

      <Divider
        sx={{
          my: 2,
          borderColor: isDark
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",
        }}
      />

      {/* ================= FOOTER ================= */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", gap: 3 }}>
          <FooterTag icon={<ShieldCheck size={14} />} label="Triage" />
          <FooterTag icon={<Clock size={14} />} label="Standard" />
        </Box>

        <Button
          variant="contained"
          size="small"
          startIcon={<Play size={16} />}
          sx={{
            textTransform: "none",
            px: 2.5,
            py: 0.8,
            borderRadius: 2,
            fontWeight: 600,
          }}
          onClick={(e) => {
            e.stopPropagation();
            onExecute?.(feed);
          }}
        >
          Exécuter
        </Button>
      </Box>

      {/* ================= DATE ================= */}
      <Typography
        sx={{
          mt: 2,
          fontSize: 12,
          opacity: 0.6,
        }}
      >
        Généré par IA ·{" "}
        {feed.date
          ? new Date(feed.date).toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "—"}
      </Typography>
    </Paper>
  );
}

/* ================= SUB COMPONENTS ================= */

function Meta({ label, value, highlight, isDark }) {
  return (
    <Typography
      sx={{
        fontSize: 12,
        opacity: highlight ? 1 : 0.7,
        color: highlight
          ? isDark
            ? "#fbbf24"
            : "#92400e"
          : "inherit",
      }}
    >
      {label} : <strong>{value}</strong>
    </Typography>
  );
}

function FooterTag({ icon, label }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.75,
        fontSize: 12,
        opacity: 0.7,
      }}
    >
      {icon}
      {label}
    </Box>
  );
}
