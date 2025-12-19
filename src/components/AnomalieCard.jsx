// AnomalieCard.jsx
import { Box, Typography, Paper, Chip, IconButton } from "@mui/material";
import { Heart, MessageCircle, Eye } from "lucide-react";
import React, { useState } from "react";
import { PlusCircle  } from "lucide-react";


export default function AnomalieCard({ item }) {
  const [likes, setLikes] = useState(item.likes);
  const [liked, setLiked] = useState(false);

  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 2,
        mb: 2,
        borderLeft: `4px solid ${item.riskColor}`,
        cursor: "pointer",
        transition: "0.2s",
        "&:hover": { backgroundColor: "rgba(0,0,0,0.03)" }
      }}
    >
      {/* HEADER ROW */}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label={item.severity}
            size="small"
            sx={{
              bgcolor: `${item.riskColor}22`,
              color: item.riskColor,
              fontWeight: 700,
              textTransform: "capitalize"
            }}
          />
          <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
        </Box>

        {item.status && (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 0.4,
      color: "#EAB308", // gold/yellow
      fontSize: 12,
      fontWeight: 600,
    }}
  >
    <PlusCircle size={15} strokeWidth={2} />
  </Box>
)}

      </Box>

      {/* DESCRIPTION */}
      <Typography sx={{ mt: 1, fontSize: 14, opacity: 0.8 }}>
        {item.description}
      </Typography>

      {/* FOOTER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mt: 2,
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", gap: 2 }}>
          <Typography sx={{ fontSize: 12, opacity: 0.7 }}>
            {item.date}
          </Typography>
          <Typography sx={{ fontSize: 12, opacity: 0.7 }}>
            {item.time}
          </Typography>
          <Typography sx={{ fontSize: 12, opacity: 0.7 }}>
            {item.severity}
          </Typography>
        </Box>

        {/* ACTIONS */}
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          {/* LIKE */}
          <Box
            onClick={() => {
              setLiked(!liked);
              setLikes((n) => (liked ? n - 1 : n + 1));
            }}
            sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}
          >
            <Heart size={16} color={liked ? "red" : "#666"} fill={liked ? "red" : "none"} />
            <Typography sx={{ fontSize: 12 }}>{likes}</Typography>
          </Box>

          {/* COMMENT */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <MessageCircle size={16} />
            <Typography sx={{ fontSize: 12 }}>{item.comments}</Typography>
          </Box>

          {/* VIEWS */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Eye size={16} />
            <Typography sx={{ fontSize: 12 }}>{item.views}</Typography>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
