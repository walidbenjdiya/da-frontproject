// src/theme/muiTheme.js
import { createTheme } from "@mui/material/styles";
import { monetiquePalettes, gazPalettes } from "./palette";

export const getMuiTheme = (brand = "monetique", mode = "light") => {
  const palettes =
    brand === "gaz" ? gazPalettes[mode] : monetiquePalettes[mode];

  return createTheme({
    palette: { mode, ...palettes },
    typography: {
      fontFamily: "'Inter', 'Roboto', sans-serif",
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10, padding: "10px 20px" },
        },
      },
    },
  });
};
