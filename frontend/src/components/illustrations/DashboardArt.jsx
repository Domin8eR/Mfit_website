import { motion } from "framer-motion";
import MockFrame from "./MockFrame";

const bars = [40, 65, 50, 80, 60, 90];

export default function DashboardArt() {
  return (
    <MockFrame label="aum.summary">
      <div className="flex items-end gap-6">
        <div className="flex items-end gap-1.5 h-28 flex-1">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`flex-1 ${i === bars.length - 1 ? "bg-sapphire" : "bg-zinc-200"}`}
            />
          ))}
        </div>
        <div className="text-right">
          <div className="font-display text-2xl font-bold text-ink">₹2.4Cr</div>
          <div className="text-[10px] uppercase tracking-wider text-zinc-400 mt-1">Consolidated AUM</div>
        </div>
      </div>
    </MockFrame>
  );
}
