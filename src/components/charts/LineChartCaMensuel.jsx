import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

/* -------- Month labels -------- */
const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

/* -------- Custom Tooltip -------- */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;
  const evolution = data.evolutionPct;

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        p: 1.5,
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography fontSize={12} fontWeight={600}>
        {label}
      </Typography>

      <Typography fontSize={12} color="#1976d2">
        Actuel : {data?.caMoisActuel.toLocaleString("fr-FR")} DH
      </Typography>

      <Typography fontSize={12} color="#9ca3af">
        Précédent : {data?.caMoisPrec.toLocaleString("fr-FR")} DH
      </Typography>

      <Typography
        fontSize={12}
        fontWeight={600}
        color={evolution >= 0 ? "#16a34a" : "#dc2626"}
      >
        Évolution : {evolution > 0 ? "+" : ""}
        {evolution.toFixed(1)} %
      </Typography>
    </Box>
  );
}

const formatK = (value) =>
  value >= 1000 ? `${value / 1000}k` : value;

const formatMonth = (monthNumber) =>
  new Date(2024, monthNumber - 1)
    .toLocaleString("fr-FR", { month: "short" })
    .substring(0, 3)
    .toUpperCase();

export default function LineChartCaMensuel({ data }) {
    console.log("data",data)

  const chartData = (data || []).map((d) => ({
    mois: `${d.mois}`,
    monthIndex: Number(d?.mois) - 1 ||0,
    caMoisActuel: Number(d?.caMoisActuel )||0,
    caMoisPrec: Number(d?.caMoisPrecedent )||0,
    evolutionPct: d?.evolutionCaPct ||0,
    consomMoisAct: d?.consommationMoisActuelle ||0,
    consomMoisPrec: d?.consommationMoisPrecedente ||0,
    evolConsomPct: d?.evolutionConsommationPct ||0,


  }));



  return (
    <Box sx={{ width: "100%" }}>
      {/* CHART */}
      <Box sx={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%" >
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 15, bottom: 10 }}
          >
            <XAxis interval={0} dataKey="mois" tickFormatter={formatMonth} tick={{ fontSize: 12 }} 
            />
            <YAxis tick={{ fontSize: 12 }} 
            tickFormatter={formatK}/>
            <Tooltip content={<CustomTooltip />} />

            <Line
              type="monotone"
              dataKey="caMoisPrec"
              stroke="#9ca3af"
              strokeWidth={3}
              dot={{ r: 3 }}
           
            />

            <Line
              type="monotone"
              dataKey="caMoisActuel"
              stroke="#1976d2"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>

      {/* MONTH LEGEND */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          mt: 1.5,
        }}
      >
        
          
      
      </Box>
    </Box>
  );
}
