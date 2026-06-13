import { Box, Stack, Typography } from "@mui/material";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import logoUsa from "../../assets/usa-sphere-flag-logo.png";

const navItems = [
  {
    label: "Dashboard",
    icon: <DashboardRoundedIcon fontSize="small" />,
    active: true,
  },
  {
    label: "Population",
    icon: <AnalyticsRoundedIcon fontSize="small" />,
  },
];

export default function Sidebar({ width = 280 }) {
  return (
    <Box
      sx={{
        display: { xs: "none", lg: "flex" },
        width,
        height: "100vh",
        position: "fixed",
        inset: "0 auto 0 0",
        flexDirection: "column",
        borderRight: "1px solid rgba(148, 163, 184, 0.18)",
        color: "#e2e8f0",
        background:
          "linear-gradient(180deg, #0f172a 0%, #111827 46%, #0b1120 100%)",
        p: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          mb: 5,
        }}
      >
        <Box
          component="img"
          src={logoUsa}
          alt="United States"
          sx={{
            width: 46,
            height: 46,
            objectFit: "contain",
            filter: "drop-shadow(0 10px 16px rgba(0, 0, 0, 0.28))",
          }}
        />

        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 0,
            color: "#f8fafc",
          }}
        >
          World Data
        </Typography>
      </Box>

      <Stack spacing={1}>
        {navItems.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              px: 1.75,
              py: 1.5,
              borderRadius: 2,
              color: item.active ? "#ffffff" : "#cbd5e1",
              bgcolor: item.active ? "rgba(37, 99, 235, 0.18)" : "transparent",
              border: item.active
                ? "1px solid rgba(96, 165, 250, 0.28)"
                : "1px solid transparent",
              cursor: "default",
              transition: "160ms ease",
              "&:hover": {
                bgcolor: item.active
                  ? "rgba(37, 99, 235, 0.2)"
                  : "rgba(255, 255, 255, 0.06)",
              },
            }}
          >
            {item.icon}
            <Typography fontWeight={item.active ? 700 : 600}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Box
        sx={{
          mt: "auto",
          p: 2,
          borderRadius: 2,
          border: "1px solid rgba(148, 163, 184, 0.18)",
          bgcolor: "rgba(15, 23, 42, 0.52)",
        }}
      >
        <Typography variant="caption" color="#94a3b8" fontWeight={700}>
          API Source
        </Typography>
        <Typography variant="body2" color="#e2e8f0" sx={{ mt: 0.5 }}>
          World Bank SP.POP.TOTL
        </Typography>
      </Box>
    </Box>
  );
}
