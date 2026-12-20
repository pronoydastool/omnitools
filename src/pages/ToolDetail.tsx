import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { tools } from '../data/tools';
import SEO from '../components/SEO';
import FavoriteButton from '../components/FavoriteButton';
import InfoButton from '../components/InfoButton';
import ErrorBoundary from '../components/ErrorBoundary';
import { ArrowLeft, Wrench } from 'lucide-react';
import PasswordGenerator from '../components/tools/PasswordGenerator';
import BMICalculator from '../components/tools/BMICalculator';
import Stopwatch from '../components/tools/Stopwatch';
import Counter from '../components/tools/Counter';
import Notes from '../components/tools/Notes';
import TextTools from '../components/tools/TextTools';
import ColorPicker from '../components/tools/ColorPicker';
import MorseConverter from '../components/tools/MorseConverter';
import AspectRatio from '../components/tools/AspectRatio';
import BatteryStatus from '../components/tools/BatteryStatus';
import PeriodicTable from '../components/tools/PeriodicTable';
import ScientificCalculator from '../components/tools/ScientificCalculator';
import FuelCost from '../components/tools/FuelCost';
import ResistorCodes from '../components/tools/ResistorCodes';
import LogicGates from '../components/tools/LogicGates';
import WorldTime from '../components/tools/WorldTime';
import DateCalculator from '../components/tools/DateCalculator';
import Calendar from '../components/tools/Calendar';
import CapacitorCodes from '../components/tools/CapacitorCodes';
import ShoeSize from '../components/tools/ShoeSize';
import ClothesSize from '../components/tools/ClothesSize';
import SquareFootage from '../components/tools/SquareFootage';
import ElectricityBill from '../components/tools/ElectricityBill';
import Metronome from '../components/tools/Metronome';
import InductorCodes from '../components/tools/InductorCodes';
import WireSize from '../components/tools/WireSize';
import Cryptography from '../components/tools/Cryptography';
import CookingCalculator from '../components/tools/CookingCalculator';
import JewelryPrice from '../components/tools/JewelryPrice';
import HatSize from '../components/tools/HatSize';
import RingSize from '../components/tools/RingSize';
import TimeZone from '../components/tools/TimeZone';
import EnergyConsumption from '../components/tools/EnergyConsumption';
import InternetSpeedTest from '../components/tools/InternetSpeedTest';

import TextWrapper from '../components/tools/TextWrapper';
import MathWrapper from '../components/tools/MathWrapper';
import NumberWrapper from '../components/tools/NumberWrapper';
import QRWrapper from '../components/tools/QRWrapper';
import HealthWrapper from '../components/tools/HealthWrapper';
import DateWrapper from '../components/tools/DateWrapper';

export default function ToolDetail() {
  const { id } = useParams();
  const tool = tools.find(t => t.id === id);

  if (!tool) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center mb-4">
          <Wrench size={32} />
        </div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1">
          Tool Not Found
        </h2>
        <p className="text-xs text-zinc-500 mb-5">
          The requested tool could not be located or may have been renamed.
        </p>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
        >
          <ArrowLeft size={14} />
          <span>Browse All Tools</span>
        </Link>
      </div>
    );
  }

  const renderTool = () => {
    switch (tool.component) {
      case 'PasswordGenerator': return <PasswordGenerator />;
      case 'BMICalculator': return <BMICalculator />;
      case 'Stopwatch': return <Stopwatch />;
      case 'Counter': return <Counter />;
      case 'Notes': return <Notes />;
      case 'TextTools': return <TextTools />;
      case 'ColorPicker': return <ColorPicker />;
      case 'MorseConverter': return <MorseConverter />;
      case 'AspectRatio': return <AspectRatio />;
      case 'BatteryStatus': return <BatteryStatus />;
      case 'PeriodicTable': return <PeriodicTable />;
      case 'ScientificCalculator': return <ScientificCalculator />;
      case 'FuelCost': return <FuelCost />;
      case 'ResistorCodes': return <ResistorCodes />;
      case 'LogicGates': return <LogicGates />;
      case 'WorldTime': return <WorldTime />;
      case 'DateCalculator': return <DateCalculator />;
      case 'Calendar': return <Calendar />;
      case 'CapacitorCodes': return <CapacitorCodes />;
      case 'ShoeSize': return <ShoeSize />;
      case 'ClothesSize': return <ClothesSize />;
      case 'SquareFootage': return <SquareFootage />;
      case 'ElectricityBill': return <ElectricityBill />;
      case 'Metronome': return <Metronome />;
      case 'InductorCodes': return <InductorCodes />;
      case 'WireSize': return <WireSize />;
      case 'Cryptography': return <Cryptography />;
      case 'CookingCalculator': return <CookingCalculator />;
      case 'JewelryPrice': return <JewelryPrice />;
      case 'HatSize': return <HatSize />;
      case 'RingSize': return <RingSize />;
      case 'TimeZone': return <TimeZone />;
      case 'EnergyConsumption': return <EnergyConsumption />;
      case 'InternetSpeedTest': return <InternetSpeedTest />;
      
      case 'TextWrapper': return <TextWrapper toolId={tool.id} />;
      case 'MathWrapper': return <MathWrapper toolId={tool.id} />;
      case 'NumberWrapper': return <NumberWrapper toolId={tool.id} />;
      case 'QRWrapper': return <QRWrapper toolId={tool.id} />;
      case 'HealthWrapper': return <HealthWrapper toolId={tool.id} />;
      case 'DateWrapper': return <DateWrapper toolId={tool.id} />;
      
      default: return <div className="p-8 text-center text-zinc-500">This tool is currently being optimized.</div>;
    }
  };

  return (
    <div className="min-h-full bg-slate-50/70 dark:bg-[#090D14] pb-24">
      <SEO 
        title={tool.name} 
        description={`Use the free online ${tool.name} tool on Toolixa for fast and accurate results.`}
        canonical={`/tools/${id}`}
      />
      <Header 
        title={tool.name} 
        showBack 
        rightElement={
          <div className="flex items-center gap-1.5">
            <InfoButton id={id!} type="tool" meta={{ name: tool.name, category: tool.group }} />
            <FavoriteButton id={id!} />
          </div>
        } 
      />
      <div id="tour-tool-body" className="p-4 md:p-8 max-w-md md:max-w-2xl lg:max-w-3xl mx-auto">
        <ErrorBoundary fallbackTitle={`Error in ${tool.name}`}>
          {renderTool()}
        </ErrorBoundary>
      </div>
    </div>
  );
}
