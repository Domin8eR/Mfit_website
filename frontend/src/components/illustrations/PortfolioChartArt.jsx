import { motion } from "framer-motion";
import MockFrame from "./MockFrame";

const segments = [
  { label: "PMS", value: 42, color: "#004EEB" },
  { label: "AIF", value: 28, color: "#09090B" },
  { label: "Mutual Funds", value: 18, color: "#A5B4FC" },
  { label: "Others", value: 12, color: "#E4E4E7" },
];

export default function PortfolioChartArt() {
  return (
    <MockFrame label="portfolio.mix">
      <div className="flex items-center gap-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-28 h-28 rounded-full shrink-0"
          style={{
            background: "conic-gradient(#004EEB 0% 42%, #09090B 42% 70%, #A5B4FC 70% 88%, #E4E4E7 88% 100%)",
          }}
        >
          <div className="absolute inset-3 rounded-full bg-white flex items-center justify-center">
            <span className="font-display font-bold text-sm text-ink">130+</span>
          </div>
        </motion.div>
        <div className="space-y-2.5 flex-1">
          {segments.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between text-xs"
            >
              <span className="flex items-center gap-2 text-zinc-600">
                <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                {s.label}
              </span>
              <span className="font-mono text-zinc-400">{s.value}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </MockFrame>
  );
}
