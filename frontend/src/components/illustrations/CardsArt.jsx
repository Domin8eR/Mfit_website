import { motion } from "framer-motion";
import { CreditCard } from "lucide-react";
import MockFrame from "./MockFrame";

export default function CardsArt() {
  return (
    <MockFrame label="accounts.linked">
      <div className="relative h-44 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: (i - 1) * 8 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-44 h-28 rounded-lg border border-zinc-200 bg-white shadow-sm p-4"
            style={{ zIndex: i }}
          >
            <div className="flex items-center justify-between">
              <div className="w-6 h-4 rounded-sm bg-zinc-200" />
              <CreditCard size={14} className="text-zinc-300" />
            </div>
            <div className="mt-5 h-1.5 w-20 bg-zinc-200" />
            <div className="mt-2 h-1.5 w-14 bg-zinc-100" />
          </motion.div>
        ))}
      </div>
    </MockFrame>
  );
}
