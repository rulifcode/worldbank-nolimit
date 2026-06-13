import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { Box, Typography, useTheme } from "@mui/material";
import {
  formatPopulation,
  POPULATION_CHART_COLORS,
} from "../../utils/populationUtils";
import useElementSize from "../../hooks/useElementSize";

const CHART_HEIGHT = 360;

export default function PieChartPopulation({ data }) {
  const { ref, width } = useElementSize();
  const theme = useTheme();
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
        <PieChart width={width} height={CHART_HEIGHT}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="year"
            cx="50%"
            cy="44%"
            innerRadius="48%"
            outerRadius="72%"
            paddingAngle={3}
            cornerRadius={6}
          >
            {data.map((_, index) => (
              <Cell
                key={`slice-${index}`}
                fill={POPULATION_CHART_COLORS[index % POPULATION_CHART_COLORS.length]}
                stroke="#ffffff"
                strokeWidth={3}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [formatPopulation(value), "Population"]}
            contentStyle={tooltipStyle}
          />

          <Legend
            verticalAlign="bottom"
            iconType="circle"
            formatter={(value) => `Year ${value}`}
            wrapperStyle={{
              paddingTop: 16,
              fontSize: 13,
              color: theme.palette.text.secondary,
            }}
          />
        </PieChart>
      )}
    </Box>
  );
}
