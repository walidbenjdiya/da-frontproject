//leave for notification Panel

import { Box, Drawer, Typography } from "@mui/material";
import  {getAlertIcon}  from "../../utils/icons/alertIcons";


const NotificationPanel = ({ open, onClose, alerts }) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 350, p: 2 }}>
        <Typography variant="h6" mb={2}>
          Notifications
        </Typography>

        {alerts.map((alert) => (
          <Box
            key={alert.id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1,
              borderBottom: "1px solid #eee",
            }}
          >
            {getAlertIcon(alert.type)}
            <Typography>{alert.message}</Typography>
          </Box>
        ))}
      </Box>
    </Drawer>
  );
};

export default NotificationPanel;
