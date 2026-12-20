export type Category = {
  id: string;
  name: string;
  icon: string;
  description?: string;
};

export type Unit = {
  id: string;
  name: string;
  symbol: string;
  ratio?: number; // relative to base unit
  toBase?: (val: number) => number;
  fromBase?: (val: number) => number;
};

export type ConverterCategory = Category & {
  baseUnit: string;
  units: Unit[];
};

export type ToolCategory = Category & {
  component: string;
  group?: string;
};

export type FinanceCategory = Category & {
  component: string;
  category?: string;
  group?: string;
};
