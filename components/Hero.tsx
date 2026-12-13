"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section
      ref={ref}
      className="grain grain-dark relative overflow-hidden bg-[#6e1527] text-[#f6ecec]"
      style={{ minHeight: "100svh" }}
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_42%,#a3384a_0%,#6e1527_45%,#3a0a14_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:120px_120px]" />

      {/* side rulers */}
      <div className="ticks-y pointer-events-none absolute left-5 top-24 bottom-10 hidden text-white/25 md:block" aria-hidden="true" />
      <div className="ticks-y pointer-events-none absolute right-5 top-24 bottom-10 hidden text-white/25 md:block" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pb-10 pt-28 md:px-8 md:pt-32">
        {/* top label row */}
        <div className="flex items-start justify-between gap-6">
          <p className="mono max-w-[220px] text-[#e8d6d8]/70">
            [ Financial intelligence<br />for modern finance ]
          </p>
          <p className="mono hidden text-right text-[#e8d6d8]/50 md:block">
            Northline / 001<br />Real-time enrichment
          </p>
        </div>

        <div className="mt-10 grid flex-1 items-end gap-8 lg:mt-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* copy */}
          <div className="relative z-10 max-w-[720px] pb-8 lg:pb-16">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mono mb-6 flex items-center gap-3 text-[#ff8a96]"
            >
              <span className="inline-block h-px w-8 bg-[#ff2f45]" />
              The transaction intelligence layer
            </motion.p>

            <h1 className="display text-[clamp(52px,7.2vw,112px)] text-[#f7f0ee]">
              <motion.span
                className="block"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              >
                Every{" "}
                <span className="text-[#ff2f45]">transaction.</span>
              </motion.span>
              <motion.span
                className="block"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
              >
                Finally clear.
              </motion.span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 max-w-[430px] font-sans text-[16px] leading-[1.75] text-[#ead9da]/82"
            >
              Northline turns messy card data into clean, decision-ready
              intelligence — merchant, category and location, resolved in real time.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.58 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a href="#contact" className="pill bg-[#ff2f45] text-white hover:bg-[#ff4658]">
                Book a demo
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 6h9m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </a>
              <a
                href="#product"
                className="pill border border-white/25 text-[#f3e8e8] hover:border-white/60 hover:bg-white/5"
              >
                See how it works
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-14 flex items-center gap-8 text-[#ead9da]/55"
            >
              <div>
                <p className="font-display text-[28px] leading-none text-[#f3e8e8]">260M+</p>
                <p className="mono mt-2">Merchants indexed</p>
              </div>
              <span className="h-10 w-px bg-white/15" aria-hidden="true" />
              <div>
                <p className="font-display text-[28px] leading-none text-[#f3e8e8]">&lt;50ms</p>
                <p className="mono mt-2">Resolution time</p>
              </div>
            </motion.div>
          </div>

          {/* visual */}
          <motion.div style={reduce ? undefined : { y, opacity }} className="relative mx-auto w-full max-w-[680px] lg:max-w-none">
            <div className="relative mx-auto aspect-[1/0.92] w-full">
              {/* orbit rings */}
              <div className="absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2d9d9]/18" />
              <div className="absolute left-1/2 top-1/2 h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2d9d9]/12" />
              <div className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2d9d9]/10" />
              {/* ticks around the ring */}
              <svg className="absolute inset-0 h-full w-full text-[#f2d9d9]/35" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                {Array.from({ length: 72 }).map((_, i) => {
                  const a = (i * Math.PI * 2) / 72;
                  const r1 = i % 6 === 0 ? 168 : 178;
                  const r2 = 188;
                  return (
                    <line
                      key={i}
                      x1={200 + r1 * Math.cos(a)}
                      y1={200 + r1 * Math.sin(a)}
                      x2={200 + r2 * Math.cos(a)}
                      y2={200 + r2 * Math.sin(a)}
                      stroke="currentColor"
                      strokeWidth={i % 6 === 0 ? "1.2" : "0.6"}
                    />
                  );
                })}
              </svg>

              <motion.div
                className="absolute inset-[10%]"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/assets/coins.png"
                  alt="Engraved coin illustration representing transaction data"
                  fill
                  className="engraving object-contain opacity-90"
                  priority
                  sizes="(min-width: 1024px) 45vw, 90vw"
                />
              </motion.div>

              {/* floating data tags */}
              <FloatTag className="left-[2%] top-[18%]" delay={0.6} label="MERCHANT" value="Starbucks Coffee" />
              <FloatTag className="right-[2%] top-[30%]" delay={0.8} label="CATEGORY" value="Coffee & Dining" />
              <FloatTag className="left-[6%] bottom-[14%]" delay={1} label="LOCATION" value="San Francisco, CA" />
            </div>
          </motion.div>
        </div>

        {/* bottom bar */}
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-5">
          <p className="mono text-[#e8d6d8]/50">Scroll to explore</p>
          <div className="ticks-x w-40 text-white/25 sm:w-72" aria-hidden="true" />
          <p className="mono hidden text-[#e8d6d8]/50 sm:block">San Francisco, CA</p>
        </div>
      </div>
    </section>
  );
}

function FloatTag({
  className,
  label,
  value,
  delay,
}: {
  className: string;
  label: string;
  value: string;
  delay: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute hidden border border-white/15 bg-[#3a0a14]/55 px-4 py-3 backdrop-blur-md sm:block ${className}`}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay }}
    >
      <p className="mono text-[9px] text-[#ff9aa5]">{label}</p>
      <p className="mt-1 font-sans text-[13px] text-[#f3e8e8]">{value}</p>
    </motion.div>
  );
}
