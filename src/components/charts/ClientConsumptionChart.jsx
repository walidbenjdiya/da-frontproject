
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";

import { request } from "../../utils/apiHelperReporting";
import { useAfqTheme } from "../../context/ThemeContext";

/* -------- Utils -------- */
const formatNumber = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return Math.round(n / 1_000) + "K";
  return n?.toLocaleString("fr-FR") ?? "0";
};

// Split long client names nicely on multiple lines
const renderClientTick = ({ x, y, payload, fill }) => {
  const words = payload.value.split(" ");
  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    if ((currentLine + word).length > 12) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = currentLine ? `${currentLine} ${word}` : word;
    }
  });
  lines.push(currentLine);

  return (
    <g transform={`translate(${x},${y})`}>
      {lines.map((line, i) => (
        <text
          key={i}
          x={0}
          y={i * 14}
          dy={16}
          textAnchor="middle"
          fill={fill}
          fontSize={12}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export default function ClientConsumptionChart() {
  const [chartData, setChartData] = useState([]);

  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;

  const colorCurrent = isDark ? "#1686fd" : "#0B1B35";
  const colorPrevious = isDark ? "#7a8591" : "#ccd5dd";

  useEffect(() => {
    async function load() {
      const result = await request(
        "/api/post/clients/ca-comparaison/top7"
      );

      if (!Array.isArray(result)) return;

      const formatted = result.map((item) => ({
        name: item.clientName,
        previous: item.caAnneePrecedente ?? 0,
        current: item.caAnneeActuelle ?? 0,
      }));

      setChartData(formatted);
    }

    load();
  }, []);

  return (
    <div style={{ width: "100%", height: 420 }}>
      {/* -------- TITLE -------- */}
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          marginBottom: 12,
          color: isDark ? "#E9F1FA" : "#0B2545",
        }}
      >
        Variation du CA Par Client  ({previousYear} vs {currentYear})
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 30, right: 20, left: 20, bottom: 40 }}
          barCategoryGap="18%"
        >
          {/* -------- X AXIS -------- */}
          <XAxis
            dataKey="name"
            interval={0}
            height={70}
            tick={(props) =>
              renderClientTick({
                ...props,
                fill: isDark ? "#d1d5db" : "#4b5563",
              })
            }
          />

          {/* -------- LEGEND -------- */}
          <Legend
            iconType="circle"
            wrapperStyle={{ paddingTop: 10 }}
            formatter={(value) => (
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: isDark ? "#d1d5db" : "#4b5563",
                }}
              >
                {value}
              </span>
            )}
          />

          {/* -------- PREVIOUS YEAR -------- */}
          <Bar
            dataKey="previous"
            name={`${previousYear}`}
            fill={colorPrevious}
            radius={[6, 6, 0, 0]}
            barSize={18}
          >
            <LabelList
              dataKey="previous"
              offset={12}
              position="top"
              formatter={formatNumber}
              fill={isDark ? "#a5a5a5" : "#555"}
              fontSize={12}
            />
          </Bar>

          {/* -------- CURRENT YEAR -------- */}
          <Bar
            dataKey="current"
            name={`${currentYear}`}
            fill={colorCurrent}
            radius={[6, 6, 0, 0]}
            barSize={18}
          >
            <LabelList
              dataKey="current"
              
              position="top"
              formatter={formatNumber}
              fill={isDark ? "#e5e5e5" : "#222"}
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
