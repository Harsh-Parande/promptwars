"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, ShieldCheck, Vote, BarChart3, ChevronRight, CheckCircle2 } from "lucide-react";

const stages = [
  { 
    id: "registration", 
    label: "REGISTRATION", 
    icon: UserPlus, 
    color: "from-blue-400 to-blue-600", 
    solidColor: "rgba(59, 130, 246, 0.2)",
    hex: "#3b82f6",
    glow: "shadow-[0_0_40px_rgba(59,130,246,0.3)]",
    description: "Check your name in the electoral roll or register as a new voter. Ensure your EPIC number is active."
  },
  { 
    id: "verification", 
    label: "VERIFICATION", 
    icon: ShieldCheck, 
    color: "from-purple-400 to-purple-600", 
    solidColor: "rgba(168, 85, 247, 0.2)",
    hex: "#a855f7",
    glow: "shadow-[0_0_40px_rgba(168,85,247,0.3)]",
    description: "Verify your credentials and find your polling booth location. Identity confirmation is the first step."
  },
  { 
    id: "voting", 
    label: "VOTING DAY", 
    icon: Vote, 
    color: "from-orange-400 to-orange-600", 
    solidColor: "rgba(249, 115, 22, 0.2)",
    hex: "#f97316",
    glow: "shadow-[0_0_40px_rgba(249,115,22,0.3)]",
    description: "Cast your vote securely using the EVM and VVPAT machine. Your vote is your voice in our democracy."
  },
  { 
    id: "counting", 
    label: "COUNTING", 
    icon: BarChart3, 
    color: "from-green-400 to-green-600", 
    solidColor: "rgba(34, 197, 94, 0.2)",
    hex: "#22c55e",
    glow: "shadow-[0_0_40px_rgba(34,197,94,0.3)]",
    description: "Official counting of votes and declaration of election results. Transparency at every level."
  },
];

export function ElectionOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full max-w-5xl mx-auto py-12 flex flex-col lg:flex-row items-center justify-between gap-20 lg:gap-32">
      {/* Visual Orbit Side */}
      <div className="relative w-80 h-80 sm:w-96 sm:h-96 shrink-0">
        {/* Orbital Rings */}
        <div className="absolute inset-0 border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute inset-[15%] border border-white/5 rounded-full pointer-events-none" />
        
        {/* Rotating Glow Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-white/10 pointer-events-none"
        />

        {/* Stages */}
        {stages.map((stage, i) => {
          const Icon = stage.icon;
          const isActive = activeIndex === i;
          const angle = (i * 360) / stages.length;
          
          return (
            <motion.div
              key={stage.id}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              animate={{ rotate: angle }}
              style={{ width: '100%', height: '100%' }}
            >
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ transform: `translateX(-50%) translateY(-50%) rotate(-${angle}deg)` }}
              >
                <motion.button
                  onClick={() => setActiveIndex(i)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center transition-all duration-500 pointer-events-auto
                    ${isActive ? `bg-gradient-to-tr ${stage.color} ${stage.glow} border-white/40 scale-110 z-20 shadow-2xl` : 'bg-black/40 border border-white/10 hover:border-white/30 z-10'}
                  `}
                >
                  <Icon size={isActive ? 28 : 24} className={isActive ? 'text-white' : 'text-white/40'} />
                  
                  {/* Indicator Dot */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div 
                        layoutId="active-dot"
                        className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-white"
                      />
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.div>
          );
        })}

        {/* Central Core - COLOR SYNC FIXED */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <motion.div 
            animate={{ 
              backgroundColor: stages[activeIndex].solidColor,
              borderColor: stages[activeIndex].hex + '44',
              boxShadow: `0 0 40px ${stages[activeIndex].hex}33`
            }}
            transition={{ duration: 0.5 }}
            className={`w-32 h-32 rounded-full flex items-center justify-center backdrop-blur-md border shadow-2xl`}
          >
             <div className="text-center">
                <span className="block text-[10px] font-black text-white/60 tracking-[0.2em] uppercase">Phase</span>
                <motion.span 
                  animate={{ color: '#ffffff' }}
                  className="block text-4xl font-black text-white"
                >
                  {activeIndex + 1}
                </motion.span>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Info Content Side */}
      <div className="flex-1 space-y-8 text-center lg:text-left">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r ${stages[activeIndex].color} text-white mb-4`}>
                {stages[activeIndex].label}
              </span>
              <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                Step into the <br />
                <span className="opacity-50">Future of Voting</span>
              </h3>
            </div>
            
            <p className="text-lg text-white/60 leading-relaxed max-w-md mx-auto lg:mx-0 font-medium">
              {stages[activeIndex].description}
            </p>

            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={() => window.open('https://voters.eci.gov.in/', '_blank')}
                className="px-8 py-4 bg-white text-black font-bold rounded-2xl flex items-center gap-2 hover:bg-slate-200 transition-colors shadow-xl"
              >
                Learn More <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Nav */}
        <div className="flex justify-center lg:justify-start gap-2 pt-8">
          {stages.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${activeIndex === i ? 'w-12 bg-white' : 'w-4 bg-white/10'}`}
              aria-label={`Go to phase ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
