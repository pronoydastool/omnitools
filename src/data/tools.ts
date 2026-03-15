import { ToolCategory } from '../types';

export const tools: ToolCategory[] = [
  // 1. Measurement & Orientation Tools
  { id: 'stopwatch', name: 'Stop Watch', icon: 'Timer', component: 'Stopwatch', group: 'Measurement & Orientation' },
  { id: 'metronome', name: 'Metronome', icon: 'Activity', component: 'Metronome', group: 'Measurement & Orientation' },

  // 2. Electronics & Electrical Tools
  { id: 'resistor-codes', name: 'Resistor Codes', icon: 'Activity', component: 'ResistorCodes', group: 'Electronics & Electrical' },
  { id: 'capacitor-codes', name: 'Capacitor Codes', icon: 'Cpu', component: 'CapacitorCodes', group: 'Electronics & Electrical' },
  { id: 'inductor-codes', name: 'Inductor Codes', icon: 'Activity', component: 'InductorCodes', group: 'Electronics & Electrical' },
  { id: 'logic-gates', name: 'Logic Gates', icon: 'Cpu', component: 'LogicGates', group: 'Electronics & Electrical' },
  { id: 'wire-size', name: 'Wire Size (AWG)', icon: 'Activity', component: 'WireSize', group: 'Electronics & Electrical' },
  { id: 'battery', name: 'Battery Status', icon: 'Battery', component: 'BatteryStatus', group: 'Electronics & Electrical' },

  // 3. Scientific Reference Tools
  { id: 'periodic-table', name: 'Periodic Table', icon: 'Grid', component: 'PeriodicTable', group: 'Scientific Reference' },
  { id: 'scientific-calculator', name: 'Scientific Calculator', icon: 'Calculator', component: 'ScientificCalculator', group: 'Scientific Reference' },
  { id: 'color-picker', name: 'Hex to RGB', icon: 'Palette', component: 'ColorPicker', group: 'Scientific Reference' },
  { id: 'aspect-ratio', name: 'Aspect Ratio', icon: 'Monitor', component: 'AspectRatio', group: 'Scientific Reference' },
  { id: 'text-tools', name: 'Text Tools', icon: 'Type', component: 'TextTools', group: 'Scientific Reference' },

  // 4. Conversion / Utility Tools
  { id: 'morse', name: 'Morse Converter', icon: 'Radio', component: 'MorseConverter', group: 'Conversion / Utility' },
  { id: 'cryptography', name: 'Cryptography', icon: 'Lock', component: 'Cryptography', group: 'Conversion / Utility' },
  { id: 'fuel-cost', name: 'Fuel Cost', icon: 'Fuel', component: 'FuelCost', group: 'Conversion / Utility' },
  { id: 'cooking-calculator', name: 'Cooking Calculator', icon: 'Utensils', component: 'CookingCalculator', group: 'Conversion / Utility' },
  { id: 'jewelry-price', name: 'Jewelry Price', icon: 'DollarSign', component: 'JewelryPrice', group: 'Conversion / Utility' },
  { id: 'square-footage', name: 'Square Footage', icon: 'Square', component: 'SquareFootage', group: 'Conversion / Utility' },
  { id: 'shoe-size', name: 'Shoe Size', icon: 'Activity', component: 'ShoeSize', group: 'Conversion / Utility' },
  { id: 'clothes-size', name: 'Clothes Size', icon: 'Activity', component: 'ClothesSize', group: 'Conversion / Utility' },
  { id: 'hat-size', name: 'Hat Size', icon: 'Activity', component: 'HatSize', group: 'Conversion / Utility' },
  { id: 'ring-size', name: 'Ring Size', icon: 'Circle', component: 'RingSize', group: 'Conversion / Utility' },

  // 5. Time & Calendar Tools
  { id: 'time-zone', name: 'Time Zone', icon: 'Globe', component: 'TimeZone', group: 'Time & Calendar' },
  { id: 'world-time', name: 'World Time', icon: 'Globe', component: 'WorldTime', group: 'Time & Calendar' },
  { id: 'date-calculator', name: 'Date Calculator', icon: 'Calendar', component: 'DateCalculator', group: 'Time & Calendar' },
  { id: 'calendar', name: 'Calendar', icon: 'Calendar', component: 'Calendar', group: 'Time & Calendar' },

  // 6. Health & Lifestyle Tools
  { id: 'bmi', name: 'BMI Calculator', icon: 'Activity', component: 'BMICalculator', group: 'Health & Lifestyle' },
  { id: 'counter', name: 'Counter', icon: 'Hash', component: 'Counter', group: 'Health & Lifestyle' },
  { id: 'electricity-bill', name: 'Electricity Bill', icon: 'Zap', component: 'ElectricityBill', group: 'Health & Lifestyle' },
  { id: 'energy-consumption', name: 'Energy Consumption', icon: 'Zap', component: 'EnergyConsumption', group: 'Health & Lifestyle' },

  // 7. Safety & Detection Tools
  { id: 'internet-speed-test', name: 'Internet Speed Test', icon: 'Activity', component: 'InternetSpeedTest', group: 'Safety & Detection' },

  // 8. Notes & Productivity
  { id: 'notes', name: 'Notes', icon: 'FileText', component: 'Notes', group: 'Notes & Productivity' },
  { id: 'password-gen', name: 'Password Generator', icon: 'Key', component: 'PasswordGenerator', group: 'Notes & Productivity' },
  { id: 'stopwatch-prod', name: 'Stopwatch', icon: 'Timer', component: 'Stopwatch', group: 'Notes & Productivity' },
];
