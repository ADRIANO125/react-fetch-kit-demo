"use client";
import { useRealtime } from "react-fetch-kit";
import { PageShell } from "@/components/Layout";
import { motion } from "framer-motion";
import { HiPlay, HiPause, HiBolt, HiClock, HiSignal } from "react-icons/hi2";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

import { API_DOCS } from "@/data/api-docs";

const CODE = `const { data, isPolling, stop, resume } = useRealtime('/api/feed', {
  every: 3000 // Poll every 3s
});`;

export default function RealtimePage() {
  const { data, loading, isPolling, stop, resume } = useRealtime<Post>(
    "https://jsonplaceholder.typicode.com/posts/1",
    { every: 3000 },
  );

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="Polls an endpoint on a timer. Automatically pauses when the tab is hidden to save bandwidth, and aborts on component unmount."
          hook="Core Hook"
          code={CODE}
          apiDoc={API_DOCS.useRealtime}
          docLines={[
            { label: "Interval", value: "3 000ms" },
            { label: "Status", value: loading ? "fetching" : "idle" },
            { label: "Polling", value: isPolling ? "active" : "paused" },
            { label: "Auto-pause", value: "on tab hide" },
          ]}
        >
          {/* Controls */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={isPolling ? stop : resume}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${isPolling
                  ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500/30"
                  : "bg-green-500/20 text-green-300 border border-green-500/30 hover:bg-green-500/30"
                }`}
            >
              {isPolling ? (
                <HiPause className="w-4 h-4" />
              ) : (
                <HiPlay className="w-4 h-4" />
              )}
              {isPolling ? "Stop Polling" : "Resume Polling"}
            </button>
            <div
              className={`flex items-center gap-1.5 text-xs ${isPolling ? "text-green-400" : "text-slate-500"}`}
            >
              <span
                className={`w-2 h-2 rounded-full ${isPolling ? "bg-green-400 animate-pulse" : "bg-slate-600"}`}
              />
              {isPolling ? "Live" : "Paused"}
            </div>
          </div>

          {/* Signal animation */}
          <div className="relative glass rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <HiSignal
                  className={`w-6 h-6 text-yellow-400 ${isPolling ? "animate-pulse" : "opacity-30"}`}
                />
              </div>
              <p className="text-white font-semibold text-sm">Live Data Feed</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-slate-500 font-mono ml-auto">
                polling every 3s
              </span>
            </div>

            {loading && !data && (
              <div className="space-y-2">
                <div className="h-3 bg-white/[0.05] rounded animate-pulse w-3/4" />
                <div className="h-3 bg-white/[0.05] rounded animate-pulse w-full" />
                <div className="h-3 bg-white/[0.05] rounded animate-pulse w-2/3" />
              </div>
            )}

            {data && (
              <motion.div
                key={JSON.stringify(data)}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <HiBolt className="w-4 h-4 text-yellow-400" />
                  <p className="text-white font-bold text-sm">{data.title}</p>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {data.body}
                </p>
                <div className="flex items-center gap-1.5 mt-4 text-slate-500 text-xs">
                  <HiClock className="w-3 h-3" />
                  <span>Last updated: {new Date().toLocaleTimeString()}</span>
                </div>
              </motion.div>
            )}
          </div>

          <div className="glass rounded-xl p-3 text-xs text-slate-400 leading-relaxed">
            <p>
              <span className="text-yellow-300 font-semibold">
                Built-in behaviors:
              </span>{" "}
              Auto-aborts on unmount • Pauses when tab is hidden • Resumes on
              tab focus
            </p>
          </div>
        </PageShell>
      </main>
    </div>
  );
}
