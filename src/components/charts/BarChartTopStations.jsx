import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { Box } from "@mui/material";

/* -------- utils -------- */
const formatK = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return Math.round(n / 1_000) + "K";
  return n?.toLocaleString("fr-FR") ?? "0";
};

export default function BarChartTopStations({ data }) {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <Box
        sx={{
          height: 260,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          color: "text.secondary",
        }}
      >
        Aucune donnée disponible
      </Box>
    );
  }

  const chartData = data
    .filter((s) => Number(s.ca) > 0)
    .sort((a, b) => b.ca - a.ca)
    .map((s) => ({
      name: s.nomstation,
      value: Number(s.ca),
    }));

  return (
    <Box sx={{ width: 300, height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 10, right: 5,  bottom: 10 }}
          barCategoryGap="25%"
        >
          {/* 🔥 IMPORTANT: visible numeric axis with domain */}


          <YAxis
            type="category"
            dataKey="name"
            width={100}
           
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 , textAnchor: "end",}}
          />

          <Tooltip formatter={(v) => `${formatK(v)} MDH`} />

          <Bar
            dataKey="value"
            fill="#4CAF50"
            barSize={18}
            minPointSize={6}          // 🔥 guarantees visibility
            radius={[0, 6, 6, 0]}
          >
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v) => `${formatK(v)} MDH`}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
