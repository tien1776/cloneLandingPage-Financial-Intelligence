import Reveal from "./Reveal";

const cards = [
  {
    tag: "For product teams",
    title: "Statements customers actually understand",
    body: "Replace cryptic strings with clean merchant names, logos and categories that build trust on every line.",
    tone: "bg-[#f3efea] text-[#1a1a1a]",
    accent: "bg-maroon",
  },
  {
    tag: "For risk & ops",
    title: "Signals that catch what rules miss",
    body: "Location and merchant context that sharpens fraud models, disputes and underwriting decisions.",
    tone: "bg-maroon text-[#f6ecec]",
    accent: "bg-[#ff8a96]",
  },
  {
    tag: "For developers",
    title: "One API. Minutes to integrate.",
    body: "A predictable schema, typed SDKs and real-time webhooks that drop into the stack you already run.",
    tone: "bg-[#efe8e1] text-[#1a1a1a]",
    accent: "bg-maroon",
  },
];

export default function Cards() {
  return (
    <section id="company" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono mb-6 text-black/45">[ 007 / Built for ]</p>
            <h2 className="display text-[clamp(38px,4.8vw,76px)] text-[#1a1a1a]">
              Built for every layer
              <br />
              of the <span className="text-maroon">stack.</span>
            </h2>
          </div>
          <p className="max-w-[360px] font-sans text-[15px] leading-[1.8] text-black/58">
            From the customer statement to the risk engine, Northline makes
            every transaction useful.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className={`card-hover flex h-full min-h-[340px] flex-col justify-between p-7 md:p-8 ${c.tone}`}>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className={`mono ${c.tone.includes("maroon text") ? "text-[#f0d8da]/70" : "text-black/45"}`}>
                      {c.tag}
                    </span>
                    <span className={`h-2.5 w-2.5 rounded-full ${c.accent}`} />
                  </div>
                  <h3 className="mt-10 font-display text-[clamp(30px,2.8vw,42px)] leading-[1.08] tracking-[-0.02em]">
                    {c.title}
                  </h3>
                </div>
                <p className={`mt-8 max-w-[300px] font-sans text-[15px] leading-[1.8] ${c.tone.includes("maroon text") ? "text-[#f0d8da]/75" : "text-black/60"}`}>
                  {c.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
