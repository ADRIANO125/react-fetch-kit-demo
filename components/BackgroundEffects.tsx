'use client';
import { motion } from 'framer-motion';

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Primary Blue Orb */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="aura-orb w-[600px] h-[600px] bg-blue-600/20 -top-40 -left-40"
      />

      {/* Secondary Violet Orb */}
      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -60, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="aura-orb w-[500px] h-[500px] bg-violet-600/15 bottom-0 -right-20"
      />

      {/* Tertiary Emerald Accent */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, 80, 20, 0],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="aura-orb w-[400px] h-[400px] bg-emerald-500/10 top-1/2 left-1/3"
      />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px' 
        }} 
      />
    </div>
  );
}
