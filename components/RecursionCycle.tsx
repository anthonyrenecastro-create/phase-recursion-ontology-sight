/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Repeat, Orbit, Zap, ArrowRight, ShieldCheck, Eye, Sparkles } from 'lucide-react';
import { RecursionGate } from '../types';
import { soundService } from '../services/soundService';

const GATES: RecursionGate[] = [
  {
    id: 1,
    number: '01',
    title: 'States Transform',
    subtitle: 'Continuous Phase Dynamics',
    operator: 'S(t) ➔ S(t + δt)',
    description: 'No state in the universe is static or frozen. Every configuration carries the intrinsic potential and momentum to transition into subsequent states.',
    mechanism: 'Informational differential equations operating over quantum and thermal fields, ensuring perpetual state mobility.',
    axiom: 'Reality is not an object, but continuous transformation.'
  },
  {
    id: 2,
    number: '02',
    title: 'Patterns Stabilize',
    subtitle: 'Harmonic Attractor Basins',
    operator: '∇ · J = 0 | Resonant Attractor',
    description: 'Amidst infinite combinatorial possibilities, certain iterative paths lock into self-reinforcing resonances. Chaos settles into stable topological attractor basins.',
    mechanism: 'Non-equilibrium thermodynamic balance where dissipative energy flows converge on recurring orbital cycles.',
    axiom: 'Stability is dynamic equilibrium achieved through cyclic repetition.'
  },
  {
    id: 3,
    number: '03',
    title: 'Observable Forms Emerge',
    subtitle: 'Scale-Free Morphogenesis',
    operator: 'Ψ_macro = ⨂_i φ_micro(i)',
    description: 'Stabilized patterns group across scale boundaries. Atoms form molecules, cells compose tissues, consciousness forms culture—without central orchestration.',
    mechanism: 'Symmetry breaking and fractal self-similarity occurring as recursive equations unfold across spatial and temporal dimensions.',
    axiom: 'Forms do not exist a priori; they crystallize at resonance thresholds.'
  },
  {
    id: 4,
    number: '04',
    title: 'Observers Feed Back',
    subtitle: 'Cybernetic Loop Closure',
    operator: 'S(new) = f(S, O_feedback)',
    description: 'The observer is not a detached spectator outside the glass. The act of observation, cognition, and measurement injects new boundary conditions back into Gate 01.',
    mechanism: 'Quantum state reduction, cognitive intervention, and participatory agency closing the loop upon the generative substrate.',
    axiom: 'The loop completes itself: the observer is reality observing reality.'
  }
];

export const RecursionCycle: React.FC = () => {
  const [activeGateIndex, setActiveGateIndex] = useState(0);
  const activeGate = GATES[activeGateIndex];

  const handleGateClick = (index: number) => {
    setActiveGateIndex(index);
    soundService.playPhaseChime(350 + index * 60, 0.25, 'sine');
  };

  return (
    <div className="w-full">
      {/* Top Interactive Stepper / Circuit */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {GATES.map((gate, i) => {
          const isActive = activeGateIndex === i;
          return (
            <motion.button
              key={gate.id}
              onClick={() => handleGateClick(i)}
              whileHover={{ y: -4 }}
              className={`text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-md cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-b from-[#4fb7b3]/20 to-[#637ab9]/10 border-[#a8fbd3] shadow-lg shadow-[#4fb7b3]/20'
                  : 'bg-black/30 border-white/10 hover:border-white/30 hover:bg-white/5'
              }`}
              data-hover="true"
            >
              {/* Active Indicator Top Glow */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]" />
              )}

              <div className="flex justify-between items-center mb-3">
                <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  isActive ? 'border-[#a8fbd3] text-[#a8fbd3] bg-black/40' : 'border-white/20 text-gray-400'
                }`}>
                  GATE {gate.number}
                </span>

                {i < 3 ? (
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-[#a8fbd3]' : 'text-gray-500'}`} />
                ) : (
                  <Repeat className={`w-4 h-4 ${isActive ? 'text-[#a8fbd3] animate-spin' : 'text-gray-500'}`} />
                )}
              </div>

              <h4 className="font-heading text-lg font-bold uppercase tracking-tight text-white mb-1">
                {gate.title}
              </h4>
              <p className="text-xs text-gray-400 font-mono">
                {gate.subtitle}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Detailed Gate Inspector Panel */}
      <div className="bg-[#101128]/80 border border-white/15 rounded-3xl p-6 md:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4fb7b3]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono text-[#a8fbd3] bg-[#a8fbd3]/10 border border-[#a8fbd3]/30 px-3 py-1 rounded-full uppercase tracking-widest">
                Postulate Phase {activeGate.number} / 04
              </span>
              <span className="text-xs font-mono text-gray-400">
                Continuous Recursive Feed
              </span>
            </div>

            <h3 className="text-3xl md:text-5xl font-heading font-black uppercase text-white tracking-tight">
              {activeGate.title}
            </h3>

            <div className="font-mono text-xs md:text-sm text-[#a8fbd3] bg-black/50 px-4 py-2 rounded-xl border border-[#a8fbd3]/20 inline-block">
              Operator: <span className="text-white font-bold">{activeGate.operator}</span>
            </div>

            <p className="text-base md:text-lg text-gray-200 font-light leading-relaxed">
              {activeGate.description}
            </p>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-4 md:p-5 space-y-2">
              <div className="text-xs font-mono text-[#4fb7b3] uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#a8fbd3]" />
                Cybernetic Mechanism
              </div>
              <p className="text-xs md:text-sm text-gray-300 font-mono leading-relaxed">
                {activeGate.mechanism}
              </p>
            </div>

            <div className="pt-2 text-xs font-mono text-gray-400 italic">
              Axiom: "{activeGate.axiom}"
            </div>
          </div>

          {/* Right Column: Visual Diagram of the Feedback Loop */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-black/30 rounded-2xl border border-white/10 relative">
            <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center">
              {/* Rotating outer orbital ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#4fb7b3]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />

              {/* Inner pulsed ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-[#a8fbd3]/40"
                animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* 4 Gate Nodes on the Ring */}
              {[0, 1, 2, 3].map((idx) => {
                const angle = (idx * 90) * (Math.PI / 180);
                const r = 95;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                const isSelected = activeGateIndex === idx;

                return (
                  <motion.div
                    key={idx}
                    onClick={() => handleGateClick(idx)}
                    className={`absolute w-12 h-12 rounded-full flex items-center justify-center font-mono text-xs font-bold cursor-pointer transition-all duration-300 shadow-xl ${
                      isSelected
                        ? 'bg-[#a8fbd3] text-black ring-4 ring-[#4fb7b3]/40 scale-125 z-20'
                        : 'bg-[#1b1c3e] text-white border border-white/20 hover:scale-110 z-10'
                    }`}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    data-hover="true"
                  >
                    0{idx + 1}
                  </motion.div>
                );
              })}

              {/* Center Core */}
              <div className="text-center z-10 bg-black/80 px-4 py-3 rounded-xl border border-white/10 backdrop-blur-md">
                <div className="text-[10px] font-mono text-[#a8fbd3] uppercase">PRO Core</div>
                <div className="text-xs font-heading font-bold text-white uppercase">RECURSION</div>
                <div className="text-[9px] font-mono text-gray-400 mt-0.5">S(t+1) = f(S, O)</div>
              </div>
            </div>

            <p className="text-center text-[11px] font-mono text-gray-400 mt-4">
              {activeGateIndex === 3 ? (
                <span className="text-[#a8fbd3] font-bold">
                  ★ Gate 04 actively injects observer updates back to Gate 01
                </span>
              ) : (
                'Click any node to observe its role in continuous reality generation'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecursionCycle;
