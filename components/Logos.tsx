const logos = ["Mercury", "Brex", "Ramp", "Stripe", "Column", "Unit", "Modern Treasury", "Increase"];

export default function Logos() {
  const track = [...logos, ...logos];
  return (
    <section className="border-y border-black/[0.07] bg-cream py-8">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <p className="mono mb-6 text-center text-black/40">
          Trusted by teams building the future of finance
        </p>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-14 px-7 hover:[animation-play-state:paused]">
          {track.map((name, i) => (
            <span
              key={`${name}-${i}`}
              aria-hidden={i >= logos.length}
              className="font-sans text-[20px] font-semibold tracking-[-0.02em] text-black/35 md:text-[24px]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}
