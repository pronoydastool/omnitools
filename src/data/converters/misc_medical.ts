import { ConverterCategory } from '../../types';

export const miscMedicalConverters: ConverterCategory[] = [
  {
    id: 'cultures-time', name: 'Cultures Time', icon: 'Clock', baseUnit: 'd',
    units: [
      { id: 'd', name: 'Day', symbol: 'd', ratio: 1 },
      { id: 'wk', name: 'Week', symbol: 'wk', ratio: 7 },
      { id: 'mo', name: 'Month', symbol: 'mo', ratio: 30.4167 },
      { id: 'yr', name: 'Year', symbol: 'yr', ratio: 365.25 },
    ]
  },
  {
    id: 'prefix', name: 'Prefix', icon: 'Hash', baseUnit: 'base',
    units: [
      { id: 'base', name: 'Base Unit', symbol: '-', ratio: 1 },
      { id: 'yotta', name: 'Yotta', symbol: 'Y', ratio: 1e24 },
      { id: 'zetta', name: 'Zetta', symbol: 'Z', ratio: 1e21 },
      { id: 'exa', name: 'Exa', symbol: 'E', ratio: 1e18 },
      { id: 'peta', name: 'Peta', symbol: 'P', ratio: 1e15 },
      { id: 'tera', name: 'Tera', symbol: 'T', ratio: 1e12 },
      { id: 'giga', name: 'Giga', symbol: 'G', ratio: 1e9 },
      { id: 'mega', name: 'Mega', symbol: 'M', ratio: 1e6 },
      { id: 'kilo', name: 'Kilo', symbol: 'k', ratio: 1e3 },
      { id: 'milli', name: 'Milli', symbol: 'm', ratio: 1e-3 },
      { id: 'micro', name: 'Micro', symbol: 'μ', ratio: 1e-6 },
      { id: 'nano', name: 'Nano', symbol: 'n', ratio: 1e-9 },
      { id: 'pico', name: 'Pico', symbol: 'p', ratio: 1e-12 },
    ]
  },
  {
    id: 'currency', name: 'Currency', icon: 'DollarSign', baseUnit: 'usd',
    units: [
      { id: 'usd', name: 'US Dollar', symbol: '$', ratio: 1 },
      { id: 'eur', name: 'Euro', symbol: '€', ratio: 1.08 },
      { id: 'gbp', name: 'British Pound', symbol: '£', ratio: 1.27 },
      { id: 'jpy', name: 'Japanese Yen', symbol: '¥', ratio: 0.0067 },
      { id: 'inr', name: 'Indian Rupee', symbol: '₹', ratio: 0.012 },
    ]
  },
  {
    id: 'crypto-currency', name: 'Crypto Currency', icon: 'Bitcoin', baseUnit: 'btc',
    units: [
      { id: 'btc', name: 'Bitcoin', symbol: 'BTC', ratio: 1 },
      { id: 'eth', name: 'Ethereum', symbol: 'ETH', ratio: 0.05 },
      { id: 'sol', name: 'Solana', symbol: 'SOL', ratio: 0.002 },
      { id: 'doge', name: 'Dogecoin', symbol: 'DOGE', ratio: 0.000002 },
    ]
  },
  {
    id: 'albumin', name: 'Albumin', icon: 'Activity', baseUnit: 'gdl',
    units: [
      { id: 'gdl', name: 'g/dL', symbol: 'g/dL', ratio: 1 },
      { id: 'gl', name: 'g/L', symbol: 'g/L', ratio: 0.1 },
    ]
  },
  {
    id: 'calcium', name: 'Calcium', icon: 'Activity', baseUnit: 'mgdl',
    units: [
      { id: 'mgdl', name: 'mg/dL', symbol: 'mg/dL', ratio: 1 },
      { id: 'mmol', name: 'mmol/L', symbol: 'mmol/L', ratio: 4.008 },
    ]
  },
  {
    id: 'cholesterol', name: 'Cholesterol', icon: 'Activity', baseUnit: 'mgdl',
    units: [
      { id: 'mgdl', name: 'mg/dL', symbol: 'mg/dL', ratio: 1 },
      { id: 'mmol', name: 'mmol/L', symbol: 'mmol/L', ratio: 38.67 },
    ]
  },
  {
    id: 'creatinine', name: 'Creatinine', icon: 'Activity', baseUnit: 'mgdl',
    units: [
      { id: 'mgdl', name: 'mg/dL', symbol: 'mg/dL', ratio: 1 },
      { id: 'umol', name: 'μmol/L', symbol: 'μmol/L', ratio: 0.011312 },
    ]
  },
  {
    id: 'ferritin', name: 'Ferritin', icon: 'Activity', baseUnit: 'ngml',
    units: [
      { id: 'ngml', name: 'ng/mL', symbol: 'ng/mL', ratio: 1 },
      { id: 'ugl', name: 'μg/L', symbol: 'μg/L', ratio: 1 },
    ]
  },
  {
    id: 'enzymes', name: 'Enzymes', icon: 'Activity', baseUnit: 'ul',
    units: [
      { id: 'ul', name: 'U/L', symbol: 'U/L', ratio: 1 },
      { id: 'ukat', name: 'μkat/L', symbol: 'μkat/L', ratio: 60 },
    ]
  },
  {
    id: 'glucose', name: 'Glucose', icon: 'Activity', baseUnit: 'mgdl',
    units: [
      { id: 'mgdl', name: 'mg/dL', symbol: 'mg/dL', ratio: 1 },
      { id: 'mmol', name: 'mmol/L', symbol: 'mmol/L', ratio: 18.0182 },
    ]
  },
  {
    id: 'haemoglobin', name: 'Haemoglobin', icon: 'Activity', baseUnit: 'gdl',
    units: [
      { id: 'gdl', name: 'g/dL', symbol: 'g/dL', ratio: 1 },
      { id: 'gl', name: 'g/L', symbol: 'g/L', ratio: 0.1 },
      { id: 'mmol', name: 'mmol/L', symbol: 'mmol/L', ratio: 1.611 },
    ]
  },
  {
    id: 'urea', name: 'Urea', icon: 'Activity', baseUnit: 'mgdl',
    units: [
      { id: 'mgdl', name: 'mg/dL', symbol: 'mg/dL', ratio: 1 },
      { id: 'mmol', name: 'mmol/L', symbol: 'mmol/L', ratio: 6.006 },
    ]
  }
];
