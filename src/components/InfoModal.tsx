import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Info, 
  Target, 
  Cpu, 
  FunctionSquare, 
  HelpCircle, 
  Check, 
  Copy, 
  BookOpen, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToolInformation } from '../data/toolInformation';
import { useSettings } from '../context/SettingsContext';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  info: ToolInformation;
}

export default function InfoModal({ isOpen, onClose, info }: InfoModalProps) {
  const { playSound, triggerHaptic } = useSettings();
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyFormula = (formulaText: string, formulaName: string) => {
    navigator.clipboard.writeText(formulaText);
    playSound('success');
    triggerHaptic(30);
    setCopiedFormula(formulaName);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  const handleClose = () => {
    playSound('tap');
    triggerHaptic(20);
    onClose();
  };

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overscroll-contain">
          {/* Backdrop Click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-transparent"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200/80 dark:border-zinc-800 flex flex-col max-h-[85vh] max-h-[85dvh] z-10 overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between bg-slate-50/80 dark:bg-zinc-900/90 shrink-0">
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-xs">
                  <Info size={20} strokeWidth={2.4} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 truncate">
                      {info.title}
                    </h3>
                  </div>
                  {info.category && (
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                      {info.category}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-slate-200/70 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center justify-center transition-colors active:scale-95 shrink-0 cursor-pointer"
                aria-label="Close information modal"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-5 overflow-y-auto space-y-6 text-zinc-700 dark:text-zinc-300 text-xs leading-relaxed">
              
              {/* 1. WHAT IT IS USED FOR */}
              <section className="space-y-2">
                <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-bold text-xs uppercase tracking-wider">
                  <Target size={15} className="text-emerald-600 dark:text-emerald-400" />
                  <h4>What It Is Used For</h4>
                </div>
                <ul className="space-y-1.5 pl-1">
                  {info.usedFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 2. HOW IT WORKS */}
              <section className="space-y-2 bg-slate-50/90 dark:bg-zinc-800/50 p-3.5 rounded-2xl border border-slate-100 dark:border-zinc-800/80">
                <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-bold text-xs uppercase tracking-wider">
                  <Cpu size={15} className="text-emerald-600 dark:text-emerald-400" />
                  <h4>How It Works</h4>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300 leading-normal">
                  {info.howItWorks}
                </p>
              </section>

              {/* 3. MAIN FORMULAS USED */}
              {info.formulas && info.formulas.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-bold text-xs uppercase tracking-wider">
                    <FunctionSquare size={15} className="text-emerald-600 dark:text-emerald-400" />
                    <h4>Main Formula / Equations</h4>
                  </div>
                  <div className="space-y-2.5">
                    {info.formulas.map((f, idx) => (
                      <div 
                        key={idx} 
                        className="bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/40 rounded-2xl p-3.5 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                            {f.name}
                          </span>
                          <button
                            onClick={() => handleCopyFormula(f.formula, f.name)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline bg-white/80 dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900/50 cursor-pointer active:scale-95"
                          >
                            {copiedFormula === f.name ? <Check size={12} /> : <Copy size={12} />}
                            <span>{copiedFormula === f.name ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>

                        <div className="bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold whitespace-pre-line select-all">
                          {f.formula}
                        </div>

                        {f.explanation && (
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {f.explanation}
                          </p>
                        )}

                        {f.variables && f.variables.length > 0 && (
                          <div className="pt-1.5 border-t border-emerald-100 dark:border-emerald-900/30 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/80 dark:text-emerald-400/80">
                              Variables:
                            </span>
                            <div className="grid grid-cols-1 gap-1 pl-1">
                              {f.variables.map((v, vIdx) => (
                                <div key={vIdx} className="text-[11px] flex items-baseline gap-1.5 text-zinc-600 dark:text-zinc-400">
                                  <code className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                                    {v.symbol}:
                                  </code>
                                  <span>{v.meaning}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 4. HOW TO USE IT */}
              <section className="space-y-2">
                <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-bold text-xs uppercase tracking-wider">
                  <HelpCircle size={15} className="text-emerald-600 dark:text-emerald-400" />
                  <h4>How To Use It</h4>
                </div>
                <ol className="space-y-2 pl-1">
                  {info.howToUse.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-zinc-600 dark:text-zinc-300">
                      <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 border border-slate-200 dark:border-zinc-700">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 5. IMPORTANT CONCEPTS OR EXPLANATIONS */}
              {info.importantConcepts && info.importantConcepts.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-bold text-xs uppercase tracking-wider">
                    <BookOpen size={15} className="text-emerald-600 dark:text-emerald-400" />
                    <h4>Important Concepts & Explanations</h4>
                  </div>
                  <div className="space-y-2">
                    {info.importantConcepts.map((concept, idx) => (
                      <div 
                        key={idx} 
                        className="p-3 bg-slate-50 dark:bg-zinc-800/40 rounded-2xl border border-slate-100 dark:border-zinc-800 space-y-1"
                      >
                        <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{concept.term}</span>
                        </div>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 pl-3 leading-relaxed">
                          {concept.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 6. TIPS & RECOMMENDATIONS */}
              {info.tips && info.tips.length > 0 && (
                <section className="p-3.5 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 rounded-2xl space-y-1.5">
                  <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-300 font-bold text-xs">
                    <Sparkles size={14} className="text-amber-600 dark:text-amber-400" />
                    <span>Helpful Tip</span>
                  </div>
                  <ul className="space-y-1 pl-1 text-[11px] text-amber-800/90 dark:text-amber-300/90">
                    {info.tips.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span>•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900 flex items-center justify-end shrink-0">
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-600/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Got It</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

