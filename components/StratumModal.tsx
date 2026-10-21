/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Activity, ArrowRight, Atom, Network, Eye, Layers } from 'lucide-react';
import { Stratum } from '../types';
import { soundService } from '../services/soundService';

interface StratumModalProps {
  selectedStratum: Stratum | null;
  allStrata: Stratum[];
  onClose: () => void;
  onSelect: (stratum: Stratum) => void;
}

export const StratumModal: React.FC<StratumModalProps> = ({
  selectedStratum,
  allStrata,
  onClose,
  onSelect
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedStratum) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') navigate('prev');
      if (e.key === 'ArrowRight') navigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStratum]);

  const navigate = (direction: 'prev' | 'next') => {
    if (!selectedStratum) return;
    const currentIndex = allStrata.findIndex(s => s.id === selectedStratum.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % allStrata.length;
    } else {
      nextIndex = (currentIndex - 1 + allStrata.length) % allStrata.length;
    }
    soundService.playStratumTone(nextIndex);
    onSelect(allStrata[nextIndex]);
  };

  if (!selectedStratum) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 bg-black/70 backdrop-blur-xl cursor-auto"
      >
        <motion.div
          initial={{ scale: 0.92, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-[#12132e] border border-white/15 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#4fb7b3]/15 group/modal max-h-[92vh] overflow-y-auto md:overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-30 p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10"
            data-hover="true"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={() => navigate('prev')}
            className="absolute left-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-30 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm shadow-lg"
            data-hover="true"
            aria-label="Previous Stratum"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => navigate('next')}
            className="absolute right-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-30 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm shadow-lg md:right-6"
            data-hover="true"
            aria-label="Next Stratum"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Left Column: Visual Showcase */}
          <div className="w-full md:w-5/12 h-64 md:h-auto min-h-[300px] relative overflow-hidden bg-black flex-shrink-0">
            <AnimatePresence mode="wait">
              <motion.img 
                key={selectedStratum.id}
                src={selectedStratum.image} 
                alt={selectedStratum.name} 
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 0.85, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#12132e] via-transparent to-transparent md:bg-gradient-to-r" />
            
            {/* Overlay Badges */}
            <div className="absolute top-5 left-5 z-20 flex flex-col gap-2">
              <span className="text-xs font-mono bg-black/70 border border-[#a8fbd3]/40 text-[#a8fbd3] px-3 py-1 rounded-full backdrop-blur-md">
                STRATUM {selectedStratum.number}
              </span>
              <span className="text-[10px] font-mono bg-black/60 border border-white/10 text-gray-300 px-3 py-0.5 rounded-full backdrop-blur-sm">
                {selectedStratum.phaseCategory}
              </span>
            </div>

            <div className="absolute bottom-5 left-5 z-20">
              <div className="text-4xl md:text-5xl font-heading font-black text-white/30">
                0{selectedStratum.number}
              </div>
            </div>
          </div>

          {/* Right Column: Theoretical Breakdown */}
          <div className="w-full md:w-7/12 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
            <motion.div
              key={selectedStratum.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Formula & Subtitle */}
              <div>
                <div className="flex items-center gap-2 text-[#4fb7b3] font-mono text-xs tracking-widest uppercase mb-1">
                  <Activity className="w-4 h-4 text-[#a8fbd3]" />
                  <span>{selectedStratum.subtitle}</span>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-heading font-black uppercase text-white tracking-tight">
                  {selectedStratum.name}
                </h3>

                <div className="mt-3 inline-block font-mono text-xs text-[#a8fbd3] bg-black/40 px-3 py-1.5 rounded-lg border border-[#a8fbd3]/30">
                  Mathematical Operator: <span className="text-white font-bold">{selectedStratum.formula}</span>
                </div>
              </div>

              {/* Core Description */}
              <p className="text-gray-200 text-sm md:text-base leading-relaxed font-light">
                {selectedStratum.description}
              </p>

              {/* Deep Philosophical Continuity */}
              <div className="bg-black/30 border border-white/10 rounded-2xl p-4 md:p-5 space-y-3">
                <div className="text-xs font-mono uppercase text-[#a8fbd3] tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#4fb7b3]" />
                  PRO Unified Ontological Insight
                </div>
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                  {selectedStratum.detailedPhilosophy}
                </p>
              </div>

              {/* Dynamic Recursive Axioms */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase text-gray-400 tracking-wider">
                  Recursive Phase Properties:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  {selectedStratum.recursiveDynamics.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a8fbd3]" />
                      <span className="text-gray-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Observer Coupling Hook */}
              <div className="pt-2 border-t border-white/10 flex items-start gap-3 text-xs font-mono text-gray-400">
                <Eye className="w-4 h-4 text-[#a8fbd3] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#a8fbd3] font-bold">Observer Feedback Role: </span>
                  <span className="text-gray-300">{selectedStratum.observerCoupling}</span>
                </div>
              </div>
            </motion.div>

            {/* Bottom Keyboard Hint */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
              <span>Use Left / Right arrow keys to navigate strata</span>
              <span>ESC to exit modal</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StratumModal;
