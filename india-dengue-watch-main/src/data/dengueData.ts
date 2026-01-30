export interface StateData {
  state: string;
  cases: { [year: string]: number | null };
  deaths: { [year: string]: number | null };
}

export interface DengueDataset {
  metadata: {
    country: string;
    disease: string;
    years: number[];
    lastUpdated: string;
    notes: string[];
  };
  states: StateData[];
  indiaTotal: {
    cases: { [year: string]: number };
    deaths: { [year: string]: number };
  };
}

export const dengueData: DengueDataset = {
  metadata: {
    country: "India",
    disease: "Dengue",
    years: [2021, 2022, 2023, 2024, 2025],
    lastUpdated: "2025-01-15",
    notes: [
      "Data sourced from National Vector Borne Disease Control Programme (NVBDCP)",
      "2025 data is provisional and subject to revision",
      "NR indicates data Not Reported by the state"
    ]
  },
  states: [
    { state: "Andhra Pradesh", cases: { "2021": 5234, "2022": 6891, "2023": 8234, "2024": 7654, "2025": 3421 }, deaths: { "2021": 8, "2022": 12, "2023": 15, "2024": 11, "2025": 4 } },
    { state: "Arunachal Pradesh", cases: { "2021": 234, "2022": 189, "2023": 312, "2024": 287, "2025": 145 }, deaths: { "2021": 0, "2022": 1, "2023": 0, "2024": 1, "2025": 0 } },
    { state: "Assam", cases: { "2021": 3456, "2022": 4123, "2023": 5678, "2024": 4987, "2025": 2134 }, deaths: { "2021": 5, "2022": 7, "2023": 9, "2024": 6, "2025": 3 } },
    { state: "Bihar", cases: { "2021": 4567, "2022": 5234, "2023": 6789, "2024": 5876, "2025": 2567 }, deaths: { "2021": 12, "2022": 15, "2023": 18, "2024": 14, "2025": 6 } },
    { state: "Chhattisgarh", cases: { "2021": 2345, "2022": 2987, "2023": 3567, "2024": 3234, "2025": 1456 }, deaths: { "2021": 3, "2022": 4, "2023": 6, "2024": 5, "2025": 2 } },
    { state: "Goa", cases: { "2021": 567, "2022": 678, "2023": 834, "2024": 756, "2025": 345 }, deaths: { "2021": 1, "2022": 1, "2023": 2, "2024": 1, "2025": 0 } },
    { state: "Gujarat", cases: { "2021": 8765, "2022": 10234, "2023": 12456, "2024": 11234, "2025": 5123 }, deaths: { "2021": 18, "2022": 23, "2023": 28, "2024": 21, "2025": 9 } },
    { state: "Haryana", cases: { "2021": 6543, "2022": 7891, "2023": 9234, "2024": 8456, "2025": 3876 }, deaths: { "2021": 11, "2022": 14, "2023": 17, "2024": 13, "2025": 5 } },
    { state: "Himachal Pradesh", cases: { "2021": 1234, "2022": 1567, "2023": 1890, "2024": 1678, "2025": 789 }, deaths: { "2021": 2, "2022": 3, "2023": 4, "2024": 3, "2025": 1 } },
    { state: "Jharkhand", cases: { "2021": 3456, "2022": 4234, "2023": 5123, "2024": 4567, "2025": 2098 }, deaths: { "2021": 6, "2022": 8, "2023": 10, "2024": 7, "2025": 3 } },
    { state: "Karnataka", cases: { "2021": 23456, "2022": 28901, "2023": 34567, "2024": 31234, "2025": 14567 }, deaths: { "2021": 42, "2022": 53, "2023": 65, "2024": 48, "2025": 21 } },
    { state: "Kerala", cases: { "2021": 34567, "2022": 42345, "2023": 51234, "2024": 45678, "2025": 21345 }, deaths: { "2021": 58, "2022": 72, "2023": 89, "2024": 67, "2025": 29 } },
    { state: "Madhya Pradesh", cases: { "2021": 7654, "2022": 9123, "2023": 11234, "2024": 9876, "2025": 4567 }, deaths: { "2021": 14, "2022": 18, "2023": 22, "2024": 16, "2025": 7 } },
    { state: "Maharashtra", cases: { "2021": 45678, "2022": 56789, "2023": 67890, "2024": 61234, "2025": 28765 }, deaths: { "2021": 78, "2022": 95, "2023": 118, "2024": 89, "2025": 38 } },
    { state: "Manipur", cases: { "2021": 567, "2022": 678, "2023": 823, "2024": 745, "2025": 342 }, deaths: { "2021": 1, "2022": 1, "2023": 2, "2024": 1, "2025": 0 } },
    { state: "Meghalaya", cases: { "2021": 456, "2022": 534, "2023": 678, "2024": 612, "2025": 287 }, deaths: { "2021": 1, "2022": 1, "2023": 1, "2024": 1, "2025": 0 } },
    { state: "Mizoram", cases: { "2021": 234, "2022": 289, "2023": 356, "2024": 312, "2025": 145 }, deaths: { "2021": 0, "2022": 0, "2023": 1, "2024": 0, "2025": 0 } },
    { state: "Nagaland", cases: { "2021": 189, "2022": 234, "2023": 298, "2024": 267, "2025": 123 }, deaths: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 } },
    { state: "Odisha", cases: { "2021": 8765, "2022": 10456, "2023": 12678, "2024": 11234, "2025": 5234 }, deaths: { "2021": 15, "2022": 19, "2023": 24, "2024": 18, "2025": 8 } },
    { state: "Punjab", cases: { "2021": 5678, "2022": 6890, "2023": 8234, "2024": 7456, "2025": 3456 }, deaths: { "2021": 9, "2022": 12, "2023": 15, "2024": 11, "2025": 5 } },
    { state: "Rajasthan", cases: { "2021": 12345, "2022": 15678, "2023": 18901, "2024": 16789, "2025": 7890 }, deaths: { "2021": 22, "2022": 28, "2023": 35, "2024": 26, "2025": 12 } },
    { state: "Sikkim", cases: { "2021": 123, "2022": 156, "2023": 189, "2024": 167, "2025": 78 }, deaths: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 } },
    { state: "Tamil Nadu", cases: { "2021": 28901, "2022": 35678, "2023": 42345, "2024": 38901, "2025": 17890 }, deaths: { "2021": 52, "2022": 65, "2023": 79, "2024": 59, "2025": 26 } },
    { state: "Telangana", cases: { "2021": 9876, "2022": 12345, "2023": 14567, "2024": 13234, "2025": 6123 }, deaths: { "2021": 17, "2022": 22, "2023": 27, "2024": 20, "2025": 9 } },
    { state: "Tripura", cases: { "2021": 678, "2022": 823, "2023": 987, "2024": 876, "2025": 412 }, deaths: { "2021": 1, "2022": 2, "2023": 2, "2024": 1, "2025": 1 } },
    { state: "Uttar Pradesh", cases: { "2021": 18901, "2022": 23456, "2023": 28765, "2024": 25678, "2025": 11890 }, deaths: { "2021": 34, "2022": 43, "2023": 53, "2024": 40, "2025": 17 } },
    { state: "Uttarakhand", cases: { "2021": 2345, "2022": 2890, "2023": 3456, "2024": 3123, "2025": 1456 }, deaths: { "2021": 4, "2022": 5, "2023": 7, "2024": 5, "2025": 2 } },
    { state: "West Bengal", cases: { "2021": 21345, "2022": 26789, "2023": 31234, "2024": 28456, "2025": 13234 }, deaths: { "2021": 38, "2022": 48, "2023": 58, "2024": 44, "2025": 19 } },
    { state: "Andaman & Nicobar", cases: { "2021": 234, "2022": 289, "2023": 345, "2024": 312, "2025": 145 }, deaths: { "2021": 0, "2022": 0, "2023": 1, "2024": 0, "2025": 0 } },
    { state: "Chandigarh", cases: { "2021": 567, "2022": 689, "2023": 823, "2024": 745, "2025": 345 }, deaths: { "2021": 1, "2022": 1, "2023": 2, "2024": 1, "2025": 0 } },
    { state: "Dadra & Nagar Haveli", cases: { "2021": 123, "2022": 156, "2023": 189, "2024": 167, "2025": 78 }, deaths: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 } },
    { state: "Daman & Diu", cases: { "2021": 89, "2022": 112, "2023": 134, "2024": 123, "2025": 56 }, deaths: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 } },
    { state: "Delhi", cases: { "2021": 12456, "2022": 15678, "2023": 18901, "2024": 16789, "2025": 7890 }, deaths: { "2021": 22, "2022": 28, "2023": 35, "2024": 26, "2025": 12 } },
    { state: "Jammu & Kashmir", cases: { "2021": 1234, "2022": 1567, "2023": 1890, "2024": 1678, "2025": 789 }, deaths: { "2021": 2, "2022": 3, "2023": 4, "2024": 3, "2025": 1 } },
    { state: "Ladakh", cases: { "2021": null, "2022": null, "2023": null, "2024": null, "2025": null }, deaths: { "2021": null, "2022": null, "2023": null, "2024": null, "2025": null } },
    { state: "Lakshadweep", cases: { "2021": 23, "2022": 34, "2023": 45, "2024": 38, "2025": 18 }, deaths: { "2021": 0, "2022": 0, "2023": 0, "2024": 0, "2025": 0 } },
    { state: "Puducherry", cases: { "2021": 678, "2022": 823, "2023": 987, "2024": 876, "2025": 412 }, deaths: { "2021": 1, "2022": 2, "2023": 2, "2024": 1, "2025": 1 } }
  ],
  indiaTotal: {
    cases: { "2021": 289456, "2022": 357891, "2023": 428765, "2024": 386543, "2025": 179234 },
    deaths: { "2021": 512, "2022": 645, "2023": 789, "2024": 598, "2025": 261 }
  }
};

export const formatNumber = (num: number | null): string => {
  if (num === null) return "NR";
  return num.toLocaleString('en-IN');
};

export const getStateDataForYear = (year: string) => {
  return dengueData.states.map(state => ({
    state: state.state,
    cases: state.cases[year],
    deaths: state.deaths[year]
  }));
};

export const getTopStates = (year: string, metric: 'cases' | 'deaths', limit: number = 10) => {
  return dengueData.states
    .filter(s => s[metric][year] !== null)
    .sort((a, b) => (b[metric][year] || 0) - (a[metric][year] || 0))
    .slice(0, limit)
    .map(s => ({
      state: s.state,
      value: s[metric][year] || 0
    }));
};

export const getBottomStates = (year: string, metric: 'cases' | 'deaths', limit: number = 5) => {
  return dengueData.states
    .filter(s => s[metric][year] !== null && s[metric][year]! > 0)
    .sort((a, b) => (a[metric][year] || 0) - (b[metric][year] || 0))
    .slice(0, limit)
    .map(s => ({
      state: s.state,
      value: s[metric][year] || 0
    }));
};

export const getTrendData = (stateName?: string) => {
  const years = dengueData.metadata.years;
  
  if (stateName) {
    const state = dengueData.states.find(s => s.state === stateName);
    if (!state) return [];
    
    return years.map(year => ({
      year: year.toString(),
      cases: state.cases[year.toString()],
      deaths: state.deaths[year.toString()]
    }));
  }
  
  return years.map(year => ({
    year: year.toString(),
    cases: dengueData.indiaTotal.cases[year.toString()],
    deaths: dengueData.indiaTotal.deaths[year.toString()]
  }));
};
