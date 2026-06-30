import { motion } from "framer-motion";
import { Building2, Code2, BarChart3, Upload, Search, Sparkles, Download } from "lucide-react";
import { fadeUp } from "../../lib/motion";
import SpotlightCard from "../SpotlightCard";
import DashboardArt from "../illustrations/DashboardArt";
import ApiTerminalArt from "../illustrations/ApiTerminalArt";
import ChecklistArt from "../illustrations/ChecklistArt";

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
    Art: DashboardArt,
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
    Art: ApiTerminalArt,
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
    Art: ChecklistArt,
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

          <div className="mt-16">
            {audiences.map((a, i) => {
              const Icon = a.icon;
              const Art = a.Art;
              const reversed = i % 2 === 1;
              return (
                <motion.div
                  key={a.title}
                  {...fadeUp}
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-14 sm:py-16 ${
                    i > 0 ? "border-t border-zinc-200" : ""
                  }`}
                  data-testid={`audience-card-${i}`}
                >
                  <div className={reversed ? "lg:order-2" : ""}>
                    <Icon size={28} className="text-sapphire" strokeWidth={1.5} />
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-bold text-ink tracking-tight">{a.title}</h3>
                    <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{a.desc}</p>
                    <ul className="mt-6 space-y-2.5">
                      {a.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-zinc-700">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sapphire shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={reversed ? "lg:order-1" : ""}>
                    <Art />
                  </div>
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

          <div className="mt-14">
            {/* Animated connector track (desktop only) */}
            <div className="hidden lg:grid grid-cols-4 relative h-6 mb-0">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200 -translate-y-1/2" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="absolute top-1/2 left-0 right-0 h-px bg-sapphire -translate-y-1/2"
              />
              {steps.map((s, i) => (
                <div key={s.n} className="flex justify-center relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.15 + i * 0.32, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-2.5 h-2.5 rounded-full bg-sapphire ring-4 ring-zinc-50"
                  />
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <SpotlightCard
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
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
