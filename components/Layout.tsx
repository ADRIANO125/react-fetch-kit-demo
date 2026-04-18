'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { type ReactNode, useRef, useState, useEffect } from 'react';
import {
  HiHome, HiSignal, HiPencilSquare, HiBolt,
  HiMagnifyingGlass, HiBookOpen, HiArrowPath,
  HiRectangleGroup, HiPaintBrush,
} from 'react-icons/hi2';
import Image from 'next/image';
import { BackgroundEffects } from './BackgroundEffects';

const FEATURES = [
  { href: '/use-fetch',  Icon: HiSignal,          label: 'useFetch',            color: 'from-blue-500/20 to-blue-600/5',   border: 'border-blue-500/20',   iconColor: '#60a5fa' },
  { href: '/mutation',   Icon: HiPencilSquare,    label: 'useMutation',         color: 'from-red-500/20 to-red-600/5',   border: 'border-red-500/20',    iconColor: '#f87171' },
  { href: '/realtime',   Icon: HiBolt,            label: 'useRealtime',         color: 'from-yellow-500/20 to-yellow-600/5', border: 'border-yellow-500/20', iconColor: '#fbbf24' },
  { href: '/search',     Icon: HiMagnifyingGlass, label: 'useDebouncedFetch',   color: 'from-violet-500/20 to-violet-600/5', border: 'border-violet-500/20', iconColor: '#a78bfa' },
  { href: '/pagination', Icon: HiBookOpen,        label: 'usePaginatedFetch',   color: 'from-cyan-500/20 to-cyan-600/5', border: 'border-cyan-500/20',   iconColor: '#22d3ee' },
  { href: '/infinite',   Icon: HiArrowPath,       label: 'useInfiniteFetch',    color: 'from-orange-500/20 to-orange-600/5', border: 'border-orange-500/20', iconColor: '#fb923c' },
  { href: '/tabs',       Icon: HiRectangleGroup,  label: 'useTabFetch',         color: 'from-pink-500/20 to-pink-600/5',   border: 'border-pink-500/20',   iconColor: '#e879f9' },
  { href: '/ui',         Icon: HiPaintBrush,      label: 'UI Components',       color: 'from-emerald-500/20 to-emerald-600/5', border: 'border-emerald-500/20', iconColor: '#34d399' },
];

function SpotlightCard({ children, active, color }: { children: ReactNode, active?: boolean, color?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={onMouseMove}
      className={`
        group spotlight-card flex items-center gap-3.5 px-6 py-4.5 rounded-lg transition-all shrink-0 z-10
        ${active ? 'border-white/20' : 'hover:border-white/10'}
      `}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.06),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </div>
  );
}

// Shorthand for useTemplate
function useTemplate(strings: TemplateStringsArray, ...values: any[]) {
  return useTransform(values, (v) => {
    return strings.reduce((acc, str, i) => acc + str + (v[i] ?? ''), '');
  });
}

export function GlobalHeroHeader() {
  const pathname = usePathname();
  
  return (
    <div className="relative w-full pt-20 pb-16 overflow-hidden">
      <BackgroundEffects />
      
      <div className="max-w-[1400px] mx-auto px-6 text-center relative z-10">
        {/* Floating Logo Branding */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-12"
        >
          <Link href="/">
            <div className="group glass p-1.5 rounded-2xl flex items-center gap-4 pr-6 hover:bg-white/[0.04] transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.03)] border-white/5">
              <div className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10 group-hover:rotate-6 transition-transform">
                <Image src="/logo.png" alt="Logo" width={28} height={28} className='rounded-lg'/>
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-white tracking-tight uppercase letter-spacing-1">react-fetch-kit</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <p className="text-[10px] text-slate-500 font-mono font-bold tracking-widest">PRODUCTION READY v0.1.0</p>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Cinematic Hero Title */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="mb-10 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-7xl md:text-9xl font-black text-white mb-6 sm:mb-8 tracking-tighter leading-none text-glow">
            Fetcher<br/>
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">Optimized.</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-xl max-w-xl mx-auto leading-relaxed font-medium opacity-60 px-4">
            The next generation of data fetching hooks for React. <br className="hidden sm:block" />
            Built for speed, styled for impact.
          </p>
        </motion.div>

        {/* Premium Tab Navigation Portal */}
        <div className="glass p-2 rounded-[0.5rem] inline-flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar shadow-3xl">
          {FEATURES.map((f) => {
            const active = pathname === f.href;
            return (
              <Link key={f.href} href={f.href} className="relative group shrink-0">
                <SpotlightCard active={active} color={f.color}>
                  <f.Icon className={`w-5 h-5 transition-all duration-300 ${active ? 'scale-110' : 'group-hover:scale-110 opacity-60'}`} style={{ color: active ? '#fff' : f.iconColor }} />
                  <span className={`text-[13px]  font-bold tracking-tight transition-colors ${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
                    {f.label.replace('use', '')}
                  </span>

                  {active && (
                    <motion.div
                      layoutId="active-pill-aura"
                      className={`absolute inset-0 rounded-[0.5rem] bg-gradient-to-br ${f.color} shadow-lg`}
                      transition={{ type: "spring", bounce: 0.22, duration: 0.6 }}
                    />
                  )}
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Navbar() { return null; }
export function Sidebar() { return null; }

import { ApiReference } from './ApiReference';
import { ApiDoc } from '../data/api-docs';

export function PageShell({
  children, subtitle, hook, code, docLines, apiDoc,
}: {
  children: ReactNode;
  title?: string;
  subtitle: string;
  hook: string;
  code: string;
  docLines?: { label: string; value: string }[];
  apiDoc?: ApiDoc;
}) {
  const [activeTab, setActiveTab] = useState<'preview' | 'docs'>('preview');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="px-4 sm:px-8 pb-20 w-full max-w-[1400px] mx-auto"
    >
      <div className="glass rounded-2xl border-white/5 shadow-2xl overflow-hidden">
        {/* Page Header Area */}
        <div className="p-6 sm:p-10 pb-0">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/[0.03]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-300 font-bold uppercase tracking-widest mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                {hook}
              </div>
              <p className="text-slate-400 text-base leading-relaxed max-w-2xl font-medium">{subtitle}</p>
            </div>

            {docLines && (
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 lg:gap-3">
                {docLines.map((d) => (
                  <div key={d.label} className="px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex flex-col gap-1 min-w-0 sm:min-w-[120px]">
                    <span className="text-[8px] text-slate-500 uppercase font-black tracking-widest">{d.label}</span>
                    <span className="text-white text-[11px] sm:text-xs font-bold font-mono truncate">{d.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Internal Tab Navigator */}
          <div className="flex gap-1 p-1 bg-black/20 rounded-xl w-full my-8 border border-white/5">
            {[
              { id: 'preview', label: 'Interactive Preview', icon: HiSignal },
              { id: 'docs', label: 'Developer Guide', icon: HiBookOpen },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`
                    relative flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300
                    ${active ? 'text-white' : 'text-slate-500 hover:text-slate-300'}
                  `}
                >
                  {active && (
                    <motion.div
                      layoutId="subtab-bg"
                      className="absolute inset-0 bg-white/[0.06] border border-white/[0.1] rounded-lg shadow-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <tab.icon className={`w-3.5 h-3.5 ${active ? 'text-blue-400' : ''}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="p-6 sm:p-10 pt-0 bg-white/[0.01]">
          <AnimatePresence mode="wait">
            {activeTab === 'preview' ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-5 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                  <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em]">Experience Platform</p>
                </div>
                <div className="w-full">
                  {children}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="docs"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-12"
              >
                {/* Usage Section */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1.5 h-5 bg-violet-500 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
                    <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em]">Quick Implementation</p>
                  </div>
                  <pre className="code-block p-8 !text-sm leading-relaxed overflow-x-auto border-white/10">
                    {code}
                  </pre>
                </section>

                {/* API Reference Section */}
                {apiDoc && (
                  <section className="pt-8 border-t border-white/[0.03]">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-1.5 h-5 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                      <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em]">Interactive Documentation</p>
                    </div>
                    <ApiReference doc={apiDoc} />
                  </section>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
