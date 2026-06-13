export const POPULATION_CHART_COLORS = [
  "#2563eb",
  "#14b8a6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

export function formatPopulation(value) {
  if (value === null || value === undefined || value === "") return "-";

  return Number(value).toLocaleString("en-US");
}

export function formatPopulationMillions(value) {
  return `${Math.round(Number(value) / 1000000)}M`;
}

export function getAvailableYears(data) {
  return [...new Set(data.map((item) => item.year))].sort(
    (a, b) => Number(a) - Number(b)
  );
}

export function getSelectedYearRange(years, startYear, endYear) {
  return {
    selectedStartYear: startYear || years[0] || "",
    selectedEndYear: endYear || years[years.length - 1] || "",
  };
}

export function filterPopulationByYearRange(data, startYear, endYear) {
  if (!startYear || !endYear) return [];

  return data.filter(
    (item) =>
      Number(item.year) >= Number(startYear) &&
      Number(item.year) <= Number(endYear)
  );
}

export function getPopulationSummary(filteredData, years) {
  const latestPopulation = filteredData[filteredData.length - 1];
  const firstPopulation = filteredData[0];
  const growthValue =
    latestPopulation && firstPopulation
      ? latestPopulation.value - firstPopulation.value
      : 0;
  const growthPercent =
    firstPopulation?.value && growthValue
      ? ((growthValue / firstPopulation.value) * 100).toFixed(2)
      : "0.00";

  return [
    {
      id: "latestPopulation",
      label: "Latest Population",
      value: latestPopulation ? formatPopulation(latestPopulation.value) : "-",
      helper: latestPopulation ? `Year ${latestPopulation.year}` : "Waiting for data",
    },
    {
      id: "growthTrend",
      label: "Growth Trend",
      value: growthValue >= 0 ? "Increasing" : "Decreasing",
      helper: `${growthValue >= 0 ? "+" : ""}${formatPopulation(growthValue)} (${growthPercent}%)`,
    },
    {
      id: "yearsAvailable",
      label: "Years Available",
      value: years.length || "-",
      helper: years.length ? `${years[0]}-${years[years.length - 1]}` : "No range",
    },
  ];
}
