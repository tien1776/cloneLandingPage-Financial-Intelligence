"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const steps = [
  { k: "01", name: "Ingest", desc: "Raw transaction string" },
  { k: "02", name: "Resolve", desc: "Merchant identity match" },
  { k: "03", name: "Enrich", desc: "Category, logo, location" },
  { k: "04", name: "Deliver", desc: "Clean data, via API" },
];

export default function Billions() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-lilac px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="mono mb-6 text-black/45">[ 003 / At scale ]</p>
          <div className="max-w-[980px]">
            <h2 className="display text-[clamp(40px,5.6vw,88px)] text-[#1a1418]">
              Billions of transactions.
              <br />
              <span className="text-maroon">One clear signal.</span>
            </h2>
            <p className="mt-7 max-w-[540px] font-sans text-[16px] leading-[1.85] text-black/60">
              From authorization to analytics, Northline enriches every event
              as it happens — so your product, risk and rewards teams work
              from the same clean truth.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-0">
          {steps.map((s, i) => (
            <div key={s.k} className="contents">
              <Reveal delay={i * 0.1}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="relative flex h-full min-h-[170px] flex-col justify-between border border-black/[0.1] bg-[#fff9ff] p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="mono text-maroon/60">{s.k}</span>
                    <span className="h-2 w-2 rounded-full bg-[#ff2f45]" />
                  </div>
                  <div>
                    <p className="font-display text-[32px] leading-none text-[#1a1418]">{s.name}</p>
                    <p className="mt-3 font-sans text-[14px] leading-[1.6] text-black/55">{s.desc}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#ff2f45] to-transparent opacity-60" />
                </motion.div>
              </Reveal>
              {i < steps.length - 1 && (
                <div className="hidden items-center justify-center px-3 lg:flex" aria-hidden="true">
                  <motion.svg
                    width="34"
                    height="12"
                    viewBox="0 0 34 12"
                    fill="none"
                    className="text-maroon/40"
                    initial={reduce ? false : { opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  >
                    <path d="M0 6h32m-5-4 5 4-5 4" stroke="currentColor" />
                  </motion.svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="mono text-black/40">Live pipeline</span>
          <span className="h-px w-10 bg-black/15" aria-hidden="true" />
          <span className="font-sans text-[13px] text-black/50">Every card event, enriched before it hits your ledger.</span>
        </Reveal>
      </div>
    </section>
  );
}
