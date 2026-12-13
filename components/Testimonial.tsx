import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="bg-lilac px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <p className="mono mb-8 text-black/45">[ 008 / Proven in production ]</p>
          <p className="font-display text-[clamp(34px,4.2vw,68px)] leading-[1.1] tracking-[-0.025em] text-[#1a1418]">
            “Northline turned the noisiest part of our stack into something our
            customers actually{" "}
            <span className="text-maroon">love to read.</span>”
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon font-display text-[18px] text-[#f6ecec]">
              L
            </div>
            <div>
              <p className="font-sans text-[14px] font-medium text-[#1a1418]">Lena Park</p>
              <p className="font-sans text-[13px] text-black/50">Head of Product, Luma Financial</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:justify-self-end">
          <div className="w-full max-w-[420px] border border-black/[0.08] bg-[#fff9ff] p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="mono text-black/45">Monthly volume</p>
              <span className="rounded-full bg-maroon/8 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-maroon">
                LIVE
              </span>
            </div>
            <p className="mt-8 font-display text-[clamp(52px,5vw,84px)] leading-none tracking-[-0.03em] text-maroon">
              $2.1B
            </p>
            <p className="mt-3 font-sans text-[15px] text-black/55">transactions enriched every month</p>
            <div className="mt-8 space-y-3">
              {[
                { label: "Match rate", val: "99.8%" },
                { label: "Avg. latency", val: "42ms" },
                { label: "Merchants", val: "260M+" },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between border-b border-black/[0.07] pb-3 text-[14px]">
                  <span className="font-sans text-black/55">{r.label}</span>
                  <span className="font-mono text-[12px] text-[#1a1418]">{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
