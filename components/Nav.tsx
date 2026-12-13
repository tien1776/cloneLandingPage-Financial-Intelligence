"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Product", "Solutions", "Developers", "Company"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-[#f6ecec]">
      <div
        className="absolute inset-0 border-b border-white/10"
        style={{ background: "rgba(62, 10, 20, 0.72)", backdropFilter: "blur(14px)" }}
      />
      <nav className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:px-8">
        <a href="#" className="flex items-center gap-2 font-sans text-[15px] font-semibold tracking-tight">
          <NorthMark />
          northline
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="group relative font-mono text-[10px] tracking-[0.14em] uppercase text-[#eadfdc]/80 transition-colors hover:text-white"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#ff2f45] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <a href="#docs" className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#eadfdc]/80 hover:text-white transition-colors">
            Sign in
          </a>
          <a href="#contact" className="pill bg-[#ff2f45] text-white hover:bg-[#ff4658]">
            Book a demo <Arrow />
          </a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block h-px w-5 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="relative border-b border-white/10 px-5 pb-8 pt-4 md:hidden"
            style={{ background: "rgba(62, 10, 20, 0.96)" }}
          >
            <div className="flex flex-col gap-5">
              {links.map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#eadfdc]"
                >
                  {l}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="pill mt-2 w-fit bg-[#ff2f45] text-white">
                Book a demo <Arrow />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NorthMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="text-[#ff2f45]">
      <path d="M9 1v16M1 9h16M3.5 3.5l11 11M14.5 3.5l-11 11" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="9" cy="9" r="2" fill="currentColor" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 6h9m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
