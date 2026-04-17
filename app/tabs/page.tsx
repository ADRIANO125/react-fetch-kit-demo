'use client';
import { useTabFetch, Skeleton, EmptyState } from 'react-fetch-kit';
import { Sidebar, PageShell } from '@/components/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { HiUser, HiDocumentText, HiCheckCircle } from 'react-icons/hi2';

const TABS = [
  { key: 'users',  url: 'https://jsonplaceholder.typicode.com/users?_limit=8',  label: 'Users',  icon: HiUser },
  { key: 'posts',  url: 'https://jsonplaceholder.typicode.com/posts?_limit=8',  label: 'Posts',  icon: HiDocumentText },
  { key: 'todos',  url: 'https://jsonplaceholder.typicode.com/todos?_limit=8',  label: 'Todos',  icon: HiCheckCircle },
];

import { API_DOCS } from '@/data/api-docs';

const CODE = `const { data, setTab } = useTabFetch({
  tabs: [
    { key: 'users', url: '/api/users', label: 'Users' },
    { key: 'posts', url: '/api/posts', label: 'Posts' }
  ]
});`;

type AnyItem = Record<string, unknown>;

export default function TabsPage() {
  const { data, loading, activeTab, setTab } = useTabFetch<AnyItem[]>({
    tabs: TABS,
    defaultTab: 'users',
    cacheEachTab: true,
  });

  const items = Array.isArray(data) ? data : [];

  const renderItem = (item: AnyItem, i: number) => {
    const tab = TABS.find(t => t.key === activeTab);
    const Icon = tab?.icon ?? HiDocumentText;

    if (activeTab === 'users') {
      return (
        <motion.div key={String(item.id)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-3 p-3 glass rounded-xl">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {String(item.name ?? '?').charAt(0)}
          </div>
          <div>
            <p className="text-white text-sm font-semibold">{String(item.name)}</p>
            <p className="text-slate-400 text-xs">{String(item.email)}</p>
          </div>
        </motion.div>
      );
    }
    if (activeTab === 'todos') {
      return (
        <motion.div key={String(item.id)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-3 p-3 glass rounded-xl">
          <HiCheckCircle className={`w-4 h-4 shrink-0 ${item.completed ? 'text-green-400' : 'text-slate-600'}`} />
          <p className={`text-sm ${item.completed ? 'text-slate-400 line-through' : 'text-white'}`}>{String(item.title)}</p>
        </motion.div>
      );
    }
    return (
      <motion.div key={String(item.id)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="p-3 glass rounded-xl">
        <p className="text-white text-sm font-semibold mb-1 capitalize">{String(item.title)}</p>
        <p className="text-slate-400 text-xs line-clamp-2">{String(item.body)}</p>
      </motion.div>
    );
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <PageShell
          title="useTabFetch"
          subtitle="Fetches different data per tab. Each tab is cached individually so switching back doesn't re-fetch. Works with any number of tabs."
          hook="Advanced Hook"
          code={CODE}
          apiDoc={API_DOCS.useTabFetch}
          docLines={[
            { label: 'Active Tab', value: activeTab },
            { label: 'Cache', value: 'per-tab' },
            { label: 'Loading', value: String(loading) },
            { label: 'Items', value: String(items.length) },
          ]}
        >
          {/* Tab Bar */}
          <div className="flex gap-1 p-1 rounded-xl bg-white/[0.04] mb-4">
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition relative ${
                  activeTab === tab.key ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeTab === tab.key && (
                  <motion.div layoutId="tab-bg" className="absolute inset-0 bg-white/[0.08] rounded-lg" />
                )}
                <tab.icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="space-y-2">
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} height="52px" color="#1a1a2e" highlightColor="#252545" />
            ))}
            {!loading && items.length === 0 && <EmptyState title="No data" />}
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                {items.map((item, i) => renderItem(item, i))}
              </motion.div>
            </AnimatePresence>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
