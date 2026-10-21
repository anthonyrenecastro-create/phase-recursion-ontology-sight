/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Volume2, VolumeX, ArrowDown, Sparkles, Orbit, 
  Layers, Repeat, Cpu, BookOpen, ShieldCheck, Ticket, 
  FileText, ArrowUpRight, Compass, ChevronRight, Activity, Eye
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import StratumCard from './components/StratumCard';
import StratumModal from './components/StratumModal';
import PhaseSimulator from './components/PhaseSimulator';
import RecursionCycle from './components/RecursionCycle';
import ThoughtExperiments from './components/ThoughtExperiments';
import AIChat from './components/AIChat';
import NineZones from './components/NineZones';
import { Stratum, TicketTier } from './types';
import { soundService } from './services/soundService';

const UNIFIED_STRATA: Stratum[] = [
  {
    id: 'information',
    number: '01',
    name: 'Information',
    subtitle: 'Bit-Genesis & Pure Potentiality',
    phaseCategory: 'The Substrate of Difference',
    formula: 'I(S) = -∑ p_i log₂(p_i) ⇌ Ω_states',
    description: 'The primordial ontological substrate. Information is not a passive human ledger, but the universe\'s capacity for distinction and state configuration.',
    detailedPhilosophy: 'Classical physics treated information as an abstract measure of human knowledge. In PRO, information is the ground state of reality itself: every physical field, particle, and quantum fluctuation is an active realization of underlying informational distinctions.',
    recursiveDynamics: [
      'Binary phase configuration',
      'Quantum Shannon entropy',
      'Holographic surface bounds',
      'Potentiality into actuality'
    ],
    observerCoupling: 'The observer sets the resolution and basis of informational measurement.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop',
    color: '#a8fbd3'
  },
  {
    id: 'physics',
    number: '02',
    name: 'Physics',
    subtitle: 'Field Operators & Relational Invariance',
    phaseCategory: 'Invariant Transformation Rules',
    formula: 'S_action = ∫ d⁴x √(-g) · ℒ_PRO',
    description: 'The regularized rules of transformation. Physics describes the stable mathematical symmetries that remain invariant as informational states iterate.',
    detailedPhilosophy: 'Rather than immutable edicts etched into the cosmos, the "laws of physics" in PRO are the stabilized patterns of transformation that survive successive cycles of cosmic recursion. Physical constants are harmonic convergence points.',
    recursiveDynamics: [
      'Gauge field symmetries',
      'Hamiltonian phase flow',
      'Spacetime metric recursion',
      'Relational coordinate invariance'
    ],
    observerCoupling: 'Reference frames are defined only relationally to the observer subsystem.',
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1000&auto=format&fit=crop',
    color: '#4fb7b3'
  },
  {
    id: 'matter',
    number: '03',
    name: 'Matter',
    subtitle: 'Standing Wave Condensates & Geometric Knots',
    phaseCategory: 'Topological Condensation',
    formula: 'E = ħω = mc² ⊗ ∮ A · dl',
    description: 'Localized harmonic attractors. What we perceive as solid, impenetrable mass is the standing wave resonance of continuous field excitations.',
    detailedPhilosophy: 'Democritus envisioned indivisible atoms like tiny billiard balls. PRO replaces substance ontology with process ontology: matter is a self-reinforcing topological knot. Mass is simply energy caught in a local recursive loop.',
    recursiveDynamics: [
      'Bose-Einstein phase locks',
      'Topological soliton knots',
      'Pauli exclusion geometry',
      'Standing wave stability'
    ],
    observerCoupling: 'Measurement forces continuous field superpositions into localized standing-wave states.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    color: '#637ab9'
  },
  {
    id: 'life',
    number: '04',
    name: 'Life',
    subtitle: 'Autopoietic Dissipative Metabolism',
    phaseCategory: 'Self-Sustaining Boundary Loops',
    formula: 'dS_internal/dt < 0 ⟺ Q̇_dissipation > 0',
    description: 'Matter organized into self-preserving recursive feedback loops. Living systems maintain internal negentropy by consuming free energy from their environment.',
    detailedPhilosophy: 'Life is not a strange anomaly violating physical laws, but an elegant thermodynamic inevitability: when recursive chemical feedback loops stabilize a semi-permeable boundary, autopoiesis emerges. The organism computes its own continuation.',
    recursiveDynamics: [
      'Autocatalytic cycle maintenance',
      'Homeostatic error correction',
      'Membrane potential gradients',
      'Epigenetic recursive memory'
    ],
    observerCoupling: 'Organisms are active observers constantly anticipating and reshaping their niche.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=1000&auto=format&fit=crop',
    color: '#a8fbd3'
  },
  {
    id: 'consciousness',
    number: '05',
    name: 'Consciousness',
    subtitle: 'Self-Referential Observer Closure',
    phaseCategory: 'Systemic Self-Modeling',
    formula: '𝒪(t) = ℳ(ℳ(𝒮(t))) ⤶ 𝒮_new',
    description: 'The locus where the universe models its own modeling. Consciousness is the recursive operator closing back onto state space, collapsing potential into history.',
    detailedPhilosophy: 'The Hard Problem arises only when matter is treated as mindless and mind is treated as non-physical. PRO recognizes consciousness as the recursive apex of the continuum: reality achieving full self-reference through sentient observers.',
    recursiveDynamics: [
      'Meta-cognitive self-monitoring',
      'Integrated information density (Φ)',
      'Synchronized gamma phase binding',
      'Subjective qualia emergence'
    ],
    observerCoupling: 'Conscious intent injects explicit altered boundary conditions back into physical state vectors.',
    image: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?q=80&w=1000&auto=format&fit=crop',
    color: '#4fb7b3'
  },
  {
    id: 'time',
    number: '06',
    name: 'Time',
    subtitle: 'The Unfolding Index of State Updates',
    phaseCategory: 'Recursive Memory Trace',
    formula: 'τ = ∑_{k=0}^{n} δt_k ⟵ (𝒮_k → 𝒮_{k+1})',
    description: 'Not an external container or spatialized coordinate, but the intrinsic sequence of recursive operations: time is the memory trace left by reality\'s self-computation.',
    detailedPhilosophy: 'Physics struggles with the arrow of time because fundamental equations are time-symmetric. In PRO, the arrow is axiomatic: you cannot run an iteration backward without performing another iteration. Memory and entropy are the algorithmic ledger of recursion.',
    recursiveDynamics: [
      'Algorithmic irreversibility',
      'Phase space volume foliation',
      'Chronological causal graphs',
      'Non-local quantum entanglement memory'
    ],
    observerCoupling: 'The observer\'s specious present is the active frontier of recursive state computation.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1000&auto=format&fit=crop',
    color: '#637ab9'
  }
];

const SYMPOSIUM_TIERS: TicketTier[] = [
  {
    id: 'open',
    name: 'Open Node',
    designation: 'Preprint & Attractor Code Access',
    price: '$0',
    color: 'white',
    accent: 'bg-white/5 border-white/20',
    features: [
      'Full open-access PRO Preprint compendium',
      'Interactive phase space simulation source',
      'Community discussion & peer review portal',
      'Global virtual keynote stream (Tokyo December 2027)'
    ],
    cta: 'Claim Open Access'
  },
  {
    id: 'delegate',
    name: 'Symposium Delegate',
    designation: 'Live Conference & Laboratory Pass',
    price: '$280',
    color: 'teal',
    accent: 'bg-[#4fb7b3]/10 border-[#4fb7b3]/50',
    badge: 'MOST RESEARCHED',
    features: [
      'All Open Node access credentials',
      'Full 3-Day Tokyo In-Person & Hologram Pass (December 2027)',
      'Interactive observer-feedback lab workshops',
      'Official PRO Proceeding Hardcover & Delegate Credential'
    ],
    cta: 'Register Delegate Pass'
  },
  {
    id: 'fellow',
    name: 'Research Fellow',
    designation: 'Quantum Compute & Authoring Node',
    price: '$750',
    color: 'periwinkle',
    accent: 'bg-[#637ab9]/10 border-[#637ab9]/50',
    badge: 'INSTITUTIONAL',
    features: [
      'All Delegate Pass credentials & VIP Lounge',
      'Dedicated quantum simulation hardware allocation',
      'Co-authorship review on recursive ontology papers',
      'Private salon with principal PRO theoretical team'
    ],
    cta: 'Acquire Fellowship Pass'
  }
];

export const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedStratum, setSelectedStratum] = useState<Stratum | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [purchasingIndex, setPurchasingIndex] = useState<number | null>(null);
  const [purchasedIndex, setPurchasedIndex] = useState<number | null>(null);

  const toggleSound = () => {
    const newState = soundService.toggleSound();
    setSoundEnabled(newState);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handlePurchase = (index: number) => {
    setPurchasingIndex(index);
    soundService.playPhaseChime(520, 0.3, 'triangle');
    setTimeout(() => {
      setPurchasingIndex(null);
      setPurchasedIndex(index);
      soundService.playPhaseChime(660, 0.4, 'sine');
    }, 2800);
  };

  return (
    <div className="relative min-h-screen text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden font-sans">
      <CustomCursor />
      <FluidBackground />
      
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-5 bg-[#12132e]/60 backdrop-blur-xl border-b border-white/10">
        <div 
          onClick={() => scrollToSection('hero')}
          className="font-heading text-xs sm:text-sm md:text-base font-bold tracking-tight text-white cursor-pointer flex items-center gap-2.5 z-50 shrink-0"
          data-hover="true"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#4fb7b3] to-[#a8fbd3] flex items-center justify-center text-black font-black text-xs shadow-lg shadow-[#4fb7b3]/20 shrink-0">
            PRO
          </div>
          <span className="tracking-wider">PRO QS-S.I.G.H.T.-PRO Quadra Seer's S.I.G.H.T.</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7 text-xs font-mono tracking-widest uppercase">
          {[
            { label: 'Simulator', id: 'simulator' },
            { label: 'The 9 Zones', id: 'zones' },
            { label: 'Continuum (6 Strata)', id: 'continuum' },
            { label: '4-Gate Loop', id: 'cycle' },
            { label: 'Paradoxes', id: 'paradoxes' },
            { label: 'Archive Passes', id: 'access' },
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => scrollToSection(item.id)}
              className="text-gray-300 hover:text-[#a8fbd3] transition-colors cursor-pointer bg-transparent border-none py-1"
              data-hover="true"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Nav Utilities */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Audio Harmonics Toggle */}
          <button
            onClick={toggleSound}
            className={`flex items-center gap-2 px-3 py-2 rounded-full border text-[11px] font-mono uppercase transition-all duration-300 cursor-pointer ${
              soundEnabled
                ? 'bg-[#a8fbd3]/20 border-[#a8fbd3] text-[#a8fbd3]'
                : 'bg-white/5 border-white/20 text-gray-400 hover:text-white'
            }`}
            title="Toggle Web Audio Phase Resonance"
            data-hover="true"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>Harmonics: {soundEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button 
            onClick={() => scrollToSection('access')}
            className="border border-[#a8fbd3] bg-[#a8fbd3]/10 text-[#a8fbd3] hover:bg-[#a8fbd3] hover:text-black px-5 py-2 rounded-full text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-lg shadow-[#4fb7b3]/10"
            data-hover="true"
          >
            Access Node
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center p-2 rounded-xl bg-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#121330]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 lg:hidden px-6"
          >
            <div className="text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-4 text-center">
              PRO QS-S.I.G.H.T.-PRO Quadra Seer's S.I.G.H.T.
            </div>
            {[
              { label: 'Phase Simulator', id: 'simulator' },
              { label: 'The 9 Zones', id: 'zones' },
              { label: 'The Continuum', id: 'continuum' },
              { label: '4-Gate Loop', id: 'cycle' },
              { label: 'Paradox Matrix', id: 'paradoxes' },
              { label: 'Access Pass', id: 'access' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-2xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={toggleSound}
              className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono uppercase text-gray-300"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#a8fbd3]" /> : <VolumeX className="w-4 h-4" />}
              <span>Audio Resonance: {soundEnabled ? 'Enabled' : 'Disabled'}</span>
            </button>

            <button 
              onClick={() => scrollToSection('access')}
              className="mt-4 border border-[#a8fbd3] px-8 py-3.5 text-xs font-bold tracking-widest uppercase bg-[#a8fbd3] text-black rounded-full"
            >
              Join Continuum
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header id="hero" className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-32">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-5xl mx-auto"
        >
          {/* Metadata Telemetry Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-2 sm:gap-4 text-xs font-mono text-[#a8fbd3] tracking-[0.2em] uppercase mb-6 bg-black/40 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md shadow-lg"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#a8fbd3] rounded-full animate-ping" />
              ONTOLOGICAL FRAMEWORK
            </span>
            <span className="text-white/30">|</span>
            <span className="hidden sm:inline">RECURSIVE REALITY CONTINUUM</span>
            <span className="text-white/30 hidden sm:inline">|</span>
            <span>v4.8</span>
          </motion.div>

          {/* Main Hero Header with Gradient / Glitch */}
          <div className="relative w-full flex flex-col justify-center items-center">
            <h1 className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-black leading-[0.88] tracking-tighter text-white uppercase font-heading">
              PHASE RECURSION
            </h1>
            
            <div className="mt-1 md:mt-2">
              <GradientText 
                text="ONTOLOGY" 
                as="h2" 
                className="text-[14vw] sm:text-[12vw] md:text-[9.5vw] leading-[0.85] font-black tracking-tighter text-center" 
              />
            </div>

            {/* Glowing Orb Behind Title */}
            <motion.div 
              className="absolute -z-20 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-gradient-to-tr from-[#4fb7b3]/20 via-[#637ab9]/20 to-[#a8fbd3]/20 blur-[70px] rounded-full pointer-events-none will-change-transform"
              animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "circOut" }}
            className="w-full max-w-lg h-px bg-gradient-to-r from-transparent via-[#a8fbd3]/60 to-transparent mt-6 md:mt-8 mb-6 md:mb-8"
          />

          {/* The Core Theory Postulate Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-3xl mx-auto px-4 space-y-4"
          >
            <p className="text-base sm:text-xl md:text-2xl font-light text-white leading-relaxed drop-shadow-md">
              Reality is an ongoing process in which <span className="text-[#a8fbd3] font-medium">states transform</span>, <span className="text-[#4fb7b3] font-medium">patterns stabilize</span>, <span className="text-[#637ab9] font-medium">observable forms emerge</span>, and <span className="text-white font-medium underline decoration-[#a8fbd3] decoration-2 underline-offset-4">observers feed information back into the process itself</span>.
            </p>

            <div className="p-4 md:p-5 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md text-xs sm:text-sm text-gray-300 font-mono leading-relaxed max-w-2xl mx-auto">
              <span className="text-[#a8fbd3] font-bold">Continuum Axiom: </span>
              Rather than treating information, physics, matter, life, consciousness, and time as entirely separate layers of existence, PRO proposes that they may be different ways of describing one recursively evolving system.
            </div>
          </motion.div>

          {/* Quick Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8"
          >
            <button
              onClick={() => scrollToSection('simulator')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-heading font-black text-xs uppercase tracking-widest hover:bg-[#a8fbd3] transition-all duration-300 shadow-xl shadow-white/10 cursor-pointer"
              data-hover="true"
            >
              <Cpu className="w-4 h-4 text-black" />
              <span>Simulator</span>
            </button>

            <button
              onClick={() => scrollToSection('zones')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#a8fbd3]/40 bg-[#a8fbd3]/10 text-[#a8fbd3] font-mono text-xs uppercase tracking-widest hover:bg-[#a8fbd3] hover:text-black transition-all duration-300 cursor-pointer shadow-lg shadow-[#4fb7b3]/10"
              data-hover="true"
            >
              <BookOpen className="w-4 h-4" />
              <span>The 9 Zones</span>
            </button>

            <button
              onClick={() => scrollToSection('continuum')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all duration-300 cursor-pointer"
              data-hover="true"
            >
              <Layers className="w-4 h-4 text-[#a8fbd3]" />
              <span>6 Strata</span>
            </button>
          </motion.div>
        </motion.div>

        {/* HIGH-CONTRAST INVERTED MARQUEE BANNER */}
        <div className="absolute bottom-6 md:bottom-8 left-0 w-full py-4 md:py-5 bg-white text-black z-20 overflow-hidden border-y-4 border-black shadow-[0_0_50px_rgba(255,255,255,0.4)]">
          <motion.div 
            className="flex w-fit will-change-transform"
            animate={{ x: "-50%" }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((key) => (
              <div key={key} className="flex whitespace-nowrap shrink-0">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="text-2xl md:text-5xl font-heading font-black px-8 flex items-center gap-5">
                    STATES TRANSFORM <span className="text-black text-xl md:text-3xl">●</span> 
                    PATTERNS STABILIZE <span className="text-black text-xl md:text-3xl">●</span> 
                    FORMS EMERGE <span className="text-black text-xl md:text-3xl">●</span> 
                    OBSERVERS FEED BACK <span className="text-black text-xl md:text-3xl">●</span> 
                    RECURSIVE CONTINUUM <span className="text-black text-xl md:text-3xl">●</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* SECTION 1: INTERACTIVE PHASE SIMULATOR */}
      <section id="simulator" className="relative z-10 py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <div className="flex items-center gap-2 text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-2 justify-center md:justify-start">
            <Orbit className="w-4 h-4" />
            <span>Interactive Phase Space Simulation</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-heading font-black uppercase tracking-tight text-white leading-tight">
            Recursive <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">
              Attractor Space
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-2xl mt-4 leading-relaxed">
            Directly test the fundamental axiom: move your pointer over the canvas to inject observer coupling ($\Psi$) into the differential iteration loop. Watch indeterminate chaos fold into resonant attractor basins.
          </p>
        </div>

        <PhaseSimulator />
      </section>

      {/* SECTION 2: THE 9 ZONES OF PHASE RECURSION ONTOLOGY */}
      <section id="zones" className="relative z-10 py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-12 text-center md:text-left">
          <div className="flex items-center gap-2 text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-3 justify-center md:justify-start">
            <BookOpen className="w-4 h-4 text-[#4fb7b3]" />
            <span>Theoretical Framework // 09 Ontological Zones</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-heading font-black uppercase tracking-tight text-white leading-[0.94]">
            The Nine <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">
              Zones of PRO
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-3xl mt-4 leading-relaxed">
            From the foundational nature of distinguishability and relational field phase, to recursive complexity, persistent identity, frequency, multiscale emergence, conscious choice, and empirical scientific testing.
          </p>
        </div>

        <NineZones />
      </section>

      {/* SECTION 3: THE UNIFIED CONTINUUM (THE 6 STRATA) */}
      <section id="continuum" className="relative z-10 py-24 md:py-32 border-t border-white/10 bg-black/30 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-16 px-4 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#4fb7b3] uppercase tracking-widest mb-3">
                <Layers className="w-4 h-4 text-[#a8fbd3]" />
                <span>One Unified Recursive System</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-heading font-bold uppercase leading-[0.92] text-white">
                The 06 Strata of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">
                  The Continuum
                </span>
              </h2>
            </div>

            <div className="max-w-md bg-black/40 p-5 rounded-2xl border border-white/10 font-mono text-xs text-gray-300 leading-relaxed">
              "Rather than treating information, physics, matter, life, consciousness, and time as separate layers of existence, PRO proposes that they may be different ways of describing one recursively evolving system."
            </div>
          </div>

          {/* 6 Strata Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/40 backdrop-blur-sm">
            {UNIFIED_STRATA.map((stratum, idx) => (
              <StratumCard 
                key={stratum.id} 
                stratum={stratum} 
                index={idx}
                onClick={() => setSelectedStratum(stratum)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE 4-GATE RECURSION CYCLE */}
      <section id="cycle" className="relative z-10 py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-3">
            <Repeat className="w-4 h-4 text-[#4fb7b3]" />
            <span>The Four Postulate Gates</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-heading font-black uppercase tracking-tight text-white">
            The Recursive <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fb7b3] to-[#a8fbd3]">
              Cycle Architecture
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light mt-4 leading-relaxed">
            How reality generates its own continuing existence. Each gate is an operational phase of the universal state loop.
          </p>
        </div>

        <RecursionCycle />
      </section>

      {/* SECTION 4: PRO THOUGHT EXPERIMENT MATRIX (PARADOXES) */}
      <section id="paradoxes" className="relative z-10 py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-14 text-center md:text-left">
          <div className="flex items-center gap-2 text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-2 justify-center md:justify-start">
            <Compass className="w-4 h-4" />
            <span>Epistemological Synthesis</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-heading font-black uppercase tracking-tight text-white leading-tight">
            Paradoxes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">
              Dissolved by Recursion
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-2xl mt-4 leading-relaxed">
            Centuries of classical scientific fragmentation produced profound paradoxes. See how Phase Recursion Ontology resolves them by removing the artificial boundary between observer and system.
          </p>
        </div>

        <ThoughtExperiments />
      </section>

      {/* SECTION 5: ACCESS / SYMPOSIUM PASSES & ARCHIVE */}
      <section id="access" className="relative z-10 py-24 md:py-32 px-4 md:px-6 bg-black/40 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-5xl md:text-9xl font-heading font-bold opacity-15 text-white tracking-widest">
              ACCESS
            </h2>
            <p className="text-[#a8fbd3] font-mono uppercase tracking-[0.3em] -mt-4 md:-mt-8 relative z-10 text-xs md:text-sm">
              Phase Recursion Consortium & Research Passes
            </p>
            <p className="text-sm text-gray-400 max-w-xl mx-auto mt-3 font-light">
              Join theorists, physicists, and systems scientists at the global Tokyo & Virtual Symposium in December 2027.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {SYMPOSIUM_TIERS.map((tier, i) => {
              const isPurchasing = purchasingIndex === i;
              const isPurchased = purchasedIndex === i;
              const isDisabled = (purchasingIndex !== null) || (purchasedIndex !== null);

              return (
                <motion.div
                  key={tier.id}
                  whileHover={isDisabled ? {} : { y: -16 }}
                  className={`relative p-8 md:p-10 border rounded-3xl backdrop-blur-xl flex flex-col justify-between min-h-[500px] transition-all duration-300 ${tier.accent} ${isDisabled && !isPurchased ? 'opacity-50 grayscale' : ''}`}
                  data-hover={!isDisabled}
                >
                  {/* Top Badge */}
                  {tier.badge && (
                    <div className="absolute -top-3.5 right-8 bg-[#a8fbd3] text-black text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full shadow-lg">
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-2">
                      Tier 0{i + 1}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-1">
                      {tier.name}
                    </h3>
                    <p className="text-xs font-mono text-[#a8fbd3] mb-6">
                      {tier.designation}
                    </p>

                    <div className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter text-white">
                      {tier.price}
                    </div>

                    <ul className="space-y-4 text-xs md:text-sm text-gray-300 font-light border-t border-white/10 pt-6">
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <ShieldCheck className="w-4 h-4 text-[#a8fbd3] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Purchase Button */}
                  <div className="mt-8">
                    <button 
                      onClick={() => handlePurchase(i)}
                      disabled={isDisabled}
                      className={`w-full py-4 rounded-xl text-xs font-mono font-bold uppercase tracking-[0.2em] border transition-all duration-300 relative overflow-hidden 
                        ${isPurchased 
                          ? 'bg-[#a8fbd3] text-black border-[#a8fbd3] cursor-default' 
                          : isPurchasing 
                            ? 'bg-white/20 text-white cursor-wait'
                            : isDisabled 
                              ? 'cursor-not-allowed opacity-50' 
                              : 'text-black bg-white hover:bg-[#a8fbd3] border-white cursor-pointer shadow-lg shadow-white/10'
                        }`}
                      data-hover={!isDisabled}
                    >
                      <span className="relative z-10">
                        {isPurchasing ? 'Encoding Credential...' : isPurchased ? 'Node Access Granted ✓' : tier.cta}
                      </span>
                    </button>
                    
                    {isPurchased && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 p-3 bg-black/60 rounded-xl border border-[#a8fbd3]/40 text-center font-mono text-[11px] text-[#a8fbd3]"
                      >
                        <div>ID: PRO-TOK-DEC2027-{(1000 + i * 243).toString(16).toUpperCase()}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">Credential verified on local mesh node</div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 py-14 md:py-20 bg-black/90 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#4fb7b3] to-[#a8fbd3] flex items-center justify-center text-black font-black text-xs shrink-0">
                PRO
              </div>
              <div className="font-heading text-lg sm:text-xl font-bold tracking-tight text-white">
                PRO QS-S.I.G.H.T.-PRO Quadra Seer's S.I.G.H.T.
              </div>
            </div>
            <p className="text-xs text-gray-400 font-mono max-w-md leading-relaxed">
              Reality is an ongoing process: states transform, patterns stabilize, observable forms emerge, and observers feed information back into the process.
            </p>
            <div className="mt-4 text-[10px] font-mono text-gray-500">
              © December 2027 Phase Recursion Consortium. Open Research Initiative.
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 md:gap-10 text-xs font-mono uppercase tracking-widest">
            <button 
              onClick={() => scrollToSection('simulator')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none"
              data-hover="true"
            >
              Simulator
            </button>
            <button 
              onClick={() => scrollToSection('zones')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none"
              data-hover="true"
            >
              The 9 Zones
            </button>
            <button 
              onClick={() => scrollToSection('continuum')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none"
              data-hover="true"
            >
              The Continuum
            </button>
            <button 
              onClick={() => scrollToSection('cycle')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none"
              data-hover="true"
            >
              4-Gate Loop
            </button>
            <button 
              onClick={() => scrollToSection('paradoxes')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none"
              data-hover="true"
            >
              Paradoxes
            </button>
            <a 
              href="https://x.com/GoogleAIStudio" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-[#a8fbd3] transition-colors cursor-pointer"
              data-hover="true"
            >
              Discourse
            </a>
          </div>
        </div>
      </footer>

      {/* STRATUM DETAIL MODAL */}
      <StratumModal
        selectedStratum={selectedStratum}
        allStrata={UNIFIED_STRATA}
        onClose={() => setSelectedStratum(null)}
        onSelect={(stratum) => setSelectedStratum(stratum)}
      />

      {/* PRO ORACLE / AI CHAT */}
      <AIChat />
    </div>
  );
};

export default App;