import fs from 'fs';
import path from 'path';

const toolsPath = path.resolve('src/data/tools.ts');
const financePath = path.resolve('src/data/finance.ts');

let toolsContent = fs.readFileSync(toolsPath, 'utf8');
let financeContent = fs.readFileSync(financePath, 'utf8');

const newTools = `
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
  { id: 'surface-area', name: 'Surface Area Calculator', icon: 'Square', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'volume', name: 'Volume Calculator', icon: 'Box', component: 'MathWrapper', group: 'Mathematics' },
  { id: 'hcf', name: 'HCF Calculator', icon: 'Hash', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'lcm', name: 'LCM Calculator', icon: 'Hash', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'prime-checker', name: 'Prime Number Checker', icon: 'Hash', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'factorization', name: 'Factorization Tool', icon: 'Hash', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'gcd-lcm', name: 'GCD/LCM Tool', icon: 'Hash', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'quadratic', name: 'Quadratic Equation', icon: 'Activity', component: 'NumberWrapper', group: 'Mathematics' },
  { id: 'equation-solver', name: 'Equation Solver', icon: 'Activity', component: 'NumberWrapper', group: 'Mathematics' },

  // 10. Number & Data
  { id: 'number-to-words', name: 'Number to Words', icon: 'Type', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'words-to-number', name: 'Words to Number', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'roman-numeral', name: 'Roman Numeral', icon: 'Type', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'binary-converter', name: 'Binary Converter', icon: 'Cpu', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'decimal-converter', name: 'Decimal Converter', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'octal-converter', name: 'Octal Converter', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'hex-converter', name: 'Hexadecimal Converter', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'base-converter', name: 'Base Converter', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'fraction-calc', name: 'Fraction Calculator', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'mixed-fraction', name: 'Mixed Fraction Calculator', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'fraction-to-decimal', name: 'Fraction to Decimal', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'decimal-to-fraction', name: 'Decimal to Fraction', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'scientific-notation', name: 'Scientific Notation', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'number-formatter', name: 'Number Formatter', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'random-number', name: 'Random Number Generator', icon: 'Hash', component: 'NumberWrapper', group: 'Number & Data' },
  { id: 'random-choice', name: 'Random Choice Picker', icon: 'List', component: 'NumberWrapper', group: 'Number & Data' },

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
`;

toolsContent = toolsContent.replace('];', newTools + '\n];');
fs.writeFileSync(toolsPath, toolsContent);

const newFinance = `
  { id: 'percentage', name: 'Percentage Calculator', icon: 'Percent', component: 'FinanceWrapper', category: 'General' },
  { id: 'profit-loss', name: 'Profit/Loss Calculator', icon: 'TrendingUp', component: 'FinanceWrapper', category: 'General' },
  { id: 'average-calc', name: 'Average Calculator', icon: 'BarChart', component: 'FinanceWrapper', category: 'General' },
  { id: 'percent-increase', name: 'Percentage Increase/Decrease', icon: 'TrendingUp', component: 'FinanceWrapper', category: 'General' },
  { id: 'gst-vat', name: 'GST/VAT Calculator', icon: 'DollarSign', component: 'FinanceWrapper', category: 'Tax' },
  { id: 'simple-interest', name: 'Simple Interest Calculator', icon: 'Percent', component: 'FinanceWrapper', category: 'Investment' },
`;
financeContent = financeContent.replace('];', newFinance + '\n];');
fs.writeFileSync(financePath, financeContent);
