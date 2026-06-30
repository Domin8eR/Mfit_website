import { motion } from "framer-motion";
import { Building2, Code2, BarChart3, Upload, Search, Sparkles, Download } from "lucide-react";
import { fadeUp } from "../../lib/motion";

const audiences = [
  {
    icon: Building2,
    title: "Wealth Managers & Family Offices",
    desc: "Consolidate a client's entire portfolio — Indian and international — from any custodian or statement format, in minutes.",
    bullets: [
      "Multi-asset, multi-currency consolidation",
      "PMS, AIF, and alternative investment parsing",
      "International custodian statements (85+ banks globally)",
      "Ready-made Excel reports for client presentations",
    ],
  },
  {
    icon: Code2,
    title: "Fintech Platforms",
    desc: "Integrate MFIT's API and let your platform ingest any document your users bring — without building a single parser yourself.",
    bullets: [
      "REST API with real-time processing",
      "Structured JSON output for every document type",
      "Automatic enrichment with ISIN, NAV, and fund master data",
      "New formats added continuously",
    ],
  },
  {
    icon: BarChart3,
    title: "Brokers & Distributors",
    desc: "Turn contract notes, broker statements, and transaction reports into reconciled, actionable data — automatically.",
    bullets: [
      "Contract notes from 100+ Indian brokers",
      "Capital gains statements from all major AMCs",
      "Brokerage rate structure parsing",
      "Automated transaction categorisation",
    ],
  },
];

const steps = [
  { n: "01", icon: Upload, title: "Ingest", desc: "Upload a PDF, Excel, HTML, or image via API or portal. Any format. Any custodian." },
  { n: "02", icon: Search, title: "Extract", desc: "Our extraction engine reads the document with 99.9% accuracy — holdings, transactions, performance, and metadata." },
  { n: "03", icon: Sparkles, title: "Enrich", desc: "Data is matched against our fund master, ISIN database, and market data to make it complete and actionable." },
  { n: "04", icon: Download, title: "Deliver", desc: "Receive structured JSON via API, or a custom-formatted Excel output — in the exact layout your workflow requires." },
];

export default function Serve() {
  return (
    <>
      <section id="serve" data-testid="who-we-serve" className="py-24 sm:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">Who We Serve</p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl tracking-tighter font-bold text-ink max-w-3xl">
              Built for every corner of wealth management
            </h2>
            <p className="mt-5 text-base text-zinc-600 max-w-2xl">
              Whether you manage family offices, run a fintech platform, or operate a brokerage,
              MFIT eliminates the document processing bottleneck.
            </p>
          </motion.div>

          <div className="mt-14 grid md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
            {audiences.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                  className="bg-white p-8 hover-lift hover:bg-zinc-50"
                  data-testid={`audience-card-${i}`}
                >
                  <Icon size={28} className="text-sapphire" strokeWidth={1.5} />
                  <h3 className="font-display mt-6 text-xl font-bold text-ink tracking-tight">{a.title}</h3>
                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{a.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {a.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-zinc-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sapphire flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" data-testid="how-it-works" className="py-24 sm:py-32 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">How It Works</p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl tracking-tighter font-bold text-ink max-w-3xl">
              From document to decision-ready data
            </h2>
            <p className="mt-5 text-base text-zinc-600 max-w-2xl">
              Our four-stage pipeline handles everything — so your team doesn't have to.
            </p>
          </motion.div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                  className="bg-white p-8 relative hover-lift"
                  data-testid={`step-${s.n}`}
                >
                  <div className="font-mono text-xs text-zinc-400">{s.n}</div>
                  <Icon size={22} className="text-ink mt-4" strokeWidth={1.5} />
                  <h3 className="font-display mt-4 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
