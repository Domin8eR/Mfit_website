import { motion } from "framer-motion";
import MockFrame from "./MockFrame";

const nodes = [
  { x: 30, y: 35, label: "NY" },
  { x: 70, y: 25, label: "LON" },
  { x: 50, y: 60, label: "SG" },
  { x: 80, y: 65, label: "DXB" },
  { x: 20, y: 70, label: "MUM" },
];

export default function GlobeArt() {
  return (
    <MockFrame label="global.custody">
      <div className="relative h-48 flex items-center justify-center">
        <div className="absolute w-40 h-40 rounded-full border border-zinc-200" />
        <div className="absolute w-28 h-28 rounded-full border border-zinc-200" />
        <div className="absolute w-16 h-16 rounded-full border border-zinc-200" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.map((n, i) => (
            <motion.line
              key={n.label}
              x1="50"
              y1="50"
              x2={n.x}
              y2={n.y}
              stroke="#004EEB"
              strokeWidth="0.4"
              strokeOpacity="0.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            />
          ))}
        </svg>
        {nodes.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="absolute flex flex-col items-center gap-1"
            style={{ left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%, -50%)" }}
          >
            <span className="w-2 h-2 rounded-full bg-sapphire" />
            <span className="text-[9px] font-mono text-zinc-400">{n.label}</span>
          </motion.div>
        ))}
        <div
          className="absolute w-2.5 h-2.5 rounded-full bg-ink"
          style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}
        />
      </div>
    </MockFrame>
  );
}
