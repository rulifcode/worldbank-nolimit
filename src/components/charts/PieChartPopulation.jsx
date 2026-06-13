import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { Box, Typography } from "@mui/material";
import {
  formatPopulation,
  POPULATION_CHART_COLORS,
} from "../../utils/populationUtils";
import useElementSize from "../../hooks/useElementSize";

const CHART_HEIGHT = 360;

export default function PieChartPopulation({ data }) {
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
            contentStyle={{
              border: "1px solid rgba(148, 163, 184, 0.3)",
              borderRadius: 8,
              boxShadow: "0 16px 32px rgba(15, 23, 42, 0.12)",
            }}
          />

          <Legend
            verticalAlign="bottom"
            iconType="circle"
            formatter={(value) => `Year ${value}`}
            wrapperStyle={{ paddingTop: 16, fontSize: 13 }}
          />
        </PieChart>
      )}
    </Box>
  );
}
