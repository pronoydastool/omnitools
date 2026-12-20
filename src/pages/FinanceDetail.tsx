import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { finance } from '../data/finance';
import SEO from '../components/SEO';
import FavoriteButton from '../components/FavoriteButton';
import InfoButton from '../components/InfoButton';
import ErrorBoundary from '../components/ErrorBoundary';
import { ArrowLeft, DollarSign } from 'lucide-react';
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
import FinanceWrapper from '../components/finance/FinanceWrapper';

export default function FinanceDetail() {
  const { id } = useParams();
  const category = finance.find(f => f.id === id);

  if (!category) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center mb-4">
          <DollarSign size={32} />
        </div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1">
          Calculator Not Found
        </h2>
        <p className="text-xs text-zinc-500 mb-5">
          The requested financial calculator could not be located.
        </p>
        <Link
          to="/finance"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
        >
          <ArrowLeft size={14} />
          <span>Browse Finance Calculators</span>
        </Link>
      </div>
    );
  }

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
      case 'FinanceWrapper': return <FinanceWrapper toolId={category.id} />;
      default: return <div className="p-8 text-center text-zinc-500">This calculator is currently being optimized.</div>;
    }
  };

  return (
    <div className="min-h-full bg-slate-50/70 dark:bg-[#090D14] pb-24">
      <SEO 
        title={`${category.name} Calculator`} 
        description={`Use the ${category.name} on Toolixa for accurate financial planning and analysis.`}
        canonical={`/finance/${id}`}
      />
      <Header 
        title={category.name} 
        showBack 
        rightElement={
          <div className="flex items-center gap-1.5">
            <InfoButton 
              id={id!} 
              type="finance" 
              meta={{ 
                name: category.name, 
                category: category.category || 'Financial Calculator' 
              }} 
            />
            <FavoriteButton id={id!} />
          </div>
        } 
      />
      <div id="tour-finance-body" className="p-4 md:p-8 max-w-md md:max-w-2xl lg:max-w-3xl mx-auto">
        <ErrorBoundary fallbackTitle={`Error in ${category.name}`}>
          {renderCalculator()}
        </ErrorBoundary>
      </div>
    </div>
  );
}
