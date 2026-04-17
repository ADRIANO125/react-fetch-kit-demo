'use client';
import { useInfiniteFetch, Loader, EmptyState } from 'react-fetch-kit';
import { Sidebar, PageShell } from '@/components/Layout';
import { motion } from 'framer-motion';
import { HiArrowDown, HiChatBubbleLeft, HiHandThumbUp } from 'react-icons/hi2';

interface Post { id: number; title: string; body: string; reactions: { likes: number }; tags: string[]; }

import { API_DOCS } from '@/data/api-docs';

const CODE = `const { data, loadMore, hasMore } = useInfiniteFetch(
  '/api/posts', 
  { pageSize: 5, dataKey: 'posts' }
);`;

export default function InfinitePage() {
  const { data: posts, loading, loadMore, hasMore, isFetchingMore } =
    useInfiniteFetch<Post>('https://dummyjson.com/posts', {
      pageSize: 5,
      dataKey: 'posts',
    });

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <PageShell
          title="useInfiniteFetch"
          subtitle="Accumulates data across loads. Exposes loadMore, hasMore, and isFetchingMore — plug directly into a 'Load More' button or IntersectionObserver."
          hook="Advanced Hook"
          code={CODE}
          apiDoc={API_DOCS.useInfiniteFetch}
          docLines={[
            { label: 'Loaded', value: String(posts.length) },
            { label: 'Has More', value: String(hasMore) },
            { label: 'Page Size', value: '5' },
            { label: 'Data Key', value: 'posts' },
          ]}
        >
          {loading && posts.length === 0 && (
            <div className="flex justify-center py-12">
              <Loader color="#fb923c" size="lg" variant="ring" />
            </div>
          )}

          {!loading && posts.length === 0 && <EmptyState title="No posts" />}

          <div className="space-y-3 mb-4">
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="glass rounded-xl p-4"
              >
                <p className="text-white text-sm font-semibold mb-1 capitalize">{post.title}</p>
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-2">{post.body}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <HiHandThumbUp className="w-3.5 h-3.5" />
                    <span>{post.reactions?.likes ?? 0}</span>
                  </div>
                  <div className="flex gap-1">
                    {post.tags?.slice(0, 2).map(t => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[10px] bg-orange-500/10 text-orange-300">{t}</span>
                    ))}
                  </div>
                  <span className="text-slate-600 text-[10px] ml-auto font-mono">#{post.id}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {posts.length > 0 && (
            <button
              onClick={loadMore}
              disabled={!hasMore || isFetchingMore}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl glass border border-orange-500/20 text-orange-300 hover:bg-orange-500/10 disabled:opacity-40 disabled:cursor-not-allowed transition text-sm font-medium"
            >
              {isFetchingMore ? (
                <Loader size="xs" color="#fb923c" variant="dots" />
              ) : hasMore ? (
                <><HiArrowDown className="w-4 h-4" /> Load More Posts</>
              ) : (
                'All posts loaded'
              )}
            </button>
          )}
        </PageShell>
      </main>
    </div>
  );
}
