import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import InfoIcon from "@mui/icons-material/Info";

export const getAlertIcon = (severity) => {
  switch (severity) {
    case "critical":
      return <ErrorIcon color="error" />;
    case "warning":
      return <WarningIcon color="warning" />;
    default:
      return <InfoIcon color="info" />;
  }
};
