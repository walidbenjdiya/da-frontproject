// src/theme/globalStyles.js
import { GlobalStyles as MUIGlobalStyles } from "@mui/material";

export const GlobalStyles = () => (
     <MUIGlobalStyles
    styles={{
      html: {
        height: "100%",
        margin: 0,
        padding: 0,
      },
      body: {
        height: "100%",
        margin: 0,
        padding: 0,
        transition: "background-color 0.3s ease, color 0.3s ease",
      },
      "#root": {
        height: "100%",
        margin: 0,
        padding: 0,
      },
      "*": {
        boxSizing: "border-box",
      },
      a: {
        textDecoration: "none",
        color: "inherit",
      },
    }}
  />
);
