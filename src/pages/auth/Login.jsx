import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { showLoader, hideLoader } from "../../utils/LoadingScreenManager";
import * as Yup from "yup";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import { LogIn, User, Lock } from "lucide-react";
import { useAppTheme } from "../../context/ThemeContext";

//import ribbonBg from "../assets/logo/header-left-bg-interne-page.png";
import logo from "../../assets/logo/LoadingLogo.png";
import logoGaz from "../../assets/logo/logo-allogaz.png";
//import logoGaz from "../../assets/logo";
import { monetiqueBase, gazBase } from "../../theme/palette";


// import leftGreenEffect from "../../assets/patterns/left-green-effect.png";
// import intersect from "../../assets/patterns/intersect.png";
// import intersect2 from "../../assets/patterns/intersect-2.png";
// import intersect3 from "../../assets/patterns/intersect-3.png";

// -----------------------------------------------------------------------------
// Theme colors
// -----------------------------------------------------------------------------
const colors = {
  navy: "#0B2545",
  blue: "#134074",
  lime: "#8BC53F",
  orange: "#F17526",
  white: "#FFFFFF",
};

const colorsGaz = {
  alloBlue: "#1584C6",
  lightBlue: "#00A8E8",
  lime: "#8BC53F",
  white: "#FFFFFF",
};

const alpha = (hex, a) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------
export default function Login() {
  const navigate = useNavigate();
  const [isGazTheme, setIsGazTheme] = useState(false);
   const { setThemeMode } = useAppTheme();
  const location = useLocation();



  // Rotate between Monétique and Gaz theme every 5s
  useEffect(() => {
    const interval = setInterval(() => setIsGazTheme((p) => !p), 5000);
    return () => clearInterval(interval);
  }, []);
    const themeMode = isGazTheme ? gazBase : monetiqueBase;
  const currentColors = isGazTheme ? colorsGaz : colors;
  const currentLogo = isGazTheme ? logoGaz : logo;

  // ---------------------------------------------------------------------------
  // Formik setup
  // ---------------------------------------------------------------------------
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: true,
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Adresse e-mail invalide")
        .required("L’e-mail est requis"),
      password: Yup.string()
        .min(4, "Minimum 4 caractères")
        .required("Le mot de passe est requis"),
    }),
    onSubmit: async (values, { setSubmitting, setStatus }) => {
      setStatus(null);
      //try {
    //     await new Promise((r) => setTimeout(r, 800)); // Simulated delay
    //     const emailLC = values.email.toLowerCase();
    //     const isGaz = /\b(gaz|gas|direction-gaz|gaz-direction)\b/.test(emailLC);
    //     const businessUnit = isGaz ? "gaz" : "monetique";

    //     if (values.remember) {
    //       localStorage.setItem(
    //         "afq-demo-user",
    //         JSON.stringify({ email: values.email, businessUnit })
    //       );
    //     } else {
    //       localStorage.removeItem("afq-demo-user");
    //     }

    //     navigate(businessUnit === "gaz" ? "/persona-gaz" : "/persona-monetique");
    //   } catch {
    //     setStatus("Échec de l'authentification. Réessayez.");
    //   } finally {
    //     setSubmitting(false);
    // showLoader("gaz"); // Show Gaz loader before navigating
    // await new Promise((res) => setTimeout(res, 1200)); // Simulate delay
    setThemeMode(monetiqueBase);
    const currentPath = location.pathname;
      const isGaz = currentPath.includes("gaz");
      showLoader(isGaz ? "gaz" : "afriquia");
    
      const timer = setTimeout(() => hideLoader(), 1000);
      navigate("/monetique");
      return () => clearTimeout(timer);
      //}
    },
  });

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
      <div
     style={{
      display: "flex",
      flexDirection: "row",
      alignItems: "stretch",
      justifyContent: "space-between",
      minHeight: "100vh",     // ✅ makes it full screen
      width: "100%",         // ✅ full width
      overflow: "hidden",     // ✅ prevents scrollbars from patterns
      background: isGazTheme
        ? "#1584C6"
        : "radial-gradient(100% 800px at 20% 20%, #1e60b0 0%, transparent 60%), linear-gradient(135deg, #0B2545 0%, #134074 100%)",
      transition: "background 1s ease-in-out",
    }}
  >
    <Box
       sx={{
    height: "100vh", // ✅ ensures full vertical height
    width: "100vw", // ✅ ensures full horizontal width
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    overflow: "hidden",
    position: "relative",
    background: isGazTheme
      ? "#1584C6"
      : "radial-gradient(1200px 800px at 20% 20%, #1e60b0 0%, transparent 60%), linear-gradient(135deg, #0B2545 0%, #134074 100%)",
    transition: "background 1s ease-in-out",
      }}
    >
        {/* Render background icons */}
  {themeMode.background.icons.map((icon, index) => (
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
      {/* Left column: Login form */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
          position: "relative",
          zIndex: 10,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            width: "100%",
            maxWidth: 440,
            p: 4,
            borderRadius: 3,
            bgcolor: alpha("#FFFFFF", 0.1),
            backdropFilter: "blur(8px)",
            color: "#fff",
          }}
        >
          <Box textAlign="center" mb={3}>
            <User size={48} color={currentColors.lime} />
            <Typography variant="h6" fontWeight={800} mt={1}>
              Accédez à votre espace sécurisé
            </Typography>
          </Box>

          {/* Error / status */}
          {formik.status && (
            <Typography
              variant="body2"
              sx={{
                bgcolor: "rgba(255,0,0,0.1)",
                color: "#ffb3b3",
                p: 1.5,
                borderRadius: 2,
                mb: 2,
              }}
            >
              {formik.status}
            </Typography>
          )}

          {/* Form */}
          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Identifiant"
              variant="outlined"
              margin="normal"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              InputProps={{
                startAdornment: (
                  <Lock
                    size={18}
                    style={{
                      marginRight: 8,
                      color: isGazTheme ? colorsGaz.lime : colors.orange,
                    }}
                  />
                ),
              }}
              sx={{
                input: { color: "white" },
                label: { color: "rgba(255,255,255,0.8)" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                  "&:hover fieldset": {
                    borderColor: currentColors.lime,
                  },
                },
              }}
            />

            <TextField
              fullWidth
              id="password"
              name="password"
              label="Mot de passe"
              type="password"
              variant="outlined"
              margin="normal"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputProps={{
                startAdornment: (
                  <Lock
                    size={18}
                    style={{
                      marginRight: 8,
                      color: isGazTheme ? colorsGaz.lime : colors.orange,
                    }}
                  />
                ),
              }}
              sx={{
                input: { color: "white" },
                label: { color: "rgba(255,255,255,0.8)" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                  "&:hover fieldset": {
                    borderColor: currentColors.lime,
                  },
                },
              }}
            />

           {/* Remember me + Forgot password */}
<Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mt: 1,
    color: "white",
    fontSize: 14,
  }}
>
  <FormControlLabel
    control={
      <Checkbox
        name="remember"
        checked={formik.values.remember}
        onChange={formik.handleChange}
        sx={{
          color: "#fff",
          "&.Mui-checked": { color: currentColors.lime },
        }}
      />
    }
    label="Se souvenir de moi"
    sx={{
      color: "white",
      m: 0,
      "& .MuiFormControlLabel-label": {
        fontSize: 14,
      },
    }}
  />

  {/* Forgot password */}
  <Typography
    sx={{
      cursor: "pointer",
      textDecoration: "none",
      fontWeight: 500,
      color: "rgba(255,255,255,0.9)",
      "&:hover": {
        color: "#fff",
        textDecoration: "underline",
      },
    }}
    onClick={() => console.log("Mot de passe oublié ?")} // 🔥 link to your reset page later
  >
    Mot de passe oublié ?
  </Typography>
</Box>


            <Button
              fullWidth
              variant="contained"
              type="submit"
              disabled={formik.isSubmitting}
              sx={{
                mt: 3,
                py: 1.4,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 16,
                textTransform: "none",
                background: isGazTheme
                  ? `linear-gradient(135deg, #1584C6 0%, #1A9BD6 100%)`
                  : `linear-gradient(135deg, ${colors.orange} 0%, ${colors.orange} 100%)`,
                "&:hover": {
                  background: isGazTheme
                    ? `linear-gradient(135deg, #0f6da3 0%, #1584C6 100%)`
                    : `linear-gradient(135deg, #e66d23 0%, #d75d10 100%)`,
                },
              }}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={22} sx={{ color: "#fff" }} />
              ) : (
                <>
                  <LogIn size={20} style={{ marginRight: 8 }} /> Se connecter
                </>
              )}
            </Button>
          </form>
        </Paper>
      </Box>

      {/* Right column: Animated logo */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
          position: "relative",
        }}
      >
        <Box sx={{ position: "relative", width: 250, height: 250 }}>
          <img
            src={logo}
            alt="AFRIQUIA"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 140,
              height: 140,
              opacity: isGazTheme ? 0 : 1,
              transition: "opacity 1s ease-in-out",
            }}
          />
          <img
            src={logoGaz}
            alt="AFRIQUIA GAZ"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 340,
              height: 100,
              opacity: isGazTheme ? 1 : 0,
              transition: "opacity 1s ease-in-out",
            }}
          />
        </Box>

        <Typography
          variant="h6"
          fontWeight={800}
          mt={4}
          sx={{ color: "rgba(255,255,255,0.92)" }}
        >
          Système d'Analyse & Alerte Intelligent
        </Typography>
      </Box>
    </Box>
    </div>
  );
}
