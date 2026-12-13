import Reveal from "./Reveal";

const code = `const tx = await northline.enrich({
  descriptor: "SQ *COFFEE 4829 SAN FR",
  amount: 6.42,
  currency: "USD",
});

// → {
//   merchant:  "Starbucks Coffee",
//   category:  "coffee_and_dining",
//   logo:      "https://cdn.northline.co/starbucks.png",
//   location:  { city: "San Francisco", state: "CA" },
//   confidence: 0.998
// }`;

export default function CodeBlock() {
  return (
    <section className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="mono mb-6 text-black/45">[ 009 / Developer first ]</p>
          <h2 className="display text-[clamp(40px,5vw,80px)] text-[#1a1a1a]">
            One call.
            <br />
            Every answer
            <br />
            <span className="text-maroon">attached.</span>
          </h2>
          <p className="mt-7 max-w-[400px] font-sans text-[16px] leading-[1.85] text-black/60">
            Send the raw descriptor. Get back a clean, structured record — ready
            for your product, your models, and your customers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {["REST API", "Typed SDKs", "Webhooks", "99.99% uptime"].map((t) => (
              <span key={t} className="border border-black/12 px-4 py-2 font-mono text-[10px] tracking-[0.1em] uppercase text-black/55">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="overflow-hidden border border-black/[0.1] bg-[#141213] text-[#ece7e3] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="mono text-white/35">enrich.ts</span>
              <span className="mono text-[#8fd6a6]">200 OK</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[12px] leading-[1.9] text-[#d8d2ce] md:p-8 md:text-[13px]">
              <code>{code}</code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
