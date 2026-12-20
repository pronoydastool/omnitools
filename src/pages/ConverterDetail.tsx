import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowDownUp, Copy, Check, ArrowLeft, ArrowLeftRight, Sparkles, Binary, Hash, Atom } from 'lucide-react';
import Header from '../components/Header';
import { converters } from '../data/converters';
import SEO from '../components/SEO';
import FavoriteButton from '../components/FavoriteButton';
import InfoButton from '../components/InfoButton';
import ErrorBoundary from '../components/ErrorBoundary';
import { useSettings } from '../context/SettingsContext';
import { 
  formatNormalNotation, 
  formatNormalWithCommas, 
  formatScientificNotation 
} from '../utils/converterFormat';

export default function ConverterDetail() {
  const { id } = useParams();
  const { playSound, triggerHaptic } = useSettings();
  const category = converters.find(c => c.id === id);

  const [fromUnit, setFromUnit] = useState(category?.units[0]?.id || '');
  const [toUnit, setToUnit] = useState(category?.units[1]?.id || category?.units[0]?.id || '');
  const [inputValue, setInputValue] = useState('1');
  const [systemMode, setSystemMode] = useState<'normal' | 'scientific'>('normal');
  const [copiedNormal, setCopiedNormal] = useState(false);
  const [copiedScientific, setCopiedScientific] = useState(false);
  const [copiedMain, setCopiedMain] = useState(false);

  useEffect(() => {
    if (category) {
      setFromUnit(category.units[0]?.id || '');
      setToUnit(category.units[1]?.id || category.units[0]?.id || '');
    }
  }, [id, category]);

  if (!category) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center mb-4">
          <ArrowLeftRight size={32} />
        </div>
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1">
          Converter Not Found
        </h2>
        <p className="text-xs text-zinc-500 mb-5">
          The requested conversion category could not be located.
        </p>
        <Link
          to="/converters"
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
        >
          <ArrowLeft size={14} />
          <span>Browse All Converters</span>
        </Link>
      </div>
    );
  }

  const handleSwap = () => {
    playSound('tap');
    triggerHaptic(20);
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const getRawResult = (valToCalc = inputValue): number | null => {
    if (!valToCalc || isNaN(Number(valToCalc))) return null;
    const val = Number(valToCalc);
    const from = category.units.find(u => u.id === fromUnit);
    const to = category.units.find(u => u.id === toUnit);
    if (!from || !to) return null;

    let baseVal = 0;
    if (from.toBase) {
      baseVal = from.toBase(val);
    } else if (from.ratio !== undefined) {
      baseVal = val * from.ratio;
    }

    let res = 0;
    if (to.fromBase) {
      res = to.fromBase(baseVal);
    } else if (to.ratio) {
      res = baseVal / to.ratio;
    }

    if (isNaN(res) || !isFinite(res)) return 0;
    return res;
  };

  const rawResult = getRawResult();
  const unitRefFrom = category.units.find(u => u.id === fromUnit);
  const unitRefTo = category.units.find(u => u.id === toUnit);

  // Formatted representations
  const normalResult = rawResult !== null ? formatNormalNotation(rawResult, 10) : '0';
  const normalFormatted = rawResult !== null ? formatNormalWithCommas(rawResult, 8) : '0';
  const scientificResult = rawResult !== null ? formatScientificNotation(rawResult, 6) : {
    mantissa: '0',
    exponent: 0,
    superExponent: '⁰',
    formattedText: '0 × 10⁰',
    eNotation: '0e+0',
    latexStyle: '0 \\times 10^{0}'
  };

  // 1 unit reference
  const oneUnitRaw = getRawResult('1');
  const oneUnitNormal = oneUnitRaw !== null ? formatNormalNotation(oneUnitRaw, 6) : '1';
  const oneUnitScientific = oneUnitRaw !== null ? formatScientificNotation(oneUnitRaw, 4) : null;

  const handleCopyMain = () => {
    const textToCopy = systemMode === 'normal' 
      ? normalResult 
      : scientificResult.formattedText;
    navigator.clipboard.writeText(textToCopy);
    playSound('success');
    triggerHaptic(40);
    setCopiedMain(true);
    setTimeout(() => setCopiedMain(false), 2000);
  };

  const handleCopyNormal = () => {
    navigator.clipboard.writeText(normalResult);
    playSound('success');
    triggerHaptic(30);
    setCopiedNormal(true);
    setTimeout(() => setCopiedNormal(false), 2000);
  };

  const handleCopyScientific = () => {
    navigator.clipboard.writeText(scientificResult.formattedText);
    playSound('success');
    triggerHaptic(30);
    setCopiedScientific(true);
    setTimeout(() => setCopiedScientific(false), 2000);
  };

  return (
    <div className="min-h-full bg-slate-50/70 dark:bg-[#090D14] pb-28">
      <SEO 
        title={`${category.name} Converter`} 
        description={`Calculate and convert ${category.name.toLowerCase()} units instantly with both normal and scientific notation on Toolixa.`}
        canonical={`/converters/${id}`}
      />
      <Header 
        title={`${category.name} Converter`} 
        showBack 
        rightElement={
          <div className="flex items-center gap-1.5">
            <InfoButton 
              id={id!} 
              type="converter" 
              meta={{ 
                name: category.name, 
                units: category.units, 
                baseUnit: category.baseUnit 
              }} 
            />
            <FavoriteButton id={id!} />
          </div>
        } 
      />
      
      <div className="p-4 md:p-8 max-w-md md:max-w-2xl lg:max-w-3xl mx-auto mt-2 space-y-4 md:space-y-6">
        <ErrorBoundary fallbackTitle={`Error in ${category.name} Converter`}>
          
          {/* FROM CARD */}
          <div id="tour-converter-from-card" className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                From
              </label>
              {unitRefFrom && (
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                  {unitRefFrom.symbol}
                </span>
              )}
            </div>
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-2 mb-4">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="text-3xl sm:text-4xl font-extrabold bg-transparent border-none p-0 focus:ring-0 w-full outline-none text-zinc-900 dark:text-zinc-100"
                placeholder="0"
                step="any"
              />
            </div>
            
            <select
              value={fromUnit}
              onChange={(e) => {
                setFromUnit(e.target.value);
                playSound('tap');
              }}
              className="w-full bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {category.units.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
              ))}
            </select>
          </div>

          {/* SWAP BUTTON */}
          <div className="flex items-center justify-center relative my-1 z-10">
            <button
              id="tour-converter-swap-btn"
              onClick={handleSwap}
              className="bg-emerald-600 text-white p-3 rounded-2xl shadow-md hover:bg-emerald-700 transition-transform active:scale-90 cursor-pointer"
              aria-label="Swap units"
            >
              <ArrowDownUp size={18} />
            </button>
          </div>

          {/* TO RESULT CARD */}
          <div id="tour-converter-result-card" className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 space-y-4">
            {/* Header with System Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                To Result
              </label>

              {/* Normal / Scientific Switch Pill */}
              <div className="flex items-center bg-slate-100 dark:bg-zinc-800 p-0.5 rounded-xl border border-slate-200/60 dark:border-zinc-700/60">
                <button
                  type="button"
                  onClick={() => {
                    setSystemMode('normal');
                    playSound('tap');
                    triggerHaptic(15);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    systemMode === 'normal'
                      ? 'bg-white dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400 shadow-2xs'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <Hash size={12} />
                  <span>Normal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSystemMode('scientific');
                    playSound('tap');
                    triggerHaptic(15);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    systemMode === 'scientific'
                      ? 'bg-white dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400 shadow-2xs'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <Atom size={12} />
                  <span>Scientific</span>
                </button>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {unitRefTo && (
                  <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                    {unitRefTo.symbol}
                  </span>
                )}
                <button 
                  onClick={handleCopyMain} 
                  className="p-1.5 text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800"
                  aria-label="Copy result"
                  title="Copy current active result"
                >
                  {copiedMain ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                </button>
              </div>
            </div>
            
            {/* Main Primary Value Display */}
            <div className="border-b border-slate-100 dark:border-zinc-800 pb-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 overflow-x-auto whitespace-nowrap py-1 scrollbar-none">
                {systemMode === 'normal' ? (
                  <span>{normalResult}</span>
                ) : (
                  <span>{scientificResult.formattedText}</span>
                )}
              </div>
              <div className="text-[11px] text-zinc-400 dark:text-zinc-500 flex items-center justify-between pt-0.5">
                <span>Active view: {systemMode === 'normal' ? 'Normal / Decimal System' : 'Scientific Exponential System'}</span>
                {unitRefTo && <span className="font-medium text-zinc-500">{unitRefTo.name} ({unitRefTo.symbol})</span>}
              </div>
            </div>
            
            {/* Unit Selection Dropdown */}
            <select
              value={toUnit}
              onChange={(e) => {
                setToUnit(e.target.value);
                playSound('tap');
              }}
              className="w-full bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {category.units.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
              ))}
            </select>

            {/* DUAL NOTATION BREAKDOWN BOXES */}
            <div className="pt-2 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center justify-between">
                <span>Both Systems Available</span>
                <span className="text-[10px] text-zinc-400 font-normal">Tap to copy</span>
              </div>

              {/* 1. Normal System Row */}
              <div 
                onClick={handleCopyNormal}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  systemMode === 'normal'
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                    : 'bg-slate-50 dark:bg-zinc-800/50 border-slate-100 dark:border-zinc-800 hover:border-slate-200 dark:hover:border-zinc-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Hash size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      Normal System
                    </span>
                    <span className="text-[10px] font-medium text-zinc-400">
                      (Decimal)
                    </span>
                  </div>
                  <div className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                    {normalResult} {unitRefTo?.symbol}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyNormal();
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200/80 dark:border-zinc-700 flex items-center gap-1 shrink-0 shadow-2xs active:scale-95"
                >
                  {copiedNormal ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                  <span>{copiedNormal ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* 2. Scientific System Row */}
              <div 
                onClick={handleCopyScientific}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  systemMode === 'scientific'
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                    : 'bg-slate-50 dark:bg-zinc-800/50 border-slate-100 dark:border-zinc-800 hover:border-slate-200 dark:hover:border-zinc-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Atom size={13} className="text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                      Scientific System
                    </span>
                    <span className="text-[10px] font-medium text-zinc-400">
                      ({scientificResult.eNotation})
                    </span>
                  </div>
                  <div className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                    {scientificResult.formattedText} {unitRefTo?.symbol}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyScientific();
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200/80 dark:border-zinc-700 flex items-center gap-1 shrink-0 shadow-2xs active:scale-95"
                >
                  {copiedScientific ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                  <span>{copiedScientific ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* CONVERSION FORMULA HELPER PILL */}
          {unitRefFrom && unitRefTo && (
            <div className="p-3.5 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800/80 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-500" />
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">Conversion Reference</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">1 {unitRefFrom.symbol}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100 dark:border-zinc-800">
                <span className="text-zinc-500">Standard Ratio:</span>
                <span className="font-semibold font-mono text-zinc-800 dark:text-zinc-200">
                  1 {unitRefFrom.symbol} = {oneUnitNormal} {unitRefTo.symbol}
                </span>
              </div>
              {oneUnitScientific && (Math.abs(oneUnitRaw || 0) < 0.001 || Math.abs(oneUnitRaw || 0) >= 10000) && (
                <div className="flex items-center justify-between text-[11px] pt-0.5">
                  <span className="text-zinc-500">Scientific Ratio:</span>
                  <span className="font-semibold font-mono text-emerald-600 dark:text-emerald-400">
                    {oneUnitScientific.formattedText} {unitRefTo.symbol}
                  </span>
                </div>
              )}
            </div>
          )}

        </ErrorBoundary>
      </div>
    </div>
  );
}

