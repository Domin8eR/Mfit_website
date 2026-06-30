import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
import DocumentParseArt from "../illustrations/DocumentParseArt";
import PortfolioChartArt from "../illustrations/PortfolioChartArt";
import ReceiptArt from "../illustrations/ReceiptArt";
import GlobeArt from "../illustrations/GlobeArt";
import CardsArt from "../illustrations/CardsArt";

const services = [
  {
    title: "Portfolio Statement Parsing",
    body: "We read every type of Indian portfolio statement — CAMS, NSDL, CDSL, MFCentral, RTA statements, and AMC-direct reports. Holdings, transactions, NAVs, and folio details are extracted with 99.9% accuracy and delivered in a format your system can consume immediately.",
    bullets: [
      "CAMS, KARVY, MFCentral, NSDL, CDSL statements",
      "All major AMC direct statements (35+ AMCs)",
      "NPS and EPF pension statements",
      "Capital gain statements from all major sources",
    ],
    chipsLabel: "Supported Sources",
    chips: ["CAMS", "NSDL", "CDSL", "MFCentral", "KARVY", "HDFC MF", "ICICI Pru", "SBI MF", "35+ AMCs"],
    Art: DocumentParseArt,
  },
  {
    title: "PMS & Alternative Investments",
    body: "Portfolio Management Services and Alternative Investment Funds produce some of the most complex, non-standardised statements in the industry. MFIT has parsers for 130+ PMS providers and 100+ AIF funds — so your team can consolidate alternatives alongside public markets without manual intervention.",
    bullets: [
      "130+ PMS providers including Marcellus, ASK, Motilal, WhiteOak, Unifi, Helios",
      "100+ AIF/venture fund statements",
      "Capital call notices and distribution statements",
      "Fund quarterly newsletters and NAV reports",
    ],
    chipsLabel: "PMS Providers Supported",
    chips: ["Marcellus", "ASK", "Motilal", "WhiteOak", "Unifi", "Helios", "Kotak", "Alchemy", "130+ more"],
    Art: PortfolioChartArt,
  },
  {
    title: "Contract Notes & Broker Statements",
    body: "Every broker formats their contract notes differently. MFIT reads them all — parsing trade confirmations, settlement details, and transaction histories into reconciled, categorised records.",
    bullets: [
      "Contract notes from 100+ Indian brokers",
      "Broker statements and demat holding reports",
      "Brokerage rate structures for AMC trail reconciliation",
      "Deal confirmation slips (BSE, IIFL, LGT, RBL)",
    ],
    chipsLabel: "Brokers Supported",
    chips: ["Zerodha", "Groww", "ICICI Sec", "Kotak", "HDFC Sec", "Angel One", "Motilal", "Paytm Money", "100+ more"],
    Art: ReceiptArt,
  },
  {
    title: "International Wealth Statements",
    body: "For family offices and wealth managers handling NRI portfolios or global assets, MFIT parses statements from 85+ international custodians and normalises them into the same output format as your Indian holdings.",
    bullets: [
      "85+ global custodians and private banks",
      "US, Singapore, UAE, and European institutions",
      "Multi-currency holdings and transaction history",
      "International credit card statements",
    ],
    chipsLabel: "International Institutions",
    chips: ["Goldman Sachs", "JPMorgan", "UBS", "Morgan Stanley", "DBS", "Julius Baer", "BNY Mellon", "Emirates NBD", "85+ more"],
    Art: GlobeArt,
  },
  {
    title: "Bank Statements & Credit Cards",
    body: "Parse bank statements and credit card data for cash flow analysis, net worth calculations, and lending decisions. Covering all major Indian banks and international accounts.",
    bullets: [
      "35+ Indian banks — savings, current, and FD statements",
      "All major credit cards: HDFC, ICICI, Axis, Kotak, Amex, HSBC",
      "International credit card statements",
      "Insurance policy documents (motor, health, fire)",
    ],
    chipsLabel: "Banks & Cards",
    chips: ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak", "Yes Bank", "Amex", "HSBC", "35+ more"],
    Art: CardsArt,
  },
];

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="py-24 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">Services</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl tracking-tighter font-bold text-ink max-w-3xl">
            What MFIT does for your business
          </h2>
          <p className="mt-5 text-base text-zinc-600 max-w-2xl">
            Every service is built around one goal: turning complex financial documents into clean,
            structured data — fast and reliably.
          </p>
        </motion.div>

        <div className="mt-16">
          {services.map((s, i) => {
            const Art = s.Art;
            const reversed = i % 2 === 1;
            return (
              <motion.div
                key={s.title}
                {...fadeUp}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-14 sm:py-16 ${
                  i > 0 ? "border-t border-zinc-200" : ""
                }`}
                data-testid={`service-${i}`}
              >
                <div className={reversed ? "lg:order-2" : ""}>
                  <div className="font-mono text-xs text-sapphire mb-3">0{i + 1}</div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">{s.title}</h3>
                  <p className="mt-4 text-sm text-zinc-600 leading-relaxed">{s.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-zinc-700">
                        <span className="mt-2 w-1 h-1 rounded-full bg-sapphire shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 font-medium">{s.chipsLabel}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.chips.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center text-xs px-3 py-1.5 bg-zinc-100 text-zinc-800 border border-zinc-200 hover:border-ink transition-colors"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <Art />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          {...fadeUp}
          className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border border-zinc-200 bg-white p-8"
          data-testid="services-format-cta"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-ink tracking-tight">Don't see your format listed?</h3>
            <p className="mt-2 text-sm text-zinc-600">We add new document formats regularly. Get in touch and we'll assess your specific needs.</p>
          </div>
          <a
            href="mailto:rahul@mfit.co.in"
            data-testid="services-talk-to-us"
            className="inline-flex items-center gap-2 bg-ink text-white text-sm font-medium px-6 py-3.5 hover:bg-sapphire transition-colors whitespace-nowrap"
          >
            Talk to Us →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
