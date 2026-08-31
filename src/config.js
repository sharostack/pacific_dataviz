/**
 * Pacific DataViz Challenge 2026 — editable story configuration
 * Paste Datawrapper chart URLs and source citations here.
 */

export const DATAWRAPPER_SST_URL = 'https://datawrapper.dwcdn.net/pc2zH/1/'
export const DATAWRAPPER_ONI_URL = 'https://datawrapper.dwcdn.net/Ycn7W/1/'
export const DATAWRAPPER_G1_URL = 'https://datawrapper.dwcdn.net/5A7yd/1/'
export const DATAWRAPPER_G2_URL = 'https://datawrapper.dwcdn.net/nhUJX/1/'

export const SST_DATA_SOURCE = 'https://stats-data-viewer.pacificdata.org?chartId=1d6245fa-084c-47b3-940b-bab416b04860'
export const ONI_DATA_SOURCE = 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/'

export const LOCAL_CHARTS = {
  sst: '/charts/sst-patterns.png',
  oni: '/charts/oni.png',
  southern: '/charts/group-southern.png',
  central: '/charts/group-central.png',
}

export const GROUPS = {
  southern: {
    id: 'southern',
    region: 'Southern / Western Pacific',
    countries: ['Fiji', 'Tonga', 'Vanuatu'],
    trend: 0.0169,
    r2: 0.3327,
    r2Display: '0.333',
    r: -0.839,
    rDisplay: '−0.839',
    relationship: 'Strong negative relationship',
    scatterTitle: 'Fiji, Tonga and Vanuatu move opposite to ENSO',
  },
  central: {
    id: 'central',
    region: 'Central / Equatorial Pacific',
    countries: ['Kiribati', 'Nauru (Naoero)', 'Tokelau', 'Tuvalu'],
    trend: 0.0109,
    r2: 0.0490,
    r2Display: '0.049',
    r: 0.872,
    rDisplay: '+0.872',
    relationship: 'Strong positive relationship',
    scatterTitle: 'Kiribati, Nauru, Tokelau and Tuvalu move with ENSO',
  },
}

/** Group-average SST anomalies and annual ONI, 2000–2025 */
export const YEARS = [
  { year: 2000, south: 0.4, central: -0.375, oni: -0.775 },
  { year: 2001, south: 0.3, central: 0.125, oni: -0.2833333 },
  { year: 2002, south: 0.26666667, central: 0.575, oni: 0.53333333 },
  { year: 2003, south: 0.23333333, central: 0.625, oni: 0.23333333 },
  { year: 2004, south: 0.23333333, central: 0.6, oni: 0.38333333 },
  { year: 2005, south: 0.33333333, central: 0.5, oni: 0.04166667 },
  { year: 2006, south: 0.2, central: 0.425, oni: 0.04166667 },
  { year: 2007, south: 0.4, central: 0.3, oni: -0.6083333 },
  { year: 2008, south: 0.53333333, central: -0.375, oni: -0.8083333 },
  { year: 2009, south: 0.23333333, central: 0.425, oni: 0.26666667 },
  { year: 2010, south: 0.46666667, central: 0.075, oni: -0.425 },
  { year: 2011, south: 0.63333333, central: -0.4, oni: -0.7666667 },
  { year: 2012, south: 0.33333333, central: 0.15, oni: -0.0583333 },
  { year: 2013, south: 0.5, central: 0.275, oni: -0.2416667 },
  { year: 2014, south: 0.36666667, central: 0.6, oni: 0.24166667 },
  { year: 2015, south: -0.1, central: 0.8, oni: 1.475 },
  { year: 2016, south: 0.5, central: 0.675, oni: 0.49166667 },
  { year: 2017, south: 0.53333333, central: 0.425, oni: -0.0583333 },
  { year: 2018, south: 0.43333333, central: 0.575, oni: 0.14166667 },
  { year: 2019, south: 0.4, central: 0.825, oni: 0.65 },
  { year: 2020, south: 0.56666667, central: 0.475, oni: -0.2166667 },
  { year: 2021, south: 0.7, central: 0, oni: -0.65 },
  { year: 2022, south: 1.1, central: -0.275, oni: -0.7916667 },
  { year: 2023, south: 0.5, central: 0.65, oni: 0.825 },
  { year: 2024, south: 0.63333333, central: 0.875, oni: 0.41666667 },
  { year: 2025, south: 0.7, central: 0.3, oni: -0.2833333 },
]

export const NOTABLE_YEARS = [2015, 2022]

export const NAV_ITEMS = [
  { href: '#groups', label: 'Countries' },
  { href: '#patterns', label: 'Patterns' },
  { href: '#enso', label: 'ENSO' },
  { href: '#reveal', label: 'The reveal' },
  { href: '#detrend', label: 'Detrending' },
  { href: '#explore', label: 'Explore' },
  { href: '#method', label: 'Method' },
]
