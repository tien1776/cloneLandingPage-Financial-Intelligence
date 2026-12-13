import Image from "next/image";
import Reveal from "./Reveal";

const messy = [
  "SQ *COFFEE 4829 SAN FR",
  "AMZN MKTP US*2K7X9",
  "UBER   *TRIP HELP.UBER.CO",
  "TST* THE CORNER BISTRO",
];

const clean = [
  { name: "Starbucks Coffee", cat: "Coffee & Dining", loc: "San Francisco, CA" },
  { name: "Amazon Marketplace", cat: "Retail", loc: "Seattle, WA" },
  { name: "Uber", cat: "Rideshare", loc: "San Francisco, CA" },
  { name: "The Corner Bistro", cat: "Restaurant", loc: "New York, NY" },
];

export default function Problem() {
  return (
    <section className="grain grain-dark relative overflow-hidden bg-maroon px-5 py-20 text-[#f6ecec] md:px-8 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_50%,#9a3a4a_0%,#6e1527_45%,#3a0a14_100%)]" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="mono mb-6 text-[#e8d6d8]/60">[ 004 / The raw reality ]</p>
            <h2 className="display text-[clamp(40px,5.2vw,82px)]">
              Messy in.
              <br />
              <span className="text-[#ff8a96]">Meaningful out.</span>
            </h2>
            <p className="mt-7 max-w-[460px] font-sans text-[16px] leading-[1.85] text-[#ead9da]/75">
              Card networks deliver truncated, inconsistent descriptors. Northline
              resolves every one into a clean merchant identity your customers
              recognize and your systems can trust.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-white/12 bg-black/10 p-5">
                <p className="mono mb-4 text-[#ff9aa5]/80">Before</p>
                <ul className="space-y-3">
                  {messy.map((m) => (
                    <li key={m} className="font-mono text-[12px] tracking-[0.01em] text-[#ead9da]/55">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-white/18 bg-white/[0.06] p-5">
                <p className="mono mb-4 text-[#ffd6da]">After northline</p>
                <ul className="space-y-3">
                  {clean.map((c) => (
                    <li key={c.name}>
                      <p className="font-sans text-[13px] text-[#f6ecec]">{c.name}</p>
                      <p className="font-sans text-[11px] text-[#ead9da]/55">
                        {c.cat} · {c.loc}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-[4/3] w-full">
            <div className="absolute inset-0 rounded-full bg-[#ff8a96]/10 blur-3xl" />
            <Image
              src="/assets/coin-plane.png"
              alt="Engraved coin and paper plane illustration"
              fill
              className="engraving object-contain"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
          </div>
          <p className="mono mt-4 text-center text-[#e8d6d8]/45">
            From noise to a name you can trust
          </p>
        </Reveal>
      </div>
    </section>
  );
}
