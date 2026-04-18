'use client';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="flex items-center justify-center p-12 min-h-[400px]">
      <main className="w-full max-w-4xl text-center">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.2 }}
          className="p-10 rounded-3xl bg-white/[0.01] border border-white/[0.05] shadow-2xl backdrop-blur-sm"
        >
          <p className="text-slate-400 text-sm mb-8 italic opacity-60">"Experience the future of state-driven data fetching."</p>
          <div className="flex flex-col items-center gap-6">
            <code className="font-mono text-sm text-blue-300 block bg-black/40 p-5 rounded-2xl border border-white/5 w-full max-w-md">
              npm install react-fetch-kit axios
            </code>
            <p className="text-xs text-slate-500 font-medium tracking-wide">Compatible with React 18+ & Next.js 13+ (App Router)</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
