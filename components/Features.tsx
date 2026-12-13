"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const items = [
  {
    title: "Real-time enrichment",
    body: "Resolve merchant identity at the moment of authorization. Every transaction arrives clean, before it ever hits a statement.",
  },
  {
    title: "Merchant intelligence",
    body: "Logos, names, categories and parent brands for 260M+ merchants — kept fresh so your customers always recognize the charge.",
  },
  {
    title: "Location clarity",
    body: "Precise coordinates and a verified address for every in-person purchase, powering maps, travel insights and fraud signals.",
  },
  {
    title: "Built for developers",
    body: "A single, predictable API. Clear docs, typed SDKs, and webhooks that fit the stack you already run.",
  },
];

export default function Features() {
  const [open, setOpen] = useState(0);
  return (
    <section id="developers" className="bg-[#0a0a0a] px-5 py-20 text-[#f5f1ee] md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <p className="mono mb-6 text-white/40">[ 006 / Capabilities ]</p>
          <h2 className="display text-[clamp(40px,5.2vw,82px)]">
            Everything you need
            <br />
            to build with{" "}
            <span className="text-[#ff8a96]">intelligence.</span>
          </h2>
          <p className="mt-8 max-w-[420px] font-sans text-[16px] leading-[1.85] text-white/58">
            One platform that turns raw transaction data into a product your
            customers love and your risk team trusts.
          </p>
          <a href="#contact" className="pill mt-10 border border-white/20 text-white hover:border-white/60 hover:bg-white/5">
            Talk to sales
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 6h9m-4-4 4 4-4 4" stroke="currentColor" />
            </svg>
          </a>
        </Reveal>

        <div className="border-t border-white/12">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.title} className="border-b border-white/12">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-baseline gap-5">
                    <span className="mono text-white/30">0{i + 1}</span>
                    <span className="font-display text-[clamp(24px,2.8vw,38px)] leading-[1.1] tracking-[-0.02em]">
                      {it.title}
                    </span>
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[18px] leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[520px] pb-8 pl-0 font-sans text-[15px] leading-[1.85] text-white/58 md:pl-[52px]">
                        {it.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
