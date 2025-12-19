import {
  Box,
  Typography,
  Chip,
  Button,
  Paper,
  TextField,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Heart, MessageCircle, Eye } from "lucide-react";
import React, { useState } from "react";
import { useAfqTheme } from "../context/ThemeContext";
import MiniMap from "./MiniMap";
import { AlertTriangle } from "lucide-react";

const severityMap = {
  CRITIQUE: { label: "Critique", color: "#dc2626" },
  ÉLEVÉE: { label: "Élevée", color: "#f97316" },
  MOYENNE: { label: "Moyenne", color: "#3b82f6" },
  FAIBLE: { label: "Faible", color: "#10b981" },
};

export default function FeedCard({ data, onOpen }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

 if (!data) return null;

/* =====================================================
   🔁 INLINE DATA ADAPTATION (SAFE + BACKWARD COMPATIBLE)
   ===================================================== */

// ---- DATE (old + new)
/* =====================================================
   🔁 DATA ADAPTATION (NORMALIZED-FIRST, SAFE)
   ===================================================== */

// ---- DATE (unified contract)
const detectedAt =
  data.date ||
  data.detectedAt ||
  null;

// ---- TEXT
const title =
  data.titre ||
  "Alerte";

const description =
  data.description ||
  "Aucune description";

// ---- CLIENT / MERCHANT
const merchantName =
  data.nomClient ||
  data.clientName ||
  "Client inconnu";

// ---- SOURCE / DEPARTEMENT (normalized)
const sourceSystem =
  data.departement ||
  "Canal inconnu";

// ---- CARD
const cardLast4 =
  data.numeroCarte
    ? data.numeroCarte.slice(-4)
    : "••••";

// ---- SEVERITY (normalized-safe)
const severityKey =
  (data.severite || "FAIBLE").toUpperCase();

const severityMeta =
  severityMap[severityKey] || severityMap.FAIBLE;

const severityColor = severityMeta.color;
const severityLabel = severityMeta.label;

// ---- RISK SCORE
const riskLevel =
  typeof data.score === "number"
    ? Math.round(data.score)
    : null;

// ---- FINANCIAL IMPACT
const financialImpact =
  typeof data.impactFinancier === "number"
    ? data.impactFinancier
    : null;

// ---- LOCATION / STATION
const stationName =
  data.nomStation ||
  data.stationName ||
  (data.station ? `Station ${data.station}` : null) ||
  "Station inconnue";

const locationLabel =
  data.ville ||
  stationName;

// ---- GEO COORDS (fallback Maroc)
const coords =
  typeof data.latitude === "number" &&
  typeof data.longitude === "number"
    ? [data.latitude, data.longitude]
    : [31.7917, -7.0926];

/* ================= DATE LABEL ================= */

function formatDateOrNew(dateString) {
  if (!dateString) return null;

  const date = new Date(dateString);
  const now = new Date();

  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (isToday) {
    return { isNew: true, label: "Nouveau" };
  }

  return {
    isNew: false,
    label: date.toLocaleDateString("fr-FR"),
  };
}


const dateInfo = formatDateOrNew(detectedAt);


  /* ================= LOCAL STATE ================= */

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState(0);
  const [commentMode, setCommentMode] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentsList, setCommentsList] = useState([]);
  const [likeAnim, setLikeAnim] = useState("idle");

  const submitComment = () => {
    if (!commentText.trim()) return;

    setCommentsList((prev) => [
      {
        id: Date.now(),
        author: "Vous",
        text: commentText,
        time: "À l’instant",
      },
      ...prev,
    ]);
    setComments((n) => n + 1);
    setCommentText("");
  };

  const views = 0;

  const heartAnim = {
    like: { transform: "scale(1.4)", transition: "0.25s" },
    unlike: { transform: "scale(1.0)", transition: "0.25s" },
    idle: {},
  };

  const isNewStatus = data.statut?.toLowerCase() === "new";

  function getRelativeTime(dateString) {
    if (!dateString) return "";

    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 1) return "à l’instant";
    if (diffMinutes < 60) return `il y a ${diffMinutes} min`;
    if (diffHours < 24) return `il y a ${diffHours} h`;
    return `il y a ${diffDays} j`;
  }
  const relativeTime = getRelativeTime(data.detectedAt);



  /* ================= RENDER ================= */

  return (
    <Paper
      sx={{
        mb: 3,
        p: 3,
        borderRadius: 3,
        background: isDark
          ? "rgba(255,255,255,0.04)"
          : "rgba(255,255,255,0.9)",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"
          }`,

        position: "relative",
        cursor: "pointer",
      }}

      onClick={() => onOpen?.(data)}
    >
      {/* severity bar */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "5px",
          height: "100%",
          bgcolor: severityColor,
        }}
      />

      {/* NOUVEAU BADGE – EXTREME RIGHT */}
      {isNewStatus && (
        <Box
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {/* RELATIVE TIME */}
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 60,
              opacity: 0.75,
              color: isDark ? "#a7f3d0" : "#070707ff",
            }}
          >
            {relativeTime}
          </Typography>

          {/* NOUVEAU CHIP */}
          <Chip
            label="Nouveau"
            sx={{
              bgcolor: isDark ? "#064e3b" : "#d1fae5",
              color: isDark ? "#6ee7b7" : "#065f46",
              fontWeight: 700,
              fontSize: "12px",
              height: "22px",
            }}
          />
        </Box>
      )}







      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", md: "row" } }}>
        {/* LEFT */}
        <Box sx={{ flex: 1 }}>
          {/* header */}
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1,
                bgcolor: isDark
                  ? `${severityColor}22`
                  : `${severityColor}15`,
                border: `1px solid ${severityColor}55`,
              }}
            >
              <AlertTriangle
                size={18}
                color={severityColor}
                strokeWidth={2.2}
              />
            </Box>

            <Chip
              label={severityLabel}
              sx={{
                bgcolor: `${severityColor}33`,
                color: severityColor,
                fontWeight: 600,
                fontSize: 12,
              }}
            />


          </Box>



          <Typography mt={1} fontSize={18} fontWeight={700}>
            {title}
          </Typography>

          <Typography mt={0.5} fontSize={13} opacity={0.75}>
            {description}
          </Typography>

          <Box mt={2} display="flex" gap={2} flexWrap="wrap">
            <Typography fontSize={12}>Client: <strong>{merchantName}</strong></Typography>
            {/* <Typography fontSize={12}>Canal: <strong>{sourceSystem}</strong></Typography> */}
            <Typography fontSize={12}>Carte: <strong>•••• {cardLast4}</strong></Typography>
          </Box>

          <Box mt={3} display="flex" gap={4}>
            <Box>
              <Typography fontSize={12}>Niveau de risque</Typography>
              <Typography fontWeight={700} color={severityColor}>
                {riskLevel !== null ? `${riskLevel}%` : "—"}
              </Typography>
            </Box>

            <Box>
              <Typography fontSize={12}>Impact financier</Typography>
              <Typography fontWeight={700} color="#ef4444">
                {financialImpact !== null
                  ? `${financialImpact.toLocaleString("fr-MA")} MAD`
                  : "—"}
              </Typography>
            </Box>
          </Box>

          {/* footer */}
          <Box mt={3} display="flex" gap={3}>
            <Box
              display="flex"
              gap={1}
              alignItems="center"
              sx={heartAnim[likeAnim]}
              onClick={(e) => {
                e.stopPropagation();
                setLiked(!liked);
                setLikes((n) => (liked ? n - 1 : n + 1));
                setLikeAnim(liked ? "unlike" : "like");
                setTimeout(() => setLikeAnim("idle"), 250);
              }}
            >
              <Heart size={16} fill={liked ? "#dc2626" : "none"} />
              {likes}
            </Box>

            <Box onClick={(e) => { e.stopPropagation(); setCommentMode(!commentMode); }}>
              <MessageCircle size={16} /> {comments}
            </Box>

            <Box>
              <Eye size={16} /> {views}
            </Box>
          </Box>



          {/* comments */}
          {commentMode && (
            <Box mt={2} onClick={(e) => e.stopPropagation()}>
              {commentsList.length > 0 && (
                <Box
                  sx={{
                    mb: 2,
                    maxHeight: "150px",
                    overflowY: "auto",
                    pr: 1,
                    "&::-webkit-scrollbar": { width: "6px" },
                    "&::-webkit-scrollbar-thumb": {
                      background:
                        isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.25)",
                      borderRadius: "6px",
                    },
                  }}
                >
                  {commentsList.map((c) => (
                    <Box
                      key={c.id}
                      sx={{
                        mb: 1.5,
                        p: 1,
                        borderRadius: 2,
                        bgcolor: isDark
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.04)",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            bgcolor: isDark ? "#1e293b" : "#e2e8f0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 700,
                          }}
                        >
                          {c.author.substring(0, 1)}
                        </Box>

                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {c.author}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 11,
                            opacity: 0.6,
                            ml: "auto",
                          }}
                        >
                          {c.time}
                        </Typography>
                      </Box>

                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: 13,
                          opacity: 0.9,
                        }}
                      >
                        {c.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
              <TextField
                fullWidth
                size="small"
                placeholder="Ajouter un commentaire…"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitComment()}
              />
              <Button sx={{ mt: 1 }} onClick={submitComment}>
                Publier
              </Button>
            </Box>
          )}
        </Box>

        {/* RIGHT */}
        <Box width={{ md: 260 }}>
          <Typography fontWeight={600}> {locationLabel}</Typography>
          <Typography fontSize={12} opacity={0.7}>{stationName}</Typography>

          <Box mt={1} height={180} borderRadius={2} overflow="hidden">
            <MiniMap coords={coords} location={locationLabel} id={data.id} />
          </Box>
          <Box
            sx={{
              mt: 2,
              display: "flex",
              gap: 1.2,
              ml:6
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
              onClick={(e) => {
                e.stopPropagation();
                console.log("Rejeté:", data.id);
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
              onClick={(e) => {
                e.stopPropagation();
                console.log("Résolue:", data.id);
              }}
            >
              Résolue
            </Button>
          </Box>

        </Box>

      </Box>
    </Paper>
  );
}
