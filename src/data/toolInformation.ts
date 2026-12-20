export interface FormulaItem {
  name: string;
  formula: string;
  explanation?: string;
  variables?: { symbol: string; meaning: string }[];
}

export interface ConceptItem {
  term: string;
  description: string;
}

export interface ToolInformation {
  title: string;
  category?: string;
  usedFor: string[];
  howItWorks: string;
  formulas?: FormulaItem[];
  howToUse: string[];
  importantConcepts: ConceptItem[];
  tips?: string[];
}

export const curatedToolInformation: Record<string, ToolInformation> = {
  // ==========================================
  // 1. HEALTH & FITNESS
  // ==========================================
  'bmi': {
    title: 'BMI (Body Mass Index) Calculator',
    category: 'Health & Lifestyle',
    usedFor: [
      'Assessing whether an individual has a healthy body weight for their height.',
      'Screening for weight categories that may lead to health complications (Underweight, Normal, Overweight, Obese).',
      'Tracking fitness progress and body mass trends over time.'
    ],
    howItWorks: 'The Body Mass Index (BMI) evaluates body fat indirectly by dividing a person\'s weight in kilograms by the square of their height in meters. It offers a standardized, internationally accepted metric developed by the World Health Organization (WHO).',
    formulas: [
      {
        name: 'Metric BMI Formula',
        formula: 'BMI = weight (kg) / [height (m)]²',
        explanation: 'Standard international formula using kilograms and meters.',
        variables: [
          { symbol: 'weight', meaning: 'Body mass in kilograms (kg)' },
          { symbol: 'height', meaning: 'Stature in meters (m)' }
        ]
      },
      {
        name: 'Imperial BMI Formula',
        formula: 'BMI = 703 × weight (lbs) / [height (inches)]²',
        explanation: 'Formula adapted for United States customary measurements.',
        variables: [
          { symbol: 'weight', meaning: 'Body mass in pounds (lbs)' },
          { symbol: 'height', meaning: 'Stature in total inches (in)' }
        ]
      }
    ],
    howToUse: [
      'Select your preferred measurement units (Metric or Imperial).',
      'Input your current body weight and standing height.',
      'View your calculated BMI score, health classification band, and ideal weight target.'
    ],
    importantConcepts: [
      {
        term: 'WHO BMI Classifications',
        description: 'Underweight (<18.5), Normal weight (18.5–24.9), Overweight (25–29.9), Obesity Class I (30–34.9), Class II (35–39.9), Class III (≥40).'
      },
      {
        term: 'Muscle vs. Fat Limitation',
        description: 'BMI does not differentiate between fat mass and lean muscle mass. Athletes or bodybuilders may have high BMIs without excess body fat.'
      }
    ],
    tips: [
      'Pair BMI evaluations with waist circumference or body fat percentage for a more comprehensive fitness evaluation.',
      'Measure your height in the morning for maximum measurement accuracy.'
    ]
  },

  'calorie-calculator': {
    title: 'Daily Calorie & TDEE Calculator',
    category: 'Health & Fitness',
    usedFor: [
      'Calculating Total Daily Energy Expenditure (TDEE) and Basal Metabolic Rate (BMR).',
      'Determining calorie targets for weight loss, maintenance, or muscle gain.',
      'Balancing dietary energy intake against daily exercise output.'
    ],
    howItWorks: 'Calculates your Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation—the scientific gold standard for metabolic rate estimation—and multiplies it by an activity factor to compute your TDEE.',
    formulas: [
      {
        name: 'Mifflin-St Jeor Equation (BMR)',
        formula: 'BMR (Men) = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5\nBMR (Women) = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161',
        explanation: 'Estimates baseline resting calories burned without any activity.',
        variables: [
          { symbol: 'weight', meaning: 'Body weight in kilograms' },
          { symbol: 'height', meaning: 'Height in centimeters' },
          { symbol: 'age', meaning: 'Age in completed years' }
        ]
      },
      {
        name: 'Total Daily Energy Expenditure (TDEE)',
        formula: 'TDEE = BMR × Activity Multiplier',
        explanation: 'Sedentary: 1.2 | Light: 1.375 | Moderate: 1.55 | Very Active: 1.725 | Athlete: 1.9'
      }
    ],
    howToUse: [
      'Enter your biological sex, age, current weight, and height.',
      'Select your weekly physical activity level from sedentary to very active.',
      'Review your baseline BMR, maintenance TDEE, and recommended caloric deficit/surplus goals.'
    ],
    importantConcepts: [
      {
        term: 'Basal Metabolic Rate (BMR)',
        description: 'The minimum calories your body requires simply to maintain vital organs (heart, brain, lungs) at complete rest.'
      },
      {
        term: 'Caloric Deficit',
        description: 'Consuming approximately 500 kcal/day below your TDEE produces a healthy, sustainable fat loss rate of roughly 0.5 kg (1 lb) per week.'
      }
    ]
  },

  'water-intake': {
    title: 'Daily Hydration & Water Intake Calculator',
    category: 'Health & Fitness',
    usedFor: [
      'Calculating recommended daily water intake based on body weight, climate, and exercise.',
      'Preventing dehydration, fatigue, and optimizing metabolic health.'
    ],
    howItWorks: 'Calculates optimal fluid hydration by baseline body mass (approx. 30–35 ml per kilogram of body weight) with additive factors for exercise duration and warm weather.',
    formulas: [
      {
        name: 'Daily Water Volume',
        formula: 'Daily Water (Liters) = (Weight in kg × 0.033) + (Exercise Minutes / 30 × 0.35)',
        explanation: 'Baseline bodily hydration requirement plus workout fluid replacement.'
      }
    ],
    howToUse: [
      'Enter your weight and average daily workout duration in minutes.',
      'Check your daily hydration target in Liters, Milliliters, and standard 250ml glasses.'
    ],
    importantConcepts: [
      {
        term: 'Hydration Balance',
        description: 'About 20% of daily fluid intake comes from moisture in food, while the remaining 80% comes from drinking water and healthy beverages.'
      }
    ]
  },

  // ==========================================
  // 2. MATHEMATICS & GEOMETRY
  // ==========================================
  'pythagorean': {
    title: 'Pythagorean Theorem Calculator',
    category: 'Mathematics',
    usedFor: [
      'Finding the hypotenuse or missing side length of any right-angled triangle.',
      'Construction, carpentry, surveying, navigation, and computer graphics calculation.'
    ],
    howItWorks: 'Utilizes Pythagoras\'s theorem which states that in a right-angled triangle, the area of the square whose side is the hypotenuse (c) is equal to the sum of the areas of the squares on the other two sides (a and b).',
    formulas: [
      {
        name: 'Pythagorean Equation',
        formula: 'c² = a² + b²   ⇒   c = √(a² + b²)',
        explanation: 'To find a leg: a = √(c² - b²) | b = √(c² - a²)',
        variables: [
          { symbol: 'a, b', meaning: 'Lengths of the two adjacent legs perpendicular to each other' },
          { symbol: 'c', meaning: 'Length of the hypotenuse (the longest side opposite the 90° angle)' }
        ]
      }
    ],
    howToUse: [
      'Enter any two known side lengths (e.g., side a and side b).',
      'The calculator instantly computes the third side length, perimeter, and area.'
    ],
    importantConcepts: [
      {
        term: 'Right-Angled Triangle',
        description: 'A triangle where one internal angle measures exactly 90 degrees (π/2 radians).'
      },
      {
        term: 'Pythagorean Triples',
        description: 'Integer sets that satisfy a² + b² = c² (e.g., 3-4-5, 5-12-13, 8-15-17).'
      }
    ]
  },

  'quadratic': {
    title: 'Quadratic Equation Solver',
    category: 'Mathematics',
    usedFor: [
      'Solving algebraic polynomial equations of degree 2 in the standard form ax² + bx + c = 0.',
      'Finding roots, parabolic vertex coordinates, and discriminant characteristics for physics and engineering.'
    ],
    howItWorks: 'Computes roots using the Quadratic Formula. Evaluates the discriminant (Δ = b² - 4ac) to determine whether roots are two distinct real numbers, one repeated root, or a pair of complex conjugates.',
    formulas: [
      {
        name: 'The Quadratic Formula',
        formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
        variables: [
          { symbol: 'a', meaning: 'Quadratic coefficient (a ≠ 0)' },
          { symbol: 'b', meaning: 'Linear coefficient' },
          { symbol: 'c', meaning: 'Constant term' },
          { symbol: 'Δ (b²-4ac)', meaning: 'Discriminant: Δ > 0 (2 Real Roots), Δ = 0 (1 Real Root), Δ < 0 (2 Complex Roots)' }
        ]
      }
    ],
    howToUse: [
      'Enter the numeric coefficients a, b, and c.',
      'Inspect the computed roots (x₁ and x₂), discriminant value, and solution nature.'
    ],
    importantConcepts: [
      {
        term: 'Parabolic Vertex',
        description: 'The peak or lowest point of the curve given by x = -b / (2a).'
      }
    ]
  },

  'hcf': {
    title: 'GCD / HCF & LCM Calculator',
    category: 'Mathematics',
    usedFor: [
      'Finding the Greatest Common Divisor (Highest Common Factor) and Lowest Common Multiple of two numbers.',
      'Simplifying fractions, gear ratio calculations, and cryptographic key generation.'
    ],
    howItWorks: 'Implements the Euclidean algorithm: gcd(a, b) = gcd(b, a mod b) until remainder is zero. The LCM is then derived using the identity LCM(a, b) = |a × b| / GCD(a, b).',
    formulas: [
      {
        name: 'Euclidean Algorithm & LCM Relation',
        formula: 'GCD(a, b) = GCD(b, a % b)\nLCM(a, b) = (|a × b|) / GCD(a, b)'
      }
    ],
    howToUse: [
      'Enter the first integer (a) and second integer (b).',
      'View the GCD/HCF and LCM instantly.'
    ],
    importantConcepts: [
      {
        term: 'Coprime Numbers',
        description: 'Two integers whose greatest common divisor is 1.'
      }
    ]
  },

  'prime-checker': {
    title: 'Prime Number Checker & Factorizer',
    category: 'Mathematics',
    usedFor: [
      'Verifying if an integer is a prime or composite number.',
      'Analyzing mathematical properties for cryptography, computer science, and number theory.'
    ],
    howItWorks: 'Tests divisibility up to the square root (√n) using the 6k ± 1 optimization, testing trial divisions rapidly.',
    formulas: [
      {
        name: 'Primality Boundary',
        formula: 'If n has no divisor d ≤ √n where n % d == 0, then n is prime.',
        explanation: 'Any composite number must have at least one prime factor less than or equal to its square root.'
      }
    ],
    howToUse: [
      'Input any positive integer.',
      'See immediate primality validation along with prime factorization breakdown.'
    ],
    importantConcepts: [
      {
        term: 'Prime Number',
        description: 'A natural number greater than 1 that cannot be formed by multiplying two smaller natural numbers.'
      }
    ]
  },

  // ==========================================
  // 3. ELECTRONICS & HARDWARE
  // ==========================================
  'resistor-codes': {
    title: 'Resistor Color Code Calculator',
    category: 'Electronics & Electrical',
    usedFor: [
      'Decoding 4-band, 5-band, and 6-band color-coded electronic through-hole resistors.',
      'Determining resistance values in Ohms (Ω), tolerance percentage, and temperature coefficient (ppm/K).'
    ],
    howItWorks: 'Maps standard EIA color bands to numeric significant digits, multipliers (powers of 10), tolerance percentages, and temperature coefficients.',
    formulas: [
      {
        name: '4-Band Resistor Formula',
        formula: 'Resistance (Ω) = (Band1 × 10 + Band2) × 10^Multiplier ± Tolerance %'
      },
      {
        name: '5-Band Resistor Formula',
        formula: 'Resistance (Ω) = (Band1 × 100 + Band2 × 10 + Band3) × 10^Multiplier ± Tolerance %'
      }
    ],
    howToUse: [
      'Select whether your resistor has 4, 5, or 6 color bands.',
      'Click the dropdown for each band matching the physical resistor stripes from left to right.',
      'Read the resulting resistance in Ohms/kΩ/MΩ along with tolerance.'
    ],
    importantConcepts: [
      {
        term: 'Tolerance Band',
        description: 'Indicates the manufacturing precision (e.g., Gold = ±5%, Brown = ±1%, Red = ±2%).'
      },
      {
        term: 'Multiplier Band',
        description: 'Determines how many zeros are appended or the power of 10 multiplied.'
      }
    ]
  },

  'capacitor-codes': {
    title: 'Capacitor Code Decoder',
    category: 'Electronics & Electrical',
    usedFor: [
      'Decoding 3-digit ceramic and film capacitor markings into Picofarads (pF), Nanofarads (nF), and Microfarads (µF).'
    ],
    howItWorks: 'The first two digits represent the significant figures; the third digit is the decimal multiplier in picofarads (10^n). Letter suffixes denote tolerance (e.g., J = ±5%, K = ±10%, M = ±20%).',
    formulas: [
      {
        name: '3-Digit EIA Capacitance Formula',
        formula: 'Capacitance (pF) = (Digit 1 & Digit 2) × 10^(Digit 3)',
        explanation: 'Example: Code "104" = 10 × 10⁴ pF = 100,000 pF = 100 nF = 0.1 µF.'
      }
    ],
    howToUse: [
      'Enter the 3-digit code stamped on the capacitor (e.g., 104, 473, 222).',
      'View the converted value in pF, nF, and µF.'
    ],
    importantConcepts: [
      {
        term: 'Farad (F)',
        description: 'The SI unit of electrical capacitance. Common submultiples are µF (10⁻⁶ F), nF (10⁻⁹ F), and pF (10⁻¹² F).'
      }
    ]
  },

  'logic-gates': {
    title: 'Logic Gates & Truth Table Simulator',
    category: 'Electronics & Electrical',
    usedFor: [
      'Simulating Boolean digital logic functions (AND, OR, NOT, NAND, NOR, XOR, XNOR).',
      'Verifying digital circuits, computer architecture components, and truth tables.'
    ],
    howItWorks: 'Applies discrete Boolean algebra equations to binary inputs (0/False or 1/True) to produce corresponding deterministic logic outputs.',
    formulas: [
      {
        name: 'Boolean Logic Expressions',
        formula: 'AND: Y = A · B\nOR: Y = A + B\nNOT: Y = ¬A\nNAND: Y = ¬(A · B)\nNOR: Y = ¬(A + B)\nXOR: Y = A ⊕ B\nXNOR: Y = ¬(A ⊕ B)'
      }
    ],
    howToUse: [
      'Select a logic gate type.',
      'Toggle input switches (A and B) between 0 and 1.',
      'Observe the real-time truth table evaluation and output state.'
    ],
    importantConcepts: [
      {
        term: 'Universal Gates',
        description: 'NAND and NOR gates are universal gates because any other logic gate or Boolean function can be constructed purely from them.'
      }
    ]
  },

  'wire-size': {
    title: 'American Wire Gauge (AWG) Calculator',
    category: 'Electronics & Electrical',
    usedFor: [
      'Determining wire diameter, cross-sectional area, resistance per unit length, and ampacity rating for electrical cables.'
    ],
    howItWorks: 'Computes standardized geometric step diameters according to the ASTM B258 standard, where AWG 0000 (4/0) is defined as 0.4600 in and AWG 36 as 0.0050 in across 39 geometric gauge steps.',
    formulas: [
      {
        name: 'AWG Diameter Formula',
        formula: 'Diameter (mm) = 0.127 × 92^((36 - AWG) / 39)\nDiameter (inches) = 0.005 × 92^((36 - AWG) / 39)'
      }
    ],
    howToUse: [
      'Select the AWG gauge number (from 0000 down to 40).',
      'View the wire diameter, cross-sectional area in mm², resistance in Ω/km, and recommended current capacity.'
    ],
    importantConcepts: [
      {
        term: 'Gauge Inversion',
        description: 'In the AWG standard, larger gauge numbers represent thinner wires, while smaller numbers (and 0s) represent thicker cables.'
      }
    ]
  },

  // ==========================================
  // 4. ENERGY & UTILITIES
  // ==========================================
  'electricity-bill': {
    title: 'Electricity Bill & Appliance Cost Calculator',
    category: 'Health & Lifestyle',
    usedFor: [
      'Estimating electrical energy consumption and monetary cost of home appliances.',
      'Planning energy conservation and analyzing monthly utility billing.'
    ],
    howItWorks: 'Calculates kilowatt-hours (kWh) consumed by multiplying appliance wattage by daily operating hours, then multiplying total kWh by the local utility electricity rate per kWh.',
    formulas: [
      {
        name: 'Energy Consumption & Cost',
        formula: 'Daily kWh = (Power in Watts × Hours per Day) / 1000\nCost ($) = kWh × Electricity Rate ($/kWh)',
        variables: [
          { symbol: 'Watts', meaning: 'Appliance power rating' },
          { symbol: 'Hours', meaning: 'Duration appliance operates per day' },
          { symbol: 'Rate', meaning: 'Cost per kilowatt-hour from your electric bill' }
        ]
      }
    ],
    howToUse: [
      'Enter the appliance wattage (e.g., 1500W for a heater, 150W for a TV).',
      'Enter hours used per day and your local electricity rate per kWh.',
      'View estimated daily, monthly, and yearly operating expenses.'
    ],
    importantConcepts: [
      {
        term: 'Kilowatt-hour (kWh)',
        description: 'A composite unit of energy equal to one kilowatt (1,000 watts) of power sustained for one full hour (3.6 megajoules).'
      }
    ]
  },

  'fuel-cost': {
    title: 'Trip Fuel Cost & Consumption Calculator',
    category: 'Conversion / Utility',
    usedFor: [
      'Estimating fuel expense and total volume required for road trips or daily commutes.',
      'Comparing vehicle fuel economy and budgeting travel expenses.'
    ],
    howItWorks: 'Calculates the required fuel volume by dividing total trip distance by vehicle fuel efficiency, then multiplies that fuel volume by the current price per liter or gallon.',
    formulas: [
      {
        name: 'Fuel Expense Formula',
        formula: 'Fuel Needed (Liters) = (Distance in km / 100) × Fuel Economy (L/100km)\nTotal Cost = Fuel Needed × Price per Unit'
      }
    ],
    howToUse: [
      'Enter trip distance, vehicle mileage/efficiency (MPG or L/100km), and local fuel price.',
      'View total fuel cost and total fuel volume needed.'
    ],
    importantConcepts: [
      {
        term: 'MPG vs. L/100km',
        description: 'Miles per gallon (MPG) is higher for more efficient cars, whereas Liters per 100km (L/100km) is lower for more efficient cars.'
      }
    ]
  },

  // ==========================================
  // 5. SECURITY & UTILITY
  // ==========================================
  'password-gen': {
    title: 'Cryptographic Secure Password Generator',
    category: 'Notes & Productivity',
    usedFor: [
      'Creating high-entropy, cryptographically random passwords.',
      'Protecting online accounts from brute-force and dictionary attacks.'
    ],
    howItWorks: 'Utilizes the browser\'s CSPRNG (`window.crypto.getRandomValues`) to draw unbiased characters from selected character spaces (uppercase, lowercase, numbers, and symbols) ensuring high entropy.',
    formulas: [
      {
        name: 'Password Information Entropy',
        formula: 'Entropy (bits) = Length × log₂(Character Pool Size)',
        explanation: 'A 16-character password with 94 possible symbols provides ~105 bits of entropy (considered uncrackable by modern supercomputers).'
      }
    ],
    howToUse: [
      'Adjust the password length slider (recommended: 14+ characters).',
      'Toggle character options (Uppercase, Lowercase, Digits, Symbols).',
      'Click Generate or Copy to immediately secure your account.'
    ],
    importantConcepts: [
      {
        term: 'Entropy',
        description: 'A mathematical measure of password randomness and resistance to brute-force guessing.'
      }
    ]
  },

  'barcode-generator': {
    title: '1D Barcode Generator & Standardizer',
    category: 'QR & Barcode',
    usedFor: [
      'Generating linear 1D barcodes for retail products, inventory management, logistics, and packaging.',
      'Exporting high-resolution vector SVG or raster PNG barcodes.'
    ],
    howItWorks: 'Encodes character strings into parallel lines and spaces of varying widths based on industrial symbology standards (such as CODE128, CODE39, EAN-13, and UPC-A). Automatically converts localized numerals into standard ASCII digits.',
    formulas: [
      {
        name: 'Symbologies Supported',
        formula: 'CODE128 (High-density ASCII) | EAN-13 (13 Digits) | UPC-A (12 Digits) | CODE39 (Alphanumeric)',
        explanation: 'Each standard formats check-digits and character bars according to ISO/IEC specifications.'
      }
    ],
    howToUse: [
      'Enter the numerical or alphanumeric code value.',
      'Select your desired barcode symbology (e.g. CODE128, EAN-13, UPC).',
      'Customize bar height and text display, then download in PNG or SVG format.'
    ],
    importantConcepts: [
      {
        term: '1D vs. 2D Codes',
        description: '1D barcodes store data horizontally in 1 dimension and support standard ASCII; 2D QR codes store data in a 2D matrix with high capacity and error correction.'
      }
    ]
  },

  'text-to-qr': {
    title: 'QR Code Generator (Text & Payloads)',
    category: 'QR & Barcode',
    usedFor: [
      'Encoding text, URLs, Wi-Fi credentials, contact vCards, emails, and phone numbers into 2D QR codes.',
      'Facilitating fast mobile scanning with high-res PNG and vector SVG export.'
    ],
    howItWorks: 'Constructs a 2-dimensional matrix barcode based on ISO/IEC 18004. Embeds Reed-Solomon error correction to ensure scannability even if parts of the QR code are damaged or obscured.',
    formulas: [
      {
        name: 'Reed-Solomon Error Correction',
        formula: 'Level L: ~7% recovery | Level M: ~15% | Level Q: ~25% | Level H: ~30% recovery'
      }
    ],
    howToUse: [
      'Input the text, link, or choose a specialized payload format (Wi-Fi, Contact Card, Email).',
      'Choose error correction level and foreground/background colors.',
      'Download as PNG or SVG.'
    ],
    importantConcepts: [
      {
        term: 'Finder Patterns',
        description: 'The three distinct square patterns in the corners allow barcode readers to recognize the QR code at any rotation angle.'
      }
    ]
  },

  // ==========================================
  // 6. FINANCE & CALCULATORS
  // ==========================================
  'loan-calc': {
    title: 'Loan & EMI (Mortgage) Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating Equated Monthly Installments (EMI) for home mortgages, auto loans, and personal loans.',
      'Visualizing amortization, total interest payable, and principal balance over time.'
    ],
    howItWorks: 'Applies the standard amortization formula using fixed periodic interest compounding to calculate exact monthly payments.',
    formulas: [
      {
        name: 'Standard EMI Amortization Formula',
        formula: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]',
        variables: [
          { symbol: 'P', meaning: 'Principal loan amount borrowed' },
          { symbol: 'r', meaning: 'Periodic interest rate (Annual Rate / 12 / 100)' },
          { symbol: 'n', meaning: 'Total number of monthly installments (Years × 12)' }
        ]
      },
      {
        name: 'Total Payment & Interest',
        formula: 'Total Payment = EMI × n\nTotal Interest = Total Payment - P'
      }
    ],
    howToUse: [
      'Enter the loan amount (Principal), annual interest rate percentage, and loan tenure in years or months.',
      'Examine the monthly payment (EMI), total interest paid, and payoff schedule.'
    ],
    importantConcepts: [
      {
        term: 'Amortization',
        description: 'Early monthly payments consist mostly of interest charges, while later payments consist mostly of principal reduction.'
      }
    ]
  },

  'interest-calc': {
    title: 'Compound & Simple Interest Calculator',
    category: 'Finance',
    usedFor: [
      'Forecasting wealth accumulation and investment returns over time.',
      'Comparing simple interest versus periodic compounding frequencies (monthly, quarterly, annually).'
    ],
    howItWorks: 'Computes future value using exponential compound interest where accrued interest continuously earns subsequent interest.',
    formulas: [
      {
        name: 'Compound Interest Formula',
        formula: 'A = P × (1 + r/n)^(n × t)',
        variables: [
          { symbol: 'A', meaning: 'Final accrued balance (Future Value)' },
          { symbol: 'P', meaning: 'Initial principal investment' },
          { symbol: 'r', meaning: 'Annual nominal interest rate (decimal)' },
          { symbol: 'n', meaning: 'Compounding frequency per year (12 for monthly, 1 for annual)' },
          { symbol: 't', meaning: 'Time duration in years' }
        ]
      }
    ],
    howToUse: [
      'Enter initial deposit, monthly contribution, expected annual return rate, and time horizon.',
      'Review total interest earned, final balance, and year-by-year compounding growth.'
    ],
    importantConcepts: [
      {
        term: 'The Rule of 72',
        description: 'A quick estimation rule: Divide 72 by the annual interest rate to find approximately how many years it takes for your investment to double (e.g., at 8% return, 72/8 ≈ 9 years).'
      }
    ]
  },

  'break-even': {
    title: 'Break-Even Analysis Calculator',
    category: 'Finance',
    usedFor: [
      'Determining the exact sales volume in units and revenue required to cover all fixed and variable costs.',
      'Business planning, product pricing strategy, and profitability forecasting.'
    ],
    howItWorks: 'Calculates the contribution margin per unit (Selling Price minus Variable Cost per unit) and divides total fixed operational overhead by this margin.',
    formulas: [
      {
        name: 'Break-Even Volume Formula',
        formula: 'Break-Even Units = Fixed Costs / (Price per Unit - Variable Cost per Unit)\nBreak-Even Revenue = Break-Even Units × Price per Unit',
        variables: [
          { symbol: 'Fixed Costs', meaning: 'Overhead expenses that do not vary with production (rent, salaries)' },
          { symbol: 'Price per Unit', meaning: 'Selling price charged to customers' },
          { symbol: 'Variable Cost', meaning: 'Direct cost incurred to produce one unit (materials, labor)' }
        ]
      }
    ],
    howToUse: [
      'Enter your fixed monthly or annual business overhead costs.',
      'Enter the selling price and variable cost per item.',
      'See how many units must be sold to reach zero profit/loss.'
    ],
    importantConcepts: [
      {
        term: 'Contribution Margin',
        description: 'The portion of sales revenue from each unit sold that remains after covering variable costs to contribute toward paying down fixed expenses.'
      }
    ]
  },

  'margin-calc': {
    title: 'Profit Margin & Markup Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating gross profit margin percentage and retail markup percentage.',
      'Pricing products to achieve target profit margins.'
    ],
    howItWorks: 'Gross margin calculates profit as a percentage of total revenue, whereas markup calculates profit as a percentage of the original cost of goods sold (COGS).',
    formulas: [
      {
        name: 'Margin vs Markup Formulas',
        formula: 'Gross Margin % = ((Revenue - Cost) / Revenue) × 100\nMarkup % = ((Revenue - Cost) / Cost) × 100',
        explanation: 'Example: An item bought for $50 and sold for $100 has a 50% profit margin and a 100% markup.'
      }
    ],
    howToUse: [
      'Enter your item cost and either desired selling price or target margin percentage.',
      'Review net profit dollar amount, profit margin %, and required markup %.'
    ],
    importantConcepts: [
      {
        term: 'Margin vs. Markup Difference',
        description: 'Margin is based on selling price and can never exceed 100%, while markup is based on cost and can exceed 100% indefinitely.'
      }
    ]
  },

  'tip-calculator': {
    title: 'Tip & Bill Split Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating gratuity/tip amounts quickly at restaurants or services.',
      'Evenly splitting restaurant bills and tips among multiple people.'
    ],
    howItWorks: 'Multiplies bill total by the tip percentage, adds the tip to get total bill, and divides by party size.',
    formulas: [
      {
        name: 'Tip & Split Formula',
        formula: 'Tip Amount = Bill × (Tip % / 100)\nTotal Amount = Bill + Tip Amount\nPer Person = Total Amount / Number of People'
      }
    ],
    howToUse: [
      'Enter total check amount.',
      'Select or type the tip percentage (e.g., 15%, 18%, 20%).',
      'Set the number of people splitting the bill to see individual contributions.'
    ],
    importantConcepts: [
      {
        term: 'Pre-tax vs Post-tax Tipping',
        description: 'Standard etiquette commonly calculates gratuity on the subtotal before taxes and discounts are applied.'
      }
    ]
  },

  'discount-calculator': {
    title: 'Discount & Sale Price Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating final checkout prices during sales, discounts, and promotional offers.',
      'Computing double discounts and sales tax addition.'
    ],
    howItWorks: 'Deducts the promotional discount percentage from the original retail price and applies sales tax to determine total savings.',
    formulas: [
      {
        name: 'Discount Formula',
        formula: 'Savings = Original Price × (Discount % / 100)\nFinal Price = Original Price - Savings + Taxes'
      }
    ],
    howToUse: [
      'Enter original list price and discount percentage.',
      'View money saved and final price to pay.'
    ],
    importantConcepts: [
      {
        term: 'Successive Discounts',
        description: 'An extra 20% off a 50% discounted item equals 60% total discount, not 70% (since the second discount is applied to the reduced subtotal).'
      }
    ]
  },

  'stock-profit': {
    title: 'Stock Investment Profit & ROI Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating net realized profit or loss, Return on Investment (ROI), and brokerage fee impact from stock trades.'
    ],
    howItWorks: 'Computes total purchase capital, proceeds from selling, subtracts buy/sell brokerage commissions, and calculates percentage return.',
    formulas: [
      {
        name: 'Stock Profit & ROI Formula',
        formula: 'Total Cost = (Shares × Buy Price) + Buy Commission\nTotal Revenue = (Shares × Sell Price) - Sell Commission\nNet Profit = Total Revenue - Total Cost\nROI (%) = (Net Profit / Total Cost) × 100'
      }
    ],
    howToUse: [
      'Enter number of shares traded, purchase price per share, and selling price per share.',
      'Optionally enter transaction commissions to see exact net returns.'
    ],
    importantConcepts: [
      {
        term: 'Return on Investment (ROI)',
        description: 'A performance metric used to evaluate the efficiency and profitability of an investment.'
      }
    ]
  },

  'currency-conv': {
    title: 'Live Currency Converter',
    category: 'Finance',
    usedFor: [
      'Converting monetary amounts between global currencies (USD, EUR, GBP, JPY, CAD, AUD, INR, etc.) in real-time.',
      'International travel budgeting and e-commerce price comparisons.'
    ],
    howItWorks: 'Multiplies input monetary amount by the cross-currency foreign exchange exchange rate benchmarked to base currencies.',
    formulas: [
      {
        name: 'Foreign Exchange Conversion',
        formula: 'Target Currency Amount = Source Amount × Exchange Rate (Source → Target)'
      }
    ],
    howToUse: [
      'Enter the monetary amount to convert.',
      'Choose source currency and target destination currency.',
      'View converted result and live exchange rates.'
    ],
    importantConcepts: [
      {
        term: 'Forex Spread',
        description: 'The difference between the buy (bid) and sell (ask) price quoted by financial institutions.'
      }
    ]
  },

  'savings-calc': {
    title: 'Savings & Future Wealth Calculator',
    category: 'Finance',
    usedFor: [
      'Forecasting growth of regular savings contributions compounded over time.',
      'Setting milestone goals for emergency funds, education funds, and house deposits.'
    ],
    howItWorks: 'Computes future value of an ordinary annuity with periodic compounding: FV = PMT × [((1 + r/n)^(nt) - 1) / (r/n)] + P(1 + r/n)^(nt).',
    formulas: [
      {
        name: 'Future Value of Annuity & Principal',
        formula: 'FV = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]',
        variables: [
          { symbol: 'P', meaning: 'Initial starting balance' },
          { symbol: 'PMT', meaning: 'Periodic deposit contribution amount' },
          { symbol: 'r', meaning: 'Annual interest rate (decimal)' },
          { symbol: 'n', meaning: 'Compounding frequency per year' },
          { symbol: 't', meaning: 'Total duration in years' }
        ]
      }
    ],
    howToUse: [
      'Enter starting balance and recurring monthly or annual contribution.',
      'Enter estimated interest rate and duration.',
      'Review total principal deposited vs compound interest earned.'
    ],
    importantConcepts: [
      {
        term: 'Dollar-Cost Averaging',
        description: 'Investing regular sums at steady intervals minimizes volatility risk compared to single lump sums.'
      }
    ]
  },

  'retirement-calc': {
    title: 'Retirement Nest Egg & 401(k) Calculator',
    category: 'Finance',
    usedFor: [
      'Determining total retirement nest egg required to sustain desired annual lifestyle withdrawals.',
      'Testing the 4% Safe Withdrawal Rule and longevity of retirement savings.'
    ],
    howItWorks: 'Uses the Trinity Study 4% rule of thumb (or custom rate) to back-calculate total required capital: Nest Egg = Annual Expenses / Safe Withdrawal Rate.',
    formulas: [
      {
        name: 'Target Retirement Fund (The 4% Rule)',
        formula: 'Required Nest Egg = Annual Desired Retirement Spending × 25',
        explanation: 'Assumes a 4% annual withdrawal rate indexed to inflation sustains portfolios for 30+ years.'
      }
    ],
    howToUse: [
      'Enter your current age, target retirement age, and current savings.',
      'Set desired annual living expenses during retirement.',
      'Examine projected shortfall or surplus and needed monthly savings.'
    ],
    importantConcepts: [
      {
        term: 'The 4% Safe Withdrawal Rule',
        description: 'A guideline stating you can withdraw 4% of your portfolio in year 1 of retirement and adjust for inflation thereafter with very low probability of running out.'
      }
    ]
  },

  'salary-calc': {
    title: 'Salary & Take-Home Pay Calculator',
    category: 'Finance',
    usedFor: [
      'Converting between hourly wages, daily rates, weekly, bi-weekly, monthly, and annual salaries.',
      'Estimating gross earnings and equivalent hourly rate.'
    ],
    howItWorks: 'Standardizes work hours assuming 52 weeks per year and 40 standard work hours per week (2,080 annual hours).',
    formulas: [
      {
        name: 'Hourly to Annual Conversion',
        formula: 'Annual Salary = Hourly Wage × (Hours / Week) × 52 Weeks\nMonthly = Annual Salary / 12',
        variables: [
          { symbol: 'Hours / Week', meaning: 'Standard full-time is 40 hours' },
          { symbol: 'Weeks / Year', meaning: 'Standard calendar baseline is 52 weeks' }
        ]
      }
    ],
    howToUse: [
      'Enter your pay in any format (Hourly, Monthly, Annual).',
      'Adjust weekly work hours if you work part-time or overtime.',
      'View converted rates across all standard payment frequencies.'
    ],
    importantConcepts: [
      {
        term: '2,080 Work Hours Rule',
        description: 'Multiplying hourly wage by 2,080 gives standard full-time annual gross earnings (40 hrs/wk × 52 wks).'
      }
    ]
  },

  'inflation-calc': {
    title: 'Inflation & Purchasing Power Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating the erosion of purchasing power over time due to inflation.',
      'Comparing the real historical buying power of a dollar across different years.'
    ],
    howItWorks: 'Uses the Consumer Price Index (CPI) model with compounding average inflation rates: Future Value = Present Value × (1 + i)^t.',
    formulas: [
      {
        name: 'Inflation Adjusted Value',
        formula: 'Future Cost = Present Cost × (1 + Inflation Rate)^Years\nReal Purchasing Power = Amount / (1 + Inflation Rate)^Years'
      }
    ],
    howToUse: [
      'Enter the starting money amount and average inflation rate (e.g. 2.5% to 3.5%).',
      'Set the time period in years to see the diminished purchasing power.'
    ],
    importantConcepts: [
      {
        term: 'Purchasing Power',
        description: 'The quantity of goods or services that one unit of currency can buy. Inflation systematically decreases purchasing power over time.'
      }
    ]
  },

  'percentage': {
    title: 'Percentage Calculator',
    category: 'Finance',
    usedFor: [
      'Calculating what X% of Y is, what percentage X is of Y, and percentage increase/decrease.',
      'Everyday math, test score analysis, discounts, and tips.'
    ],
    howItWorks: 'Calculates parts per hundred based on ratio proportions.',
    formulas: [
      {
        name: 'Percentage Formulas',
        formula: 'X% of Y = (X / 100) × Y\nPercentage = (Part / Whole) × 100\n% Change = ((New - Old) / |Old|) × 100'
      }
    ],
    howToUse: [
      'Choose the calculation mode (X% of Y, Percentage of Whole, or % Change).',
      'Enter the numbers and view instant results with clear explanations.'
    ],
    importantConcepts: [
      {
        term: 'Percentage Points vs. Percent Change',
        description: 'Moving from 10% to 15% is a 5 percentage point increase, but a 50% relative increase in magnitude.'
      }
    ]
  },

  // ==========================================
  // 7. GENERAL TOOLS & UTILITIES
  // ==========================================
  'stopwatch': {
    title: 'Precision Stopwatch & Lap Timer',
    category: 'Measurement & Orientation',
    usedFor: [
      'High-precision elapsed time measurement for sports, athletics, cooking, and productivity.',
      'Recording multiple lap and split times with min/max analysis.'
    ],
    howItWorks: 'Measures elapsed time using the high-resolution browser performance clock (`performance.now()`) down to milliseconds, avoiding drift caused by background tab throttles.',
    formulas: [
      {
        name: 'Split & Lap Calculation',
        formula: 'Elapsed Time = Current Timestamp - Start Timestamp - Paused Duration\nLap Time = Current Timestamp - Previous Lap Timestamp'
      }
    ],
    howToUse: [
      'Click Start to begin timing.',
      'Click Lap to record intermediate split times.',
      'Click Pause / Reset when finished.'
    ],
    importantConcepts: [
      {
        term: 'Lap Time vs. Split Time',
        description: 'Lap time measures the duration of an individual segment; split time measures cumulative time elapsed from the very start.'
      }
    ]
  },

  'metronome': {
    title: 'Digital Musician Metronome',
    category: 'Measurement & Orientation',
    usedFor: [
      'Practicing musical timing, rhythm precision, and tempo consistency.',
      'Standard tempo settings from Largo (40 BPM) to Presto (200+ BPM).'
    ],
    howItWorks: 'Uses the Web Audio API with lookahead scheduling to generate sample-accurate auditory clicks with accent beats on downbeats.',
    formulas: [
      {
        name: 'Tempo to Period Duration',
        formula: 'Beat Interval (seconds) = 60 / BPM',
        explanation: 'Example: At 120 BPM, each beat occurs every 0.500 seconds (500 ms).'
      }
    ],
    howToUse: [
      'Set Beats Per Minute (BPM) using the slider, +/- buttons, or Tap Tempo.',
      'Select time signature (4/4, 3/4, 6/8, etc.) to set accent beats.',
      'Click Play to start acoustic pulse.'
    ],
    importantConcepts: [
      {
        term: 'BPM (Beats Per Minute)',
        description: 'The universal unit of musical tempo representing the pace of the music.'
      }
    ]
  },

  'scientific-calculator': {
    title: 'Scientific & Engineering Calculator',
    category: 'Scientific Reference',
    usedFor: [
      'Trigonometric (sin, cos, tan), logarithmic (log, ln), exponential, and algebraic calculations.',
      'Degree and Radian angle conversions, factorial, and power operations.'
    ],
    howItWorks: 'Parses mathematical expressions respecting standard operator precedence (PEMDAS/BODMAS) with IEEE 754 double-precision floating-point arithmetic.',
    formulas: [
      {
        name: 'Trigonometric & Logarithmic Relationships',
        formula: 'sin²(θ) + cos²(θ) = 1\nln(x) = log_e(x)\nlog₁₀(x) = ln(x) / ln(10)'
      }
    ],
    howToUse: [
      'Toggle DEG (Degrees) or RAD (Radians) for trigonometric functions.',
      'Input expressions using keypad or keyboard.',
      'Use memory recall (MR, M+, M-) for chaining calculations.'
    ],
    importantConcepts: [
      {
        term: 'Radians vs Degrees',
        description: '180° = π radians (≈ 3.14159 rad). Ensure your angle mode matches your input values.'
      }
    ]
  },

  'periodic-table': {
    title: 'Interactive Periodic Table of Elements',
    category: 'Scientific Reference',
    usedFor: [
      'Looking up chemical properties, atomic numbers, atomic weights, electron configurations, and element categories.',
      'Chemistry education, stoichiometry, and material science analysis.'
    ],
    howItWorks: 'Presents the standard IUPAC periodic table organized by atomic number (number of protons) into 18 groups (columns) and 7 periods (rows), classifying elements by physical and chemical properties.',
    formulas: [
      {
        name: 'Atomic Structure Relationships',
        formula: 'Mass Number (A) = Protons (Z) + Neutrons (N)\nAtomic Weight = Weighted Average of Isotope Masses'
      }
    ],
    howToUse: [
      'Click on any element in the interactive table or search by symbol/name.',
      'Explore atomic mass, melting/boiling points, oxidation states, and electron shells.'
    ],
    importantConcepts: [
      {
        term: 'Groups & Periods',
        description: 'Elements in the same vertical group share similar valence electron structures and chemical reactivity.'
      }
    ]
  },

  'aspect-ratio': {
    title: 'Aspect Ratio & Resolution Calculator',
    category: 'Scientific Reference',
    usedFor: [
      'Calculating proportional dimensions for video editing, photography, web design, and UI layouts.',
      'Finding common aspect ratios like 16:9, 4:3, 21:9, 1:1, 9:16.'
    ],
    howItWorks: 'Preserves the constant aspect ratio (Width / Height = W_new / H_new) using cross-multiplication and reduces ratios to simplest integers using GCD.',
    formulas: [
      {
        name: 'Aspect Ratio Proportion',
        formula: 'New Height = (New Width × Original Height) / Original Width\nAspect Ratio = (W / GCD(W,H)) : (H / GCD(W,H))'
      }
    ],
    howToUse: [
      'Enter original width and height (e.g. 1920 × 1080).',
      'Change either the new width or height to calculate the matching dimension automatically.'
    ],
    importantConcepts: [
      {
        term: 'Common Ratios',
        description: '16:9 (Standard Widescreen/YouTube), 9:16 (TikTok/Reels/Shorts), 4:3 (Classic TV), 1:1 (Square), 21:9 (Ultrawide Cinema).'
      }
    ]
  },

  'age-calculator': {
    title: 'Chronological Age & Date Interval Calculator',
    category: 'Date & Time',
    usedFor: [
      'Calculating exact age down to years, months, days, hours, and minutes.',
      'Determining days until your next birthday or elapsed time between two historical dates.'
    ],
    howItWorks: 'Accounts for leap years (years divisible by 4 except century years not divisible by 400) and varying calendar month lengths (28, 29, 30, 31 days).',
    formulas: [
      {
        name: 'Date Difference Algorithm',
        formula: 'Exact Age = CalendarDiff(Birthdate, TargetDate)',
        explanation: 'Handles month-end boundaries and Gregorian leap day adjustments accurately.'
      }
    ],
    howToUse: [
      'Select your Date of Birth.',
      'Optionally change the "Age as of" date (defaults to today).',
      'View your age in total years, total months, total weeks, total days, and upcoming birthday countdown.'
    ],
    importantConcepts: [
      {
        term: 'Leap Year Rule',
        description: 'A year is a leap year if it is divisible by 4, unless it is divisible by 100 without being divisible by 400.'
      }
    ]
  },

  'morse': {
    title: 'Morse Code Encoder & Audio Decoder',
    category: 'Conversion / Utility',
    usedFor: [
      'Encoding Latin text into International Morse Code and decoding Morse dots (.) and dashes (-) into readable text.',
      'Acoustic playback of Morse beeps and SOS signaling.'
    ],
    howItWorks: 'Maps characters to standardized ITU Morse sequences where a dash is equal to 3 dots, space between parts of a letter is 1 dot, between letters is 3 dots, and between words is 7 dots.',
    formulas: [
      {
        name: 'ITU Morse Timing Standard',
        formula: 'Dot = 1 unit | Dash = 3 units | Letter Space = 3 units | Word Space = 7 units'
      }
    ],
    howToUse: [
      'Type text into the input box to see instant Morse translation.',
      'Click Play Audio to hear the acoustic Morse code rhythm.'
    ],
    importantConcepts: [
      {
        term: 'SOS Distress Signal',
        description: 'Represented as three dots, three dashes, three dots (... --- ...), chosen for its unmistakable distinctive rhythm.'
      }
    ]
  },

  'word-counter': {
    title: 'Word, Character & Reading Time Counter',
    category: 'Text Tools',
    usedFor: [
      'Counting words, characters (with and without spaces), sentences, and paragraphs in essays, blog posts, and tweets.',
      'Estimating reading time and speaking duration.'
    ],
    howItWorks: 'Uses regular expression tokenization (`/\\S+/g`) to count discrete words and sentence terminators (. ! ?), applying an average adult reading speed of 200–250 words per minute (WPM).',
    formulas: [
      {
        name: 'Reading Time Calculation',
        formula: 'Reading Time (minutes) = Word Count / 225 WPM\nSpeaking Time = Word Count / 130 WPM'
      }
    ],
    howToUse: [
      'Type or paste your text into the text area.',
      'Read live metrics: word count, character count, sentence count, reading time, and reading level.'
    ],
    importantConcepts: [
      {
        term: 'WPM (Words Per Minute)',
        description: 'Standard measure of reading speed. Silent reading averages 200–250 WPM, while public speaking averages 130–150 WPM.'
      }
    ]
  },

  'length': {
    title: 'Length & Distance Converter',
    category: 'Basic Converters',
    usedFor: [
      'Converting distances between Metric (meter, km, cm, mm) and Imperial/US (mile, yard, foot, inch, nautical mile) units.'
    ],
    howItWorks: 'Standardized to the International Meter (m), where 1 inch is legally defined as exactly 25.4 millimeters (0.0254 m).',
    formulas: [
      {
        name: 'Length Conversion Ratios',
        formula: '1 meter = 100 cm = 1,000 mm = 3.28084 ft = 39.3701 in\n1 mile = 1,609.344 m = 5,280 ft'
      }
    ],
    howToUse: [
      'Enter length number.',
      'Choose source unit and destination unit to convert.'
    ],
    importantConcepts: [
      {
        term: 'Nautical Mile',
        description: 'Defined as exactly 1,852 meters, historically based on one minute of arc along a meridian of the Earth.'
      }
    ]
  },

  'temperature': {
    title: 'Temperature Converter',
    category: 'Basic Converters',
    usedFor: [
      'Converting between Celsius (°C), Fahrenheit (°F), Kelvin (K), Rankine (°R), and Réaumur (°Re).'
    ],
    howItWorks: 'Applies affine linear transformations since temperature scales have different zero points (unlike multiplicative unit ratios).',
    formulas: [
      {
        name: 'Temperature Scale Equations',
        formula: '°F = (°C × 9/5) + 32\n°C = (°F - 32) × 5/9\nK = °C + 273.15\n°C = K - 273.15'
      }
    ],
    howToUse: [
      'Type any temperature value and select source and target scales.'
    ],
    importantConcepts: [
      {
        term: 'Absolute Zero',
        description: '0 Kelvin (-273.15°C / -459.67°F) is the theoretical thermodynamic limit where all classical particle motion ceases.'
      }
    ]
  }
};

/**
 * Fallback generator that produces rich, accurate information for any tool, converter, or calculator.
 */
export function getInformationForItem(
  id: string,
  type: 'tool' | 'converter' | 'finance',
  meta?: { name: string; category?: string; units?: { name: string; symbol: string; ratio?: number }[]; baseUnit?: string }
): ToolInformation {
  // 1. Direct curated match
  if (curatedToolInformation[id]) {
    return curatedToolInformation[id];
  }

  const name = meta?.name || id.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  // 2. Unit Converters Generator
  if (type === 'converter') {
    const unitList = meta?.units || [];
    const baseUnitName = unitList.find(u => u.symbol === meta?.baseUnit || (u.ratio === 1))?.name || 'Standard SI Base Unit';
    const topUnits = unitList.slice(0, 6).map(u => `${u.name} (${u.symbol})`).join(', ');

    return {
      title: `${name} Converter`,
      category: meta?.category || 'Unit Converter',
      usedFor: [
        `Accurately converting measurements of ${name.toLowerCase()} across metric, imperial, and specialized international scientific unit systems.`,
        `Engineering calculations, academic physics assignments, industry standards, and daily unit conversions.`,
        `Eliminating manual calculation errors when working with multi-scale units.`
      ],
      howItWorks: `Converts input values to a standardized reference base unit (${baseUnitName}) using defined precision conversion ratios, and then converts the base value into the target destination unit using high-precision floating-point arithmetic.`,
      formulas: [
        {
          name: 'General Unit Conversion Formula',
          formula: 'Value_target = (Value_source × Ratio_source) / Ratio_target',
          explanation: 'Transforms the source value to the fundamental standard base unit, then projects to the desired target unit.',
          variables: [
            { symbol: 'Value_source', meaning: 'The original numerical magnitude entered' },
            { symbol: 'Ratio_source', meaning: 'The factor converting source unit to fundamental base unit' },
            { symbol: 'Ratio_target', meaning: 'The factor converting base unit to destination unit' }
          ]
        }
      ],
      howToUse: [
        'Enter the numerical value you wish to convert in the input box.',
        'Select the source unit from the "From" selector dropdown.',
        'Select your desired target unit from the "To" selector dropdown.',
        'View the converted result instantly with one-click copy and inversion support.'
      ],
      importantConcepts: [
        {
          term: 'Standard Base Unit',
          description: `All conversions in this category are mathematically referenced to ${baseUnitName} to maintain 100% consistency across all unit combinations.`
        },
        {
          term: 'Available Units in this Tool',
          description: topUnits ? `Includes ${topUnits} and more.` : 'Supports all major international standards.'
        }
      ],
      tips: [
        'Use the quick swap (⇅) button to instantly flip source and target units.',
        'All results are computed with up to 8 significant decimal places for maximum scientific accuracy.'
      ]
    };
  }

  // 3. Generic Finance Fallback
  if (type === 'finance') {
    return {
      title: `${name} Calculator`,
      category: meta?.category || 'Financial Planning',
      usedFor: [
        `Assisting with financial decision-making, investment analysis, and budgeting for ${name.toLowerCase()}.`,
        `Forecasting financial outcomes with high-precision mathematical models.`,
        `Comparing alternative monetary scenarios and interest rate impacts.`
      ],
      howItWorks: `Applies verified financial formulas, compounding models, and arithmetic relationships to your inputs to output accurate amortization, interest, profits, and taxes.`,
      formulas: [
        {
          name: `${name} Calculation Model`,
          formula: 'Result = f(Principal, Rate, Duration, Expenses)',
          explanation: 'Standardized quantitative financial formula applied to your parameters.'
        }
      ],
      howToUse: [
        'Enter your principal monetary amounts and applicable percentage rates in the respective input fields.',
        'Adjust time horizons or terms if applicable.',
        'Inspect the computed figures and key metric breakdowns.'
      ],
      importantConcepts: [
        {
          term: 'Time Value of Money (TVM)',
          description: 'Money available at the present time is worth more than the identical sum in the future due to its potential earning capacity.'
        }
      ],
      tips: [
        'Always account for local taxes and inflation when planning long-term investments.'
      ]
    };
  }

  // 4. Generic Tool Fallback
  return {
    title: name,
    category: meta?.category || 'Utility Tool',
    usedFor: [
      `Performing fast, reliable, and client-side calculations and conversions for ${name.toLowerCase()}.`,
      `Productivity, reference lookup, data transformation, and everyday problem-solving.`
    ],
    howItWorks: `Processes entered inputs using specialized algorithms and deterministic computational models to yield instant, accurate results directly inside your browser.`,
    formulas: [
      {
        name: 'Standard Processing Model',
        formula: 'Output = Algorithm(Input Parameters)',
        explanation: 'Evaluates the exact logical and mathematical specifications for the selected tool.'
      }
    ],
    howToUse: [
      'Input the necessary values or parameters into the provided input fields.',
      'Customize options, units, or operational toggles as desired.',
      'Read or copy the resulting calculated output.'
    ],
    importantConcepts: [
      {
        term: 'Real-Time Evaluation',
        description: 'Toolixa runs all calculations locally with zero latency and complete privacy.'
      }
    ],
    tips: [
      'You can easily favorite this tool using the star icon in the header for rapid 1-click access from the home dashboard.'
    ]
  };
}
