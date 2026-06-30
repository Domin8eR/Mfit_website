import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import MockFrame from "./MockFrame";

const rows = [
  ["Symbol", "RELIANCE"],
  ["Qty", "120"],
  ["Price", "₹2,847.50"],
  ["Brokerage", "₹42.10"],
];

export default function ReceiptArt() {
  return (
    <MockFrame label="contract.note">
      <div className="flex items-start justify-between mb-4">
        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Trade Confirmation</div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-1 text-emerald-600 text-[10px] font-semibold"
        >
          <CheckCircle2 size={12} />
          Reconciled
        </motion.div>
      </div>
      <div className="border-t border-dashed border-zinc-200">
        {rows.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between py-2.5 border-b border-dashed border-zinc-200 text-xs"
          >
            <span className="text-zinc-500">{k}</span>
            <span className="font-mono text-ink font-medium">{v}</span>
          </motion.div>
        ))}
      </div>
    </MockFrame>
  );
}
