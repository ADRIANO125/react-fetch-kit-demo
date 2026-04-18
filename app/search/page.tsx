"use client";
import { useState } from "react";
import { useDebouncedFetch, Loader, EmptyState } from "react-fetch-kit";
import { PageShell } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { HiMagnifyingGlass, HiStar, HiTag } from "react-icons/hi2";
import { API_DOCS } from "@/data/api-docs";

interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
}
interface SearchResponse {
  products: Product[];
  total: number;
}

const CODE = `const { data, isDebouncing } = useDebouncedFetch(
  '/api/search?q=' + query, 
  { delay: 500 }
);`;

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const { data, loading, isDebouncing } = useDebouncedFetch<SearchResponse>(
    "https://dummyjson.com/products/search",
    { params: { q: query, limit: 6 }, delay: 400, minLength: 2 },
  );

  const products = (data as unknown as { products: Product[] })?.products ?? [];
  const isBusy = loading || isDebouncing;

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="Debounces the fetch trigger so requests fire only after the user stops typing. Exposes isDebouncing to show instant UI feedback."
          hook="Advanced Hook"
          code={CODE}
          apiDoc={API_DOCS.useDebouncedFetch}
          docLines={[
            { label: "Delay", value: "400ms" },
            { label: "Min Length", value: "2 chars" },
            { label: "Debouncing", value: isDebouncing ? "yes" : "no" },
            { label: "Results", value: String(products.length) },
          ]}
        >
          {/* Search input */}
          <div className="relative mb-4">
            <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products... (try 'phone', 'laptop')"
              className="w-full pl-10 pr-10 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 transition"
            />
            {isBusy && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Loader size="xs" color="#a78bfa" variant="spinner" />
              </div>
            )}
          </div>

          {/* State badges */}
          <div className="flex gap-2 mb-4">
            <span
              className={`text-[10px] px-2 py-1 rounded-full font-mono ${isDebouncing ? "bg-violet-500/20 text-violet-300" : "bg-white/[0.04] text-slate-500"}`}
            >
              isDebouncing: {String(isDebouncing)}
            </span>
            <span
              className={`text-[10px] px-2 py-1 rounded-full font-mono ${loading ? "bg-blue-500/20 text-blue-300" : "bg-white/[0.04] text-slate-500"}`}
            >
              loading: {String(loading)}
            </span>
          </div>

          {/* Results */}
          {query.length < 2 && (
            <EmptyState
              icon={<HiMagnifyingGlass className="w-12 h-12" />}
              title="Start typing to search"
              description="Minimum 2 characters"
            />
          )}
          {query.length >= 2 && !isBusy && products.length === 0 && (
            <EmptyState
              title="No products found"
              description={`No results for "${query}"`}
            />
          )}

          <div className="grid grid-cols-1 gap-2">
            <AnimatePresence mode="popLayout">
              {products.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 p-3 glass rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-10 h-10 rounded-lg object-cover bg-white/[0.05]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {p.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <HiTag className="w-3 h-3 text-slate-500" />
                      <span className="text-slate-500 text-xs">
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-violet-300 font-bold text-sm">
                      ${p.price}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      <HiStar className="w-3 h-3 text-yellow-400" />
                      <span className="text-slate-400 text-xs">{p.rating}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
