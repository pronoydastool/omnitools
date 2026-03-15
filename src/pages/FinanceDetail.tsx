import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import { finance } from '../data/finance';
import CompoundInterest from '../components/finance/CompoundInterest';
import LoanCalculator from '../components/finance/LoanCalculator';
import InterestCalculator from '../components/finance/InterestCalculator';
import InvestmentCalculator from '../components/finance/InvestmentCalculator';
import SavingsCalculator from '../components/finance/SavingsCalculator';
import RetirementCalculator from '../components/finance/RetirementCalculator';
import BusinessMath from '../components/finance/BusinessMath';
import DailyFinance from '../components/finance/DailyFinance';
import SalaryCalculator from '../components/finance/SalaryCalculator';
import CurrencyConverter from '../components/finance/CurrencyConverter';
import InflationCalculator from '../components/finance/InflationCalculator';
import MarginCalculator from '../components/finance/MarginCalculator';
import BreakEvenCalculator from '../components/finance/BreakEvenCalculator';
import TipCalculator from '../components/finance/TipCalculator';
import DiscountCalculator from '../components/finance/DiscountCalculator';
import StockProfitCalculator from '../components/finance/StockProfitCalculator';
import DividendCalculator from '../components/finance/DividendCalculator';
import CreditCardPayoffCalculator from '../components/finance/CreditCardPayoffCalculator';
import NetWorthCalculator from '../components/finance/NetWorthCalculator';

import { motion } from 'framer-motion';

export default function FinanceDetail() {
  const { id } = useParams();
  const category = finance.find(f => f.id === id);

  if (!category) return <div>Not found</div>;

  const renderCalculator = () => {
    switch (category.component) {
      case 'CompoundInterest': return <CompoundInterest />;
      case 'LoanCalculator': return <LoanCalculator />;
      case 'InterestCalculator': return <InterestCalculator />;
      case 'InvestmentCalculator': return <InvestmentCalculator />;
      case 'SavingsCalculator': return <SavingsCalculator />;
      case 'RetirementCalculator': return <RetirementCalculator />;
      case 'BusinessMath': return <BusinessMath />;
      case 'DailyFinance': return <DailyFinance />;
      case 'SalaryCalculator': return <SalaryCalculator />;
      case 'CurrencyConverter': return <CurrencyConverter />;
      case 'InflationCalculator': return <InflationCalculator />;
      case 'MarginCalculator': return <MarginCalculator />;
      case 'BreakEvenCalculator': return <BreakEvenCalculator />;
      case 'TipCalculator': return <TipCalculator />;
      case 'DiscountCalculator': return <DiscountCalculator />;
      case 'StockProfitCalculator': return <StockProfitCalculator />;
      case 'DividendCalculator': return <DividendCalculator />;
      case 'CreditCardPayoffCalculator': return <CreditCardPayoffCalculator />;
      case 'NetWorthCalculator': return <NetWorthCalculator />;
      default: return <div className="p-8 text-center text-zinc-500">This calculator is under construction.</div>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full bg-zinc-50 dark:bg-zinc-950"
    >
      <Header title={category.name} showBack />
      <div className="p-4 max-w-md mx-auto">
        {renderCalculator()}
      </div>
    </motion.div>
  );
}
