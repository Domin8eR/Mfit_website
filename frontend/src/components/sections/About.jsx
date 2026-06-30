import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

const values = [
  { title: "Accuracy above all", desc: "99.9% parsing accuracy isn't a marketing claim — it's a commercial commitment. Our clients' downstream workflows depend on it." },
  { title: "Coverage that scales with you", desc: "Your clients will always bring a new document type. We're committed to supporting it, fast." },
  { title: "Partnership, not just a product", desc: "We work closely with every client to ensure the output fits their exact workflow — not just a generic JSON dump." },
  { title: "Built for India, global in reach", desc: "Deep roots in the Indian wealth management ecosystem, with coverage that extends to 85+ international institutions." },
];

const founders = [
  {
    initials: "NR",
    name: "Nagi Reddy",
    title: "Co-Founder — Product & Technology",
    bio: "Leads engineering and product at MFIT. Responsible for the parsing engine, API infrastructure, and the continuous expansion of MFIT's document library.",
  },
  {
    initials: "RS",
    name: "Rahul Sharma",
    title: "Co-Founder — Business Development",
    bio: "Drives MFIT's commercial relationships and client partnerships across the Indian wealth management ecosystem. Over a decade of fintech and financial services experience.",
  },
];

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="py-24 sm:py-32 bg-zinc-50 border-y border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">About MFIT</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-bold text-ink max-w-4xl leading-[0.95]">
            We built the infrastructure <span className="text-sapphire">wealth management was missing.</span>
          </h2>
          <p className="mt-6 text-base text-zinc-600 max-w-2xl leading-relaxed">
            MFIT Technologies was founded with one observation: the wealth management industry runs on PDFs, and firms were losing enormous amounts of time converting them into usable data. We set out to fix that.
          </p>
        </motion.div>

        {/* Our Story */}
        <motion.div {...fadeUp} className="mt-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">Our Story</p>
            <h3 className="font-display mt-4 text-3xl tracking-tighter font-bold text-ink">
              Built from the ground up for Indian wealth management
            </h3>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base text-zinc-600 leading-relaxed">
            <p>
              Every wealth management firm receives financial statements from dozens of sources — CAMS, NSDL, CDSL, PMS managers, AIF funds, international custodians, insurance companies, banks. Each produces its own format. Each changes its format without warning. Each requires manual effort to process.
            </p>
            <p>
              MFIT built the parsing infrastructure so wealth managers don't have to. Today we process over 100 million documents per year for 40+ clients — from leading fintechs to multi-family offices managing international portfolios. Our library covers 1,000+ document formats and grows every month.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div {...fadeUp} className="mt-24">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">Our Values</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-ink">How we work</h3>
          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.06 * i }}
                className="bg-white p-8 hover-lift"
                data-testid={`value-${i}`}
              >
                <div className="font-mono text-xs text-sapphire">0{i + 1}</div>
                <h4 className="font-display mt-4 text-xl font-bold text-ink tracking-tight">{v.title}</h4>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Founders */}
        <motion.div {...fadeUp} className="mt-24">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">The Team</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-ink">Meet the founders</h3>
          <div className="mt-10 grid md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200">
            {founders.map((f, i) => (
              <motion.div
                key={f.name}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.08 * i }}
                className="bg-white p-10 flex gap-6"
                data-testid={`founder-${i}`}
              >
                <div className="w-20 h-20 bg-ink text-white flex items-center justify-center font-display font-bold text-2xl shrink-0">
                  {f.initials}
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-ink tracking-tight">{f.name}</h4>
                  <p className="text-sm text-sapphire font-medium mt-0.5">{f.title}</p>
                  <p className="mt-4 text-sm text-zinc-600 leading-relaxed">{f.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          {...fadeUp}
          className="mt-24 bg-ink text-white p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          data-testid="about-cta-band"
        >
          <div>
            <h3 className="font-display text-3xl sm:text-4xl tracking-tighter font-bold">Let's work together</h3>
            <p className="mt-3 text-sm text-zinc-400 max-w-xl">
              Talk to us about your document processing challenges. We'll show you what's possible.
            </p>
          </div>
          <a
            href="mailto:rahul@mfit.co.in"
            data-testid="about-get-in-touch"
            className="inline-flex items-center gap-2 bg-sapphire text-white text-sm font-medium px-6 py-3.5 hover:bg-white hover:text-ink transition-colors whitespace-nowrap"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
