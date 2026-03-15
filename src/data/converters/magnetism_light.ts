import { ConverterCategory } from '../../types';

export const magnetismLightConverters: ConverterCategory[] = [
  {
    id: 'magnet', name: 'Magnetomotive Force', icon: 'Magnet', baseUnit: 'at',
    units: [
      { id: 'at', name: 'Ampere-turn', symbol: 'AT', ratio: 1 },
      { id: 'gi', name: 'Gilbert', symbol: 'Gi', ratio: 0.7957747 },
    ]
  },
  {
    id: 'flux-density', name: 'Magnetic Flux Density', icon: 'Magnet', baseUnit: 't',
    units: [
      { id: 't', name: 'Tesla', symbol: 'T', ratio: 1 },
      { id: 'g', name: 'Gauss', symbol: 'G', ratio: 0.0001 },
    ]
  },
  {
    id: 'luminance', name: 'Luminance', icon: 'Sun', baseUnit: 'cdm2',
    units: [
      { id: 'cdm2', name: 'Candela/sq meter', symbol: 'cd/m²', ratio: 1 },
      { id: 'nt', name: 'Nit', symbol: 'nt', ratio: 1 },
      { id: 'fl', name: 'Foot-lambert', symbol: 'fL', ratio: 3.426259 },
    ]
  },
  {
    id: 'illumination', name: 'Illumination', icon: 'Lightbulb', baseUnit: 'lx',
    units: [
      { id: 'lx', name: 'Lux', symbol: 'lx', ratio: 1 },
      { id: 'fc', name: 'Foot-candle', symbol: 'fc', ratio: 10.76391 },
      { id: 'ph', name: 'Phot', symbol: 'ph', ratio: 10000 },
    ]
  },
  {
    id: 'luminous', name: 'Luminous Intensity', icon: 'Sun', baseUnit: 'cd',
    units: [
      { id: 'cd', name: 'Candela', symbol: 'cd', ratio: 1 },
      { id: 'cp', name: 'Candlepower', symbol: 'cp', ratio: 0.981 },
    ]
  }
];
