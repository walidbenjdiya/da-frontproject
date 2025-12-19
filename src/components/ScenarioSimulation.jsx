import React, { useState } from "react";
import {
  Box,
  Typography,
  Slider,
  Button,
  Paper,
} from "@mui/material";
import { Play } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";
import CountUp from "react-countup";

const formatMAD = (v) => (v / 1_000_000).toFixed(2) + "M DH";

export default function ScenarioSimulation() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  // Slider values
  const [fleetAdj, setFleetAdj] = useState(0);
  const [plafondAdj, setPlafondAdj] = useState(0);

  // Base values
  const currentValue = 2_650_000; // 2.65M
  const budgetValue = 2_600_000;  // 2.60M

  // Simulation result value
  const [simulated, setSimulated] = useState(null);

  // === SIMULATION LOGIC ===
  const runSimulation = () => {
    const impactFactor = 1 + fleetAdj / 100 + plafondAdj / 100;
    setSimulated(currentValue * impactFactor);
  };

  const green = "#16a34a";
  const red = "#dc2626";

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 3,
        mt: 3,
      }}
    >

      {/* ---------------- LEFT PANEL ---------------- */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          bgcolor: isDark ? "#0A1628" : "#FFF",
          border: `1px solid ${
            isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"
          }`,
        }}
      >
        <Typography fontSize={20} fontWeight={700} sx={{ mb: 3 }}>
          🔧 Simulation de Scénarios
        </Typography>

        {/* Ajustement Flotte */}
        <Typography fontWeight={600}>Ajustement Flotte</Typography>

        <Slider
          value={fleetAdj}
          onChange={(e, v) => setFleetAdj(v)}
          min={-100}
          max={100}
          sx={{ mt: 1 }}
        />

        <Typography
          sx={{
            textAlign: "right",
            fontWeight: 600,
            opacity: 0.7,
          }}
        >
          {fleetAdj}%
        </Typography>

        <Typography sx={{ fontSize: 12, opacity: 0.65, mb: 4 }}>
          Simuler l’impact d’une augmentation ou réduction du nombre de cartes actives
        </Typography>

        {/* Ajustement Plafonds */}
        <Typography fontWeight={600}>Ajustement Plafonds</Typography>

        <Slider
          value={plafondAdj}
          onChange={(e, v) => setPlafondAdj(v)}
          min={-100}
          max={100}
          sx={{ mt: 1 }}
        />

        <Typography
          sx={{
            textAlign: "right",
            fontWeight: 600,
            opacity: 0.7,
          }}
        >
          {plafondAdj}%
        </Typography>

        <Typography sx={{ fontSize: 12, opacity: 0.65, mb: 3 }}>
          Simuler l’impact d’une modification globale des plafonds de cartes
        </Typography>

        {/* Launch button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            py: 1.4,
            mt: 2,
            bgcolor: "#0B2545",
            borderRadius: 2,
            fontWeight: 700,
            textTransform: "none",
            "&:hover": { opacity: 0.9, bgcolor: "#0B2545" },
          }}
          onClick={runSimulation}
        >
          <Play size={18} style={{ marginRight: 8 }} />
          Lancer Simulation
        </Button>
      </Paper>

      {/* ---------------- RIGHT PANEL ---------------- */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          bgcolor: isDark ? "#0A1628" : "#FFF",
          border: `1px solid ${
            isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"
          }`,
        }}
      >
        <Typography fontSize={20} fontWeight={700} sx={{ mb: 3 }}>
          📊 Résultats de Simulation
        </Typography>

        {/* Current Consumption */}
        <Typography sx={{ fontSize: 13, opacity: 0.7 }}>
          Consommation Actuelle (Mars)
        </Typography>

        <Typography fontSize={32} fontWeight={800} sx={{ mb: 2 }}>
          {formatMAD(currentValue)}
        </Typography>

        {simulated !== null && (
          <>
            {/* Simulated Consumption */}
            <Typography sx={{ fontSize: 13, opacity: 0.7 }}>
              Consommation Simulée
            </Typography>

            <Typography
              fontSize={32}
              fontWeight={800}
              color={simulated > currentValue ? red : green}
            >
              <CountUp end={simulated} duration={0.6} formattingFn={formatMAD} />
            </Typography>

            {/* Variation */}
            <Typography
              sx={{
                mt: -1,
                fontWeight: 700,
                color: simulated > currentValue ? red : green,
              }}
            >
              {simulated > currentValue ? "+" : ""}
              {formatMAD(simulated - currentValue)}
            </Typography>

            {/* Budget Section */}
            <Box sx={{ mt: 4 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ opacity: 0.7 }}>Budget Mars</Typography>
                <Typography fontWeight={700}>
                  {formatMAD(budgetValue)}
                </Typography>
              </Box>

              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
              >
                <Typography sx={{ opacity: 0.7 }}>Écart Budget</Typography>

                <Typography
                  fontWeight={700}
                  color={simulated > budgetValue ? red : green}
                >
                  {simulated > budgetValue ? "+" : ""}
                  {formatMAD(simulated - budgetValue)}
                </Typography>
              </Box>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}
