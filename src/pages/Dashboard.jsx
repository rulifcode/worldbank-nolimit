import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

import LineChartPopulation from "../components/charts/LineChartPopulation";
import PieChartPopulation from "../components/charts/PieChartPopulation";
import YearRangeFilter from "../components/filters/YearRangeFilter";
import usePopulation from "../hooks/usePopulation";
import {
  filterPopulationByYearRange,
  getAvailableYears,
  getPopulationSummary,
  getSelectedYearRange,
} from "../utils/populationUtils";

const cardStyles = {
  p: 3,
  border: "1px solid",
  borderColor: "divider",
  boxShadow: (theme) =>
    theme.palette.mode === "dark"
      ? "0 18px 40px rgba(0, 0, 0, 0.22)"
      : "0 16px 36px rgba(15, 23, 42, 0.05)",
};

const summaryCardMeta = {
  latestPopulation: {
    icon: <PeopleAltRoundedIcon />,
    color: "#2563eb",
  },
  growthTrend: {
    icon: <TrendingUpRoundedIcon />,
    color: "#0f766e",
  },
  yearsAvailable: {
    icon: <CalendarMonthRoundedIcon />,
    color: "#ea580c",
  },
};

export default function Dashboard() {
  const { data, loading, error } = usePopulation();
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");

  const years = useMemo(() => getAvailableYears(data), [data]);

  const { selectedStartYear, selectedEndYear } = getSelectedYearRange(
    years,
    startYear,
    endYear
  );

  const filteredData = useMemo(() => {
    return filterPopulationByYearRange(
      data,
      selectedStartYear,
      selectedEndYear
    );
  }, [data, selectedStartYear, selectedEndYear]);

  const summaryCards = useMemo(
    () => getPopulationSummary(filteredData, years),
    [filteredData, years]
  );

  return (
    <Box sx={{ maxWidth: 1440, mx: "auto" }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 4 },
          mb: 3,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 18px 44px rgba(0, 0, 0, 0.26)"
              : "0 18px 44px rgba(15, 23, 42, 0.06)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Chip
              icon={<PublicRoundedIcon />}
              label="United States Population Data"
              size="small"
              sx={{
                mb: 1.5,
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(96, 165, 250, 0.14)"
                    : "rgba(37, 99, 235, 0.08)",
                color: (theme) =>
                  theme.palette.mode === "dark" ? "primary.light" : "primary.dark",
                fontWeight: 700,
              }}
            />
            <Typography
              variant="h4"
              sx={{ fontSize: { xs: 30, sm: 38, md: 44 } }}
            >
              World Bank Population Dashboard
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mt: 1, maxWidth: 680 }}
            >
              Visualisasi data populasi Amerika Serikat berdasarkan API World
              Bank untuk periode 2012-2016.
            </Typography>
          </Box>

          <Box
            sx={{
              px: 2,
              py: 1.5,
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(255, 255, 255, 0.04)"
                  : "rgba(15, 23, 42, 0.04)",
              border: "1px solid",
              borderColor: "divider",
              minWidth: { xs: "100%", sm: 270 },
            }}
          >
            <Typography variant="caption" color="text.secondary" fontWeight={700}>
              API Endpoint
            </Typography>
            <Typography
              variant="body2"
              color="text.primary"
              sx={{ wordBreak: "break-all", mt: 0.5 }}
            >
              /country/US/indicator/SP.POP.TOTL
            </Typography>
          </Box>
        </Box>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Failed to load World Bank population data. Please try again.
        </Alert>
      )}

      {loading ? (
        <Paper
          elevation={0}
          sx={{
            ...cardStyles,
            minHeight: 320,
            display: "grid",
            placeItems: "center",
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
            <CircularProgress />
            <Typography color="text.secondary">
              Loading World Bank population data...
            </Typography>
          </Box>
        </Paper>
      ) : (
        <>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                xl: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2.5,
              mb: 3,
            }}
          >
            {summaryCards.map((card) => (
              <Paper key={card.id} elevation={0} sx={{ ...cardStyles, minWidth: 0 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      width: 52,
                      height: 52,
                      flex: "0 0 auto",
                      placeItems: "center",
                      borderRadius: 2,
                      bgcolor: `${summaryCardMeta[card.id].color}14`,
                      color: summaryCardMeta[card.id].color,
                      "& svg": { fontSize: 30 },
                    }}
                  >
                    {summaryCardMeta[card.id].icon}
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" color="text.secondary">
                      {card.label}
                    </Typography>

                    <Typography
                      variant="h5"
                      sx={{ mt: 0.25, fontSize: { xs: 22, md: 24 } }}
                    >
                      {card.value}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {card.helper}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>

          <YearRangeFilter
            years={years}
            startYear={selectedStartYear}
            endYear={selectedEndYear}
            setStartYear={setStartYear}
            setEndYear={setEndYear}
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                xl: "minmax(0, 1.25fr) minmax(420px, 0.75fr)",
              },
              gap: 2.5,
              alignItems: "stretch",
              minWidth: 0,
            }}
          >
            <Paper elevation={0} sx={{ ...cardStyles, minWidth: 0 }}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6">Population Trend</Typography>
                <Typography variant="body2" color="text.secondary">
                  X-axis menampilkan tahun, Y-axis menampilkan total populasi.
                </Typography>
              </Box>
              <LineChartPopulation data={filteredData} />
            </Paper>

            <Paper elevation={0} sx={{ ...cardStyles, minWidth: 0 }}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6">Population Distribution</Typography>
                <Typography variant="body2" color="text.secondary">
                  Proporsi total populasi per tahun dalam rentang terpilih.
                </Typography>
              </Box>
              <PieChartPopulation data={filteredData} />
            </Paper>
          </Box>
        </>
      )}
    </Box>
  );
}
