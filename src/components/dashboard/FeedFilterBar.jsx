// src/components/dashboard/FeedFilterBar.jsx
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  Stack,
  Typography,
} from "@mui/material";
import { useMemo } from "react";
import { FilterList, Clear } from "@mui/icons-material";

const FeedFilterBar = ({ filters, setFilters }) => {
  const severites = ["Critique", "Élevée", "Moyenne", "Faible"];
  const departements = ["Monétique", "Sécurité", "Finance", "Support"];
  const categories = ["Fraude", "Transactions", "Réseau", "Comptabilité"];
  const feedTypes = ["Tous", "Alertes", "Recommandations", "Indicateurs"];

  // 👉 active filter count
  const activeCount = useMemo(() => {
    let c = 0;

    const searchValue = (filters.search || "").trim();

    if (searchValue) c++;
    if (filters.type !== "Tous") c++;

    c += (filters.severite || []).length;
    c += (filters.departement || []).length;
    c += (filters.categorie || []).length;

    return c;
  }, [filters]);

  // 👉 reset filters
  const clearFilters = () =>
    setFilters({
      search: "",
      type: "Tous",
      severite: [],
      departement: [],
      categorie: [],
    });

  return (
    <Box
      sx={{
        p: 2,
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
      >
        {/* 🔍 Search Field */}
        <TextField
          variant="outlined"
          placeholder="Rechercher..."
          size="small"
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          sx={{ flex: 1, minWidth: 200 }}
        />

        {/* 🧩 Type */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Type</InputLabel>
          <Select
            label="Type"
            value={filters.type}
            onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
          >
            {feedTypes.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* ⚠️ Severity */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Gravité</InputLabel>
          <Select
            label="Gravité"
            multiple
            value={filters.severite}
            onChange={(e) =>
              setFilters((f) => ({ ...f, severite: e.target.value }))
            }
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((v) => (
                  <Chip key={v} label={v} size="small" />
                ))}
              </Box>
            )}
          >
            {severites.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* 🏢 Department */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Département</InputLabel>
          <Select
            label="Département"
            multiple
            value={filters.departement}
            onChange={(e) =>
              setFilters((f) => ({ ...f, departement: e.target.value }))
            }
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((v) => (
                  <Chip key={v} label={v} size="small" />
                ))}
              </Box>
            )}
          >
            {departements.map((d) => (
              <MenuItem key={d} value={d}>
                {d}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* 📂 Category */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Catégorie</InputLabel>
          <Select
            label="Catégorie"
            multiple
            value={filters.categorie}
            onChange={(e) =>
              setFilters((f) => ({ ...f, categorie: e.target.value }))
            }
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((v) => (
                  <Chip key={v} label={v} size="small" />
                ))}
              </Box>
            )}
          >
            {categories.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* 🔘 Clear Filters */}
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<FilterList />}
          endIcon={
            activeCount > 0 ? (
              <Typography
                variant="caption"
                sx={{
                  bgcolor: "error.main",
                  color: "#fff",
                  px: 0.8,
                  borderRadius: "50%",
                }}
              >
                {activeCount}
              </Typography>
            ) : null
          }
          onClick={clearFilters}
        >
          Filtres
        </Button>
      </Stack>

      {activeCount > 0 && (
        <Box sx={{ mt: 1, textAlign: "right" }}>
          <Button
            size="small"
            color="error"
            startIcon={<Clear />}
            onClick={clearFilters}
          >
            Effacer les filtres
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default FeedFilterBar;
