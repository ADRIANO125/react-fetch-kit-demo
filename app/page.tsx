'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/Layout';
import {
  HiSignal, HiPencilSquare, HiBolt, HiMagnifyingGlass,
  HiBookOpen, HiArrowPath, HiRectangleGroup, HiPaintBrush,
} from 'react-icons/hi2';

const FEATURES = [
  { href: '/use-fetch',  Icon: HiSignal,          label: 'useFetch',            desc: 'Auto-fetch with cache, retry & abort on unmount', color: 'from-blue-500/20 to-blue-600/5',   border: 'border-blue-500/20',   iconColor: '#60a5fa', tag: 'CORE' },
  { href: '/mutation',   Icon: HiPencilSquare,    label: 'useMutation',         desc: 'POST/PUT/DELETE with built-in Toast notifications', color: 'from-red-500/20 to-red-600/5',   border: 'border-red-500/20',    iconColor: '#f87171', tag: 'CORE' },
  { href: '/realtime',   Icon: HiBolt,            label: 'useRealtime',         desc: 'Auto-polling, pauses on tab hide, aborts on unmount', color: 'from-yellow-500/20 to-yellow-600/5', border: 'border-yellow-500/20', iconColor: '#fbbf24', tag: 'CORE' },
  { href: '/search',     Icon: HiMagnifyingGlass, label: 'useDebouncedFetch',   desc: 'Search with debounce delay and isDebouncing state', color: 'from-violet-500/20 to-violet-600/5', border: 'border-violet-500/20', iconColor: '#a78bfa', tag: 'ADVANCED' },
  { href: '/pagination', Icon: HiBookOpen,        label: 'usePaginatedFetch',   desc: 'Full pagination with smart response shape detection', color: 'from-cyan-500/20 to-cyan-600/5', border: 'border-cyan-500/20',   iconColor: '#22d3ee', tag: 'ADVANCED' },
  { href: '/infinite',   Icon: HiArrowPath,       label: 'useInfiniteFetch',    desc: 'Infinite scroll with loadMore and hasMore state', color: 'from-orange-500/20 to-orange-600/5', border: 'border-orange-500/20', iconColor: '#fb923c', tag: 'ADVANCED' },
  { href: '/tabs',       Icon: HiRectangleGroup,  label: 'useTabFetch',         desc: 'Tab-based fetching with per-tab cache support', color: 'from-pink-500/20 to-pink-600/5',   border: 'border-pink-500/20',   iconColor: '#e879f9', tag: 'ADVANCED' },
  { href: '/ui',         Icon: HiPaintBrush,      label: 'UI Components',       desc: 'Loader • Toast • Skeleton • EmptyState — CSS injected', color: 'from-emerald-500/20 to-emerald-600/5', border: 'border-emerald-500/20', iconColor: '#34d399', tag: 'UI' },
];

const TAG_COLORS: Record<string, string> = {
  CORE: 'bg-blue-500/20 text-blue-300',
  ADVANCED: 'bg-violet-500/20 text-violet-300',
  UI: 'bg-emerald-500/20 text-emerald-300',
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8 md:p-12">
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-violet-500/10 border border-blue-500/20 text-xs text-blue-300 font-mono mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> v1.0.0 — Local Demo Build
          </div>
          <h1 className="text-5xl font-extrabold text-white mb-4 leading-tight">react-fetch-kit</h1>
          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed mb-6">
            Batteries-included data fetching for React & Next.js.<br />
            <span className="text-slate-300">Zero config. Maximum power. Built-in UI.</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {['7 Hooks', '4 UI Components', 'Axios', 'TypeScript', 'In-memory Cache', 'Auto AbortController'].map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs text-slate-300">{tag}</span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div key={f.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }}>
              <Link href={f.href}>
                <div className={`h-full p-5 rounded-2xl bg-gradient-to-br ${f.color} border ${f.border} cursor-pointer hover:shadow-lg group transition-all`}>
                  <div className="flex items-start justify-between mb-4">
                    <f.Icon className="w-7 h-7" style={{ color: f.iconColor }} />
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TAG_COLORS[f.tag]}`}>{f.tag}</span>
                  </div>
                  <p className="font-bold text-white text-sm mb-1.5 font-mono">{f.label}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                    <span>View demo</span>
                    <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 p-6 rounded-2xl bg-[#0d0d14] border border-white/[0.06]">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2">Quick Install</p>
          <code className="font-mono text-sm text-blue-300">npm install react-fetch-kit axios</code>
        </motion.div>
      </main>
    </div>
  );
}
