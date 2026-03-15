import { ConverterCategory } from '../../types';

export const energyConverters: ConverterCategory[] = [
  {
    id: 'energy', name: 'Energy', icon: 'Zap', baseUnit: 'j',
    units: [
      { id: 'j', name: 'Joule', symbol: 'J', ratio: 1 },
      { id: 'kj', name: 'Kilojoule', symbol: 'kJ', ratio: 1000 },
      { id: 'cal', name: 'Gram calorie', symbol: 'cal', ratio: 4.184 },
      { id: 'kcal', name: 'Kilocalorie', symbol: 'kcal', ratio: 4184 },
      { id: 'wh', name: 'Watt-hour', symbol: 'Wh', ratio: 3600 },
      { id: 'kwh', name: 'Kilowatt-hour', symbol: 'kWh', ratio: 3600000 },
      { id: 'btu', name: 'BTU', symbol: 'BTU', ratio: 1055.06 },
    ]
  },
  {
    id: 'power', name: 'Power', icon: 'Activity', baseUnit: 'w',
    units: [
      { id: 'w', name: 'Watt', symbol: 'W', ratio: 1 },
      { id: 'kw', name: 'Kilowatt', symbol: 'kW', ratio: 1000 },
      { id: 'mw', name: 'Megawatt', symbol: 'MW', ratio: 1000000 },
      { id: 'hp', name: 'Horsepower', symbol: 'hp', ratio: 745.7 },
    ]
  },
  {
    id: 'heat-capacity', name: 'Heat Capacity', icon: 'ThermometerSun', baseUnit: 'jk',
    units: [
      { id: 'jk', name: 'Joule/Kelvin', symbol: 'J/K', ratio: 1 },
      { id: 'kjc', name: 'Kilojoule/Celsius', symbol: 'kJ/°C', ratio: 1000 },
    ]
  },
  {
    id: 'specific-heat', name: 'Specific Heat', icon: 'Flame', baseUnit: 'jkgk',
    units: [
      { id: 'jkgk', name: 'Joule/kg·Kelvin', symbol: 'J/(kg·K)', ratio: 1 },
      { id: 'kjkgc', name: 'Kilojoule/kg·Celsius', symbol: 'kJ/(kg·°C)', ratio: 1000 },
      { id: 'calgc', name: 'Calorie/g·Celsius', symbol: 'cal/(g·°C)', ratio: 4184 },
    ]
  },
  {
    id: 'heat-density', name: 'Heat Density', icon: 'Layers', baseUnit: 'jm2',
    units: [
      { id: 'jm2', name: 'Joule/sq meter', symbol: 'J/m²', ratio: 1 },
      { id: 'calcm2', name: 'Calorie/sq cm', symbol: 'cal/cm²', ratio: 41840 },
    ]
  },
  {
    id: 'heat-flux', name: 'Heat Flux', icon: 'Waves', baseUnit: 'wm2',
    units: [
      { id: 'wm2', name: 'Watt/sq meter', symbol: 'W/m²', ratio: 1 },
      { id: 'kwm2', name: 'Kilowatt/sq meter', symbol: 'kW/m²', ratio: 1000 },
    ]
  },
  {
    id: 'heat-transfer', name: 'Heat Transfer', icon: 'ArrowRightLeft', baseUnit: 'wm2k',
    units: [
      { id: 'wm2k', name: 'Watt/sq meter·Kelvin', symbol: 'W/(m²·K)', ratio: 1 },
    ]
  },
  {
    id: 'cooling', name: 'Cooling', icon: 'Snowflake', baseUnit: 'w',
    units: [
      { id: 'w', name: 'Watt', symbol: 'W', ratio: 1 },
      { id: 'ton', name: 'Ton of refrigeration', symbol: 'TR', ratio: 3516.85 },
      { id: 'btuh', name: 'BTU/hour', symbol: 'BTU/h', ratio: 0.293071 },
    ]
  }
];
