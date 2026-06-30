import { motion } from "framer-motion";
import { FileText, ArrowRight } from "lucide-react";
import MockFrame from "./MockFrame";

const rows = [70, 90, 55, 80, 40];
const fields = ["isin", "nav", "units", "amount"];

export default function DocumentParseArt() {
  return (
    <MockFrame label="parse.preview">
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex-1 border border-zinc-200 bg-zinc-50 p-4">
          <FileText size={18} className="text-zinc-400 mb-3" strokeWidth={1.5} />
          <div className="space-y-2">
            {rows.map((w, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                whileInView={{ width: `${w}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-1.5 bg-zinc-200"
              />
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <ArrowRight size={18} className="text-sapphire shrink-0" />
        </motion.div>
        <div className="flex-1 border border-zinc-200 p-4">
          <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 mb-3">JSON</div>
          <div className="space-y-1.5">
            {fields.map((k, i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center justify-between text-[10px] font-mono"
              >
                <span className="text-sapphire">{k}</span>
                <span className="h-1.5 w-10 bg-zinc-200" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MockFrame>
  );
}
