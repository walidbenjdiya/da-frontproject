import React, { useState, useEffect } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Avatar,
  useTheme,
  useMediaQuery,
  Typography,
  Switch,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";

import {
  Menu as MenuIcon,
  X as CloseIcon,
  Home,
  Gauge,
  List as ListIcon,
  ShieldAlert,
  Sparkles,
  LineChart,
  MessageCircle,
  Bell,
  Search,
  Shield,
  Sun,
  Moon,
} from "lucide-react";

import { usePayMode } from "../../context/PayModeContext";
import logoMonetique from "../../assets/logo/Afr.png";
import logoGaz from "../../assets/logo/afriquia-gaz-logo.png";
import NewsTicker from "./NewsTicker";
// Brand context (Gaz / Monétique)
import { useAppTheme } from "../../context/ThemeContext";
// Dark/light context
import { useAfqTheme } from "../../context/ThemeContext";
import { useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { getPageMeta } from "../../utils/pageMeta";
import { styled } from "@mui/material/styles";
import Logout from '@mui/icons-material/Logout';
import keycloak from "../../keycloak/keycloak";

/* ------------------------------------------------------------------
   CUSTOM SWITCH — Rounded, glowing, Afriquia-style
------------------------------------------------------------------- */
const AfqSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 22,
  padding: 0,

  "& .MuiSwitch-switchBase": {
    padding: 1,
    margin: 1,
    transitionDuration: "250ms",

    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: "#fff",

      "& + .MuiSwitch-track": {
        backgroundColor:
          theme.palette.mode === "dark" ? "#6DBE45" : "#0B2545",
        opacity: 1,
      },
    },
  },

  "& .MuiSwitch-thumb": {
    width: 18,
    height: 18,
    backgroundColor: theme.palette.mode === "dark" ? "#E9F1FA" : "#fff",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 0 4px rgba(255,255,255,0.3)"
        : "0 0 4px rgba(0,0,0,0.25)",
  },

  "& .MuiSwitch-track": {
    borderRadius: 26,
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.15)"
        : "rgba(0,0,0,0.15)",
    opacity: 1,
    boxSizing: "border-box",
    transition: theme.transitions.create(["background-color"], {
      duration: 450,
    }),
  },
}));

//

export default function Header({

  showAdminIcon = false,
  pageTitle = "",
  pageSubtitle = "",
}) {
  const locationPayMode = useLocation();
  const isOnMonetiqueRoot = locationPayMode.pathname === "/monetique";
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:899px)");
  const isDesktop = useMediaQuery("(min-width:900px)");

  // ✔️ Dark/Light mode from second context
  const { mode, toggleDarkMode } = useAfqTheme();
  const isDark = mode === "dark";

  // ✔️ Brand (gaz/monetique) from first context
  const { themeMode } = useAppTheme();
  const brand = themeMode === "gaz" ? "gaz" : "monetique";

  // ✔️ Logo based on brand
  const logo = brand === "gaz" ? logoGaz : logoMonetique;

  // Header UI State
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const location = useLocation();
  const { title: resolvedTitle, subtitle: resolvedSubtitle, breadcrumb } =
    getPageMeta(location.pathname);
  const { payMode, setPayMode } = usePayMode();
 


  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  const menuItems = [
    { path: "/monetique", label: "Accueil", icon: Home },
    { path: "/monetique/OverView", label: "Vue 360°", icon: Gauge },
    { path: "/monetique/feed", label: "Fil d'Actualités", icon: ListIcon },
    { path: "/monetique/anomalie", label: "Anomalie", icon: ShieldAlert },
    { path: "/monetique/recommendation", label: "Recommandation", icon: Sparkles },
    { path: "/monetique/prevision", label: "Prévisions", icon: LineChart },
    { path: "/monetique/chatbot", label: "Assistant IA", icon: MessageCircle },
  ];
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
   const handleClick = (event) => setAnchorEl(event.currentTarget);
  
const handleClose = () => {
    setAnchorEl(null);
  };
  
  const handleLogout=() => keycloak.logout();



  return (
    <>
      {/* HEADER */}
      <Box
      
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          background: "transparent",
        }}
      >
        <AppBar
          position="fixed"
          elevation={scrolled ? 3 : 0}
          sx={{
            backdropFilter: "blur(12px)",
            backgroundColor: isDark
              ? "rgba(11,37,69,0.7)"
              : "rgba(255,255,255,0.7)",
            transition: "all .2s ease",
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Toolbar sx={{ display: "flex", alignItems: "center", gap: 1 }}>

            {/* LOGO */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <img
                src={logo}
                alt="Logo"
                style={{
                  height: scrolled ? 40 : 48,
                  width: "auto",
                  minWidth: "80px",
                  transition: "height 0.2s ease",
                  filter: isDark ? "brightness(0) invert(1)" : "none",
                }}
              />
            </Box>

            {/* MENU BUTTON */}
            <IconButton
              onClick={() => setMenuOpen(true)}
              sx={{
                bgcolor: theme.palette.secondary.main,
                color: "#fff",
                "&:hover": { bgcolor: theme.palette.secondary.dark },
              }}
            >
              <MenuIcon size={22} />
            </IconButton>
            {/* PAGE TITLE + SUBTITLE */}
            {isDesktop && (<Box
              sx={{
                mt: isMobile ? 1 : 0,
                px: 3,
                py: 2,
              }}
            >
              <Box
                sx={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: isDark ? "#F3F4F6" : "#0B2545",
                  mb: 0.5,
                  textTransform: "capitalize",
                }}
              >
                {resolvedTitle}
              </Box>

              {resolvedSubtitle && (
                <Box
                  sx={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: isDark
                      ? "rgba(255,255,255,0.6)"
                      : "rgba(11,37,69,0.6)",
                  }}
                >
                  {resolvedSubtitle}
                </Box>
              )}
            </Box>)}


            {/* SPACER */}
            <Box flex={1} />



            {/* RIGHT: SHOW SWITCH ONLY ON /monetique */}
            {isDesktop && isOnMonetiqueRoot && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.3,
                  p: 1,
                  borderRadius: "999px",
                  background: isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.04)",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "13px",
                    opacity: payMode === "pre" ? 1 : 0.4,
                    color: isDark ? "#E9F1FA" : "#0B2545",
                    transition: "0.25s",
                  }}
                >
                  Prépayé
                </Typography>

                <AfqSwitch
                  checked={payMode === "post"}
                  onChange={(e) =>
                    setPayMode(e.target.checked ? "post" : "pre")
                  }
                />

                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "13px",
                    opacity: payMode === "post" ? 1 : 0.4,
                    color: isDark ? "#E9F1FA" : "#0B2545",
                    transition: "0.25s",
                  }}
                >
                  Postpayé
                </Typography>
              </Box>
            )}

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

              {/* DESKTOP SEARCH */}
              {isDesktop && (
                <Box sx={{ position: "relative" }}>
                  <TextField
                    size="small"
                    placeholder="Rechercher..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    sx={{
                      width: 280,
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />
                  <Search
                    size={18}
                    style={{
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      opacity: 0.6,
                    }}
                  />
                </Box>
              )}

              {/* MOBILE SEARCH */}
              {isMobile && (
                <IconButton onClick={() => setShowMobileSearch((s) => !s)}>
                  <Search size={22} />
                </IconButton>
              )}

              {/* ADMIN ICON */}
              {showAdminIcon && (
                <IconButton onClick={() =>
                  (window.location.href = "/monetique")
                }>
                  <Shield color={theme.palette.primary.main} />
                </IconButton>
              )}

              {/* NOTIFICATIONS */}
              <IconButton>
                <Bell color={theme.palette.primary.main} />
              </IconButton>

              {/* THEME TOGGLE */}
              <IconButton onClick={toggleDarkMode}>
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </IconButton>

              {/* USER AVATAR */}
              {/* <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: theme.palette.primary.light,
                  cursor: "pointer",
                }}
              >
                U
              </Avatar> */}
              ///
              
      <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
          >
            <Avatar sx={{ width: 32, height: 32 }}>M</Avatar>
          </IconButton>
        </Tooltip>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        
        
        
        
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    
              ///
            </Box>
          </Toolbar>
        </AppBar>

        {/* NEWS TICKER */}
        <Box
          sx={{
            position: "fixed",
            top:
              isMobile
                ? showMobileSearch
                  ? theme.mixins.toolbar.minHeight + 56
                  : theme.mixins.toolbar.minHeight
                : theme.mixins.toolbar.minHeight,
            left: 0,
            right: 0,
            zIndex: 90,
            mt: 3,
          }}
        >
          <NewsTicker
            isDark={isDark}
            persona={brand === "gaz" ? "topmanagement" : "monetique"}
          />
        </Box>

      </Box>





      {/* MOBILE SEARCH BAR BELOW HEADER */}
      {isMobile && showMobileSearch && (
        <Box
          sx={{
            width: "100%",
            px: 2,
            py: 1,
            mt: 8,
            backgroundColor: theme.palette.background.default,
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Rechercher..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
          />
        </Box>
      )}

      {/* DRAWER + MENU */}
      <Drawer
        anchor="left"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        PaperProps={{
          sx: {
            width: 310,
            background: isDark
              ? "linear-gradient(180deg, #0B2545 0%, #0E315E 100%)"
              : "linear-gradient(180deg, #ffffff, #f6f6f6)",
            p: 0,
            boxShadow: "4px 0 20px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(0,0,0,0.08)",
            background: isDark
              ? "linear-gradient(90deg, #0B2545, #0E315E)"
              : "linear-gradient(90deg, #ffffff, #fafafa)",
            overflowY: "hidden",
          }}
        >
          <Box sx={{ fontSize: 20, fontWeight: 700, color: isDark ? "#fff" : "#0B2545" }}>
            Menu
          </Box>

          <IconButton onClick={() => setMenuOpen(false)}>
            <CloseIcon color={isDark ? "#fff" : "#0B2545"} />
          </IconButton>
        </Box>

        <List sx={{ mt: 1 }}>
          {menuItems.map((item, idx) => {
            const Icon = item.icon;

            const colors = [
              "#4CAF50",
              "#0A4D9C",
              "#FF6F00",
              "#DD1F26",
              "#F6B300",
              "#0099DD",
              "#7F3DFF",
            ];

            return (
              <ListItemButton
                key={idx}
                onClick={() => (window.location.href = item.path)}
                sx={{
                  px: 3,
                  py: 1.7,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  "&:hover": {
                    background: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.04)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    backgroundColor: colors[idx],
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} color="#fff" />
                </Box>

                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: isDark ? "rgba(255,255,255,0.9)" : "#0B2545",
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Box
          sx={{
            mt: "auto",
            p: 2.5,
            fontSize: 13,
            fontWeight: 500,
            opacity: 0.6,
            borderTop: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          Système d’Alerte Intelligent
        </Box>
      </Drawer>
    </>
  );
}
