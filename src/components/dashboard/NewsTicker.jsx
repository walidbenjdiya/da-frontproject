// src/components/NewsTicker.jsx
import React, { useState, useEffect } from "react";
import { AlertTriangle, Sparkles } from "lucide-react";
import { useTheme } from "@mui/material/styles";

export default function NewsTicker({ isDark = false, persona = "monetique" }) {
  const theme = useTheme();
  const [items, setItems] = useState([]);

  // -----------------------------
  // STATIC ALERTS & RECOMMENDATIONS
  // -----------------------------
  const alertsMonetique = [
    {
      id: 1,
      title: "Suspicion de fraude ATM",
      description: "Activité anormale détectée sur un distributeur.",
      severity: "critique",
    },
    {
      id: 2,
      title: "Défaillance Terminal TPE",
      description: "Un terminal ne répond plus depuis 10 min.",
      severity: "élevée",
    },
    {
      id: 3,
      title: "Volume Transactionnel Élevé",
      description: "Hausse inhabituelle des transactions.",
      severity: "moyenne",
    },
  ];

  const recommendationsMonetique = [
    {
      alertId: 1,
      label: "Vérifier le journal ATM",
      detail: "Analyser les logs pour confirmer l’activité suspecte.",
      priority: "critique",
    },
    {
      alertId: 1,
      label: "Notifier l'équipe sécurité",
      detail: "Informer immédiatement l'équipe SOC.",
      priority: "haute",
    },
    {
      alertId: 2,
      label: "Redémarrage du TPE",
      detail: "Procéder à un reboot manuel du terminal.",
      priority: "moyenne",
    },
    {
      alertId: 3,
      label: "Surveillance continue",
      detail: "Monitorer la tendance toutes les 15 minutes.",
      priority: "basse",
    },
  ];

  const alertsTopManagement = [
    {
      id: 1,
      title: "Baisse de performance réseau",
      description: "30% de latence supplémentaire détectée.",
      severity: "élevée",
    },
    {
      id: 2,
      title: "Risque Opérationnel",
      description: "Incident détecté en production.",
      severity: "critique",
    },
    {
      id: 3,
      title: "Tendance de consommation",
      description: "Hausse dans les stations régionales.",
      severity: "moyenne",
    },
  ];

  const recommendationsTopManagement = [
    {
      alertId: 1,
      label: "Analyse réseau",
      detail: "Auditer routeurs & bande passante.",
      priority: "haute",
    },
    {
      alertId: 1,
      label: "Activation backup",
      detail: "Basculer vers l'infrastructure secondaire.",
      priority: "moyenne",
    },
    {
      alertId: 2,
      label: "Inspection urgente",
      detail: "Envoyer une équipe terrain.",
      priority: "critique",
    },
    {
      alertId: 3,
      label: "Planification logistique",
      detail: "Ajuster l’approvisionnement.",
      priority: "moyenne",
    },
  ];

  // -----------------------------
  // BUILD ITEMS FOR TICKER
  // -----------------------------
  useEffect(() => {
    const palette = theme.palette.afq || theme.palette;

    const alerts =
      persona === "gaz" || persona === "topmanagement"
        ? alertsTopManagement
        : alertsMonetique;

    const recs =
      persona === "gaz" || persona === "topmanagement"
        ? recommendationsTopManagement
        : recommendationsMonetique;

    // Build alert items
    const alertItems = alerts.map((alert) => ({
      id: `alert-${alert.id}`,
      type: "alert",
      icon: AlertTriangle,
      text: `${alert.title} – ${alert.description}`,
      severity: alert.severity,
      color:
        alert.severity === "critique"
          ? palette.error.main
          : alert.severity === "élevée"
          ? palette.warning.main
          : palette.info.main,
    }));

    // Build recommendations
    const recItems = recs.map((rec, idx) => ({
      id: `rec-${idx}`,
      type: "recommendation",
      icon: Sparkles,
      text: `${rec.label} – ${rec.detail}`,
      priority: rec.priority,
      color:
        rec.priority === "critique"
          ? palette.error.main
          : rec.priority === "haute"
          ? palette.warning.main
          : palette.success.main,
    }));

    // Mix
    const mixed = [...alertItems, ...recItems].sort(() => Math.random() - 0.5);
    setItems(mixed);
  }, [persona, theme]);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div
      style={{
        width: "100%",
        height: "40px",
        background: theme.palette.background.paper,
         backgroundColor: isDark ? "#051A2F" : "#F4F6FB",
        color: isDark ? "#E6F1FF" : "text.primary",
        borderBottom: `1px solid ${theme.palette.divider}`,
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "48px",
          animation: "scroll 30s linear infinite",
          whiteSpace: "nowrap",
        }}
      >
        {items.concat(items).map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "0 12px",
            }}
          >
            <item.icon size={15} color={item.color} />
            <span
              style={{
                fontSize: "13px",
                color: theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              {item.text}
            </span>

            {/* Severity/Priority Tag */}
            <span
              style={{
                fontSize: "10px",
                fontWeight: "bold",
                padding: "2px 6px",
                background: `${item.color}22`,
                color: item.color,
                borderRadius: "4px",
              }}
            >
              {item.type === "alert" ? item.severity : item.priority}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
