import { motion } from "framer-motion";
import MockFrame from "./MockFrame";

const lines = [
  { k: '"status"', v: "200", c: "text-emerald-400" },
  { k: '"documentFormat"', v: '"CAMS"', c: "text-emerald-400" },
  { k: '"isin"', v: '"INF209K01157"', c: "text-emerald-400" },
  { k: '"nav"', v: "142.87", c: "text-amber-400" },
];

export default function ApiTerminalArt() {
  return (
    <MockFrame label="api.response" dark>
      <div className="font-mono text-[11px] leading-relaxed space-y-1.5">
        {lines.map((row, i) => (
          <motion.div
            key={row.k}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="flex gap-2"
          >
            <span className="text-blue-400">{row.k}</span>
            <span className="text-zinc-600">:</span>
            <span className={row.c}>{row.v}</span>
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 0.6, duration: 1, repeat: Infinity }}
          className="inline-block w-1.5 h-3 bg-sapphire mt-1"
        />
      </div>
    </MockFrame>
  );
}
