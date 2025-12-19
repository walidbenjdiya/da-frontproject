// src/components/PrevisionSixMonthsChart.jsx

import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    LabelList
} from "recharts";
import { Box, Typography } from "@mui/material";
import { useAfqTheme } from "../../context/ThemeContext";

// Helper to format values in millions
const formatM = (v) => (v / 1_000_000).toFixed(2) + "M";

export default function PrevisionSixMonthsChart() {
    const { mode } = useAfqTheme();
    const isDark = mode === "dark";

    // Colors matching your screenshots
    const colors = {
        real: isDark ? "#A78A7F" : "#B08A67",        // Brun
        prev: "#00B7D4",                              // Bleu
        budget: isDark ? "#7FD13B" : "#9AD852",       // Vert

        text: isDark ? "#E5E7EB" : "#0B2545",
        axis: isDark ? "#9CA3AF" : "#64748B",
        cardBg: isDark ? "rgba(7,16,32,0.95)" : "rgba(255,255,255,0.97)",
        border: isDark ? "rgba(148,163,184,0.25)" : "rgba(15,23,42,0.12)"
    };

    // 🔥 FIXED INSIDE THE COMPONENT — your data
    const chartData = [
        { month: "Fév", real: 2400000, prev: 2550000, budget: 2850000 },
        { month: "Mar", real: 2600000, prev: 2600000, budget: 2600000 },
        { month: "Avr", real: 2580000, prev: 2550000, budget: 2550000 },
        { month: "Mai", real: 2720000, prev: 3060000, budget: 3760000 },
        { month: "Juin", real: 2800000, prev: 2800000, budget: 2800000 },
        { month: "Juil", real: 2940000, prev: 2930000, budget: 2930000 }
    ];

    // Ensure stacking order (real + prev + budget)
    const stackedData = chartData.map((d) => ({
        month: d.month,
        real: d.real,
        prev: d.prev - d.real,
        budget: d.budget - d.prev,
        _prevFull: d.prev,
        _budgetFull: d.budget
    }));

    const safeLabel = (item) => {
        const p = item?.payload;
        if (!p) return "";
        return `${formatM(p._prevFull)} (${formatM(p._budgetFull)})`;
    };


    return (
        <Box
            sx={{
                width: "100%",
                p: 3,
                borderRadius: 4,
                bgcolor: colors.cardBg,
                border: `1px solid ${colors.border}`,
                boxShadow: isDark
                    ? "0 18px 40px rgba(0,0,0,0.55)"
                    : "0 12px 30px rgba(15,23,42,0.12)"
            }}
        >
            {/* HEADER */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >
                <Typography sx={{ fontSize: 18, fontWeight: 700, color: colors.text }}>
                    Prévisions de Consommation - 6 Mois
                </Typography>

                <Box sx={{ display: "flex", gap: 2.5, alignItems: "center" }}>
                    <LegendDot color={colors.real} label="Réel" />
                    <LegendDot color={colors.prev} label="Prévu" />
                    <LegendDot color={colors.budget} label="Budget" />
                </Box>
            </Box>

            {/* CHART */}
            <Box sx={{ width: "100%", height: 360 }}>
                <ResponsiveContainer>
                    <BarChart
                        data={stackedData}
                        layout="vertical"
                        barCategoryGap="35%"
                        margin={{ top: 10, right: 80, left: 60, bottom: 10 }}
                    >
                        {/* Months */}
                        <YAxis
                            dataKey="month"
                            type="category"
                            axisLine={false}
                            tickLine={false}
                            width={50}
                            tick={{ fill: colors.axis, fontSize: 14 }}
                        />

                        <XAxis type="number" hide />

                        <Tooltip
                            formatter={(v) => formatM(v)}
                            contentStyle={{
                                background: isDark ? "#0F172A" : "#FFFFFF",
                                borderRadius: 8,
                                border: "1px solid rgba(148,163,184,0.3)",
                                color: colors.text
                            }}
                        />

                        {/* Réel (base) */}
                        <Bar dataKey="real" stackId="stack" fill={colors.real} barSize={22} />

                        {/* Prévu (extends real) */}
                        <Bar dataKey="prev" stackId="stack" fill={colors.prev} barSize={22} />

                        {/* Budget (extends prev) */}
                        <Bar dataKey="budget" stackId="stack" fill={colors.budget} barSize={22}>
                            <LabelList
                                position="right"
                                offset={10}
                                fill={colors.prev}
                                fontSize={13}
                                formatter={(_, entry) => {
                                    const p = entry?.payload;
                                    if (!p) return "";   // ← prevents undefined errors

                                    return `${formatM(p._prevFull)} (${formatM(p._budgetFull)})`;
                                }}
                            />


                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

function LegendDot({ color, label }) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
                sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    bgcolor: color
                }}
            />
            <Typography sx={{ fontSize: 13 }}>{label}</Typography>
        </Box>
    );
}
