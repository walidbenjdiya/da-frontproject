
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  InputBase,
  Pagination,
  CircularProgress
} from "@mui/material";
import { Search, TrendingUp, TrendingDown, Minus, Building } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";
import { fetcher } from "../utils/apiHelperReporting";
import useSWR from "swr";
import { useState } from "react";
import DetailClientModal from "./DetailClientModal";

export default function ClientList() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const [openDetails, setOpenDetails] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [selectedClient, setSelectedClient] = useState({
    id:null,
    name: null,
    caTotal: null,
  });



  const { data, error, isLoading } = useSWR(
    "/api/post/clients",
    fetcher,
    { revalidateOnFocus: false }
  );

  const [page, setPage] = useState(1);
  const pageSize = 10;

  if (isLoading) return<Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 200,          // adjust to your card height
    }}
  >
   <CircularProgress
    size={28}
    thickness={4}
    sx={{ color: "text.secondary" }}
  />
  
  </Box>;
  if (error) return <div>Erreur lors du chargement des clients</div>;

  // Guarantee array
  const list = Array.isArray(data) ? data : [data];

  // Transform API → table row fields
  const clients = list.map((c) => ({
    clientId: c.clientId,
    nomClient: c.clientName || null,
    caTotal: c.ca,
    consommationPourcentage: Math.max(
      100,
      
    ),
    nbCartes: c.cartes,
    tendancePourcentage: Number(c.evolution_ca_pct)?.toFixed(1),
    niveauRisque: c.risque
  }));

  // Pagination slice
  const totalPages = Math.ceil(clients.length / pageSize);
  const pagedClients = clients.slice((page - 1) * pageSize, page * pageSize);

  // Helpers
  const getTrendIcon = (value) => {
    if (value > 0) return <TrendingUp size={16} color="#4CAF50" />;
    if (value < 0) return <TrendingDown size={16} color="#E63946" />;
    return <Minus size={16} color="#94a3b8" />;
  };

  const riskColors = {
    Faible: "#4CAF50",
    Moyen: "#E67E22",
    Elevé: "#E63946",
    Critique: "#8B0000"
  };

  return (
    <Box
      sx={{
        mt: 4,
        mb: 2,
        p: 3,
        borderRadius: "18px",
        background: isDark ? "rgba(255,255,255,0.06)" : "#fff",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"
          }`,
        boxShadow: isDark
          ? "0 4px 12px rgba(0,0,0,0.35)"
          : "0 2px 8px rgba(0,0,0,0.08)"
      }}
    >
      {/* HEADER */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          Liste des Clients
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 1,
            borderRadius: 2,
            background: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0"
              }`,
            width: 260
          }}
        >
          <Search size={16} color="#64748b" />
          <InputBase placeholder="Rechercher..." sx={{ width: "100%" }} />
        </Box>
      </Box>

      {/* TABLE */}
      <Box sx={{ width: "100%", overflowX: "auto" }}>
        <Table sx={{ borderSpacing: "0 10px", borderCollapse: "separate" }}>
          <TableHead>
            <TableRow>
              {[
                "Client",
                "CA Total (MDH)",
                "Consommation",
                "Cartes",
                "Tendance",
                "Risque",
                "Actions"
              ].map((h, idx) => (
                <TableCell
                  key={idx}
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#64748b",
                    borderBottom: "none"
                  }}
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {pagedClients.map((c, idx) => (
              <TableRow
                key={`${c.clientId}-${idx}`}
                sx={{
                  background: isDark
                    ? "rgba(255,255,255,0.04)"
                    : "#f8fafc",
                  "&:hover": {
                    background: isDark
                      ? "rgba(255,255,255,0.08)"
                      : "#f1f5f9"
                  }
                }}
              >
                <TableCell sx={{ py: 2.5 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: 1,
                        background: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 18,
                      }}
                    >
                      <Building size={18} />
                    </Box>

                    <Box>

                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: "14px",
                          color: isDark ? "rgba(233,241,250,0.5)" : "#94a3b8",
                        }}
                      >
                        {c.nomClient == null ? "Client" : c.nomClient}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "6px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: isDark ? "#E9F1FA" : "#0B2545",
                        letterSpacing: "0.2px",
                      }}
                    >
                      {c.caTotal?.toLocaleString("fr-FR")}
                    </Typography>


                  </Box>
                </TableCell>


                {/* CONSOMMATION */}
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      sx={{
                        flex: 1,
                        height: 6,
                        borderRadius: 2,
                        background: isDark
                          ? "rgba(255,255,255,0.1)"
                          : "#e2e8f0"
                      }}
                    >
                      <Box
                        sx={{
                          width: `${c.consommationPourcentage}%`,
                          height: "100%",
                          background: "#0B2545"
                        }}
                      />
                    </Box>

                    <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                      {c.consommationPourcentage}%
                    </Typography>
                  </Box>
                </TableCell>

                {/* CARTES */}
                <TableCell sx={{ fontSize: 14 }}>{c.nbCartes}</TableCell>

                {/* TENDANCE */}
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {getTrendIcon(c.tendancePourcentage)}
                    <Typography sx={{ fontSize: 13 }}>
                      {c.tendancePourcentage}%
                    </Typography>
                  </Box>
                </TableCell>

                {/* RISQUE */}
                <TableCell>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "12px",
                      border: `1px solid ${riskColors[c.niveauRisque] || "#999"
                        }40`,
                      background: `${riskColors[c.niveauRisque] || "#999"
                        }20`,
                      color: riskColors[c.niveauRisque] || "#999",
                      fontSize: 12,
                      fontWeight: 600
                    }}
                  >
                    {c.niveauRisque}
                  </Box>
                </TableCell>

                {/* ACTION BUTTON */}
                <TableCell align="right">
                  <button
                    style={{
                      padding: "8px 14px",
                      borderRadius: 6,
                      border: "1px solid #ddd",
                      background: "transparent",
                      cursor: "pointer"
                    }}
                    onClick={() => {
                      setSelectedClientId(c.clientId);
                      setSelectedClient({
                        id:c.clientId,
                        name: c.nomClient,
                        caTotal: c.caTotal,
                      });
                      setOpenDetails(true);
                    }}
                  >
                    Voir détails
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {/* PAGINATION */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 3
        }}
      >
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
          shape="rounded"
        />
      </Box>
      <DetailClientModal
        open={openDetails}
        clientId={selectedClientId}
        client={selectedClient}
        onClose={() => {
          setOpenDetails(false);
          setSelectedClientId(null);
        }}
      />

    </Box>
  );
}
