import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

const COLORS = ["#1976d2", "#ff9800", "#4caf50", "#9c27b0"];

export default function PieChartCaParProduit({ data }) {
  /* --------------------------------
     1️⃣ NORMALIZE INPUT (IMPORTANT)
  --------------------------------- */
  const source = Array.isArray(data)
    ? data
    : data?.caParProduit || [];

  const chartData = source
    .filter(
      (d) =>
        Number(d.caAnneeActuelle) > 0 &&
        d.produit &&
        d.produit.trim() !== ""
    )
    .map((d) => ({
      name: d.produit,
      value: Number(d.caAnneeActuelle),
    }));

  if (chartData.length === 0) {
    return (
      <Box
        sx={{
          height: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "text.secondary",
          fontSize: 13,
        }}
      >
        Aucune donnée disponible
      </Box>
    );
  }

  const total = chartData.reduce(
    (sum, d) => sum + d.value,
    0
  );

  /* --------------------------------
     2️⃣ RENDER
  --------------------------------- */
  return (
    <Box sx={{ width: "100%", height: 300 }}>
      {/* PIE */}
      <Box sx={{ width: "100%", height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={false}
              labelLine={false}
            >
              {chartData.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLORS[i % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) =>
                `${new Intl.NumberFormat("fr-FR").format(
                  value
                )} DH`
              }
            />
          </PieChart>
        </ResponsiveContainer>
      </Box>

      {/* CUSTOM LEGEND (SAFE) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 0.5,
          mt: 1,
        }}
      >
        {chartData.map((item, i) => {
          const percent =
            total > 0
              ? ((item.value / total) * 100).toFixed(1)
              : "0.0";

          return (
            <Box
              key={item.name}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: 11,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor:
                    COLORS[i % COLORS.length],
                  flexShrink: 0,
                }}
              />

              <Typography
                variant="caption"
                fontWeight={600}
                sx={{ minWidth: 70 }}
              >
                {item.name}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {new Intl.NumberFormat("fr-FR").format(
                  item.value
                )}{" "}
                DH
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                ({percent}%)
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
