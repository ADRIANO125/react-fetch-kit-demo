'use client';
import { ApiDoc, DocProp } from '../data/api-docs';
import { motion } from 'framer-motion';

function PropertyTable({ title, props }: { title: string; props: DocProp[] }) {
  return (
    <div className="mb-10">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
        {title}
      </h3>
      <div className="overflow-x-auto rounded-xl border border-white/[0.06] bg-[#0d0d14]/50 backdrop-blur-md">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Property</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Type</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Default</th>
              <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {props.map((p) => (
              <tr key={p.name} className="hover:bg-white/[0.01] transition-colors">
                <td className="px-4 py-3.5">
                  <span className="text-blue-400 font-mono text-xs font-bold">{p.name}</span>
                </td>
                <td className="px-4 py-3.5">
                  <code className="text-[11px] text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded font-mono">
                    {p.type}
                  </code>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-slate-500 font-mono text-[11px]">{p.default || '—'}</span>
                </td>
                <td className="px-4 py-3.5 text-slate-400 text-xs leading-relaxed">
                  {p.desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ApiReference({ doc }: { doc: ApiDoc }) {
  if (!doc) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-16 pt-16 border-t border-white/[0.06]"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">API Reference</h2>
        <p className="text-slate-500 text-sm">Detailed breakdown of all available options and returned states.</p>
      </div>

      {doc.options && <PropertyTable title="Hook Options" props={doc.options} />}
      {doc.returns && <PropertyTable title="Return Object" props={doc.returns} />}
    </motion.div>
  );
}
