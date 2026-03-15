import { ConverterCategory } from '../../types';

export const industrialLifestyleConverters: ConverterCategory[] = [
  {
    id: 'fuel', name: 'Fuel Consumption', icon: 'Fuel', baseUnit: 'l100km',
    units: [
      { id: 'l100km', name: 'Liters per 100 km', symbol: 'L/100km', toBase: (v) => v, fromBase: (v) => v },
      { id: 'kml', name: 'Kilometers per liter', symbol: 'km/L', toBase: (v) => 100 / v, fromBase: (v) => 100 / v },
      { id: 'mpg_us', name: 'Miles per gallon (US)', symbol: 'mpg (US)', toBase: (v) => 235.215 / v, fromBase: (v) => 235.215 / v },
      { id: 'mpg_uk', name: 'Miles per gallon (UK)', symbol: 'mpg (UK)', toBase: (v) => 282.481 / v, fromBase: (v) => 282.481 / v },
    ]
  },
  {
    id: 'fuel-efficiency', name: 'Fuel Efficiency', icon: 'Leaf', baseUnit: 'kml',
    units: [
      { id: 'kml', name: 'Kilometers per liter', symbol: 'km/L', ratio: 1 },
      { id: 'mpg_us', name: 'Miles per gallon (US)', symbol: 'mpg (US)', ratio: 0.425144 },
      { id: 'mpg_uk', name: 'Miles per gallon (UK)', symbol: 'mpg (UK)', ratio: 0.354006 },
    ]
  },
  {
    id: 'land-area', name: 'Land Area', icon: 'Map', baseUnit: 'sqm',
    units: [
      { id: 'sqm', name: 'Square Meter', symbol: 'm²', ratio: 1 },
      { id: 'ha', name: 'Hectare', symbol: 'ha', ratio: 10000 },
      { id: 'ac', name: 'Acre', symbol: 'ac', ratio: 4046.856 },
    ]
  },
  {
    id: 'lumber-volume', name: 'Lumber Volume', icon: 'Box', baseUnit: 'm3',
    units: [
      { id: 'm3', name: 'Cubic Meter', symbol: 'm³', ratio: 1 },
      { id: 'bf', name: 'Board Foot', symbol: 'FBM', ratio: 0.002359737 },
    ]
  },
  {
    id: 'yarn-density', name: 'Yarn Density', icon: 'Scissors', baseUnit: 'tex',
    units: [
      { id: 'tex', name: 'Tex', symbol: 'tex', ratio: 1 },
      { id: 'den', name: 'Denier', symbol: 'den', ratio: 0.111111 },
    ]
  },
  {
    id: 'water-hardness', name: 'Water Hardness', icon: 'Droplet', baseUnit: 'ppm',
    units: [
      { id: 'ppm', name: 'Parts per million', symbol: 'ppm', ratio: 1 },
      { id: 'dh', name: 'German degree', symbol: '°dH', ratio: 17.848 },
      { id: 'fh', name: 'French degree', symbol: '°fH', ratio: 10 },
    ]
  },
  {
    id: 'cooking', name: 'Cooking', icon: 'Utensils', baseUnit: 'ml',
    units: [
      { id: 'ml', name: 'Milliliter', symbol: 'mL', ratio: 1 },
      { id: 'tsp', name: 'Teaspoon', symbol: 'tsp', ratio: 4.92892 },
      { id: 'tbsp', name: 'Tablespoon', symbol: 'tbsp', ratio: 14.7868 },
      { id: 'cup', name: 'Cup', symbol: 'cup', ratio: 240 },
      { id: 'floz', name: 'Fluid Ounce', symbol: 'fl oz', ratio: 29.5735 },
    ]
  },
  {
    id: 'food-calories', name: 'Food Calories', icon: 'Flame', baseUnit: 'kcal',
    units: [
      { id: 'kcal', name: 'Kilocalorie (Calorie)', symbol: 'kcal', ratio: 1 },
      { id: 'kj', name: 'Kilojoule', symbol: 'kJ', ratio: 0.239006 },
    ]
  }
];
