import axios from "axios";

const API_URL = "https://api.worldbank.org/v2/country/US/indicator/SP.POP.TOTL?date=2012:2016&format=json";

export const fetchPopulationData = async () => {
  const res = await axios.get(API_URL);
  const rows = Array.isArray(res.data?.[1]) ? res.data[1] : [];

  return rows
    .filter((item) => item.value !== null)
    .map((item) => ({
      year: item.date,
      value: item.value,
    }))
    .sort((a, b) => Number(a.year) - Number(b.year));
};
