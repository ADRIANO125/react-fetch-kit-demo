"use client";
import { useState } from "react";
import {
  useMutation,
  useToast,
  EmptyState,
} from "react-fetch-kit";
import { PageShell } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { HiPlus, HiTrash, HiDocumentText } from "react-icons/hi2";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

import { API_DOCS } from "@/data/api-docs";

const CODE = `const { mutate, loading } = useMutation('/api/posts', {
  method: 'POST',
  toast: { success: 'Saved!', loading: 'Saving...' }
});`;

export default function MutationPage() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const { mutate: createPost, loading: creating } = useMutation<
    Post,
    Partial<Post>
  >("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    toast: {
      success: "Post created!",
      error: "Failed to create post",
      loading: "Saving...",
    },
    onSuccess: (data) => {
      setPosts((prev) => [{ ...data, id: Date.now() }, ...prev]);
      setTitle("");
      setBody("");
    },
  });

  const { mutate: deletePost } = useMutation<unknown, void>(
    "https://jsonplaceholder.typicode.com/posts/1",
    { method: "DELETE", onSuccess: () => toast.success("Post deleted") },
  );

  const handleDelete = (id: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    deletePost();
  };

  return (
    <div className="w-full">
      <main className="py-4">
        <PageShell
          subtitle="Simple POST/PUT/PATCH/DELETE handler. Built-in toast notifications and cache invalidation support."
          hook="Core Hook"
          code={CODE}
          apiDoc={API_DOCS.useMutation}
          docLines={[
            { label: "Method", value: "POST" },
            { label: "Toast", value: "Built-in" },
            { label: "Status", value: creating ? "loading" : "idle" },
            { label: "Created", value: String(posts.length) },
          ]}
        >
          {/* Create Form */}
          <div className="glass rounded-xl p-4 mb-4 space-y-3">
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Create Post
            </p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Post body..."
              rows={2}
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 resize-none"
            />
            <button
              onClick={() =>
                title && createPost({ title, body: body || "...", userId: 1 })
              }
              disabled={creating || !title}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition"
            >
              <HiPlus className="w-4 h-4" />
              {creating ? "Creating..." : "Create Post"}
            </button>
          </div>

          {/* Posts list */}
          {posts.length === 0 && (
            <EmptyState
              icon={<HiDocumentText className="w-12 h-12" />}
              title="No posts yet"
              description="Create your first post using the form above"
            />
          )}
          <AnimatePresence>
            {posts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="glass rounded-xl p-4 mb-2 flex gap-3"
              >
                <HiDocumentText className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">
                    {post.title}
                  </p>
                  <p className="text-slate-400 text-xs mt-1 line-clamp-2">
                    {post.body}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="text-slate-500 hover:text-red-400 transition shrink-0"
                >
                  <HiTrash className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </PageShell>
      </main>
    </div>
  );
}
