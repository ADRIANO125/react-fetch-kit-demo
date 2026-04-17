'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import {
  HiHome, HiSignal, HiPencilSquare, HiBolt,
  HiMagnifyingGlass, HiBookOpen, HiArrowPath,
  HiRectangleGroup, HiPaintBrush,
} from 'react-icons/hi2';
import Image from 'next/image';

const NAV = [
  { href: '/',           label: 'Home',            Icon: HiHome,            color: '#4f8ef7' },
  { href: '/use-fetch',  label: 'useFetch',         Icon: HiSignal,          color: '#4ade80' },
  { href: '/mutation',   label: 'useMutation',      Icon: HiPencilSquare,    color: '#f87171' },
  { href: '/realtime',   label: 'useRealtime',      Icon: HiBolt,            color: '#fbbf24' },
  { href: '/search',     label: 'useDebouncedFetch',Icon: HiMagnifyingGlass, color: '#a78bfa' },
  { href: '/pagination', label: 'usePaginatedFetch',Icon: HiBookOpen,        color: '#22d3ee' },
  { href: '/infinite',   label: 'useInfiniteFetch', Icon: HiArrowPath,       color: '#fb923c' },
  { href: '/tabs',       label: 'useTabFetch',      Icon: HiRectangleGroup,  color: '#e879f9' },
  { href: '/ui',         label: 'UI Components',    Icon: HiPaintBrush,      color: '#34d399' },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 flex flex-col border-r border-white/[0.06] bg-[#0d0d14] overflow-y-auto z-10">
      <div className="p-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center shadow-lg">
            <Image src="/logo.png" alt="Logo" width={36} height={36} className='rounded-lg' />
          </div>
          <div>
            <p className="font-bold text-sm text-white leading-none">react-fetch-kit</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Interactive Demo</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors text-sm ${
                  active ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                <item.Icon className="w-4 h-4 shrink-0" style={{ color: active ? item.color : undefined }} />
                <span className="font-medium text-xs">{item.label}</span>
                {active && (
                  <motion.div layoutId="nav-pill" className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/[0.06]">
        <p className="text-[11px] text-slate-600 text-center">v1.0.0 • Local Build</p>
      </div>
    </aside>
  );
}

import { ApiReference } from './ApiReference';
import { ApiDoc } from '../data/api-docs';

export function PageShell({
  children, title, subtitle, hook, code, docLines, apiDoc,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
  hook: string;
  code: string;
  docLines?: { label: string; value: string }[];
  apiDoc?: ApiDoc;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-8 max-w-6xl"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.07] text-xs text-blue-400 font-mono mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          {hook}
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">{subtitle}</p>
      </div>

      {/* Documentation lines */}
      {docLines && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {docLines.map((d) => (
            <div key={d.label} className="p-3 rounded-xl glass">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{d.label}</p>
              <p className="text-white text-xs font-semibold font-mono">{d.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Grid: demo + code */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-3">Live Demo</p>
          {children}
        </div>
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-3">Usage</p>
          <pre className="code-block p-5 text-xs leading-relaxed overflow-x-auto">{code}</pre>
        </div>
      </div>

      {/* API Reference */}
      {apiDoc && <ApiReference doc={apiDoc} />}
    </motion.div>
  );
}
