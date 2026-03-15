import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import { tools } from '../data/tools';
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

import { motion } from 'framer-motion';

export default function ToolDetail() {
  const { id } = useParams();
  const tool = tools.find(t => t.id === id);

  if (!tool) return <div>Not found</div>;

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
      default: return <div className="p-8 text-center text-zinc-500">This tool is under construction.</div>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full bg-zinc-50 dark:bg-zinc-950"
    >
      <Header title={tool.name} showBack />
      <div className="p-4 max-w-md mx-auto">
        {renderTool()}
      </div>
    </motion.div>
  );
}
