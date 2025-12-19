import { Box, Grid, Paper, Typography } from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import MonetizationOn from "@mui/icons-material/MonetizationOn";
import BarChart from "@mui/icons-material/BarChart";



const StatsCarousel = ({ kpis }) => {
  const cards = [
    { icon: <ErrorIcon />, label: "Alertes critiques", value: kpis.critiques },
    { icon: <MonetizationOn />, label: "Impact financier", value: kpis.impact },
    { icon: <WarningIcon />, label: "Ouvertes", value: kpis.ouvertes },
    { icon: <BarChart />, label: "Blocages", value: kpis.blocages },
  ];

  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {cards.map((c, i) => (
        <Grid item xs={12} sm={6} md={3} key={i}>
          <Paper sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h4">{c.value}</Typography>
            <Typography variant="body2">{c.label}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCarousel;
