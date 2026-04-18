"use client";
import { useFetch, Skeleton, EmptyState } from "react-fetch-kit";
import { PageShell } from "@/components/Layout";
import { motion } from "framer-motion";
import {
  HiArrowPath,
  HiUser,
  HiEnvelope,
  HiBriefcase,
  HiUsers,
} from "react-icons/hi2";

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
  phone: string;
}

import { API_DOCS } from "@/data/api-docs";

const CODE = `const { data, loading, error, refetch } = useFetch<User[]>(
  'https://jsonplaceholder.typicode.com/users'
);`;

export default function UseFetchPage() {
  const {
    data: users,
    loading,
    error,
    status,
    refetch,
  } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users", {
    cache: true,
    retry: 2,
  });

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="The core hook. Fetches on mount with in-memory cache, exponential-backoff retry, and automatic AbortController on unmount."
          hook="Core Hook"
          code={CODE}
          apiDoc={API_DOCS.useFetch}
          docLines={[
            { label: "Cache", value: "5 min" },
            { label: "Retry", value: "2×" },
            { label: "Status", value: status },
            { label: "Records", value: String(users?.length ?? "—") },
          ]}
        >
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={refetch}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
            >
              <HiArrowPath
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
              Refetch
            </button>
            {error && (
              <span className="text-xs text-red-400">
                Error: {error.message}
              </span>
            )}
          </div>

          <div className="space-y-2">
            {loading &&
              !users &&
              Array.from({ length: 5 }).map((_, i) => (
                <Skeleton
                  key={i}
                  height="60px"
                  color="#1a1a2e"
                  highlightColor="#252545"
                />
              ))}
            {!loading && !users?.length && (
              <EmptyState
                title="No users found"
                icon={<HiUsers className="w-12 h-12" />}
              />
            )}
            {users?.map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 p-3 rounded-xl glass"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <HiUser className="w-3 h-3 text-slate-500" />
                    <p className="text-white text-sm font-semibold truncate">
                      {user.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <HiEnvelope className="w-3 h-3 text-slate-500" />
                    <p className="text-slate-400 text-xs truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 ml-auto sm:ml-0">
                  <HiBriefcase className="w-3 h-3 text-slate-500" />
                  <p className="text-slate-500 text-[10px] hidden xs:block">
                    {user.company.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </PageShell>
      </main>
    </div>
  );
}
