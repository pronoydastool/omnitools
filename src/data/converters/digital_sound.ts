import { ConverterCategory } from '../../types';

export const digitalSoundConverters: ConverterCategory[] = [
  {
    id: 'image', name: 'Image Resolution', icon: 'Image', baseUnit: 'px',
    units: [
      { id: 'px', name: 'Pixel', symbol: 'px', ratio: 1 },
      { id: 'mp', name: 'Megapixel', symbol: 'MP', ratio: 1000000 },
    ]
  },
  {
    id: 'storage', name: 'Storage', icon: 'HardDrive', baseUnit: 'b',
    units: [
      { id: 'b', name: 'Byte', symbol: 'B', ratio: 1 },
      { id: 'kb', name: 'Kilobyte', symbol: 'KB', ratio: 1024 },
      { id: 'mb', name: 'Megabyte', symbol: 'MB', ratio: 1048576 },
      { id: 'gb', name: 'Gigabyte', symbol: 'GB', ratio: 1073741824 },
      { id: 'tb', name: 'Terabyte', symbol: 'TB', ratio: 1099511627776 },
      { id: 'pb', name: 'Petabyte', symbol: 'PB', ratio: 1125899906842624 },
    ]
  },
  {
    id: 'resolution', name: 'Resolution', icon: 'Monitor', baseUnit: 'ppi',
    units: [
      { id: 'ppi', name: 'Pixels per inch', symbol: 'PPI', ratio: 1 },
      { id: 'ppcm', name: 'Pixels per cm', symbol: 'PPCM', ratio: 2.54 },
    ]
  },
  {
    id: 'data-rate', name: 'Data Rate', icon: 'Wifi', baseUnit: 'bps',
    units: [
      { id: 'bps', name: 'Bit per second', symbol: 'bps', ratio: 1 },
      { id: 'kbps', name: 'Kilobit per second', symbol: 'kbps', ratio: 1000 },
      { id: 'mbps', name: 'Megabit per second', symbol: 'Mbps', ratio: 1000000 },
      { id: 'gbps', name: 'Gigabit per second', symbol: 'Gbps', ratio: 1000000000 },
      { id: 'Bps', name: 'Byte per second', symbol: 'B/s', ratio: 8 },
      { id: 'KBps', name: 'Kilobyte per second', symbol: 'KB/s', ratio: 8000 },
      { id: 'MBps', name: 'Megabyte per second', symbol: 'MB/s', ratio: 8000000 },
    ]
  },
  {
    id: 'frequency', name: 'Frequency', icon: 'Activity', baseUnit: 'hz',
    units: [
      { id: 'hz', name: 'Hertz', symbol: 'Hz', ratio: 1 },
      { id: 'khz', name: 'Kilohertz', symbol: 'kHz', ratio: 1000 },
      { id: 'mhz', name: 'Megahertz', symbol: 'MHz', ratio: 1000000 },
      { id: 'ghz', name: 'Gigahertz', symbol: 'GHz', ratio: 1000000000 },
    ]
  },
  {
    id: 'sound', name: 'Sound', icon: 'Volume2', baseUnit: 'db',
    units: [
      { id: 'db', name: 'Decibel', symbol: 'dB', ratio: 1 },
      { id: 'b', name: 'Bel', symbol: 'B', ratio: 10 },
    ]
  },
  {
    id: 'angle-velocity', name: 'Angle Velocity', icon: 'RotateCw', baseUnit: 'rads',
    units: [
      { id: 'rads', name: 'Radian/second', symbol: 'rad/s', ratio: 1 },
      { id: 'rpm', name: 'Rev/minute', symbol: 'RPM', ratio: 0.104719755 },
      { id: 'degs', name: 'Degree/second', symbol: '°/s', ratio: 0.01745329 },
    ]
  }
];
