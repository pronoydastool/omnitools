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

  // 9. Mathematics
  { id: 'pythagorean', name: 'Pythagorean Calculator', icon: 'Triangle', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'triangle-calc', name: 'Triangle Calculator', icon: 'Triangle', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'circle-calc', name: 'Circle Calculator', icon: 'Circle', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'rectangle-calc', name: 'Rectangle Calculator', icon: 'Square', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'square-calc', name: 'Square Calculator', icon: 'Square', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'cube-calc', name: 'Cube Calculator', icon: 'Box', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'sphere-calc', name: 'Sphere Calculator', icon: 'Globe', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'cylinder-calc', name: 'Cylinder Calculator', icon: 'Database', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'cone-calc', name: 'Cone Calculator', icon: 'Triangle', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'surface-area', name: 'Surface Area Calculator', icon: 'Layers', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'volume', name: 'Volume Calculator', icon: 'Box', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'hcf', name: 'HCF Calculator', icon: 'Calculator', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'prime-checker', name: 'Prime Number Checker', icon: 'ShieldAlert', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'factorization', name: 'Factorization Tool', icon: 'Split', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'quadratic', name: 'Quadratic Equation', icon: 'FunctionSquare', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'equation-solver', name: 'Equation Solver', icon: 'Sigma', component: 'NumberWrapper', group: 'Mathematics' },

  // 10. Number & Data
  { id: 'number-to-words', name: 'Number to Words', icon: 'Type', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'words-to-number', name: 'Words to Number', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'roman-numeral', name: 'Roman Numeral', icon: 'BookOpen', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'binary-converter', name: 'Binary Converter', icon: 'Binary', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'decimal-converter', name: 'Decimal Converter', icon: 'Percent', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'octal-converter', name: 'Octal Converter', icon: 'Cpu', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'hex-converter', name: 'Hexadecimal Converter', icon: 'Code', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'base-converter', name: 'Base Converter', icon: 'RefreshCw', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'fraction-calc', name: 'Fraction Calculator', icon: 'Divide', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'mixed-fraction', name: 'Mixed Fraction Calculator', icon: 'Divide', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'fraction-to-decimal', name: 'Fraction to Decimal', icon: 'ArrowRightLeft', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'decimal-to-fraction', name: 'Decimal to Fraction', icon: 'ArrowLeftRight', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'scientific-notation', name: 'Scientific Notation', icon: 'Atom', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'number-formatter', name: 'Number Formatter', icon: 'Sliders', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'random-number', name: 'Random Number Generator', icon: 'Dice5', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'random-choice', name: 'Random Choice Picker', icon: 'ListOrdered', component: 'NumberWrapper', group: 'Number & Data' },

  // 11. QR & Barcode
  { id: 'text-to-qr', name: 'Text to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'url-to-qr', name: 'URL to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'wifi-to-qr', name: 'Wi-Fi to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'contact-to-qr', name: 'Contact to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'email-to-qr', name: 'Email to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'phone-to-qr', name: 'Phone to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'sms-to-qr', name: 'SMS to QR', icon: 'QrCode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'barcode-generator', name: 'Barcode Generator', icon: 'Barcode', component: 'QRWrapper', group: 'QR & Barcode' },
  { id: 'qr-scanner', name: 'QR Scanner', icon: 'Scan', component: 'QRWrapper', group: 'QR & Barcode' },

  // 12. Text Tools
  { id: 'word-counter', name: 'Word Counter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'character-counter', name: 'Character Counter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'sentence-counter', name: 'Sentence Counter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'line-counter', name: 'Line Counter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'case-converter', name: 'Case Converter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'remove-extra-spaces', name: 'Remove Extra Spaces', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'remove-duplicate-lines', name: 'Remove Duplicate Lines', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'text-sorter', name: 'Text Sorter', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'text-reverser', name: 'Text Reverser', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'text-cleaner', name: 'Text Cleaner', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'find-replace', name: 'Find & Replace', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },
  { id: 'text-extractor', name: 'Text Extractor', icon: 'Type', component: 'TextWrapper', group: 'Text Tools' },

  // 13. Health & Fitness
  { id: 'calorie-calculator', name: 'Calorie Calculator', icon: 'Activity', component: 'HealthWrapper', group: 'Health & Fitness' },
  { id: 'water-intake', name: 'Water Intake Calculator', icon: 'Droplet', component: 'HealthWrapper', group: 'Health & Fitness' },
  { id: 'walking-pace', name: 'Walking Pace Calculator', icon: 'Activity', component: 'HealthWrapper', group: 'Health & Fitness' },

  // 14. Date & Time
  { id: 'age-calculator', name: 'Age Calculator', icon: 'Calendar', component: 'DateWrapper', group: 'Date & Time' },
  { id: 'working-days', name: 'Working Days Calculator', icon: 'Calendar', component: 'DateWrapper', group: 'Date & Time' },
  { id: 'countdown-timer', name: 'Countdown Timer', icon: 'Timer', component: 'DateWrapper', group: 'Date & Time' },



];
