import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // 0: Mandala spinning (0 - 1.5s)
    // 1: Mandala stops, glows, and zooms into camera (1.5s - 2.2s)
    // 2: Doors swing open in 3D & divine light burst (2.2s - 3.5s)
    
    const t1 = setTimeout(() => setStage(1), 1500);
    const t2 = setTimeout(() => setStage(2), 2200);
    const t3 = setTimeout(() => onComplete(), 3700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
      style={{ perspective: "1200px" }}
    >
      
      {/* Left Temple Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={{ rotateY: stage >= 2 ? -105 : 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="absolute left-0 top-0 h-full w-1/2 bg-[#05010a] border-r border-amber-900/40 pointer-events-auto"
      >
        <div className="absolute inset-0 bg-[url('/images/mandala.png')] bg-cover bg-center opacity-5 mix-blend-screen" />
        <div className="absolute right-0 top-0 h-full w-[2px] bg-amber-500/30 shadow-[0_0_20px_rgba(245,199,107,0.5)]" />
      </motion.div>

      {/* Right Temple Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={{ rotateY: stage >= 2 ? 105 : 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right" }}
        className="absolute right-0 top-0 h-full w-1/2 bg-[#05010a] border-l border-amber-900/40 pointer-events-auto"
      >
        <div className="absolute inset-0 bg-[url('/images/mandala.png')] bg-cover bg-center opacity-5 mix-blend-screen" />
        <div className="absolute left-0 top-0 h-full w-[2px] bg-amber-500/30 shadow-[0_0_20px_rgba(245,199,107,0.5)]" />
      </motion.div>

      {/* Divine Light Burst */}
      <AnimatePresence>
        {stage === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 1, 0], scale: 2 }}
            transition={{ duration: 1.2, ease: "easeOut", times: [0, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vh] rounded-full bg-amber-200 blur-[120px] mix-blend-screen z-10"
          />
        )}
      </AnimatePresence>

      {/* Spinning Mandala Seal */}
      <AnimatePresence>
        {stage < 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ 
              opacity: stage === 1 ? 0 : 1, 
              scale: stage === 1 ? 20 : 1, 
              rotate: stage === 1 ? 45 : 0 
            }}
            transition={{ 
              opacity: { duration: stage === 1 ? 0.6 : 0.8 },
              scale: { duration: stage === 1 ? 0.7 : 1, ease: stage === 1 ? "easeIn" : "easeOut" },
              rotate: { duration: stage === 1 ? 0.7 : 1.5, ease: "easeInOut" }
            }}
            className="absolute z-20 flex h-64 w-64 items-center justify-center rounded-full"
          >
            {/* Outer Rotating Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-amber-500/30 border-dashed"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border-2 border-amber-400/20"
            />
            
            {/* Inner Glow */}
            <div className={`absolute inset-0 rounded-full bg-amber-500/20 blur-2xl transition-opacity duration-500 ${stage === 1 ? "opacity-100" : "opacity-60"}`} />

            <span className="font-marathi text-6xl text-amber-200 drop-shadow-[0_0_20px_rgba(245,199,107,1)] relative z-10">
              ॥ श्री ॥
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
