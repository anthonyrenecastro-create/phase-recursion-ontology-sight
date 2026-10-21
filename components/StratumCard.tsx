/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Stratum } from '../types';
import { ArrowUpRight, Activity } from 'lucide-react';
import { soundService } from '../services/soundService';

interface StratumCardProps {
  stratum: Stratum;
  index: number;
  onClick: () => void;
}

export const StratumCard: React.FC<StratumCardProps> = ({ stratum, index, onClick }) => {
  return (
    <motion.div
      className="group relative h-[450px] md:h-[520px] w-full overflow-hidden border-b md:border-r border-white/10 bg-black cursor-pointer"
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      data-hover="true"
      onClick={() => {
        soundService.playStratumTone(index);
        onClick();
      }}
    >
      {/* Visual Background with Zoom & Lumina Treatment */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img 
          src={stratum.image} 
          alt={stratum.name} 
          className="h-full w-full object-cover grayscale will-change-transform opacity-60"
          variants={{
            rest: { scale: 1, opacity: 0.55, filter: 'grayscale(100%)' },
            hover: { scale: 1.08, opacity: 0.9, filter: 'grayscale(0%)' }
          }}
          transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:from-black/90 group-hover:via-transparent transition-all duration-500" />
        <div className="absolute inset-0 bg-[#31326f]/20 group-hover:bg-[#4fb7b3]/15 transition-colors duration-500" />
      </div>

      {/* Card Content Overlay */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between pointer-events-none z-10">
        {/* Top Meta Bar */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono border border-white/30 px-2.5 py-1 rounded-full backdrop-blur-md bg-black/40 text-[#a8fbd3]">
              STRATUM {stratum.number}
            </span>
            <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest hidden sm:inline-block">
              {stratum.phaseCategory}
            </span>
          </div>

          <motion.div
            variants={{
              rest: { opacity: 0.6, scale: 0.9, x: 0, y: 0 },
              hover: { opacity: 1, scale: 1.1, x: 2, y: -2 }
            }}
            className="bg-white text-black rounded-full p-2.5 shadow-lg group-hover:bg-[#a8fbd3] transition-colors duration-300"
          >
            <ArrowUpRight className="w-5 h-5 text-black" />
          </motion.div>
        </div>

        {/* Bottom Title & Formula */}
        <div>
          {/* Formula pill */}
          <div className="mb-2">
            <span className="inline-block text-[11px] font-mono text-[#a8fbd3] bg-black/60 px-2.5 py-1 rounded-md border border-[#a8fbd3]/30 backdrop-blur-sm">
              {stratum.formula}
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h3 
              className="font-heading text-3xl md:text-4xl font-bold uppercase text-white mix-blend-difference will-change-transform leading-none"
              variants={{
                rest: { y: 0 },
                hover: { y: -3 }
              }}
              transition={{ duration: 0.3 }}
            >
              {stratum.name}
            </motion.h3>
          </div>

          <motion.p 
            className="text-xs font-mono uppercase tracking-widest text-[#4fb7b3] mt-2 will-change-transform line-clamp-1"
            variants={{
              rest: { opacity: 0.8, y: 0 },
              hover: { opacity: 1, y: 0 }
            }}
          >
            {stratum.subtitle}
          </motion.p>

          <p className="text-xs text-gray-300 mt-2 font-light line-clamp-2 leading-relaxed">
            {stratum.description}
          </p>

          {/* Micro telemetry indicator */}
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span className="flex items-center gap-1.5 text-gray-300">
              <Activity className="w-3 h-3 text-[#a8fbd3]" />
              Observer Feedback: Active
            </span>
            <span className="text-white/60 group-hover:text-[#a8fbd3] transition-colors">
              Inspect Layer →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StratumCard;
