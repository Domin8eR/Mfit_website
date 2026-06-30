import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

const clients = [
  "Anand Rathi","Barclays", "Tata Capital", "Godrej Capital", "Yes bank", "Angel Wealth", "Client Associates",
  "Kotak Bank", "Fisdom", "Avendus", "Asset Vantage", "Waterfield Advisors", "Sanctum Wealth",
  "Centrum", "Incred", 
];

const stats = [
  { value: "40+", label: "Enterprise Clients" },
  { value: "100M+", label: "Documents Processed" },
  { value: "99.9%", label: "Parsing Accuracy" },
  { value: "1,000+", label: "Supported Formats" },
];

export default function TrustBand() {
  return (
    <>
      <section data-testid="clients-marquee" className="py-16 border-y border-zinc-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium mb-8">
            Trusted by leading wealth management firms in India
          </p>
        </div>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...clients, ...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="inline-flex items-center mx-8 font-display text-lg sm:text-xl font-semibold text-zinc-400 hover:text-ink transition-colors"
              >
                {c}
                <span className="ml-8 w-1 h-1 rounded-full bg-zinc-300" />
              </span>
            ))}
            <span className="inline-flex items-center mx-8 font-display text-lg font-semibold text-sapphire">
              + 30 more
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
                <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter">
                  {s.value}
                </div>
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
