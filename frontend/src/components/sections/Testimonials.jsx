import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "../../lib/motion";

const quotes = [
  {
    quote: "MFIT's relentless and high quality service has enabled us to scale our family office offering.",
    name: "Kartik Kini",
    role: "COO, Waterfield Advisors",
    initials: "KK",
  },
  {
    quote: "Portfolio analysis with MFIT's analytics is now a must-have in our client onboarding process.",
    name: "Sriram Iyer",
    role: "CEO, DWM — Anand Rathi",
    initials: "SI",
  },
  {
    quote: "MFIT with its robust API offering is the perfect data partner for our products for the North American market.",
    name: "Chirag Nanavati",
    role: "MD, Asset Vantage",
    initials: "CN",
  },
];

export default function Testimonials() {
  return (
    <section data-testid="testimonials-section" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">Client Testimonials</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl tracking-tighter font-bold text-ink">
            What our clients say
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="p-8 bg-white border border-zinc-200 hover-lift hover:border-ink"
              data-testid={`testimonial-${i}`}
            >
              <div className="font-display text-5xl text-sapphire leading-none">&ldquo;</div>
              <blockquote className="mt-2 font-display text-lg text-ink leading-snug tracking-tight">
                {q.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center font-display font-bold text-sm">
                  {q.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{q.name}</div>
                  <div className="text-xs text-zinc-500">{q.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          {...fadeUp}
          className="mt-20 bg-ink text-white p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          data-testid="testimonials-cta-band"
        >
          <h3 className="font-display text-3xl sm:text-4xl tracking-tighter font-bold max-w-2xl">
            Ready to eliminate manual document processing?
          </h3>
          <div className="flex flex-col gap-3">
            <p className="text-sm text-zinc-400 lg:text-right">
              Join 40+ wealth management firms who trust MFIT for their critical data needs.
            </p>
            <a
              href="mailto:rahul@mfit.co.in"
              data-testid="testimonials-cta-demo"
              className="inline-flex items-center justify-center gap-2 bg-sapphire text-white text-sm font-medium px-6 py-3 hover:bg-blue-700 transition-colors group"
            >
              Book a Demo
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
