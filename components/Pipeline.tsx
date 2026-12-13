import Reveal from "./Reveal";

const layers = [
  {
    n: "01",
    title: "Merchant identity",
    body: "Resolve the real business behind every cryptic descriptor — name, logo, and parent brand.",
  },
  {
    n: "02",
    title: "Category & MCC",
    body: "Precise, hierarchical categories mapped to your taxonomy for rewards, controls and analytics.",
  },
  {
    n: "03",
    title: "Location intelligence",
    body: "A verified address, coordinates and local context for every in-person transaction.",
  },
  {
    n: "04",
    title: "Clean counterparty",
    body: "A human-readable name your customers recognize on statements and in your app.",
  },
  {
    n: "05",
    title: "Real-time delivery",
    body: "Enrichment at authorization speed, delivered through a single API your stack already knows.",
  },
];

export default function Pipeline() {
  return (
    <section id="solutions" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <p className="mono mb-6 text-black/45">[ 005 / The pipeline ]</p>
            <h2 className="display text-[clamp(40px,5.2vw,82px)] text-[#1a1a1a]">
              Structure added
              <br />
              at every <span className="text-maroon">layer.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[500px] font-sans text-[16px] leading-[1.85] text-black/60 lg:justify-self-end">
              Each transaction passes through a sequence of enrichment layers —
              turning a raw string into structured intelligence your whole
              business can act on.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-black/[0.1]">
          {layers.map((l, i) => (
            <Reveal key={l.n} delay={i * 0.06}>
              <div className="group grid gap-4 border-b border-black/[0.1] py-7 transition-colors duration-300 hover:bg-black/[0.015] md:grid-cols-[80px_1fr_1.1fr] md:items-start md:gap-8 md:py-9">
                <span className="mono text-maroon/60">/ {l.n}</span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)] leading-[1.05] tracking-[-0.02em] text-[#1a1a1a]">
                  {l.title}
                </h3>
                <div className="flex items-start justify-between gap-6">
                  <p className="max-w-[420px] font-sans text-[15px] leading-[1.8] text-black/58">
                    {l.body}
                  </p>
                  <span className="mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-black/40 transition-all duration-300 group-hover:border-maroon group-hover:text-maroon md:inline-flex">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M1 6h9m-4-4 4 4-4 4" stroke="currentColor" />
                    </svg>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
