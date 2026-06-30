import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";
import { fadeUp } from "../lib/motion";

const compatibles = ["Wealth Spectrum", "Valuefy", "Miles", "BIRR"];

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E4E4E7 1px, transparent 1px), linear-gradient(to bottom, #E4E4E7 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 50%, transparent 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-zinc-300 bg-white text-xs tracking-[0.18em] uppercase text-zinc-600 font-medium">
            <Shield size={12} className="text-sapphire" />
            Trusted by 40+ Wealth Management Firms
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.08 }}
          className="font-display mt-8 text-5xl sm:text-6xl lg:text-7xl tracking-tighter font-bold text-ink leading-[0.95] max-w-5xl"
        >
          Held-away assets,
          <br />
          <span className="text-sapphire">made visible.</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.16 }}
          className="mt-6 text-lg sm:text-xl text-zinc-600 max-w-2xl leading-relaxed italic font-display"
        >
          Every statement parsed. Every asset visible. Every opportunity yours.
        </motion.p>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.22 }}
          className="mt-6 text-base text-zinc-600 max-w-2xl leading-relaxed"
        >
          MFIT parses any financial statement — mutual funds, PMS, AIFs, contract notes,
          bank statements, international wealth reports — and delivers clean, structured
          data your systems can actually use.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="mailto:rahul@mfit.co.in"
            data-testid="hero-book-demo"
            className="inline-flex items-center gap-2 bg-ink text-white text-sm font-medium px-6 py-3.5 hover:bg-sapphire transition-colors group"
          >
            Book a Demo
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#formats"
            data-testid="hero-browse-formats"
            className="inline-flex items-center gap-2 bg-white border border-zinc-300 text-ink text-sm font-medium px-6 py-3.5 hover:border-ink transition-colors"
          >
            Browse 1,000+ Formats →
          </a>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
          className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-500"
        >
          <span className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-400">Compatible with</span>
          {compatibles.map((c, i) => (
            <span key={c} className="flex items-center gap-3">
              <span className="font-semibold text-ink">{c}</span>
              {i < compatibles.length - 1 && <span className="text-zinc-300">·</span>}
            </span>
          ))}
          <span className="text-zinc-300">·</span>
          <span>and other leading wealth platforms</span>
        </motion.div>
      </div>
    </section>
  );
}
