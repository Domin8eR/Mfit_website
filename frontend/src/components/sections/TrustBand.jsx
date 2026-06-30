import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
import CountUp from "../CountUp";

import anandRathiLogo from "../../assets/logos/anand-rathi.png";
import barclaysLogo from "../../assets/logos/barclays.png";
import tataCapitalLogo from "../../assets/logos/tata-capital.png";
import godrejCapitalLogo from "../../assets/logos/godrej-capital.png";
import yesBankLogo from "../../assets/logos/yes-bank.png";
import angelWealthLogo from "../../assets/logos/angel-wealth.png";
import clientAssociatesLogo from "../../assets/logos/client-associates.png";
import kotakBankLogo from "../../assets/logos/kotak-bank.png";
import fisdomLogo from "../../assets/logos/fisdom.png";
import avendusLogo from "../../assets/logos/avendus.png";
import assetVantageLogo from "../../assets/logos/asset-vantage.png";
import waterfieldAdvisorsLogo from "../../assets/logos/waterfield-advisors.png";
import sanctumWealthLogo from "../../assets/logos/sanctum-wealth.png";
import centrumLogo from "../../assets/logos/centrum.png";
import incredLogo from "../../assets/logos/incred.png";

const clients = [
  { name: "Anand Rathi", logo: anandRathiLogo },
  { name: "Barclays", logo: barclaysLogo },
  { name: "Tata Capital", logo: tataCapitalLogo },
  { name: "Godrej Capital", logo: godrejCapitalLogo },
  { name: "Yes Bank", logo: yesBankLogo },
  { name: "Angel Wealth", logo: angelWealthLogo },
  { name: "Client Associates", logo: clientAssociatesLogo },
  { name: "Kotak Bank", logo: kotakBankLogo },
  { name: "Fisdom", logo: fisdomLogo },
  { name: "Avendus", logo: avendusLogo },
  { name: "Asset Vantage", logo: assetVantageLogo },
  { name: "Waterfield Advisors", logo: waterfieldAdvisorsLogo },
  { name: "Sanctum Wealth", logo: sanctumWealthLogo },
  { name: "Centrum", logo: centrumLogo },
  { name: "Incred", logo: incredLogo },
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
                <span className="h-10 w-28 flex items-center justify-center grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                  <img src={c.logo} alt={c.name} className="max-h-10 max-w-28 object-contain" />
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-zinc-400 group-hover:text-ink transition-colors">
                  {c.name}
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
