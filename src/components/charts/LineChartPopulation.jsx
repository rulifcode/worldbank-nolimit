import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Box, Typography } from "@mui/material";
import {
  formatPopulation,
  formatPopulationMillions,
} from "../../utils/populationUtils";
import useElementSize from "../../hooks/useElementSize";

const CHART_HEIGHT = 360;

export default function LineChartPopulation({ data }) {
  const { ref, width } = useElementSize();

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
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />

          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            padding={{ left: 16, right: 16 }}
          />

          <YAxis
            width={78}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            domain={["dataMin - 1000000", "dataMax + 1000000"]}
            tickFormatter={formatPopulationMillions}
          />

          <Tooltip
            formatter={(value) => [formatPopulation(value), "Population"]}
            labelFormatter={(label) => `Year ${label}`}
            contentStyle={{
              border: "1px solid rgba(148, 163, 184, 0.3)",
              borderRadius: 8,
              boxShadow: "0 16px 32px rgba(15, 23, 42, 0.12)",
            }}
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
