import { Box, CircularProgress, Typography } from "@mui/material";
import logoUsa from "../../assets/usa-sphere-flag-logo.png";

export default function SplashScreen() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          component="img"
          src={logoUsa}
          alt="United States"
          sx={{
            width: { xs: 92, sm: 112 },
            height: { xs: 92, sm: 112 },
            objectFit: "contain",
            filter: "drop-shadow(0 22px 34px rgba(37, 99, 235, 0.28))",
          }}
        />

        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h6">US Population Dashboard</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Loading World Bank data experience
          </Typography>
        </Box>

        <CircularProgress size={28} thickness={4} />
      </Box>
    </Box>
  );
}
