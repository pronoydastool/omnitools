import { ConverterCategory } from '../../types';

export const electricityConverters: ConverterCategory[] = [
  {
    id: 'current', name: 'Current', icon: 'Zap', baseUnit: 'a',
    units: [
      { id: 'a', name: 'Ampere', symbol: 'A', ratio: 1 },
      { id: 'ma', name: 'Milliampere', symbol: 'mA', ratio: 0.001 },
      { id: 'ka', name: 'Kiloampere', symbol: 'kA', ratio: 1000 },
    ]
  },
  {
    id: 'voltage', name: 'Potential (Voltage)', icon: 'Battery', baseUnit: 'v',
    units: [
      { id: 'v', name: 'Volt', symbol: 'V', ratio: 1 },
      { id: 'mv', name: 'Millivolt', symbol: 'mV', ratio: 0.001 },
      { id: 'kv', name: 'Kilovolt', symbol: 'kV', ratio: 1000 },
    ]
  },
  {
    id: 'resistance', name: 'Resistance', icon: 'Activity', baseUnit: 'ohm',
    units: [
      { id: 'ohm', name: 'Ohm', symbol: 'Ω', ratio: 1 },
      { id: 'kohm', name: 'Kiloohm', symbol: 'kΩ', ratio: 1000 },
      { id: 'mohm', name: 'Megaohm', symbol: 'MΩ', ratio: 1000000 },
    ]
  },
  {
    id: 'capacitance', name: 'Capacitance', icon: 'Cpu', baseUnit: 'f',
    units: [
      { id: 'f', name: 'Farad', symbol: 'F', ratio: 1 },
      { id: 'mf', name: 'Millifarad', symbol: 'mF', ratio: 0.001 },
      { id: 'uf', name: 'Microfarad', symbol: 'μF', ratio: 0.000001 },
      { id: 'nf', name: 'Nanofarad', symbol: 'nF', ratio: 1e-9 },
      { id: 'pf', name: 'Picofarad', symbol: 'pF', ratio: 1e-12 },
    ]
  },
  {
    id: 'conductance', name: 'Conductance', icon: 'Activity', baseUnit: 's',
    units: [
      { id: 's', name: 'Siemens', symbol: 'S', ratio: 1 },
      { id: 'ms', name: 'Millisiemens', symbol: 'mS', ratio: 0.001 },
      { id: 'us', name: 'Microsiemens', symbol: 'μS', ratio: 0.000001 },
    ]
  },
  {
    id: 'inductance', name: 'Inductance', icon: 'Activity', baseUnit: 'h',
    units: [
      { id: 'h', name: 'Henry', symbol: 'H', ratio: 1 },
      { id: 'mh', name: 'Millihenry', symbol: 'mH', ratio: 0.001 },
      { id: 'uh', name: 'Microhenry', symbol: 'μH', ratio: 0.000001 },
    ]
  },
  {
    id: 'charge', name: 'Charge', icon: 'BatteryCharging', baseUnit: 'c',
    units: [
      { id: 'c', name: 'Coulomb', symbol: 'C', ratio: 1 },
      { id: 'mc', name: 'Millicoulomb', symbol: 'mC', ratio: 0.001 },
      { id: 'uc', name: 'Microcoulomb', symbol: 'μC', ratio: 0.000001 },
      { id: 'ah', name: 'Ampere-hour', symbol: 'Ah', ratio: 3600 },
      { id: 'mah', name: 'Milliampere-hour', symbol: 'mAh', ratio: 3.6 },
    ]
  },
  {
    id: 'conductivity', name: 'Conductivity', icon: 'Activity', baseUnit: 'sm',
    units: [
      { id: 'sm', name: 'Siemens/meter', symbol: 'S/m', ratio: 1 },
      { id: 'scm', name: 'Siemens/centimeter', symbol: 'S/cm', ratio: 100 },
    ]
  },
  {
    id: 'resistivity', name: 'Resistivity', icon: 'Activity', baseUnit: 'ohmm',
    units: [
      { id: 'ohmm', name: 'Ohm meter', symbol: 'Ω·m', ratio: 1 },
      { id: 'ohmcm', name: 'Ohm centimeter', symbol: 'Ω·cm', ratio: 0.01 },
    ]
  },
  {
    id: 'field-strength', name: 'Field Strength', icon: 'Magnet', baseUnit: 'vm',
    units: [
      { id: 'vm', name: 'Volt/meter', symbol: 'V/m', ratio: 1 },
      { id: 'vcm', name: 'Volt/centimeter', symbol: 'V/cm', ratio: 100 },
    ]
  },
  {
    id: 'current-density', name: 'Current Density', icon: 'Zap', baseUnit: 'am2',
    units: [
      { id: 'am2', name: 'Ampere/sq meter', symbol: 'A/m²', ratio: 1 },
      { id: 'acm2', name: 'Ampere/sq centimeter', symbol: 'A/cm²', ratio: 10000 },
    ]
  },
  {
    id: 'linear-charge', name: 'Linear Charge', icon: 'Minus', baseUnit: 'cm',
    units: [
      { id: 'cm', name: 'Coulomb/meter', symbol: 'C/m', ratio: 1 },
    ]
  },
  {
    id: 'surface-charge', name: 'Surface Charge', icon: 'Square', baseUnit: 'cm2',
    units: [
      { id: 'cm2', name: 'Coulomb/sq meter', symbol: 'C/m²', ratio: 1 },
    ]
  },
  {
    id: 'volume-charge', name: 'Volume Charge', icon: 'Box', baseUnit: 'cm3',
    units: [
      { id: 'cm3', name: 'Coulomb/cubic meter', symbol: 'C/m³', ratio: 1 },
    ]
  }
];
