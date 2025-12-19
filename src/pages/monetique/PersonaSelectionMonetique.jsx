import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Building2, Fuel, UserCheck } from "lucide-react";
import { Box, Typography, Paper } from "@mui/material";
import { useAppTheme } from "../../context/ThemeContext";

import carteAccess from "../../assets/cards/carte-access-slide-1.png";
import carteConfort from "../../assets/cards/carte-confort-slide.png";
import carteFirm from "../../assets/cards/carte-firm-slide.png";
import carteFree from "../../assets/cards/carte-free-slide.png";
import carteOne from "../../assets/cards/carte-ease-one-slide.png";

const cardImages = [
  carteAccess,
  carteConfort,
  carteFirm,
  carteFree,
  carteOne,
];

// 🔄 Small rotating card in corner
const RotatingCardImage = ({ personaId }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(
    (personaId - 1) % cardImages.length
  );
  const intervalRef = React.useRef(null);

  useEffect(() => {
    const offset = (personaId - 1) * 2000;
    const timeout = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex(
          (prevIndex) => (prevIndex + 1) % cardImages.length
        );
      }, 5000);
    }, offset);

    return () => {
      clearTimeout(timeout);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [personaId]);

  return (
    <Box
      sx={{
        position: "absolute",
        top: "16px",
        left: "-25px",
        width: "80px",
        height: "50px",
        zIndex: 10,
      }}
    >
      {cardImages.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Card ${index + 1}`}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: index === currentImageIndex ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
          }}
        />
      ))}
    </Box>
  );
};

export default function PersonaSelectionMonetique() {
  const navigate = useNavigate();
  const { themeMode } = useAppTheme(); // ✅ Get current theme

  const personas = [
    {
      id: 1,
      title: "Personna Client",
      subtitle: "Monétique Orange",
      icon: User,
      color: themeMode.secondary.main,
      route: "/overview",
      enabled: true,
    },
    {
      id: 2,
      title: "Personna Direction",
      subtitle: "Monétique Afriquia",
      icon: Building2,
      color: themeMode.primary.main,
      route: "/administration",
      enabled: true,
    },
    {
      id: 3,
      title: "Personna Station",
      subtitle: "Station Afriquia",
      icon: Fuel,
      color: "#00A8E8",
      route: "/blank-station",
      enabled: false,
    },
    {
      id: 4,
      title: "Personna Client",
      subtitle: "OnSite",
      icon: UserCheck,
      color: "#8BC53F",
      route: "/blank-onsite",
      enabled: false,
    },
  ];

  const handlePersonaClick = (persona) => {
    if (persona.enabled) navigate(persona.route);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: themeMode.background.default, // ✅ Use theme gradient
        transition: "background 1s ease-in-out",
      }}
    >
      {/* ✅ Background icons from theme */}
      {themeMode.background.icons?.map((icon, index) => (
        <img
          key={index}
          src={icon.src}
          alt=""
          style={{
            position: "absolute",
            pointerEvents: "none",
            zIndex: 1,
            transition: "opacity 1s ease-in-out",
            ...icon.style,
          }}
        />
      ))}

      {/* Main content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          width: "100%",
          maxWidth: "1200px",
          p: 4,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: "rgba(255,255,255,0.95)",
            fontWeight: 700,
            mb: 2,
            letterSpacing: "-0.5px",
          }}
        >
          Sélectionner votre Profil
        </Typography>

        <Typography
          sx={{
            color: "rgba(255,255,255,0.75)",
            fontSize: 18,
            mb: 8,
            letterSpacing: "0.3px",
          }}
        >
          Choisissez le profil correspondant à votre rôle
        </Typography>

        {/* Persona grid */}
        <Box
          className="persona-grid"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
            maxWidth: "1400px",
            mx: "auto",
          }}
        >
          {personas.map((persona) => {
            const Icon = persona.icon;
            return (
              <Paper
                key={persona.id}
                onClick={() => handlePersonaClick(persona)}
                sx={{
                  p: "48px 32px",
                  borderRadius: 3,
                  position: "relative",
                  cursor: persona.enabled ? "pointer" : "not-allowed",
                  opacity: persona.enabled ? 1 : 0.5,
                  border: "2px solid rgba(255,255,255,0.12)",
                  bgcolor: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s ease",
                  "&:hover": persona.enabled
                    ? {
                        transform: "translateY(-8px) scale(1.02)",
                        borderColor: persona.color,
                        background: "rgba(255,255,255,0.12)",
                        boxShadow: `0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 3px ${persona.color}40`,
                      }
                    : {},
                }}
              >
                {/* "Coming Soon" badge */}
                {!persona.enabled && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      background: "rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.9)",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: "uppercase",
                    }}
                  >
                    Bientôt
                  </Box>
                )}

                {/* Small rotating cards */}
                {persona.enabled && (
                  <RotatingCardImage personaId={persona.id} />
                )}

                {/* Icon circle */}
                <Box
                  sx={{
                    width: 96,
                    height: 96,
                    borderRadius: "50%",
                    background: `${persona.color}20`,
                    border: `3px solid ${persona.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 3,
                    transition: "all 0.3s ease",
                  }}
                >
                  <Icon size={48} color={persona.color} strokeWidth={2} />
                </Box>

                {/* Title */}
                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(255,255,255,0.95)",
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  {persona.title}
                </Typography>

                {/* Subtitle */}
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 15,
                    fontWeight: 500,
                  }}
                >
                  {persona.subtitle}
                </Typography>
              </Paper>
            );
          })}
        </Box>

        {/* Footer */}
        <Typography
          sx={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 14,
            mt: 8,
            fontStyle: "italic",
          }}
        >
          Système d'Analyse et Alerte Intelligent AFRIQUIA
        </Typography>
      </Box>
    </Box>
  );
}
