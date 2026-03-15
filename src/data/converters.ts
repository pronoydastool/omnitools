import { ConverterCategory } from '../types';
import { basicConverters } from './converters/basic';
import { energyConverters } from './converters/energy';
import { mechanicalConverters } from './converters/mechanical';
import { electricityConverters } from './converters/electricity';
import { magnetismLightConverters } from './converters/magnetism_light';
import { digitalSoundConverters } from './converters/digital_sound';
import { nuclearAstroConverters } from './converters/nuclear_astro';
import { industrialLifestyleConverters } from './converters/industrial_lifestyle';
import { miscMedicalConverters } from './converters/misc_medical';

const originalConverters: ConverterCategory[] = [
  {
    id: 'length',
    name: 'Length',
    icon: 'Ruler',
    baseUnit: 'm',
    units: [
      { id: 'm', name: 'Meter', symbol: 'm', ratio: 1 },
      { id: 'km', name: 'Kilometer', symbol: 'km', ratio: 1000 },
      { id: 'cm', name: 'Centimeter', symbol: 'cm', ratio: 0.01 },
      { id: 'mm', name: 'Millimeter', symbol: 'mm', ratio: 0.001 },
      { id: 'um', name: 'Micrometer', symbol: 'μm', ratio: 1e-6 },
      { id: 'nm', name: 'Nanometer', symbol: 'nm', ratio: 1e-9 },
      { id: 'mi', name: 'Mile', symbol: 'mi', ratio: 1609.344 },
      { id: 'yd', name: 'Yard', symbol: 'yd', ratio: 0.9144 },
      { id: 'ft', name: 'Foot', symbol: 'ft', ratio: 0.3048 },
      { id: 'in', name: 'Inch', symbol: 'in', ratio: 0.0254 },
      { id: 'nmi', name: 'Nautical Mile', symbol: 'nmi', ratio: 1852 },
      { id: 'ly', name: 'Light Year', symbol: 'ly', ratio: 9.4607e15 },
    ],
  },
  {
    id: 'weight',
    name: 'Weight',
    icon: 'Scale',
    baseUnit: 'kg',
    units: [
      { id: 'kg', name: 'Kilogram', symbol: 'kg', ratio: 1 },
      { id: 'g', name: 'Gram', symbol: 'g', ratio: 0.001 },
      { id: 'mg', name: 'Milligram', symbol: 'mg', ratio: 1e-6 },
      { id: 'ug', name: 'Microgram', symbol: 'μg', ratio: 1e-9 },
      { id: 't', name: 'Metric Ton', symbol: 't', ratio: 1000 },
      { id: 'lb', name: 'Pound', symbol: 'lb', ratio: 0.45359237 },
      { id: 'oz', name: 'Ounce', symbol: 'oz', ratio: 0.02834952 },
      { id: 'st', name: 'Stone', symbol: 'st', ratio: 6.35029318 },
      { id: 'ct', name: 'Carat', symbol: 'ct', ratio: 0.0002 },
      { id: 'ton_us', name: 'Short Ton (US)', symbol: 'ton', ratio: 907.18474 },
      { id: 'ton_uk', name: 'Long Ton (UK)', symbol: 'ton', ratio: 1016.04691 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    icon: 'Thermometer',
    baseUnit: 'c',
    units: [
      { id: 'c', name: 'Celsius', symbol: '°C', toBase: (v) => v, fromBase: (v) => v },
      { id: 'f', name: 'Fahrenheit', symbol: '°F', toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
      { id: 'k', name: 'Kelvin', symbol: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
      { id: 'r', name: 'Rankine', symbol: '°R', toBase: (v) => (v - 491.67) * 5 / 9, fromBase: (v) => (v + 273.15) * 9 / 5 },
      { id: 're', name: 'Réaumur', symbol: '°Re', toBase: (v) => v * 1.25, fromBase: (v) => v * 0.8 },
    ],
  },
  {
    id: 'speed',
    name: 'Speed',
    icon: 'Gauge',
    baseUnit: 'mps',
    units: [
      { id: 'mps', name: 'Meter per second', symbol: 'm/s', ratio: 1 },
      { id: 'kmh', name: 'Kilometer per hour', symbol: 'km/h', ratio: 1 / 3.6 },
      { id: 'mph', name: 'Mile per hour', symbol: 'mph', ratio: 0.44704 },
      { id: 'kn', name: 'Knot', symbol: 'kn', ratio: 0.514444 },
      { id: 'fts', name: 'Foot per second', symbol: 'ft/s', ratio: 0.3048 },
      { id: 'mach', name: 'Mach (SI standard)', symbol: 'Ma', ratio: 340.3 },
      { id: 'c', name: 'Speed of Light', symbol: 'c', ratio: 299792458 },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    icon: 'Square',
    baseUnit: 'sqm',
    units: [
      { id: 'sqm', name: 'Square Meter', symbol: 'm²', ratio: 1 },
      { id: 'sqkm', name: 'Square Kilometer', symbol: 'km²', ratio: 1000000 },
      { id: 'sqcm', name: 'Square Centimeter', symbol: 'cm²', ratio: 0.0001 },
      { id: 'sqmm', name: 'Square Millimeter', symbol: 'mm²', ratio: 1e-6 },
      { id: 'sqmi', name: 'Square Mile', symbol: 'mi²', ratio: 2589988.11 },
      { id: 'sqyd', name: 'Square Yard', symbol: 'yd²', ratio: 0.836127 },
      { id: 'sqft', name: 'Square Foot', symbol: 'ft²', ratio: 0.092903 },
      { id: 'sqin', name: 'Square Inch', symbol: 'in²', ratio: 0.00064516 },
      { id: 'ha', name: 'Hectare', symbol: 'ha', ratio: 10000 },
      { id: 'ac', name: 'Acre', symbol: 'ac', ratio: 4046.856 },
      { id: 'are', name: 'Are', symbol: 'a', ratio: 100 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    icon: 'Box',
    baseUnit: 'l',
    units: [
      { id: 'l', name: 'Liter', symbol: 'L', ratio: 1 },
      { id: 'ml', name: 'Milliliter', symbol: 'mL', ratio: 0.001 },
      { id: 'm3', name: 'Cubic Meter', symbol: 'm³', ratio: 1000 },
      { id: 'cm3', name: 'Cubic Centimeter', symbol: 'cm³', ratio: 0.001 },
      { id: 'mm3', name: 'Cubic Millimeter', symbol: 'mm³', ratio: 1e-6 },
      { id: 'gal', name: 'US Gallon', symbol: 'gal', ratio: 3.78541 },
      { id: 'qt', name: 'US Quart', symbol: 'qt', ratio: 0.946353 },
      { id: 'pt', name: 'US Pint', symbol: 'pt', ratio: 0.473176 },
      { id: 'cup', name: 'US Cup', symbol: 'cup', ratio: 0.24 },
      { id: 'floz', name: 'US Fluid Ounce', symbol: 'fl oz', ratio: 0.0295735 },
      { id: 'tbsp', name: 'US Tablespoon', symbol: 'tbsp', ratio: 0.0147868 },
      { id: 'tsp', name: 'US Teaspoon', symbol: 'tsp', ratio: 0.00492892 },
      { id: 'ft3', name: 'Cubic Foot', symbol: 'ft³', ratio: 28.3168 },
      { id: 'in3', name: 'Cubic Inch', symbol: 'in³', ratio: 0.0163871 },
      { id: 'yd3', name: 'Cubic Yard', symbol: 'yd³', ratio: 764.555 },
      { id: 'bbl', name: 'Oil Barrel', symbol: 'bbl', ratio: 158.987 },
    ],
  },
  {
    id: 'time',
    name: 'Time',
    icon: 'Clock',
    baseUnit: 's',
    units: [
      { id: 's', name: 'Second', symbol: 's', ratio: 1 },
      { id: 'ms', name: 'Millisecond', symbol: 'ms', ratio: 0.001 },
      { id: 'us', name: 'Microsecond', symbol: 'μs', ratio: 1e-6 },
      { id: 'ns', name: 'Nanosecond', symbol: 'ns', ratio: 1e-9 },
      { id: 'min', name: 'Minute', symbol: 'min', ratio: 60 },
      { id: 'h', name: 'Hour', symbol: 'h', ratio: 3600 },
      { id: 'd', name: 'Day', symbol: 'd', ratio: 86400 },
      { id: 'wk', name: 'Week', symbol: 'wk', ratio: 604800 },
      { id: 'mo', name: 'Month', symbol: 'mo', ratio: 2628000 },
      { id: 'yr', name: 'Year', symbol: 'yr', ratio: 31536000 },
      { id: 'dec', name: 'Decade', symbol: 'dec', ratio: 315360000 },
      { id: 'cen', name: 'Century', symbol: 'cen', ratio: 3153600000 },
    ]
  }
];

export const converters: ConverterCategory[] = [
  ...originalConverters,
  ...basicConverters,
  ...energyConverters,
  ...mechanicalConverters,
  ...electricityConverters,
  ...magnetismLightConverters,
  ...digitalSoundConverters,
  ...nuclearAstroConverters,
  ...industrialLifestyleConverters,
  ...miscMedicalConverters
];
