import { Box, Chip, IconButton, Tooltip, Typography } from "@mui/material";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import logoUsa from "../../assets/usa-sphere-flag-logo.png";

export default function Topbar({ mode, onToggleColorMode }) {
  const isDark = mode === "dark";

  return (
    <Box
      sx={{
        minHeight: 72,
        bgcolor: isDark ? "rgba(17, 24, 39, 0.86)" : "rgba(255, 255, 255, 0.86)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        px: { xs: 2, sm: 3, md: 4 },
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          minWidth: 0,
        }}
      >
        <Box
          component="img"
          src={logoUsa}
          alt="United States"
          sx={{
            display: { xs: "block", lg: "none" },
            width: 42,
            height: 42,
            objectFit: "contain",
            filter: "drop-shadow(0 8px 12px rgba(15, 23, 42, 0.16))",
          }}
        />
        <Box>
          <Typography variant="h6" sx={{ fontSize: { xs: 18, sm: 20 } }}>
            US Population Dashboard
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "block", sm: "none" } }}
          >
            World Bank API
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Chip
          icon={<ApiRoundedIcon />}
          label="World Bank API"
          variant="outlined"
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            borderColor: isDark
              ? "rgba(96, 165, 250, 0.32)"
              : "rgba(37, 99, 235, 0.22)",
            bgcolor: isDark
              ? "rgba(96, 165, 250, 0.12)"
              : "rgba(37, 99, 235, 0.06)",
            color: isDark ? "primary.light" : "primary.dark",
            fontWeight: 700,
          }}
        />

        <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
          <IconButton
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={onToggleColorMode}
            sx={{
              width: 40,
              height: 40,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: isDark ? "rgba(255, 255, 255, 0.06)" : "#ffffff",
              color: isDark ? "#facc15" : "#1e293b",
              "&:hover": {
                bgcolor: isDark
                  ? "rgba(255, 255, 255, 0.1)"
                  : "rgba(15, 23, 42, 0.04)",
              },
            }}
          >
            {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
