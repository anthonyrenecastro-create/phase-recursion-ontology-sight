/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Layers, Activity, GitMerge, Shield, Radio, 
  Network, Eye, FileCheck, Search, ArrowUpRight, CheckCircle2, 
  Compass, ChevronRight, X, BookOpen, Download, Lightbulb
} from 'lucide-react';
import { PROZone } from '../types';
import { soundService } from '../services/soundService';

export const PRO_ZONES: PROZone[] = [
  {
    id: 1,
    zoneNumber: '01',
    title: 'The Foundational Nature of Reality',
    category: 'Foundational',
    formulaTag: 'S_phase ⟼ ∂Ω_distinguishable',
    technicalDefinition: 'PRO proposes that existence can be modeled as a recursively evolving phase state whose distinguishable configurations and governing constraints provide the foundation for observable phenomena.',
    intuitions: [
      {
        title: 'The first spark',
        explanation: 'Imagine a universe before you can identify stars, particles, or objects; the theory asks what fundamental structure must exist for anything to become distinguishable at all.'
      },
      {
        title: 'The boundaries of existence',
        explanation: 'Just as a river has banks that distinguish it from the surrounding land, a system needs defining constraints to establish what belongs to it and what does not.'
      },
      {
        title: 'The beginning of identity',
        explanation: 'Something becomes recognizable when it differs from something else, giving us the first building block for describing a world of objects, events, and relationships.'
      }
    ]
  },
  {
    id: 2,
    zoneNumber: '02',
    title: 'Information and Distinguishability',
    category: 'Foundational',
    formulaTag: 'I = log₂(Ω_states) | Δ ≠ 0',
    technicalDefinition: 'Information is treated as the availability of distinguishable states within the system, with measurement and observation depending on differences that can be detected or preserved.',
    intuitions: [
      {
        title: 'The difference that matters',
        explanation: 'A light switching from red to green tells you something because the two states are different; without that distinction, there would be no new information to receive.'
      },
      {
        title: 'The universe leaves clues',
        explanation: 'A detector clicks, a thermometer rises, or a leaf changes color, and each observable difference becomes a clue about what the surrounding system is doing.'
      },
      {
        title: 'The observer draws a line',
        explanation: 'Imagine a vast landscape where everything blends together until someone draws a boundary around a mountain; the mountain becomes an identifiable object within a larger scene, although the boundary also reflects how it is being described.'
      }
    ]
  },
  {
    id: 3,
    zoneNumber: '03',
    title: 'Fields, Relationships, and Phase',
    category: 'Foundational',
    formulaTag: 'Φ(x, t) ⟷ ∇ × A_relational',
    technicalDefinition: 'PRO interprets field-like behavior as the lawful relational structure connecting states, where phase relationships, interactions, and constraints influence how configurations evolve.',
    intuitions: [
      {
        title: 'Nothing acts entirely alone',
        explanation: 'Picture ripples spreading across a pond; each ripple interacts with others, and the resulting pattern depends on their relationships rather than on any single ripple by itself.'
      },
      {
        title: 'Timing changes the outcome',
        explanation: 'Two waves can reinforce one another or cancel each other depending on how their peaks and troughs align, illustrating why phase relationships matter in physics.'
      },
      {
        title: 'An invisible architecture',
        explanation: 'Imagine an orchestra in which each musician follows shared timing and musical rules; the resulting harmony emerges from the relationships among the players, not merely from their individual sounds.'
      }
    ]
  },
  {
    id: 4,
    zoneNumber: '04',
    title: 'Recursion and the Generation of Complexity',
    category: 'Dynamics & Matter',
    formulaTag: 'S_{n+1} = ℛ(S_n, 𝒰_rules)',
    technicalDefinition: 'Recursion is the proposed mechanism by which a system uses its current state and governing update rules to generate subsequent states, allowing complex patterns to emerge through repeated transformation.',
    intuitions: [
      {
        title: 'One step becomes the next',
        explanation: 'Imagine a row of falling dominoes, where each movement changes the conditions for the next movement; the unfolding sequence is generated through successive interactions.'
      },
      {
        title: 'Simple rules, extraordinary outcomes',
        explanation: 'A snowflake, branching tree, or intricate computer-generated pattern can develop from repeated local rules, showing how complexity can arise without every detail being specified at the beginning.'
      },
      {
        title: 'The universe keeps updating',
        explanation: 'In the PRO picture, reality is not a completed photograph but an ongoing story in which every current configuration becomes part of the conditions for what follows.'
      }
    ]
  },
  {
    id: 5,
    zoneNumber: '05',
    title: 'Stability, Matter, and the Persistence of Identity',
    category: 'Dynamics & Matter',
    formulaTag: '∮ J_coherence · dA ≥ 0 | Attractor',
    technicalDefinition: 'Matter and other persistent structures are proposed to correspond to stable or metastable patterns in recursive dynamics, maintained by constraints, interactions, and processes that counteract degradation.',
    intuitions: [
      {
        title: 'A shape that survives change',
        explanation: 'A whirlpool keeps its recognizable form even though the water composing it continually moves; its identity comes from a persistent pattern rather than from unchanging material.'
      },
      {
        title: 'Stability requires maintenance',
        explanation: 'A living cell repairs damage, regulates its internal environment, and uses energy to preserve its organization against processes that would otherwise disrupt it.'
      },
      {
        title: 'When the pattern breaks',
        explanation: 'A sandcastle gradually erodes as wind and water overcome its structural resistance; similarly, PRO describes identity loss as a point where degradation exceeds the system\'s capacity to maintain coherence.'
      }
    ]
  },
  {
    id: 6,
    zoneNumber: '06',
    title: 'Energy, Frequency, Vibration, and Time',
    category: 'Dynamics & Matter',
    formulaTag: 'E = ħω ⟼ τ = ord(S_i → S_{i+1})',
    technicalDefinition: 'PRO interprets frequency and vibration as possible observable signatures of recurring phase dynamics, energy as a quantity associated with transformation, and time as the ordering relation that allows states to succeed one another.',
    intuitions: [
      {
        title: 'The rhythm beneath change',
        explanation: 'A pendulum swings back and forth, a guitar string vibrates, and a heartbeat repeats; each reveals a recognizable rhythm arising from a system\'s physical dynamics.'
      },
      {
        title: 'The capacity to change',
        explanation: 'A charged battery can power a device because energy can be transferred and transformed; in PRO, explaining energy means specifying the mathematical quantities and laws governing those transformations.'
      },
      {
        title: 'The road from one moment to another',
        explanation: 'Imagine a film made of successive frames; time provides the ordering through which one configuration becomes another, allowing change, memory, and motion to be described.'
      }
    ]
  },
  {
    id: 7,
    zoneNumber: '07',
    title: 'Emergence Across Physical, Chemical, and Biological Scales',
    category: 'Emergence & Observation',
    formulaTag: 'Ψ_{macro} = ⨂_{scale} φ_{micro} + Feedback',
    technicalDefinition: 'PRO proposes that physical, chemical, and biological phenomena may be understood as scale-dependent organizations of recursive dynamics, in which interactions and feedback produce new stable patterns and functional behaviors.',
    intuitions: [
      {
        title: 'Chemistry becomes life',
        explanation: 'Individual molecules follow chemical rules, but when organized into sufficiently complex networks, they can participate in metabolism, regulation, and the maintenance of living cells.'
      },
      {
        title: 'Small actions create larger patterns',
        explanation: 'Individual birds follow local interactions that can produce coordinated flock movements; the collective behavior is a system-level pattern that cannot be understood by looking at just one bird.'
      },
      {
        title: 'Every scale tells a different story',
        explanation: 'A physicist studies particles and fields, a chemist studies molecular reactions, and a biologist studies organisms; PRO proposes that these descriptions can be connected without assuming they are interchangeable or identical.'
      }
    ]
  },
  {
    id: 8,
    zoneNumber: '08',
    title: 'Consciousness, Observation, and Choice',
    category: 'Emergence & Observation',
    formulaTag: '𝒪(t) = ℳ_{eval}(ℳ_{self}(S_t)) ⤶ S_{t+1}',
    technicalDefinition: 'PRO models observers as subsystems capable of representing aspects of their environment and themselves, evaluating possible future states, and feeding the results of those evaluations back into subsequent behavior.',
    intuitions: [
      {
        title: 'The system begins to look at itself',
        explanation: 'A person sees a reflection and recognizes not just a body, but a self; in the framework, this represents the broader idea of a system constructing an internal model of aspects of its own existence.'
      },
      {
        title: 'The crossroads of choice',
        explanation: 'Before making a difficult decision, you remember the past, imagine several futures, weigh consequences, and act; PRO interprets this as recursive evaluation rather than as a process standing outside nature.'
      },
      {
        title: 'The observer changes the story',
        explanation: 'A prediction can influence the person who hears it, changing their actions and therefore the future being predicted; observation becomes part of the system\'s feedback rather than a purely external viewpoint.'
      }
    ]
  },
  {
    id: 9,
    zoneNumber: '09',
    title: 'Mathematical Formalization, Limits, and Scientific Testing',
    category: 'Emergence & Observation',
    formulaTag: 'PRO v1.0 | Empiricism: ℳ ≠ 𝒯',
    technicalDefinition: 'PRO aims to become a testable theoretical framework by defining its phase state, update rules, geometries, projection mappings, and stability conditions, then determining whether its predictions reproduce known physics or generate new empirical results. (Reference: Phase Recursion Ontology V1.0 For Publication.pdf)',
    intuitions: [
      {
        title: 'The map is not the territory',
        explanation: 'An equation can describe how a planet moves, but the written symbols are not the planet itself; PRO distinguishes the mathematical language used to model reality from the deeper nature of reality that the model proposes to describe.'
      },
      {
        title: 'Every observer has a horizon',
        explanation: 'Imagine a sailor navigating by the stars from a small boat; the sailor can construct increasingly accurate maps without ever seeing the entire ocean, reflecting PRO\'s claim that an observer embedded within a system may never fully capture that system.'
      },
      {
        title: 'The theory must face the experiment',
        explanation: 'A compelling idea is only the beginning; researchers must turn it into precise equations, run computational simulations, derive predictions, and compare those predictions with measurements that could support or contradict the model.'
      }
    ]
  }
];

export const NineZones: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Foundational' | 'Dynamics & Matter' | 'Emergence & Observation'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeZoneModal, setActiveZoneModal] = useState<PROZone | null>(null);

  const filteredZones = PRO_ZONES.filter(zone => {
    const matchesCategory = selectedCategory === 'All' || zone.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      zone.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.technicalDefinition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.intuitions.some(i => i.title.toLowerCase().includes(searchQuery.toLowerCase()) || i.explanation.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getZoneIcon = (id: number) => {
    switch (id) {
      case 1: return Sparkles;
      case 2: return Layers;
      case 3: return Activity;
      case 4: return GitMerge;
      case 5: return Shield;
      case 6: return Radio;
      case 7: return Network;
      case 8: return Eye;
      case 9: return FileCheck;
      default: return Sparkles;
    }
  };

  const handleOpenZone = (zone: PROZone) => {
    soundService.playPhaseChime(320 + zone.id * 35, 0.25, 'sine');
    setActiveZoneModal(zone);
  };

  return (
    <div className="w-full">
      {/* Zone Navigator Top Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {(['All', 'Foundational', 'Dynamics & Matter', 'Emergence & Observation'] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  soundService.playPhaseChime(420, 0.1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#a8fbd3] text-black font-bold shadow-lg shadow-[#a8fbd3]/20'
                    : 'bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
                data-hover="true"
              >
                {cat === 'All' ? 'All 09 Zones' : cat}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative min-w-[240px] max-w-sm">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search concepts, whirlpool, observer..."
            className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#a8fbd3] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Numerical Quick-Jump Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mr-2 shrink-0">
          Jump to Zone:
        </span>
        {PRO_ZONES.map((z) => (
          <button
            key={z.id}
            onClick={() => handleOpenZone(z)}
            className="shrink-0 px-3 py-1.5 rounded-xl border border-white/10 bg-black/40 hover:bg-[#a8fbd3]/20 hover:border-[#a8fbd3] text-xs font-mono transition-all text-gray-300 hover:text-white flex items-center gap-1.5"
            data-hover="true"
          >
            <span className="text-[#a8fbd3] font-bold">{z.zoneNumber}</span>
            <span className="truncate max-w-[110px] hidden sm:inline">{z.title}</span>
          </button>
        ))}
      </div>

      {/* 9 Zones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredZones.map((zone) => {
          const Icon = getZoneIcon(zone.id);
          return (
            <motion.div
              key={zone.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              onClick={() => handleOpenZone(zone)}
              className="relative p-7 md:p-8 rounded-3xl bg-[#10122e]/80 border border-white/10 hover:border-[#a8fbd3]/60 transition-all duration-300 flex flex-col justify-between group backdrop-blur-xl shadow-xl shadow-black/40 cursor-pointer overflow-hidden"
              data-hover="true"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#a8fbd3]/10 to-[#4fb7b3]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

              <div>
                {/* Card Top Metadata */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#a8fbd3] bg-[#a8fbd3]/10 border border-[#a8fbd3]/30 px-2.5 py-0.5 rounded-full">
                      ZONE {zone.zoneNumber}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      {zone.category}
                    </span>
                  </div>

                  <div className="p-2 rounded-xl bg-white/5 group-hover:bg-[#a8fbd3] text-gray-300 group-hover:text-black transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Zone Title */}
                <h3 className="text-xl md:text-2xl font-heading font-black uppercase text-white mb-3 group-hover:text-[#a8fbd3] transition-colors leading-snug">
                  {zone.title}
                </h3>

                {/* Technical / Scientific Definition Callout */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 mb-5 relative">
                  <div className="text-[10px] font-mono text-[#4fb7b3] uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-[#a8fbd3]" />
                    Technical Definition
                  </div>
                  <p className="text-xs text-gray-200 font-sans leading-relaxed">
                    {zone.technicalDefinition}
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-[#a8fbd3]/70 truncate">
                    {zone.formulaTag}
                  </div>
                </div>

                {/* 3 Intuitive Concepts Preview */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-[#a8fbd3]" />
                    Conceptual Realizations:
                  </div>
                  {zone.intuitions.map((item, i) => (
                    <div key={i} className="text-xs text-gray-300 bg-white/[0.03] p-2.5 rounded-xl border border-white/5 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a8fbd3] mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white block font-medium mb-0.5">{item.title}:</strong>
                        <span className="text-gray-300 font-light text-[11px] leading-relaxed line-clamp-2">
                          {item.explanation}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#4fb7b3] group-hover:text-[#a8fbd3] transition-colors">
                <span>Inspect Zone Full Narrative</span>
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ZONE EXPANDED DETAIL MODAL */}
      <AnimatePresence>
        {activeZoneModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveZoneModal(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-2xl cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.94, y: 25 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#111231] border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-[#4fb7b3]/20 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 bg-gradient-to-r from-[#17183e] via-[#1d2550] to-[#121330] border-b border-white/10 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono bg-[#a8fbd3] text-black font-bold px-3 py-1 rounded-full uppercase">
                      ZONE {activeZoneModal.zoneNumber}
                    </span>
                    <span className="text-xs font-mono text-gray-300 uppercase tracking-widest">
                      {activeZoneModal.category}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-4xl font-heading font-black uppercase text-white">
                    {activeZoneModal.title}
                  </h3>
                  <div className="mt-2 text-xs font-mono text-[#a8fbd3]">
                    Operator Reference: {activeZoneModal.formulaTag}
                  </div>
                </div>

                <button
                  onClick={() => setActiveZoneModal(null)}
                  className="p-2.5 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors border border-white/10"
                  data-hover="true"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                {/* Technical / Scientific Definition */}
                <div className="p-5 md:p-6 rounded-2xl bg-black/60 border border-[#a8fbd3]/30 shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#a8fbd3] uppercase tracking-wider font-bold mb-2">
                    <Sparkles className="w-4 h-4" />
                    Technical / Scientific Definition
                  </div>
                  <p className="text-sm md:text-base text-white leading-relaxed font-sans">
                    {activeZoneModal.technicalDefinition}
                  </p>
                </div>

                {/* 3 Intuitions in Detail */}
                <div className="space-y-4">
                  <div className="text-xs font-mono uppercase text-gray-400 tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#4fb7b3]" />
                    Foundational Realizations & Intuitions
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {activeZoneModal.intuitions.map((intuition, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#a8fbd3]/40 transition-colors"
                      >
                        <div className="flex items-center gap-2 text-sm font-heading font-bold text-white mb-2">
                          <CheckCircle2 className="w-4 h-4 text-[#a8fbd3]" />
                          <span>{intuition.title}</span>
                        </div>
                        <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                          {intuition.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Zone 09 Publication Citation Card */}
                {activeZoneModal.id === 9 && (
                  <div className="p-5 rounded-2xl bg-[#4fb7b3]/10 border border-[#4fb7b3]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-mono text-[#a8fbd3] font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                        <FileCheck className="w-4 h-4" />
                        Formal Academic Pre-Print Citation
                      </div>
                      <div className="text-sm font-heading font-bold text-white">
                        Phase Recursion Ontology V1.0 For Publication.pdf
                      </div>
                      <div className="text-xs font-mono text-gray-400 mt-0.5">
                        Mathematical formalization, update rules, and empirical projection conditions
                      </div>
                    </div>

                    <a
                      href="#access"
                      onClick={() => setActiveZoneModal(null)}
                      className="px-4 py-2 rounded-xl bg-white text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#a8fbd3] transition-colors shrink-0"
                    >
                      Access in Archive →
                    </a>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 md:p-6 bg-black/40 border-t border-white/10 flex justify-between items-center text-xs font-mono text-gray-400">
                <span>Phase Recursion Ontology // 9 Zones Architecture</span>
                <button
                  onClick={() => setActiveZoneModal(null)}
                  className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white hover:text-black text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NineZones;
