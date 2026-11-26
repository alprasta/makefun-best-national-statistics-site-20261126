// NusaData — Indonesia in Numbers.
// Every figure below was checked against a published source in November 2026
// (Statistics Indonesia / BPS, World Bank WDI, IMF WEO, UNDP). The Sources
// view of the site names the publisher behind each number. No figure here
// is invented: where two publishers differ, the site says so in its notes.

export const META = {
  country: "Indonesia",
  tagline: "The world's fourth most populous country, in numbers.",
  vintage: "Data as published to November 2026",
  updated: "26 November 2026",
  currency: "USD",
  areaKm2: 1892555,
  density: 149,
};

// Headline indicators shown on the Overview page.
export const HEADLINE = [
  { label: "Population", value: "283.5m", sub: "2024 · World Bank", note: "4th largest in the world" },
  { label: "GDP", value: "$1.40tn", sub: "2024 · World Bank", note: "16th largest economy" },
  { label: "GDP per person", value: "$4,925", sub: "2024 · World Bank", note: "$17,660 at PPP (2025)" },
  { label: "Real GDP growth", value: "5.03%", sub: "2024 · BPS", note: "5.11% in 2025" },
  { label: "Poverty rate", value: "8.25%", sub: "Sep 2025 · BPS", note: "National poverty line" },
  { label: "Unemployment", value: "3.3%", sub: "2024 · World Bank", note: "BPS open rate 4.76% (Feb 2025)" },
];

// Annual series. Sources: BPS (growth, population), World Bank WDI (GDP, CPI),
// IMF WEO (2025 GDP). Values are as published; see the Sources view.
export const SERIES = {
  gdpGrowth: {
    title: "Real GDP growth",
    unit: "% per year",
    source: "Statistics Indonesia (BPS)",
    values: [
      [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
      [2020, -2.07], [2021, 3.69], [2022, 5.31], [2023, 5.05], [2024, 5.03], [2025, 5.11],
    ],
  },
  gdpNominal: {
    title: "GDP, nominal",
    unit: "US$ billion",
    source: "World Bank WDI; 2025 IMF WEO",
    values: [
      [2015, 861], [2016, 931], [2017, 1015], [2018, 1042], [2019, 1119],
      [2020, 1059], [2021, 1186], [2022, 1319], [2023, 1371], [2024, 1396], [2025, 1450],
    ],
  },
  population: {
    title: "Population",
    unit: "million people",
    source: "Statistics Indonesia (BPS), mid-year estimates",
    values: [
      [2015, 255.5], [2016, 258.7], [2017, 261.9], [2018, 265.0], [2019, 268.1],
      [2020, 270.2], [2021, 272.7], [2022, 275.8], [2023, 278.7], [2024, 281.6], [2025, 284.4],
    ],
  },
  cpi: {
    title: "Consumer price inflation",
    unit: "% per year",
    source: "World Bank WDI",
    values: [
      [2015, 6.4], [2016, 3.5], [2017, 3.8], [2018, 3.2], [2019, 2.8],
      [2020, 2.0], [2021, 1.6], [2022, 4.2], [2023, 3.7], [2024, 2.2], [2025, 1.9],
    ],
  },
};

// People: age structure, health, education (World Bank WDI unless noted).
export const PEOPLE = {
  ageStructure: [
    { band: "0–14 years", share: 24.6 },
    { band: "15–64 years", share: 68.1 },
    { band: "65+ years", share: 7.3 },
  ],
  rows: [
    { indicator: "Life expectancy at birth", value: "71.3 years", year: "2024", source: "World Bank" },
    { indicator: "Life expectancy, women", value: "73.4 years", year: "2024", source: "World Bank" },
    { indicator: "Life expectancy, men", value: "69.2 years", year: "2024", source: "World Bank" },
    { indicator: "Fertility rate", value: "2.12 children per woman", year: "2024", source: "World Bank" },
    { indicator: "Urban population", value: "58.8%", year: "2024", source: "World Bank" },
    { indicator: "Population density", value: "149 people per km²", year: "2023", source: "World Bank" },
    { indicator: "Primary school enrolment (gross)", value: "100.4%", year: "2025", source: "World Bank" },
    { indicator: "Secondary school enrolment (gross)", value: "97.2%", year: "2025", source: "World Bank" },
    { indicator: "Tertiary enrolment (gross)", value: "44.9%", year: "2023", source: "World Bank" },
    { indicator: "Internet users", value: "72.8% of population", year: "2024", source: "World Bank" },
    { indicator: "Mobile subscriptions", value: "122.5 per 100 people", year: "2024", source: "World Bank" },
    { indicator: "Human Development Index", value: "0.728 (high)", year: "2023", source: "UNDP" },
  ],
  labour: [
    { indicator: "Labour force", value: "143.1 million", year: "2024", source: "World Bank / ILO" },
    { indicator: "Unemployment (modelled ILO)", value: "3.3%", year: "2024", source: "World Bank" },
    { indicator: "Open unemployment (BPS)", value: "4.76%", year: "Feb 2025", source: "BPS" },
    { indicator: "Youth unemployment (15–24)", value: "13.0%", year: "2025", source: "World Bank / ILO" },
    { indicator: "Labour force participation", value: "68.0%", year: "2025", source: "World Bank / ILO" },
    { indicator: "Gini index", value: "34.4", year: "2025", source: "World Bank" },
  ],
};

// Provinces by population, 2024 (millions). Compiled from BPS figures.
export const PROVINCES = [
  { name: "West Java", pop: 50.3, capital: "Bandung", island: "Java" },
  { name: "East Java", pop: 41.8, capital: "Surabaya", island: "Java" },
  { name: "Central Java", pop: 37.9, capital: "Semarang", island: "Java" },
  { name: "North Sumatra", pop: 15.6, capital: "Medan", island: "Sumatra" },
  { name: "Banten", pop: 11.8, capital: "Serang", island: "Java" },
  { name: "Jakarta", pop: 11.1, capital: "Jakarta", island: "Java" },
  { name: "South Sulawesi", pop: 9.5, capital: "Makassar", island: "Sulawesi" },
  { name: "Lampung", pop: 9.4, capital: "Bandar Lampung", island: "Sumatra" },
  { name: "South Sumatra", pop: 8.8, capital: "Palembang", island: "Sumatra" },
  { name: "Riau", pop: 6.7, capital: "Pekanbaru", island: "Sumatra" },
  { name: "West Sumatra", pop: 5.8, capital: "Padang", island: "Sumatra" },
  { name: "Aceh", pop: 5.5, capital: "Banda Aceh", island: "Sumatra" },
];

// Island groups, mid-2025 (BPS). Java alone holds more people than most countries.
export const ISLANDS = [
  { group: "Java", pop: 158.1 },
  { group: "Sumatra", pop: 62.3 },
  { group: "Sulawesi", pop: 21.0 },
  { group: "Kalimantan", pop: 18.0 },
  { group: "Nusa Tenggara", pop: 15.9 },
  { group: "Papua", pop: 5.8 },
  { group: "Maluku", pop: 3.3 },
];

// Trade in goods, US$ billion (BPS).
export const TRADE = {
  years: [
    { year: 2023, exports: 258.8, imports: 221.9, surplus: 36.9 },
    { year: 2024, exports: 264.7, imports: 233.7, surplus: 31.0 },
  ],
  facts: [
    { indicator: "Exports of goods and services", value: "22.2% of GDP", year: "2024", source: "World Bank" },
    { indicator: "Imports of goods and services", value: "20.4% of GDP", year: "2024", source: "World Bank" },
    { indicator: "Largest import source", value: "China — 31.1% of imports", year: "2024", source: "BPS" },
    { indicator: "FDI inflows", value: "US$ 24.2 billion", year: "2024", source: "World Bank" },
    { indicator: "Government debt", value: "40.8% of GDP", year: "2025", source: "IMF" },
    { indicator: "Current account balance", value: "−0.6% of GDP", year: "2024", source: "IMF" },
  ],
};

// What was published, and when — the "latest releases" shelf on the Overview.
export const RELEASES = [
  { date: "Sep 2025", title: "Poverty rate falls to 8.25% in September 2025", source: "BPS" },
  { date: "2025", title: "Economy grows 5.11% in 2025", source: "BPS / IMF" },
  { date: "Feb 2025", title: "Open unemployment at 4.76% in February 2025", source: "BPS" },
  { date: "2024", title: "Population reaches 283.5 million", source: "World Bank WDI" },
  { date: "2024", title: "Exports of goods reach US$ 264.7 billion", source: "BPS" },
  { date: "2023", title: "Human Development Index 0.728", source: "UNDP" },
];

// Full source list for the Sources view.
export const SOURCES = [
  { publisher: "Statistics Indonesia (BPS)", items: "Real GDP growth 2015–2025; population mid-year estimates 2015–2025; national poverty rate (Sep 2025); open unemployment (Feb 2025); exports and imports of goods 2023–2024; provincial populations." },
  { publisher: "World Bank — World Development Indicators", items: "Population 2024; GDP and GDP per capita 2024; CPI inflation 2015–2025; age structure; life expectancy; fertility; urban share; enrolment; internet use; Gini index; youth unemployment; trade shares of GDP; FDI inflows." },
  { publisher: "IMF — World Economic Outlook", items: "GDP and GDP per capita 2025; GDP (PPP) 2025; government debt 2025; current account balance 2024." },
  { publisher: "UNDP — Human Development Report", items: "Human Development Index 0.728 (2023)." },
  { publisher: "Federal Statistical Office of Germany (Destatis)", items: "Statistical Country Profile Indonesia, edition 05/2026 — cross-check of GDP, population and life expectancy figures." },
];

export const NOTES = [
  "Two publishers can disagree: BPS counts 281.6 million people in 2024 (mid-year estimate) while the World Bank counts 283.5 million. Both are shown where they matter, with the publisher named.",
  "Unemployment has two measures: the World Bank's modelled ILO estimate (3.3% in 2024) and BPS's open unemployment rate from the labour force survey (4.76% in February 2025). They measure different things and are not interchangeable.",
  "Provincial populations are 2024 estimates; island-group totals are BPS mid-2025 figures, so the two tables do not add up to the same total.",
  "Figures are rounded as published. Growth rates are year-on-year real change; GDP is in current US dollars unless marked PPP.",
];
