import { ConverterCategory } from '../../types';

export const nuclearAstroConverters: ConverterCategory[] = [
  {
    id: 'radiation', name: 'Radiation', icon: 'Radio', baseUnit: 'gy',
    units: [
      { id: 'gy', name: 'Gray', symbol: 'Gy', ratio: 1 },
      { id: 'rad', name: 'Rad', symbol: 'rad', ratio: 0.01 },
      { id: 'sv', name: 'Sievert', symbol: 'Sv', ratio: 1 },
      { id: 'rem', name: 'Rem', symbol: 'rem', ratio: 0.01 },
    ]
  },
  {
    id: 'activity', name: 'Activity (Radioactive)', icon: 'Activity', baseUnit: 'bq',
    units: [
      { id: 'bq', name: 'Becquerel', symbol: 'Bq', ratio: 1 },
      { id: 'ci', name: 'Curie', symbol: 'Ci', ratio: 3.7e10 },
      { id: 'rd', name: 'Rutherford', symbol: 'Rd', ratio: 1000000 },
    ]
  },
  {
    id: 'absorption', name: 'Absorption', icon: 'Shield', baseUnit: 'gy',
    units: [
      { id: 'gy', name: 'Gray', symbol: 'Gy', ratio: 1 },
      { id: 'rad', name: 'Rad', symbol: 'rad', ratio: 0.01 },
    ]
  },
  {
    id: 'exposure', name: 'Exposure', icon: 'Sun', baseUnit: 'ckg',
    units: [
      { id: 'ckg', name: 'Coulomb/kilogram', symbol: 'C/kg', ratio: 1 },
      { id: 'r', name: 'Roentgen', symbol: 'R', ratio: 0.000258 },
    ]
  },
  {
    id: 'astronomy', name: 'Astronomy', icon: 'Star', baseUnit: 'ly',
    units: [
      { id: 'ly', name: 'Light Year', symbol: 'ly', ratio: 1 },
      { id: 'pc', name: 'Parsec', symbol: 'pc', ratio: 3.26156 },
      { id: 'au', name: 'Astronomical Unit', symbol: 'AU', ratio: 0.0000158125 },
      { id: 'km', name: 'Kilometer', symbol: 'km', ratio: 1.057e-13 },
    ]
  }
];
