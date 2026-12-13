const cols = [
  {
    title: "Product",
    links: ["Enrichment", "Merchant data", "Categories", "Pricing"],
  },
  {
    title: "Developers",
    links: ["Documentation", "API reference", "Status", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 pt-16 text-[#f5f1ee] md:px-8 md:pt-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2 font-sans text-[16px] font-semibold tracking-tight">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="text-[#ff2f45]">
                <path d="M9 1v16M1 9h16M3.5 3.5l11 11M14.5 3.5l-11 11" stroke="currentColor" strokeWidth="1.1" />
                <circle cx="9" cy="9" r="2" fill="currentColor" />
              </svg>
              northline
            </div>
            <p className="mt-5 max-w-[280px] font-sans text-[14px] leading-[1.8] text-white/50">
              Transaction intelligence for modern finance. Clean data, real time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="mono mb-4 text-white/35">{c.title}</p>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="font-sans text-[14px] text-white/65 transition-colors hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 font-sans text-[13px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Northline. All rights reserved.</p>
          <p className="mono text-white/25">San Francisco · New York</p>
        </div>

        <div className="overflow-hidden border-t border-white/10 pt-6">
          <p
            className="display select-none text-[clamp(72px,13.5vw,240px)] leading-[0.82] tracking-[-0.04em] text-white/[0.07]"
            aria-hidden="true"
          >
            northline
          </p>
        </div>
      </div>
    </footer>
  );
}
