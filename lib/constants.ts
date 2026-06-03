export const SECTORS = [
  'Technology',
  'Banking',
  'Energy',
  'Healthcare',
  'Automotive',
  'Consumer',
  'Financial Services',
  'Industrial',
  'Telecom',
  'Metals'
] as const;

export const INDICES = ['NIFTY 50', 'NIFTY NEXT 50', 'NIFTY 100', 'NIFTY MIDCAP 150', 'SENSEX'] as const;

export const EXCHANGES = ['NSE', 'BSE'] as const;

export const LANDING_SUGGESTIONS = [
  'Avantel',
  'Coastal Corp',
  'Frontier Springs',
  'Godawari Power',
  'Grand Continent',
  'HBL Engineering',
  'Pix Transmission',
  'RACL Geartech',
  'Sandur Manganese',
  'Shivalik Bimetal',
  'VTM'
] as const;

export const LANDING_ANALYSE_TARGETS = {
  Avantel: 'TCS',
  'Coastal Corp': 'RELIANCE',
  'Frontier Springs': 'INFY',
  'Godawari Power': 'HDFCBANK',
  'Grand Continent': 'ICICIBANK',
  'HBL Engineering': 'SBIN',
  'Pix Transmission': 'LT',
  'RACL Geartech': 'ITC',
  'Sandur Manganese': 'WIPRO',
  'Shivalik Bimetal': 'HCLTECH',
  VTM: 'BAJFINANCE'
} as const;

export const HEADER_SEARCH_SUGGESTIONS = [
  'TCS',
  'Reliance',
  'Infosys',
  'HDFCBANK',
  'ICICIBANK',
  'Wipro',
  'ITC',
  'L&T',
  'HCLTech',
  'Tech Mahindra'
] as const;

export const FEATURED_SYMBOLS = ['TCS', 'RELIANCE', 'INFY', 'HDFCBANK', 'ICICIBANK', 'WIPRO', 'ITC', 'LT', 'SBIN', 'BAJFINANCE'] as const;

export const DASHBOARD_TABS = [
  'Chart',
  'Analysis',
  'Peers',
  'Quarters',
  'Profit & Loss',
  'Balance Sheet',
  'Cash Flow',
  'Ratios',
  'Investors',
  'Documents',
  'Notebook'
] as const;
