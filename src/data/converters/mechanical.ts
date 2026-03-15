import { ConverterCategory } from '../../types';

export const mechanicalConverters: ConverterCategory[] = [
  {
    id: 'density', name: 'Density', icon: 'Box', baseUnit: 'kgm3',
    units: [
      { id: 'kgm3', name: 'Kilogram/cubic meter', symbol: 'kg/m³', ratio: 1 },
      { id: 'gcm3', name: 'Gram/cubic centimeter', symbol: 'g/cm³', ratio: 1000 },
      { id: 'lbft3', name: 'Pound/cubic foot', symbol: 'lb/ft³', ratio: 16.0185 },
      { id: 'lbin3', name: 'Pound/cubic inch', symbol: 'lb/in³', ratio: 27679.9 },
      { id: 'gl', name: 'Gram/liter', symbol: 'g/L', ratio: 1 },
    ]
  },
  {
    id: 'inertia', name: 'Inertia', icon: 'RotateCw', baseUnit: 'kgm2',
    units: [
      { id: 'kgm2', name: 'Kilogram sq meter', symbol: 'kg·m²', ratio: 1 },
      { id: 'lbft2', name: 'Pound sq foot', symbol: 'lb·ft²', ratio: 0.0421401 },
      { id: 'lbin2', name: 'Pound sq inch', symbol: 'lb·in²', ratio: 0.00029264 },
    ]
  },
  {
    id: 'surface-tension', name: 'Surface Tension', icon: 'Droplet', baseUnit: 'nm',
    units: [
      { id: 'nm', name: 'Newton/meter', symbol: 'N/m', ratio: 1 },
      { id: 'mnm', name: 'Millinewton/meter', symbol: 'mN/m', ratio: 0.001 },
      { id: 'dyncm', name: 'Dyne/centimeter', symbol: 'dyn/cm', ratio: 0.001 },
      { id: 'ergcm2', name: 'Erg/sq centimeter', symbol: 'erg/cm²', ratio: 0.001 },
      { id: 'gfcm', name: 'Gram-force/centimeter', symbol: 'gf/cm', ratio: 0.980665 },
      { id: 'lbfin', name: 'Pound-force/inch', symbol: 'lbf/in', ratio: 175.126835 },
      { id: 'lbfft', name: 'Pound-force/foot', symbol: 'lbf/ft', ratio: 14.593903 },
    ]
  },
  {
    id: 'viscosity', name: 'Viscosity', icon: 'Droplets', baseUnit: 'pas',
    units: [
      { id: 'pas', name: 'Pascal second', symbol: 'Pa·s', ratio: 1 },
      { id: 'p', name: 'Poise', symbol: 'P', ratio: 0.1 },
      { id: 'cp', name: 'Centipoise', symbol: 'cP', ratio: 0.001 },
      { id: 'kgms', name: 'Kilogram/meter second', symbol: 'kg/(m·s)', ratio: 1 },
    ]
  },
  {
    id: 'permeability', name: 'Permeability', icon: 'Filter', baseUnit: 'd',
    units: [
      { id: 'd', name: 'Darcy', symbol: 'D', ratio: 1 },
      { id: 'md', name: 'Millidarcy', symbol: 'mD', ratio: 0.001 },
      { id: 'um2', name: 'Sq micrometer', symbol: 'μm²', ratio: 1.01325 },
    ]
  },
  {
    id: 'permittivity', name: 'Permittivity', icon: 'Magnet', baseUnit: 'fm',
    units: [
      { id: 'fm', name: 'Farad/meter', symbol: 'F/m', ratio: 1 },
      { id: 'pfm', name: 'Picofarad/meter', symbol: 'pF/m', ratio: 1e-12 },
    ]
  },
  {
    id: 'flow', name: 'Flow', icon: 'Wind', baseUnit: 'm3s',
    units: [
      { id: 'm3s', name: 'Cubic meter/second', symbol: 'm³/s', ratio: 1 },
      { id: 'ls', name: 'Liter/second', symbol: 'L/s', ratio: 0.001 },
      { id: 'lm', name: 'Liter/minute', symbol: 'L/min', ratio: 0.0000166667 },
      { id: 'lh', name: 'Liter/hour', symbol: 'L/h', ratio: 2.77778e-7 },
      { id: 'gpm', name: 'Gallon/minute', symbol: 'gal/min', ratio: 0.00006309 },
      { id: 'cfm', name: 'Cubic foot/minute', symbol: 'cfm', ratio: 0.000471947 },
    ]
  },
  {
    id: 'air-flow', name: 'Air Flow', icon: 'Wind', baseUnit: 'cfm',
    units: [
      { id: 'cfm', name: 'Cubic foot/minute', symbol: 'CFM', ratio: 1 },
      { id: 'ls', name: 'Liter/second', symbol: 'L/s', ratio: 2.11888 },
      { id: 'm3h', name: 'Cubic meter/hour', symbol: 'm³/h', ratio: 0.588578 },
      { id: 'm3s', name: 'Cubic meter/second', symbol: 'm³/s', ratio: 2118.88 },
    ]
  },
  {
    id: 'concentration', name: 'Concentration', icon: 'TestTube', baseUnit: 'mgl',
    units: [
      { id: 'mgl', name: 'Milligram/liter', symbol: 'mg/L', ratio: 1 },
      { id: 'ppm', name: 'Parts per million', symbol: 'ppm', ratio: 1 },
      { id: 'ppb', name: 'Parts per billion', symbol: 'ppb', ratio: 0.001 },
      { id: 'ppt', name: 'Parts per trillion', symbol: 'ppt', ratio: 1e-6 },
    ]
  },
  {
    id: 'solution', name: 'Solution', icon: 'Beaker', baseUnit: 'gl',
    units: [
      { id: 'gl', name: 'Gram/liter', symbol: 'g/L', ratio: 1 },
      { id: 'mgl', name: 'Milligram/liter', symbol: 'mg/L', ratio: 0.001 },
      { id: 'ugl', name: 'Microgram/liter', symbol: 'μg/L', ratio: 1e-6 },
    ]
  }
];
