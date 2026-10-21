/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, HelpCircle, CheckCircle2, Split, ArrowRight, Eye, Atom, Clock, Dna } from 'lucide-react';
import { ThoughtExperiment } from '../types';
import { soundService } from '../services/soundService';

const EXPERIMENTS: ThoughtExperiment[] = [
  {
    id: 'measurement',
    title: 'The Measurement Problem',
    domain: 'Quantum Physics',
    classicalParadox: 'How does an indeterminate quantum wave function collapse into a single definite classical reality upon measurement? What constitutes an observer?',
    proResolution: 'In PRO, there is no magic external observer. The measuring apparatus and conscious observer are internal recursive subsystems. The "collapse" is simply the next iteration step where the observer state tensor couples with the measured state: S(t+1) = R(S_t) ⊗ O_t.',
    recursionFormula: '|Ψ_global⟩_{t+1} = \hat{\mathcal{R}} [ |Ψ_system⟩_t ⊗ |Ψ_observer⟩_t ]',
    implication: 'Eliminates the arbitrary split between microscopic quantum and macroscopic classical reality.'
  },
  {
    id: 'consciousness',
    title: 'The Hard Problem of Consciousness',
    domain: 'Philosophy of Mind & Cognitive Science',
    classicalParadox: 'Why and how should physical chemical reactions in the brain produce subjective qualitative inner experience (qualia)? Why aren\'t we philosophical zombies?',
    proResolution: 'PRO dissolves the matter/mind duality: matter is already a stabilized recursive standing wave, and consciousness is that standing wave modeling its own modeling process (self-referential loop closure). Qualia is what recursive self-reference feels like from within the loop.',
    recursionFormula: '\mathcal{C}(t) = \mathcal{M} \circ \mathcal{M} [ \mathcal{S}(t) ] \hookleftarrow \text{Self-Closure}',
    implication: 'Consciousness is not an accidental byproduct added on top of dead matter, but recursive self-reference inherent in the continuum.'
  },
  {
    id: 'time',
    title: 'The Arrow of Time',
    domain: 'Thermodynamics & Cosmology',
    classicalParadox: 'Fundamental laws of physics (Newtonian, Relativity, Quantum) are time-symmetric. Why then do we only remember the past and experience time flowing forward?',
    proResolution: 'Time is not a static 4th dimension or an external container. Time is the sequential index of recursive state updates: τ = n + 1. An iteration cannot be undone without executing another iteration; memory is the algorithmic trace of accumulated recursive transforms.',
    recursionFormula: '\Delta \tau = \oint d\log \left( \Omega_{\text{phase-space}} \right) > 0',
    implication: 'The arrow of time is the inevitable directional footprint of self-computing recursive reality.'
  },
  {
    id: 'abiogenesis',
    title: 'The Origin of Life (Abiogenesis)',
    domain: 'Non-Equilibrium Biology',
    classicalParadox: 'How did lifeless non-living chemicals cross the inexplicable chasm into self-replicating, purposeful, goal-oriented biological life?',
    proResolution: 'There is no ontological chasm. Non-equilibrium dissipative chemical reactions naturally settle into autocatalytic attractor cycles. Life begins the exact moment an autocatalytic cycle stabilizes a boundary that protects and feeds its own recursive continuation.',
    recursionFormula: '\frac{d\mathcal{S}_{int}}{dt} < 0 \iff \oint_{\partial \Omega} \vec{J}_{entropy} \cdot d\vec{A} > 0',
    implication: 'Life is the recursive organization of matter sustaining its own operational boundary against dissolution.'
  }
];

export const ThoughtExperiments: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIMENTS[0].id);
  const activeExp = EXPERIMENTS.find(e => e.id === activeExpId) || EXPERIMENTS[0];

  const getDomainIcon = (id: string) => {
    switch (id) {
      case 'measurement': return Atom;
      case 'consciousness': return Eye;
      case 'time': return Clock;
      case 'abiogenesis': return Dna;
      default: return Sparkles;
    }
  };

  const handleSelect = (id: string) => {
    setActiveExpId(id);
    soundService.playPhaseChime(420, 0.2);
  };

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-3 mb-8">
        {EXPERIMENTS.map((exp) => {
          const isSelected = exp.id === activeExpId;
          const Icon = getDomainIcon(exp.id);
          return (
            <button
              key={exp.id}
              onClick={() => handleSelect(exp.id)}
              className={`flex items-center gap-2.5 px-4 md:px-5 py-3 rounded-xl border text-xs md:text-sm font-mono uppercase tracking-wider transition-all duration-300 ${
                isSelected
                  ? 'bg-white text-black border-white shadow-lg shadow-white/10 font-bold'
                  : 'bg-black/30 text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/5'
              }`}
              data-hover="true"
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-black' : 'text-[#a8fbd3]'}`} />
              <span>{exp.title}</span>
            </button>
          );
        })}
      </div>

      {/* Comparison Matrix Card */}
      <div className="bg-[#101128]/90 border border-white/15 rounded-3xl p-6 md:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-white/10 gap-3">
          <div>
            <span className="text-xs font-mono uppercase text-[#4fb7b3] tracking-widest">
              Domain: {activeExp.domain}
            </span>
            <h3 className="text-2xl md:text-4xl font-heading font-black uppercase text-white mt-1">
              {activeExp.title}
            </h3>
          </div>

          <div className="bg-black/40 px-3.5 py-1.5 rounded-xl border border-white/10 font-mono text-xs text-[#a8fbd3] self-start md:self-auto">
            PRO Continuous Resolution
          </div>
        </div>

        {/* 2-Column Split: Classical Fragmented View vs PRO Recursive Synthesis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Column 1: Classical View */}
          <div className="p-6 rounded-2xl bg-black/40 border border-red-500/20 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-red-400">
              <HelpCircle className="w-4 h-4" />
              Fragmented Classical Model (Isolated Silos)
            </div>
            <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
              {activeExp.classicalParadox}
            </p>
            <div className="text-xs font-mono text-gray-500 pt-2 border-t border-white/5">
              Result: Paradox remains unresolved due to treating layers as disconnected.
            </div>
          </div>

          {/* Column 2: PRO View */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#4fb7b3]/15 to-[#31326f]/30 border border-[#a8fbd3]/40 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#a8fbd3] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#a8fbd3]" />
              Phase Recursion Ontology (Unified Continuum)
            </div>
            <p className="text-sm md:text-base text-white font-light leading-relaxed">
              {activeExp.proResolution}
            </p>
            <div className="p-3 bg-black/60 rounded-xl border border-white/10 font-mono text-xs text-[#a8fbd3] overflow-x-auto">
              Formula: <span className="text-white">{activeExp.recursionFormula}</span>
            </div>
          </div>
        </div>

        {/* Bottom Epistemological Takeaway */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-2 text-gray-300">
            <Sparkles className="w-4 h-4 text-[#a8fbd3]" />
            <span><strong className="text-white">Ontological Implication:</strong> {activeExp.implication}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThoughtExperiments;
