import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography,
} from "@mui/material";
import DateRangeRoundedIcon from "@mui/icons-material/DateRangeRounded";

export default function YearRangeFilter({
  years,
  startYear,
  endYear,
  setStartYear,
  setEndYear,
}) {
  if (!years || years.length === 0) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        mb: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: (theme) =>
          theme.palette.mode === "dark"
            ? "0 14px 32px rgba(0, 0, 0, 0.2)"
            : "0 12px 32px rgba(15, 23, 42, 0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              display: "grid",
              width: 42,
              height: 42,
              flex: "0 0 auto",
              placeItems: "center",
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(96, 165, 250, 0.14)"
                  : "rgba(37, 99, 235, 0.08)",
              color: "primary.main",
            }}
          >
            <DateRangeRoundedIcon />
          </Box>
          <Box>
            <Typography fontWeight={800}>Year Range Filter</Typography>
            <Typography variant="body2" color="text.secondary">
              Pilih rentang tahun untuk memperbarui line chart dan pie chart.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 1.5,
          }}
        >
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 150 } }}>
            <InputLabel id="start-year-label">Start Year</InputLabel>
            <Select
              labelId="start-year-label"
              value={startYear || ""}
              label="Start Year"
              onChange={(e) => setStartYear(e.target.value)}
            >
              {years.map((y) => (
                <MenuItem
                  key={y}
                  value={y}
                  disabled={Boolean(endYear) && Number(y) > Number(endYear)}
                >
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 150 } }}>
            <InputLabel id="end-year-label">End Year</InputLabel>
            <Select
              labelId="end-year-label"
              value={endYear || ""}
              label="End Year"
              onChange={(e) => setEndYear(e.target.value)}
            >
              {years.map((y) => (
                <MenuItem
                  key={y}
                  value={y}
                  disabled={Boolean(startYear) && Number(y) < Number(startYear)}
                >
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Paper>
  );
}
