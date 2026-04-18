'use client';
import { usePaginatedFetch, Skeleton, EmptyState } from 'react-fetch-kit';
import { PageShell } from '@/components/Layout';
import { AnimatePresence, motion } from 'framer-motion';
import { HiChevronLeft, HiChevronRight, HiUser, HiEnvelope, HiIdentification } from 'react-icons/hi2';

interface DummyUser { id: number; firstName: string; lastName: string; email: string; image: string; company: { name: string } };

import { API_DOCS } from '@/data/api-docs';

const CODE = `const { data, page, nextPage, prevPage } = usePaginatedFetch(
  'https://dummyjson.com/users', 
  { 
    pageSize: 4, 
    pageParam: 'skip',
    limitParam: 'limit',
    useOffset: true 
  }
);`;

export default function PaginationPage() {
  const { data: users, loading, page, totalPages, total, hasNextPage, hasPrevPage, nextPage, prevPage, goToPage } =
    usePaginatedFetch<DummyUser>('https://dummyjson.com/users', {
      pageSize: 4,
      pageParam: 'skip',
      limitParam: 'limit',
      useOffset: true,
    });

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="Stable pagination demo using DummyJSON. Supports offset-based APIs (skip/limit) and smart array detection automatically."
          hook="Advanced Hook"
          code={CODE}
          apiDoc={API_DOCS.usePaginatedFetch}
          docLines={[
            { label: 'Page', value: `${page} / ${totalPages || '?'}` },
            { label: 'Total', value: String(total || '—') },
            { label: 'Per Page', value: '4' },
            { label: 'Mode', value: 'Offset-Based' },
          ]}
        >
          {/* User Cards Container with Stale-While-Revalidate Overlay */}
          <div className="relative min-h-[380px] mb-6">
            {/* The Data Layer (Blurry when loading) */}
            <div className={`space-y-3 w-full transition-all duration-500 ${loading ? 'opacity-20 blur-md pointer-events-none scale-[0.98]' : 'opacity-100 blur-0 scale-100'}`}>
              {!users?.length && !loading ? (
                <EmptyState title="No users found" description="The API might be temporarily unavailable." />
              ) : (
                (users || Array.from({ length: 4 })).map((u, i) => (
                  <div
                    key={typeof u === 'object' ? (u as any).id : i}
                    className="flex items-center gap-4 p-4 glass rounded-xl border border-white/[0.03]"
                  >
                    {typeof u === 'object' ? (
                      <>
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/[0.05] border border-white/10 shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={(u as any).image} alt={(u as any).firstName} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-white text-sm font-bold truncate">{(u as any).firstName} {(u as any).lastName}</p>
                            <span className="px-1.5 py-0.5 rounded-md bg-white/[0.05] text-[9px] text-slate-500 font-mono">ID: {(u as any).id}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <HiEnvelope className="w-3.5 h-3.5 text-blue-400/60" />
                            <p className="text-slate-400 text-xs truncate">{(u as any).email}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <HiIdentification className="w-3.5 h-3.5 text-slate-500" />
                            <p className="text-slate-500 text-[10px] truncate">{(u as any).company?.name}</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-[52px]" /> // Spacer for initial load
                    )}
                  </div>
                ))
              )}
            </div>

            {/* The Loading Overlay Layer */}
            <AnimatePresence>
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 space-y-3 pointer-events-none"
                >
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                      <Skeleton width="48px" height="48px" borderRadius="100%" color="#1a1a2e" highlightColor="#252545" />
                      <div className="flex-1 space-y-2">
                        <Skeleton width="40%" height="16px" color="#1a1a2e" highlightColor="#252545" />
                        <Skeleton width="70%" height="12px" color="#1a1a2e" highlightColor="#252545" />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between glass rounded-xl p-2 sm:p-3 border border-white/[0.05]">
            <button
              onClick={prevPage}
              disabled={!hasPrevPage || loading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] active:scale-95 disabled:opacity-20 disabled:cursor-not-allowed text-white text-xs font-bold transition-all"
            >
              <HiChevronLeft className="w-4 h-4" /> Prev
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/20 border border-white/5">
               <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Page</span>
               <span className="text-white text-xs font-black font-mono">{page}</span>
               <span className="text-slate-700 text-[10px] font-bold">/</span>
               <span className="text-slate-400 text-xs font-black font-mono">{totalPages}</span>
            </div>

            <button
              onClick={nextPage}
              disabled={!hasNextPage || loading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] active:scale-95 disabled:opacity-20 disabled:cursor-not-allowed text-white text-xs font-bold transition-all"
            >
              Next <HiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
