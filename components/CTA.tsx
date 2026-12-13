import Image from "next/image";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="contact" className="grain grain-dark relative overflow-hidden bg-maroon px-5 py-24 text-[#f6ecec] md:px-8 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_70%_at_50%_60%,#a03a4b_0%,#6e1527_45%,#3a0a14_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:100px_100px]" />

      <div className="relative mx-auto max-w-[1100px] text-center">
        <Reveal>
          <p className="mono mb-8 text-[#e8d6d8]/60">[ 010 / Get started ]</p>
          <div className="relative mx-auto mb-8 h-[180px] w-[260px] md:h-[220px] md:w-[320px]">
            <Image
              src="/assets/brain.png"
              alt="Engraved brain illustration representing intelligence"
              fill
              className="engraving object-contain"
              sizes="320px"
            />
          </div>
          <h2 className="display mx-auto max-w-[980px] text-[clamp(42px,6.2vw,100px)] text-[#f7f0ee]">
            Make every transaction
            <br />
            <span className="text-[#ff8a96]">make sense.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-[480px] font-sans text-[17px] leading-[1.8] text-[#ead9da]/75">
            See how Northline turns raw card data into intelligence your
            customers trust and your business runs on.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:hello@northline.example" className="pill bg-[#ff2f45] text-white hover:bg-[#ff4658]">
              Book a demo
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 6h9m-4-4 4 4-4 4" stroke="currentColor" />
              </svg>
            </a>
            <a href="#developers" className="pill border border-white/25 text-[#f3e8e8] hover:border-white/60 hover:bg-white/5">
              Read the docs
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
