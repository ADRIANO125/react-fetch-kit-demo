'use client';
import { useState } from 'react';
import { Loader, ToastContainer, useToast, Skeleton, EmptyState } from 'react-fetch-kit';
import { PageShell } from '@/components/Layout';
import {
  HiCheckCircle, HiXCircle, HiInformationCircle,
  HiExclamationTriangle, HiArrowPath, HiInboxStack
} from 'react-icons/hi2';

import { API_DOCS } from '@/data/api-docs';
import { ApiReference } from '@/components/ApiReference';

const CODE = `// 1. Loader
<Loader variant="spinner" size="md" />

// 2. Toast
const { toast } = useToast();
toast.success('Done!');

// 3. Skeleton
<Skeleton variant="card" />

// 4. EmptyState
<EmptyState title="Nothing here" />`;

const LOADER_VARIANTS = [
  { variant: 'spinner' as const, color: '#4f8ef7', label: 'spinner' },
  { variant: 'ring' as const, color: '#a78bfa', label: 'ring' },
  { variant: 'dots' as const, color: '#4ade80', label: 'dots' },
  { variant: 'pulse' as const, color: '#fb923c', label: 'pulse' },
];

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export default function UIPage() {
  const { toast } = useToast();
  const [showEmpty, setShowEmpty] = useState(false);
  const [skeletonColor, setSkeletonColor] = useState('#1e1e2e');

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="Four ready-to-use components that inject their CSS automatically — no stylesheet imports needed. All accept any CSS color value."
          hook="UI Components"
          code={CODE}
          docLines={[
            { label: 'Loader vars', value: '4' },
            { label: 'Loader sizes', value: '5 (xs→xl)' },
            { label: 'Toast types', value: '5' },
            { label: 'CSS', value: 'auto-inject' },
          ]}
        >
          <div className="space-y-6">

            {/* Loader */}
            <div className="glass rounded-2xl p-5">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-4">Loader — 4 Variants</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {LOADER_VARIANTS.map(({ variant, color, label }) => (
                  <div key={variant} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <Loader variant={variant} color={color} size="md" />
                    <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest">{label}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-4">Sizes (spinner)</p>
              <div className="flex flex-wrap items-end justify-between sm:justify-start gap-4 sm:gap-8 bg-white/[0.02] p-4 rounded-xl border border-white/[0.04]">
                {SIZES.map((size) => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <Loader size={size} color="#60a5fa" variant="spinner" />
                    <span className="text-[10px] font-mono text-slate-500">{size}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Toast */}
            <div className="glass rounded-2xl p-5">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Toast — 5 Types</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {[
                  { fn: () => toast.success('Operation successful!'), label: 'success', Icon: HiCheckCircle, color: '#4ade80' },
                  { fn: () => toast.error('Something went wrong!'), label: 'error', Icon: HiXCircle, color: '#f87171' },
                  { fn: () => toast.info('Here is some info.'), label: 'info', Icon: HiInformationCircle, color: '#60a5fa' },
                  { fn: () => toast.warning('Please be careful!'), label: 'warning', Icon: HiExclamationTriangle, color: '#fbbf24' },
                  { fn: () => toast.loading('Processing request...'), label: 'loading', Icon: HiArrowPath, color: '#a78bfa' },
                  { fn: () => toast.dismiss(), label: 'dismiss', Icon: HiXCircle, color: '#f87171' },
                ].map(({ fn, label, Icon, color }) => (
                  <button key={label} onClick={fn}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.05] text-[13px] text-slate-300 transition-all active:scale-95 group overflow-hidden"
                  >
                    <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:rotate-12" style={{ color }} />
                    <span className="truncate">toast.{label}()</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Skeleton */}
            <div className="glass rounded-2xl p-5">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Skeleton</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton variant="circle" height="48px" color="#1e1e2e" highlightColor="#2a2a40" />
                  <div className="flex-1 space-y-2">
                    <Skeleton height="14px" width="60%" color="#1e1e2e" highlightColor="#2a2a40" />
                    <Skeleton height="10px" width="80%" color="#1e1e2e" highlightColor="#2a2a40" />
                  </div>
                </div>
                <Skeleton variant="card" color="#1e1e2e" highlightColor="#2a2a40" />
              </div>
            </div>

            {/* EmptyState */}
            <div className="glass rounded-2xl p-5">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">EmptyState</p>
              <button onClick={() => setShowEmpty(!showEmpty)}
                className="mb-3 px-3 py-1.5 rounded-lg bg-white/[0.05] text-slate-300 text-xs hover:bg-white/[0.09] transition"
              >
                Toggle
              </button>
              {showEmpty && (
                <EmptyState
                  icon={<HiInboxStack className="w-12 h-12" />}
                  title="Nothing found"
                  description="Try adjusting your filters or add new data"
                  action={
                    <button onClick={() => setShowEmpty(false)} className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm transition">
                      Dismiss
                    </button>
                  }
                />
              )}
            </div>

            {/* API References */}
            <div className="mt-12 space-y-12">
              <section id="docs-loader">
                <ApiReference doc={API_DOCS.Loader} />
              </section>
              <section id="docs-skeleton">
                <ApiReference doc={API_DOCS.Skeleton} />
              </section>
              <section id="docs-empty">
                <ApiReference doc={API_DOCS.EmptyState} />
              </section>
            </div>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
