// FilterTabs.jsx
import { Box, Chip } from "@mui/material";
import React from "react";

export default function FilterTabs({ active, onChange }) {
  return (
    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
      <Chip
        label="Toutes"
        color={active === "all" ? "primary" : "default"}
        onClick={() => onChange("all")}
        sx={{ fontWeight: 600 }}
      />
      <Chip
        label="Critiques"
        color={active === "critique" ? "primary" : "default"}
        onClick={() => onChange("critique")}
        sx={{ fontWeight: 600 }}
      />
      <Chip
        label="Non résolues"
        color={active === "unresolved" ? "primary" : "default"}
        onClick={() => onChange("unresolved")}
        sx={{ fontWeight: 600 }}
      />
    </Box>
  );
}
