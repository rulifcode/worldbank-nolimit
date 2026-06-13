import { Box, Chip, Typography } from "@mui/material";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import logoUsa from "../../assets/usa-sphere-flag-logo.png";

export default function Topbar() {
  return (
    <Box
      sx={{
        minHeight: 72,
        bgcolor: "rgba(255, 255, 255, 0.86)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(148, 163, 184, 0.22)",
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

      <Chip
        icon={<ApiRoundedIcon />}
        label="World Bank API"
        variant="outlined"
        sx={{
          display: { xs: "none", sm: "inline-flex" },
          borderColor: "rgba(37, 99, 235, 0.22)",
          bgcolor: "rgba(37, 99, 235, 0.06)",
          color: "primary.dark",
          fontWeight: 700,
        }}
      />
    </Box>
  );
}
