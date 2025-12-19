// MonetiqueFilter.jsx

import {
  Box,
  Modal,
  Fade,
  Backdrop,
  IconButton,
  TextField,
  Chip,
  Button,
} from "@mui/material";
import { X, Search } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";
import React from "react";

/* --------------------------------------------- */
/*                FILTER OPTIONS                 */
/* --------------------------------------------- */

const FILTER_OPTIONS = {
  typeFlux: ["Alertes", "Recommandations", "Indicateurs","Reclamation"],
  departement: ["On site", "Monétique", "Station"],
  severite: ["Critique", "Élevée", "Moyenne", "Faible"],
  categorie: [
    "Anomalie",
    "Santé opérationnelle",
    "Conformité & Réglementation",
    "Performance & Efficacité",
  ],
};

export default function MonetiqueFeedFilter({ open, onClose, filters, setFilters }) {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  /* --------------------------------------------- */
  /*             HANDLE MULTI-SELECTION             */
  /* --------------------------------------------- */

  const toggleValue = (group, value) => {
    const allValues = FILTER_OPTIONS[group];

    setFilters((prev) => {
      let selected = [...prev[group]];

      // 1) If clicking "Tous"
      if (value === "Tous") {
        return { ...prev, [group]: ["Tous"] };
      }

      // 2) Remove "Tous" if specific clicked
      selected = selected.filter((v) => v !== "Tous");

      // 3) Add/remove value
      if (selected.includes(value)) {
        selected = selected.filter((v) => v !== value);
      } else {
        selected.push(value);
      }

      // 4) If no selection → revert to Tous
      if (selected.length === 0) return { ...prev, [group]: ["Tous"] };

      // 5) If all items selected → replace with Tous
      if (selected.length === allValues.length) {
        return { ...prev, [group]: ["Tous"] };
      }

      return { ...prev, [group]: selected };
    });
  };

  /* --------------------------------------------- */
  /*                 RESET ALL                     */
  /* --------------------------------------------- */

  const resetAll = () => {
    setFilters({
      typeFlux: ["Tous"],
      departement: ["Tous"],
      severite: ["Tous"],
      categorie: ["Tous"],
    });
  };

  /* --------------------------------------------- */
  /*                   UI STYLE                    */
  /* --------------------------------------------- */

  const chipStyle = (active) => ({
    px: 2.3,
    py: 1.2,
    borderRadius: 2,
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
    bgcolor: active
      ? (isDark ? "#0A4D9C" : "#0B2545")
      : (isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"),
    color: active ? "#fff" : (isDark ? "rgba(255,255,255,0.8)" : "#0B2545"),
    "&:hover": { opacity: 0.9 },
  });

  const renderGroup = (groupName, label) => {
     const selected = Array.isArray(filters[groupName])
    ? filters[groupName]
    : ["Tous"];
    const allValues = FILTER_OPTIONS[groupName];

    return (
      <Box sx={{ mb: 3 }}>
        <Box sx={{ fontWeight: 700, mb: 1.5 }}>{label}</Box>

        <Box sx={{ display: "flex", gap: 1.2, flexWrap: "wrap" }}>
          {/* Tous */}
          <Chip
            label="Tous"
            onClick={() => toggleValue(groupName, "Tous")}
            sx={chipStyle(selected.includes("Tous"))}
          />

          {/* Options */}
          {allValues.map((item) => (
            <Chip
              key={item}
              label={item}
              onClick={() => {toggleValue(groupName, item)
                console.log("console filter",groupName,item)
              }}
              sx={chipStyle(selected && selected.includes(item))}

            />
          ))}
        </Box>
      </Box>
    );
  };

  return (
    <Modal open={open} onClose={onClose} closeAfterTransition>
      <Fade in={open}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90%",
            maxWidth: 880,
            bgcolor: isDark ? "#0C1C2E" : "#fff",
            borderRadius: 3,
            p: 3,
            boxShadow: isDark
              ? "0 0 40px rgba(0,0,0,0.6)"
              : "0 0 40px rgba(0,0,0,0.15)",
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                fontSize: 22,
                fontWeight: 700,
                color: isDark ? "#fff" : "#0B2545",
              }}
            >
              Filtres Monétique
            </Box>

            <IconButton onClick={onClose}>
              <X size={22} color={isDark ? "#fff" : "#0B2545"} />
            </IconButton>
          </Box>

          {/* SEARCH BAR */}
          <Box sx={{ position: "relative", mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Rechercher transactions, marchands, canaux, recommandations..."
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: isDark
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)",
                  color: isDark ? "#fff" : "#0B2545",
                },
              }}
            />
            <Search
              size={20}
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                opacity: 0.6,
              }}
            />
          </Box>

          {/* FILTER GROUPS */}
          {renderGroup("typeFlux", "Type de flux")}
          {renderGroup("departement", "Départements")}
          {renderGroup("severite", "Sévérités")}
          {renderGroup("categorie", "Catégories")}

          {/* RESET BUTTON */}
          <Box sx={{ textAlign: "right", mt: 2 }}>
            <Button
              onClick={resetAll}
              sx={{
                color: isDark ? "#fff" : "#dc2626",
                fontWeight: 600,
              }}
            >
              Tout effacer
            </Button>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}
