import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Box, Typography, useTheme } from "@mui/material";
import {
  formatPopulation,
  formatPopulationMillions,
} from "../../utils/populationUtils";
import useElementSize from "../../hooks/useElementSize";

const CHART_HEIGHT = 360;

export default function LineChartPopulation({ data }) {
  const { ref, width } = useElementSize();
  const theme = useTheme();
  const gridColor =
    theme.palette.mode === "dark" ? "rgba(148, 163, 184, 0.22)" : "#e2e8f0";
  const tickColor = theme.palette.text.secondary;
  const tooltipStyle = {
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 8,
    backgroundColor: theme.palette.background.paper,
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 16px 32px rgba(0, 0, 0, 0.26)"
        : "0 16px 32px rgba(15, 23, 42, 0.12)",
  };

  if (!data.length) {
    return (
      <Box
        sx={{
          height: CHART_HEIGHT,
          display: "grid",
          placeItems: "center",
          color: "text.secondary",
        }}
      >
        <Typography>No data available for this range.</Typography>
      </Box>
    );
  }

  return (
    <Box ref={ref} sx={{ width: "100%", minWidth: 0, height: CHART_HEIGHT }}>
      {width > 0 && (
        <LineChart
          data={data}
          width={width}
          height={CHART_HEIGHT}
          margin={{
            top: 18,
            right: 24,
            left: 0,
            bottom: 6,
          }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke={gridColor} vertical={false} />

          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: tickColor, fontSize: 12 }}
            padding={{ left: 16, right: 16 }}
          />

          <YAxis
            width={78}
            axisLine={false}
            tickLine={false}
            tick={{ fill: tickColor, fontSize: 12 }}
            domain={["dataMin - 1000000", "dataMax + 1000000"]}
            tickFormatter={formatPopulationMillions}
          />

          <Tooltip
            formatter={(value) => [formatPopulation(value), "Population"]}
            labelFormatter={(label) => `Year ${label}`}
            contentStyle={tooltipStyle}
          />

          <Line
            type="monotone"
            dataKey="value"
            name="Population"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{ r: 5, strokeWidth: 3, fill: "#ffffff", stroke: "#2563eb" }}
            activeDot={{ r: 7, strokeWidth: 0, fill: "#1d4ed8" }}
          />
        </LineChart>
      )}
    </Box>
  );
}
