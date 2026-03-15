import { ConverterCategory } from '../../types';

export const basicConverters: ConverterCategory[] = [
  {
    id: 'angle', name: 'Angle', icon: 'Circle', baseUnit: 'deg',
    units: [
      { id: 'deg', name: 'Degree', symbol: '°', ratio: 1 },
      { id: 'rad', name: 'Radian', symbol: 'rad', ratio: 57.2957795 },
      { id: 'grad', name: 'Gradian', symbol: 'grad', ratio: 0.9 },
      { id: 'moa', name: 'Minute of Arc', symbol: 'MOA', ratio: 1/60 },
    ]
  },
  {
    id: 'pressure', name: 'Pressure', icon: 'Gauge', baseUnit: 'pa',
    units: [
      { id: 'pa', name: 'Pascal', symbol: 'Pa', ratio: 1 },
      { id: 'kpa', name: 'Kilopascal', symbol: 'kPa', ratio: 1000 },
      { id: 'bar', name: 'Bar', symbol: 'bar', ratio: 100000 },
      { id: 'psi', name: 'Pound per square inch', symbol: 'psi', ratio: 6894.76 },
      { id: 'atm', name: 'Standard atmosphere', symbol: 'atm', ratio: 101325 },
    ]
  },
  {
    id: 'force', name: 'Force', icon: 'Hammer', baseUnit: 'n',
    units: [
      { id: 'n', name: 'Newton', symbol: 'N', ratio: 1 },
      { id: 'kn', name: 'Kilonewton', symbol: 'kN', ratio: 1000 },
      { id: 'lbf', name: 'Pound-force', symbol: 'lbf', ratio: 4.44822 },
      { id: 'kgf', name: 'Kilogram-force', symbol: 'kgf', ratio: 9.80665 },
    ]
  },
  {
    id: 'torque', name: 'Torque', icon: 'Wrench', baseUnit: 'nm',
    units: [
      { id: 'nm', name: 'Newton meter', symbol: 'N·m', ratio: 1 },
      { id: 'lbft', name: 'Pound-foot', symbol: 'lb·ft', ratio: 1.355818 },
      { id: 'lbin', name: 'Pound-inch', symbol: 'lb·in', ratio: 0.1129848 },
      { id: 'kgm', name: 'Kilogram meter', symbol: 'kg·m', ratio: 9.80665 },
    ]
  },
  {
    id: 'acceleration', name: 'Acceleration', icon: 'FastForward', baseUnit: 'ms2',
    units: [
      { id: 'ms2', name: 'Meter/sq sec', symbol: 'm/s²', ratio: 1 },
      { id: 'g', name: 'Standard gravity', symbol: 'g', ratio: 9.80665 },
      { id: 'fts2', name: 'Foot/sq sec', symbol: 'ft/s²', ratio: 0.3048 },
    ]
  }
];
