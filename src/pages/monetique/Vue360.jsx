import KpiOrbit from "../../components/charts/KpiOrbit";
import { DollarSign, Users, ShieldAlert, Sparkles, AlertTriangle, ShieldAlertIcon } from "lucide-react";
import logo from "../../assets/logo/Orange-Simbolo-650x366.png";
import motif from "../../assets/patterns/motif.png";
import { BarChart2 } from "lucide-react";
import ClientConsumptionCard from "../../components/ClientConsumptionCard";
import StationsMapCard from "../../components/StationsMapCard";
import RecentAlertsCard from "../../components/RecentAlertsCard";
import { Box } from "@mui/material";


const kpis = [
  {
    id: 1,
    title: "CHIFFRE D'AFFAIRES",
    subtitle: "2025",
    value: "12.7M DH",
    progress: 82,
    color: "#F4B000",
    icon: DollarSign,
    position: "top",
    trend: "+18.3%",
    isPositive: true,
  },
  {
    id: 2,
    title: "CLIENTS ACTIFS",
    subtitle: "",
    value: "6",
    progress: 64,
    color: "#0EA5E9",
    icon: Users,
    position: "topLeft",
    trend: "+2",
    isPositive: true,
  },
  {
    id: 3,
    title: "BUDGET ESTIMÉ",
    subtitle: "2025",
    value: "850K DH",
    progress: 45,
    color: "#22C55E",
    icon: BarChart2,
    position: "topRight",
  },
  {
    id: 4,
    title: "RECOMMANDATIONS",
    subtitle: "IA-2025",
    value: "15",
    progress: 70,
    color: "#0EA5E9",
    icon: Sparkles,
    position: "bottomLeft",
    badge: "Nouveau",
    badgeColor: "#0EA5E9",
  },
  {
    id: 5,
    title: "TRANSACTIONS",
    subtitle: "SUSPECTES-2025",
    value: "23",
    progress: 30,
    color: "#F97316",
    icon: AlertTriangle,
    position: "bottomRight",
  },
  {
    id: 6,
    title: "FRAUDES DÉTECTÉES",
    subtitle: "2025",
    value: "7",
    progress: 50,
    color: "#22C55E",
    icon: ShieldAlertIcon,
    position: "bottom",
  },
];
const consumption = [
    { label: "ONCF", value: 91, color: "#0C3559" },
    { label: "Royal Air Maroc", value: 88, color: "#1E40AF" },
    { label: "Orange Maroc", value: 85, color: "#F97316" },
    { label: "Maroc Telecom", value: 72, color: "#FACC15" },
    { label: "Société Générale", value: 68, color: "#0EA5E9" },
    { label: "CTM Transport", value: 45, color: "#22C55E" },
  ];

  const stations = [
  { name: "Casablanca", lat: 33.57, lng: -7.59, value: 85 },  // Yellow
  { name: "Agadir", lat: 30.42, lng: -9.58, value: 72 },       // Blue
  { name: "Marrakech", lat: 31.63, lng: -7.99, value: 55 },    // Purple
];

  const alerts = [
    { type: "fraude", title: "Fraude", message: "Transaction suspecte détectée", time: "Il y a 5 min" },
    { type: "plafond", title: "Plafond", message: "Plafond atteint - Centre Transport", time: "Il y a 15 min" },
    { type: "recommandation", title: "Recommandation", message: "Augmentation de plafond suggérée", time: "Il y a 1h" },
  ];


export default function Vue360() {
  return (
    <Box mt={15} >
    <KpiOrbit
      kpis={kpis}
      logo={logo}
      motif={motif}
      isDark={false}
    />
        <Box mt={35}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "20px",
        padding: "30px",
      }}
    >
      <ClientConsumptionCard data={consumption} />
      <StationsMapCard stations={stations} />
      <RecentAlertsCard alerts={alerts} />
    </Box>
    </Box>
  );
}
