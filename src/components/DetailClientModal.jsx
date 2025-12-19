import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Box,
  Typography,
  Divider,
  Paper,
  useTheme,
} from "@mui/material";
import useSWR from "swr";
import { request } from "../utils/apiHelperReporting";

import LineChartCaMensuel from "./charts/LineChartCaMensuel";
import PieChartCaParProduit from "./charts/PieChartCaParProduit";
import BarChartTopStations from "./charts/BarChartTopStations";
import CircularChartTypeCarte from "./charts/CircularChartTypeCarte";
import { X } from "lucide-react";

const fetchClientDetails = (url) => request(url);

export default function DetailClientModal({ open, clientId, onClose, client }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { name, caTotal } = client || {};

  const { data, error, isLoading } = useSWR(
    open && clientId ? `/api/details/${clientId}` : null,
    fetchClientDetails,
    { revalidateOnFocus: false }
  );

  const cardStyle = {
    p: 1,
    height: "100%",
    borderRadius: 3,
    background: isDark
      ? "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"
      : "linear-gradient(180deg, #ffffff, #f8fafc)",
    border: `1px solid ${
      isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.06)"
    }`,
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: "60vw",
          maxWidth: "60vw",
        },
      }}
    >
        <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
        }}
      >
        <Box>
          <Typography fontSize={18} fontWeight={700}>
            Détails du client
          </Typography>
          <Typography fontSize={13} color="text.secondary">
            Client : {name}
          </Typography>
        </Box>

        <Box
          onClick={onClose}
          sx={{
            cursor: "pointer",
            p: 1,
            borderRadius: 1,
            "&:hover": {
              background: "rgba(0,0,0,0.05)",
            },
          }}
        >
          <X size={18} />
        </Box>
      </DialogTitle>

   <DialogContent dividers sx={{ width: "100%" }}>
      {isLoading && <Typography>Chargement…</Typography>}
      {error && (
        <Typography color="error">
          Erreur lors du chargement
        </Typography>
      )}

      {data && (
        <>
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              mb: 3,
            }}
          >
            

            <Box sx={{ width: { xs: "100%", md: "calc(50% - 12px)" } }}>
              <Paper sx={{ ...cardStyle, textAlign: "center" }}>
                <Typography variant="caption" color="text.secondary">
                  Cartes actives
                </Typography>
                <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
                  {data.cartesActives.cartesActives} /{" "}
                  {data.cartesActives.cartesTotal}
                </Typography>
                <Typography color="text.secondary">
                  {data.cartesActives.pctCartesActives} %
                </Typography>
              </Paper>
            </Box>
             <Box sx={{ width: { xs: "100%", md: "calc(50% - 12px)" } }}>
  <Paper sx={{ ...cardStyle, textAlign: "center" }}>
    <Typography variant="caption" color="text.secondary">
      CA Total
    </Typography>

    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
      {client?.caTotal
        ? client.caTotal.toLocaleString("fr-FR")
        : "—"}
      <Box
        component="span"
        sx={{
          ml: 1,
          fontSize: 30,
          fontWeight: 800,
          
        }}
      >
        MAD
      </Box>
    </Typography>
  </Paper>
</Box>

          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* CHARTS – BOX ONLY, 2x2 DESKTOP / 1x1 MOBILE */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              width: "100%",
            }}
          >
            <Box sx={{ width: { xs: "100%", md: "calc(50% - 12px)" } }}>
              <Paper sx={cardStyle}>
                <Typography fontWeight={700} fontSize={14} mb={1} >
                  Évolution mensuelle du chiffre d’affaires
                </Typography>
               
                <LineChartCaMensuel data={data.caMensuel}  />
              </Paper>
            </Box>

            <Box sx={{ width: { xs: "100%", md: "calc(50% - 12px)" } }}>
              <Paper sx={cardStyle}>
                <Typography fontWeight={700} fontSize={14} mb={1}>
                  Répartition par type de produit
                </Typography>
            
                <PieChartCaParProduit data={data.caParProduit} />
              </Paper>
            </Box>

            <Box sx={{ width: { xs: "100%",md: "calc(50% - 12px)"  }  }}>
              <Paper sx={cardStyle}>
                <Typography fontWeight={700} fontSize={14} mb={1} mr={0} ml={0}>
                   TOP5 Station Par CA
                </Typography>
              
                <BarChartTopStations data={data.topStations} />
              </Paper>
            </Box>
              <Box sx={{ width: { xs: "100%", md: "calc(50% - 12px)" } }}>
              <Paper sx={cardStyle}>
                <Typography fontWeight={700} fontSize={14} mb={1}>
                  CA par Type de Carte
                </Typography>
                
                <CircularChartTypeCarte
                  data={data.caParTypeCarte}
                />
              </Paper>
            </Box>

          
          </Box>
        </>
      )}
    </DialogContent>
    </Dialog>
  );
}


