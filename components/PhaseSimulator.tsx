/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RefreshCw, Cpu, Activity, Eye, Zap, Sliders, Sparkles } from 'lucide-react';
import { soundService } from '../services/soundService';

interface Preset {
  name: string;
  label: string;
  a: number;
  b: number;
  c: number;
  d: number;
  gain: number;
  description: string;
}

const PRESETS: Preset[] = [
  {
    name: 'torus',
    label: 'Toroidal Attractor',
    a: -1.4,
    b: 1.6,
    c: 1.0,
    d: 0.7,
    gain: 0.85,
    description: 'Stabilized harmonic attractor basin where energy circulates in continuous closed topology.'
  },
  {
    name: 'autopoiesis',
    label: 'Autopoietic Boundary',
    a: 1.7,
    b: 1.7,
    c: 0.6,
    d: 1.2,
    gain: 1.15,
    description: 'Self-enclosing recursive membrane representing life sustaining internal order against entropy.'
  },
  {
    name: 'observer',
    label: 'Observer Collapse',
    a: -1.7,
    b: -1.8,
    c: -1.9,
    d: -0.4,
    gain: 1.45,
    description: 'High observer-coupling mode: pointer position directly collapses indeterminacy into distinct geometry.'
  },
  {
    name: 'chronos',
    label: 'Chrono-Spiral',
    a: 1.4,
    b: -2.3,
    c: 2.4,
    d: -2.1,
    gain: 0.95,
    description: 'Unfolding state updates mapping the emergence of directional time through recursive iterations.'
  }
];

export const PhaseSimulator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedPreset, setSelectedPreset] = useState<Preset>(PRESETS[0]);
  const [depth, setDepth] = useState<number>(5);
  const [feedbackGain, setFeedbackGain] = useState<number>(1.0);
  const [observerCoupling, setObserverCoupling] = useState<number>(0.8);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5, active: false });
  const [telemetry, setTelemetry] = useState({
    stateVector: '[0.418, -0.732]',
    lyapunov: '-0.142 (Convergent)',
    entropy: '2.84 bits',
    iterations: 0
  });

  const stateRef = useRef({
    a: selectedPreset.a,
    b: selectedPreset.b,
    c: selectedPreset.c,
    d: selectedPreset.d,
    phase: 0,
    x: 0.1,
    y: 0.1,
    points: [] as { x: number; y: number; color: string; alpha: number }[],
    mouseX: 0.5,
    mouseY: 0.5,
    mouseActive: false
  });

  // Sync ref with state
  useEffect(() => {
    stateRef.current.a = selectedPreset.a;
    stateRef.current.b = selectedPreset.b;
    stateRef.current.c = selectedPreset.c;
    stateRef.current.d = selectedPreset.d;
  }, [selectedPreset]);

  useEffect(() => {
    stateRef.current.mouseX = mousePos.x;
    stateRef.current.mouseY = mousePos.y;
    stateRef.current.mouseActive = mousePos.active;
  }, [mousePos]);

  const handlePresetSelect = (preset: Preset) => {
    setSelectedPreset(preset);
    soundService.playPhaseChime(500, 0.2, 'sine');
  };

  const handleReset = () => {
    stateRef.current.x = 0.1;
    stateRef.current.y = 0.1;
    stateRef.current.phase = 0;
    stateRef.current.points = [];
    soundService.playFeedbackPulse();
  };

  // Main canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let iterationCounter = 0;

    const render = () => {
      if (!isPlaying) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const width = canvas.width;
      const height = canvas.height;

      // Soft trailing decay for luminous recursive persistence
      ctx.fillStyle = 'rgba(10, 11, 28, 0.16)';
      ctx.fillRect(0, 0, width, height);

      const { a, b, c, d, mouseX, mouseY, mouseActive } = stateRef.current;
      stateRef.current.phase += 0.008 * feedbackGain;
      const phaseOffset = Math.sin(stateRef.current.phase) * 0.05;

      // Observer coupling vector: deviation from center (0.5, 0.5)
      const obsX = mouseActive ? (mouseX - 0.5) * 0.4 * observerCoupling : 0;
      const obsY = mouseActive ? (mouseY - 0.5) * 0.4 * observerCoupling : 0;

      const samplesPerFrame = depth * 450;
      let currX = stateRef.current.x;
      let currY = stateRef.current.y;

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.22;

      // Render points in batches for performance
      for (let i = 0; i < samplesPerFrame; i++) {
        // Clifford Attractor with Observer Recursion Coupling
        const nextX = Math.sin((a + phaseOffset) * currY) + (c + obsX) * Math.cos((a + phaseOffset) * currX);
        const nextY = Math.sin(b * currX) + (d + obsY) * Math.cos(b * currY);

        currX = nextX;
        currY = nextY;

        const screenX = cx + currX * scale;
        const screenY = cy + currY * scale;

        // Color modulation across Lumina palette: Mint -> Teal -> Periwinkle -> White
        const normDist = Math.hypot(currX, currY) / 3.0;
        let r = 168, g = 251, bCol = 211; // Mint
        if (normDist > 0.6) {
          // Teal
          r = 79; g = 183; bCol = 179;
        }
        if (normDist > 1.1) {
          // Periwinkle
          r = 99; g = 122; bCol = 185;
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${bCol}, 0.45)`;
        ctx.fillRect(screenX, screenY, 1.3, 1.3);
      }

      stateRef.current.x = currX;
      stateRef.current.y = currY;

      // Draw subtle coordinate grid & crosshair
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
      ctx.moveTo(0, cy); ctx.lineTo(width, cy);
      ctx.stroke();

      // If observer active, draw target pulse
      if (mouseActive) {
        const mx = mouseX * width;
        const my = mouseY * height;
        ctx.strokeStyle = 'rgba(168, 251, 211, 0.4)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(mx, my, 22, 0, Math.PI * 2);
        ctx.moveTo(mx, my);
        ctx.lineTo(cx + currX * scale * 0.5, cy + currY * scale * 0.5);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      iterationCounter += samplesPerFrame;
      if (iterationCounter % 20 === 0) {
        setTelemetry({
          stateVector: `[${currX.toFixed(3)}, ${currY.toFixed(3)}]`,
          lyapunov: mouseActive ? '-0.089 (Observer-Entangled)' : '-0.142 (Harmonic Basin)',
          entropy: `${(2.4 + Math.abs(currX) * 0.4).toFixed(2)} bits`,
          iterations: iterationCounter
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, depth, feedbackGain, observerCoupling]);

  // Handle canvas sizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0a0b1c';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setMousePos(prev => ({ ...prev, active: false }));
  };

  return (
    <div className="w-full bg-[#131433]/70 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl shadow-[#4fb7b3]/5">
      {/* Simulator Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02] gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#4fb7b3]/20 border border-[#4fb7b3]/30">
            <Cpu className="w-5 h-5 text-[#a8fbd3] animate-pulse" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-white text-base tracking-wider flex items-center gap-2">
              RECURSIVE PHASE ATTRACTOR SIMULATOR
              <span className="text-[10px] font-mono uppercase bg-[#a8fbd3]/20 text-[#a8fbd3] px-2 py-0.5 rounded-full border border-[#a8fbd3]/30">
                LIVE
              </span>
            </h3>
            <p className="text-xs text-gray-400 font-mono">
              S(t+1) = T(S(t)) + γ · Φ(Observer) — Interactive Phase Space Manifold
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 text-xs font-mono uppercase hover:bg-white/10 transition-colors"
            data-hover="true"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#a8fbd3]" /> : <Play className="w-3.5 h-3.5 text-[#a8fbd3]" />}
            <span>{isPlaying ? 'Pause' : 'Iterate'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg border border-white/20 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            data-hover="true"
            title="Reset Phase Memory"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
        {/* Canvas Area */}
        <div className="lg:col-span-8 relative h-[380px] md:h-[500px] w-full bg-[#0a0b1c] overflow-hidden cursor-crosshair">
          <canvas
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full h-full block"
          />

          {/* Observer Coupling Interactive Overlay Hint */}
          <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            <Eye className="w-3.5 h-3.5 text-[#a8fbd3]" />
            <span className="text-[11px] font-mono text-gray-200">
              {mousePos.active ? 'OBSERVER COUPLING ACTIVE (FEEDING BACK)' : 'HOVER TO INJECT OBSERVER PERTURBATION'}
            </span>
          </div>

          {/* Mathematical formulation watermark */}
          <div className="absolute bottom-4 left-4 pointer-events-none text-[11px] font-mono text-white/30 hidden sm:block">
            dx/dt = sin(a·y) + c·cos(a·x) ⊕ Ψ_obs
          </div>

          <div className="absolute bottom-4 right-4 pointer-events-none text-[11px] font-mono text-[#a8fbd3]/60 bg-black/40 px-3 py-1 rounded-md border border-white/5">
            {selectedPreset.label}
          </div>
        </div>

        {/* Right Configuration & Telemetry Sidebar */}
        <div className="lg:col-span-4 p-6 bg-[#16173a]/50 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Presets */}
            <div>
              <label className="text-xs font-mono uppercase text-[#a8fbd3] tracking-widest block mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Select Phase Regime
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((p) => {
                  const isSelected = selectedPreset.name === p.name;
                  return (
                    <button
                      key={p.name}
                      onClick={() => handlePresetSelect(p)}
                      className={`text-left p-2.5 rounded-xl border text-xs transition-all duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#4fb7b3]/20 to-[#637ab9]/20 border-[#a8fbd3] text-white shadow-[0_0_15px_rgba(168,251,211,0.15)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                      }`}
                      data-hover="true"
                    >
                      <div className="font-bold font-heading text-[11px] truncate">{p.label}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5 truncate">γ = {p.gain}</div>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-gray-300 mt-2 font-light leading-relaxed bg-black/20 p-2.5 rounded-lg border border-white/5">
                {selectedPreset.description}
              </p>
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              {/* Recursion Depth */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <Sliders className="w-3 h-3 text-[#4fb7b3]" />
                    Recursion Depth (N)
                  </span>
                  <span className="text-[#a8fbd3] font-bold">{depth}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={depth}
                  onChange={(e) => {
                    setDepth(Number(e.target.value));
                    soundService.playPhaseChime(250 + Number(e.target.value) * 40, 0.1);
                  }}
                  className="w-full accent-[#a8fbd3] bg-white/10 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Feedback Gain */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-[#637ab9]" />
                    Feedback Gain (γ)
                  </span>
                  <span className="text-[#a8fbd3] font-bold">{feedbackGain.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.05"
                  value={feedbackGain}
                  onChange={(e) => setFeedbackGain(Number(e.target.value))}
                  className="w-full accent-[#4fb7b3] bg-white/10 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Observer Entanglement */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-[#a8fbd3]" />
                    Observer Coupling (Ψ)
                  </span>
                  <span className="text-[#a8fbd3] font-bold">{observerCoupling.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="2.0"
                  step="0.1"
                  value={observerCoupling}
                  onChange={(e) => setObserverCoupling(Number(e.target.value))}
                  className="w-full accent-[#637ab9] bg-white/10 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Telemetry Gauge Display */}
          <div className="mt-6 pt-4 border-t border-white/10 bg-black/30 p-3 rounded-xl border border-white/5 space-y-2 font-mono text-[11px]">
            <div className="text-[10px] uppercase text-[#a8fbd3] tracking-widest font-bold mb-1">
              Live Phase Telemetry
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">State Vector S_t:</span>
              <span className="text-white font-medium">{telemetry.stateVector}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Lyapunov Basin:</span>
              <span className="text-[#a8fbd3] font-medium">{telemetry.lyapunov}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Entropy Gradient:</span>
              <span className="text-gray-200">{telemetry.entropy}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Updates:</span>
              <span className="text-gray-300">{telemetry.iterations.toLocaleString()} iter</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhaseSimulator;
