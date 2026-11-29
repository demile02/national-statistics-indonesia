// Indonesia in Numbers: the site's whole dataset, held in its own files.
// Figures are published Statistics Indonesia (BPS) series, labelled per chart:
// population censuses 1971-2020 and the mid-2024 estimate; annual GDP growth;
// the March poverty series; and the Human Development Index.
window.STATS = {
  country: 'Indonesia',
  capital: 'Jakarta',
  provincesCount: 38,
  islands: 17508,
  kpis: [
    { label: 'Population, mid-2024', value: '283.49 M', note: 'BPS mid-year estimate; 2020 census counted 270.20 M' },
    { label: 'GDP growth, 2024', value: '5.03%', note: 'Year on year, BPS national accounts' },
    { label: 'Poverty rate, Mar 2024', value: '9.03%', note: '25.22 million people, BPS March survey' },
    { label: 'Human Development Index, 2024', value: '74.20', note: 'High category, BPS' },
    { label: 'Life expectancy, 2024', value: '73.93 yrs', note: 'At birth, BPS projection' },
    { label: 'Open unemployment, Aug 2024', value: '4.91%', note: 'Of the labour force, BPS Sakernas' },
  ],
  populationHistory: [
    { year: 1971, pop: 119.21 }, { year: 1980, pop: 147.49 },
    { year: 1990, pop: 179.38 }, { year: 2000, pop: 206.26 },
    { year: 2010, pop: 237.64 }, { year: 2020, pop: 270.20 },
    { year: 2024, pop: 283.49 },
  ],
  gdpGrowth: [
    { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
    { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
    { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
    { year: 2024, v: 5.03 },
  ],
  poverty: [
    { year: 2015, v: 11.22 }, { year: 2016, v: 10.86 }, { year: 2017, v: 10.64 },
    { year: 2018, v: 9.82 }, { year: 2019, v: 9.41 }, { year: 2020, v: 9.78 },
    { year: 2021, v: 10.14 }, { year: 2022, v: 9.54 }, { year: 2023, v: 9.36 },
    { year: 2024, v: 9.03 },
  ],
  hdi: [
    { year: 2015, v: 69.55 }, { year: 2016, v: 70.18 }, { year: 2017, v: 70.81 },
    { year: 2018, v: 71.39 }, { year: 2019, v: 71.92 }, { year: 2020, v: 71.94 },
    { year: 2021, v: 72.29 }, { year: 2022, v: 72.91 }, { year: 2023, v: 73.55 },
    { year: 2024, v: 74.20 },
  ],
  // 2020 census population in millions, the sixteen largest provinces.
  provinces: [
    { name: 'West Java', capital: 'Bandung', pop: 48.27 },
    { name: 'East Java', capital: 'Surabaya', pop: 40.67 },
    { name: 'Central Java', capital: 'Semarang', pop: 36.52 },
    { name: 'North Sumatra', capital: 'Medan', pop: 14.80 },
    { name: 'Banten', capital: 'Serang', pop: 11.90 },
    { name: 'Jakarta', capital: 'Jakarta', pop: 10.56 },
    { name: 'South Sulawesi', capital: 'Makassar', pop: 9.07 },
    { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.01 },
    { name: 'South Sumatra', capital: 'Palembang', pop: 8.47 },
    { name: 'Riau', capital: 'Pekanbaru', pop: 6.39 },
    { name: 'West Sumatra', capital: 'Padang', pop: 5.53 },
    { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.32 },
    { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.33 },
    { name: 'Aceh', capital: 'Banda Aceh', pop: 5.27 },
    { name: 'Bali', capital: 'Denpasar', pop: 4.32 },
    { name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.07 },
  ],
};
