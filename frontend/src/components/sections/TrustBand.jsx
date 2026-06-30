import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
import CountUp from "../CountUp";

const clients = [
  "Anand Rathi", "Barclays", "Tata Capital", "Godrej Capital", "Yes bank", "Angel Wealth", "Client Associates",
  "Kotak Bank", "Fisdom", "Avendus", "Asset Vantage", "Waterfield Advisors", "Sanctum Wealth",
  "Centrum", "Incred",
];

const stats = [
  { value: "40+", label: "Enterprise Clients" },
  { value: "100M+", label: "Documents Processed" },
  { value: "99.9%", label: "Parsing Accuracy" },
  { value: "1,000+", label: "Supported Formats" },
];

function getInitials(name) {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function TrustBand() {
  return (
    <>
      <section data-testid="clients-marquee" className="py-16 border-y border-zinc-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.p
            {...fadeUp}
            className="text-center text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium mb-10"
          >
            Trusted by leading wealth management firms in India
          </motion.p>
        </div>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...clients, ...clients, ...clients].map((c, i) => (
              <span key={i} className="inline-flex flex-col items-center gap-2.5 mx-10 group">
                <span className="w-10 h-10 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-500 flex items-center justify-center font-display font-bold text-xs group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-colors">
                  {getInitials(c)}
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-zinc-400 group-hover:text-ink transition-colors">
                  {c}
                </span>
              </span>
            ))}
            <span className="inline-flex flex-col items-center gap-2.5 mx-10">
              <span className="w-10 h-10 rounded-md bg-blue-50 border border-blue-100 text-sapphire flex items-center justify-center font-display font-bold text-xs">
                +
              </span>
              <span className="font-display text-sm sm:text-base font-semibold text-sapphire">
                30 more
              </span>
            </span>
          </div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
      </section>

      <section data-testid="stats-band" className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className={`py-12 sm:py-16 px-6 border-zinc-800 ${
                  i < 3 ? "lg:border-r" : ""
                } ${i < 2 ? "border-b lg:border-b-0" : ""} ${
                  i % 2 === 0 && i < 2 ? "border-r lg:border-r" : ""
                }`}
              >
                <CountUp
                  value={s.value}
                  className="block font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter"
                />
                <div className="mt-3 text-xs sm:text-sm uppercase tracking-[0.18em] text-zinc-400">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
