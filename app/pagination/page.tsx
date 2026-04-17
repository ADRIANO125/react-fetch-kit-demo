'use client';
import { usePaginatedFetch, Skeleton, EmptyState } from 'react-fetch-kit';
import { Sidebar, PageShell } from '@/components/Layout';
import { motion } from 'framer-motion';
import { HiChevronLeft, HiChevronRight, HiUser, HiEnvelope } from 'react-icons/hi2';

interface ReqResUser { id: number; email: string; first_name: string; last_name: string; avatar: string; }

import { API_DOCS } from '@/data/api-docs';

const CODE = `const { data, page, nextPage, prevPage } = usePaginatedFetch(
  '/api/users', 
  { pageSize: 10 }
);`;

export default function PaginationPage() {
  const { data: users, loading, page, totalPages, total, hasNextPage, hasPrevPage, nextPage, prevPage, goToPage } =
    usePaginatedFetch<ReqResUser>('https://reqres.in/api/users', {
      pageSize: 4,
      limitParam: 'per_page',
    });

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <PageShell
          title="usePaginatedFetch"
          subtitle="Full pagination with smart response-shape detection. Supports { data, meta }, { items, total }, or plain arrays automatically."
          hook="Advanced Hook"
          code={CODE}
          apiDoc={API_DOCS.usePaginatedFetch}
          docLines={[
            { label: 'Page', value: `${page} / ${totalPages || '?'}` },
            { label: 'Total', value: String(total || '—') },
            { label: 'Per Page', value: '4' },
            { label: 'Loading', value: String(loading) },
          ]}
        >
          {/* User Cards */}
          <div className="space-y-2 mb-4">
            {loading && Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} height="64px" color="#1a1a2e" highlightColor="#252545" />
            ))}
            {!loading && !users?.length && <EmptyState title="No users" />}
            {users?.map((u, i) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 p-3 glass rounded-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u.avatar} alt={u.first_name} className="w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <HiUser className="w-3 h-3 text-slate-500" />
                    <p className="text-white text-sm font-semibold">{u.first_name} {u.last_name}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <HiEnvelope className="w-3 h-3 text-slate-500" />
                    <p className="text-slate-400 text-xs">{u.email}</p>
                  </div>
                </div>
                <span className="text-slate-600 text-xs font-mono">#{u.id}</span>
              </motion.div>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between glass rounded-xl p-3">
            <button
              onClick={prevPage}
              disabled={!hasPrevPage || loading}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm transition"
            >
              <HiChevronLeft className="w-4 h-4" /> Prev
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages || 0 }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => goToPage(p)}
                  className={`w-7 h-7 rounded-lg text-xs font-medium transition ${
                    p === page ? 'bg-cyan-500 text-white' : 'bg-white/[0.05] text-slate-400 hover:bg-white/[0.09]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              onClick={nextPage}
              disabled={!hasNextPage || loading}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm transition"
            >
              Next <HiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
