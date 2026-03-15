import { FinanceCategory } from '../types';

export const finance: FinanceCategory[] = [
  { id: 'interest-calc', name: 'Interest Calculator', icon: 'Percent', component: 'InterestCalculator' },
  { id: 'investment-calc', name: 'Investment Calculator', icon: 'TrendingUp', component: 'InvestmentCalculator' },
  { id: 'savings-calc', name: 'Savings Calculator', icon: 'PiggyBank', component: 'SavingsCalculator' },
  { id: 'loan-calc', name: 'Loan & EMI Calculator', icon: 'DollarSign', component: 'LoanCalculator' },
  { id: 'retirement-calc', name: 'Retirement Calculator', icon: 'Briefcase', component: 'RetirementCalculator' },
  { id: 'business-math', name: 'Business Math', icon: 'BarChart', component: 'BusinessMath' },
  { id: 'daily-finance', name: 'Daily Finance', icon: 'Calculator', component: 'DailyFinance' },
  { id: 'salary-calc', name: 'Salary Calculator', icon: 'DollarSign', component: 'SalaryCalculator' },
  { id: 'currency-conv', name: 'Currency Converter', icon: 'Globe', component: 'CurrencyConverter' },
  { id: 'inflation-calc', name: 'Inflation Calculator', icon: 'TrendingUp', component: 'InflationCalculator' },
  { id: 'margin-calc', name: 'Margin & Markup', icon: 'BarChart', component: 'MarginCalculator' },
  { id: 'break-even', name: 'Break-Even Point', icon: 'Activity', component: 'BreakEvenCalculator' },
  { id: 'tip-calculator', name: 'Tip Calculator', icon: 'DollarSign', component: 'TipCalculator' },
  { id: 'discount-calculator', name: 'Discount Calculator', icon: 'Tag', component: 'DiscountCalculator' },
  { id: 'stock-profit', name: 'Stock Profit', icon: 'TrendingUp', component: 'StockProfitCalculator' },
  { id: 'dividend-calc', name: 'Dividend Calculator', icon: 'PieChart', component: 'DividendCalculator' },
  { id: 'credit-card-payoff', name: 'Credit Card Payoff', icon: 'CreditCard', component: 'CreditCardPayoffCalculator' },
  { id: 'net-worth', name: 'Net Worth', icon: 'Briefcase', component: 'NetWorthCalculator' },
];
