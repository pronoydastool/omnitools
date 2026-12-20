/**
 * Formatting utilities for Normal (Standard Decimal) and Scientific notations in converters.
 */

export function toSuperscript(num: number | string): string {
  const map: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '+': '⁺'
  };
  return num.toString().split('').map(c => map[c] || c).join('');
}

export function formatNormalNotation(num: number, maxDecimals = 10): string {
  if (isNaN(num) || !isFinite(num)) return '0';
  if (num === 0) return '0';

  const abs = Math.abs(num);

  // If already an integer within safe representation
  if (Number.isInteger(num) && abs < 1e16) {
    return num.toString();
  }

  // Extreme tiny numbers where standard fixed string is preferred if feasible
  if (abs < 1e-6) {
    // Find first non-zero digit position
    const exp = Math.floor(Math.log10(abs));
    const decimalsNeeded = Math.min(Math.abs(exp) + 4, 14);
    const fixed = num.toFixed(decimalsNeeded);
    const trimmed = fixed.replace(/\.?0+$/, '');
    if (trimmed !== '0' && !trimmed.includes('e')) {
      return trimmed;
    }
  }

  // Extreme large numbers
  if (abs >= 1e16) {
    // Big numbers in normal form
    try {
      return BigInt(Math.round(num)).toString();
    } catch {
      return num.toLocaleString('fullwide', { useGrouping: false });
    }
  }

  // General numbers - round to maxDecimals and trim trailing zeros
  const fixed = num.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '');
}

export function formatNormalWithCommas(num: number, maxDecimals = 8): string {
  if (isNaN(num) || !isFinite(num)) return '0';
  if (num === 0) return '0';

  const parts = formatNormalNotation(num, maxDecimals).split('.');
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.length > 1 ? `${integerPart}.${parts[1]}` : integerPart;
}

export interface ScientificNotationResult {
  mantissa: string;
  exponent: number;
  superExponent: string;
  formattedText: string;    // e.g. "1.2345 × 10⁻³"
  eNotation: string;        // e.g. "1.2345e-3"
  latexStyle: string;       // e.g. "1.2345 \times 10^{-3}"
}

export function formatScientificNotation(num: number, precision = 6): ScientificNotationResult {
  if (isNaN(num) || !isFinite(num)) {
    return {
      mantissa: '0',
      exponent: 0,
      superExponent: '⁰',
      formattedText: '0 × 10⁰',
      eNotation: '0e+0',
      latexStyle: '0 \\times 10^{0}'
    };
  }

  if (num === 0) {
    return {
      mantissa: '0',
      exponent: 0,
      superExponent: '⁰',
      formattedText: '0 × 10⁰',
      eNotation: '0e+0',
      latexStyle: '0 \\times 10^{0}'
    };
  }

  // Use toExponential with requested significant precision
  const expStr = num.toExponential(precision);
  const [mantissaRaw, expRaw] = expStr.split('e');
  const exponent = parseInt(expRaw, 10);
  
  // Clean mantissa of trailing zeroes (e.g. "1.2000" -> "1.2")
  const cleanMantissa = parseFloat(mantissaRaw).toString();
  const superExp = toSuperscript(exponent);
  const formattedText = `${cleanMantissa} × 10${superExp}`;
  const eNotation = `${cleanMantissa}e${exponent >= 0 ? '+' : ''}${exponent}`;
  const latexStyle = `${cleanMantissa} \\times 10^{${exponent}}`;

  return {
    mantissa: cleanMantissa,
    exponent,
    superExponent: superExp,
    formattedText,
    eNotation,
    latexStyle
  };
}
