import Reveal from "./Reveal";

const stats = [
  { value: "260M+", label: "Merchant records", note: "globally indexed and verified" },
  { value: "99.8%", label: "Match accuracy", note: "across categories and locations" },
  { value: "<50ms", label: "Avg. response", note: "real-time, at authorization" },
];

export default function Intro() {
  return (
    <section id="product" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="mono mb-6 text-black/45">[ 002 / The problem ]</p>
            <h2 className="display max-w-[620px] text-[clamp(40px,5.4vw,84px)] text-[#1a1a1a]">
              Every transaction
              <br />
              tells a <span className="text-maroon">story.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:pt-16">
            <p className="max-w-[520px] font-sans text-[17px] leading-[1.85] text-black/65">
              Behind every card swipe is a merchant, a place, and a context.
              But the data that reaches your systems is garbled — truncated
              names, missing categories, no location. Northline resolves it
              all, in real time.
            </p>
            <a
              href="#solutions"
              className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase text-maroon transition-gap hover:gap-4"
            >
              Explore the platform
              <span aria-hidden="true" className="inline-block h-px w-8 bg-maroon" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px border border-black/[0.08] bg-black/[0.08] md:mt-24 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-cream p-8 md:p-10">
              <p className="display text-[clamp(44px,4.5vw,72px)] text-maroon">{s.value}</p>
              <p className="mt-5 font-sans text-[15px] font-medium text-black">{s.label}</p>
              <p className="mt-1 font-sans text-[14px] text-black/50">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
