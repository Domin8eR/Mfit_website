import { motion } from "framer-motion";
import {
  FileText, Building2, TrendingUp, Briefcase, ScrollText, BookOpen,
  Globe2, Landmark, CreditCard, ShieldCheck, Calculator, Receipt,
} from "lucide-react";
import { fadeUp } from "../../lib/motion";
import SpotlightCard from "../SpotlightCard";

const formats = [
  { icon: FileText, title: "Depository & RTA", count: "8 formats", desc: "All central depository and RTA consolidated statements.", chips: ["NSDL eCAS", "CDSL", "CAMS", "KARVY", "MFCentral"] },
  { icon: Building2, title: "AMC Statements", count: "35+ AMCs", desc: "Direct statements from every major Asset Management Company in India.", chips: ["HDFC MF", "ICICI Pru", "SBI MF", "Axis MF", "WhiteOak", "Bajaj"] },
  { icon: TrendingUp, title: "PMS Statements", count: "130+ providers", desc: "The widest PMS parser library in the market — covering large and boutique managers.", chips: ["Marcellus", "ASK", "Motilal", "WhiteOak", "Unifi", "Helios"] },
  { icon: Briefcase, title: "AIF / Venture Funds", count: "100+ funds", desc: "Capital account statements and quarterly reports from India's leading alternative funds.", chips: ["True North", "Stellaris", "Blume", "Multiples", "Chiratae"] },
  { icon: ScrollText, title: "Contract Notes", count: "100+ brokers", desc: "Trade confirmations from every major Indian equity broker.", chips: ["Zerodha", "Groww", "ICICI Sec", "HDFC Sec", "Angel One"] },
  { icon: BookOpen, title: "Broker & Wealth Statements", count: "180+ formats", desc: "Broker account statements, wealth manager reports, and demat holding statements.", chips: ["Waterfield", "Sanctum", "360 One", "Avendus", "JM Financial"] },
  { icon: Globe2, title: "International Wealth", count: "85+ institutions", desc: "Private banking statements from global institutions — US, Singapore, UAE, Europe.", chips: ["Goldman Sachs", "JPMorgan", "UBS", "Julius Baer", "Emirates NBD"] },
  { icon: Landmark, title: "Bank Statements", count: "35+ banks", desc: "Savings, current, and FD statements from all major Indian banks.", chips: ["HDFC", "ICICI", "SBI", "Axis", "Kotak", "Yes Bank"] },
  { icon: CreditCard, title: "Credit Cards", count: "14 formats", desc: "Indian and international credit card statements for cash flow and net worth analysis.", chips: ["HDFC", "ICICI", "Axis", "Amex", "HSBC"] },
  { icon: ShieldCheck, title: "Insurance", count: "20+ formats", desc: "Motor, health, fire, and other insurance policy documents from major Indian insurers.", chips: ["HDFC ERGO", "ICICI Lombard", "Star Health", "Bajaj Allianz"] },
  { icon: Calculator, title: "Capital Gain Statements", count: "25+ formats", desc: "Capital gain computation statements from AMCs, wealth managers, and brokers.", chips: ["CAMS", "HDFC MF", "Kotak", "Edelweiss", "Franklin"] },
  { icon: Receipt, title: "Brokerage Rate Structures", count: "35 AMCs", desc: "AMC brokerage rate structure documents for trail reconciliation and distributor reporting.", chips: ["Axis MF", "HDFC MF", "Nippon", "SBI MF", "UTI"] },
];

export default function Formats() {
  return (
    <section id="formats" data-testid="formats-section" className="py-24 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">Supported Formats</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-bold text-ink max-w-3xl">
            1,000+ formats and growing
          </h2>
          <p className="mt-5 text-base text-zinc-600 max-w-2xl">
            The most comprehensive financial document library in Indian wealth management — covering every asset class, custodian, and statement type your clients will ever bring you.
          </p>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {formats.map((f, i) => {
            const Icon = f.icon;
            return (
              <SpotlightCard
                key={f.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.03 * i }}
                className="bg-white p-6 hover:bg-zinc-50 transition-colors"
                data-testid={`format-card-${i}`}
              >
                <div className="flex items-start justify-between">
                  <Icon size={22} className="text-sapphire" strokeWidth={1.5} />
                  <span className="text-xs font-mono text-zinc-500">{f.count}</span>
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-ink tracking-tight">{f.title}</h3>
                <p className="mt-2 text-xs text-zinc-600 leading-relaxed">{f.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {f.chips.map((c) => (
                    <span key={c} className="text-[11px] px-2 py-1 bg-zinc-100 text-zinc-700 border border-zinc-200">
                      {c}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <motion.div
          {...fadeUp}
          className="mt-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border border-zinc-200 bg-white p-8"
          data-testid="formats-request-cta"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-ink tracking-tight">Need a format we don't list?</h3>
            <p className="mt-2 text-sm text-zinc-600">We're constantly adding new document types. Tell us what you need.</p>
          </div>
          <a
            href="mailto:rahul@mfit.co.in"
            data-testid="formats-request"
            className="inline-flex items-center gap-2 bg-ink text-white text-sm font-medium px-6 py-3.5 hover:bg-sapphire transition-colors whitespace-nowrap"
          >
            Request a Format →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
