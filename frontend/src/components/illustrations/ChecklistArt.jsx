import { motion } from "framer-motion";
import { Check } from "lucide-react";
import MockFrame from "./MockFrame";

const items = [
  "Contract note ingested",
  "Brokerage reconciled",
  "Capital gains categorised",
  "Trail report generated",
];

export default function ChecklistArt() {
  return (
    <MockFrame label="reconciliation.queue">
      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="flex items-center gap-3"
          >
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.2 }}
              className="w-5 h-5 rounded-full bg-sapphire flex items-center justify-center shrink-0"
            >
              <Check size={12} className="text-white" strokeWidth={3} />
            </motion.span>
            <span className="text-sm text-zinc-600">{item}</span>
          </motion.div>
        ))}
      </div>
    </MockFrame>
  );
}
