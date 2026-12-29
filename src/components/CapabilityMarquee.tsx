type Brand = {
  name: string;
  initials: string;
  color: string;
  glow: string;
};

const BRANDS: Brand[] = [
  { name: 'Pfizer', initials: 'P', color: '#0093D0', glow: 'rgba(0,147,208,0.55)' },
  { name: 'AstraZeneca', initials: 'AZ', color: '#E4002B', glow: 'rgba(228,0,43,0.5)' },
  { name: 'Johnson & Johnson', initials: 'J&J', color: '#E6122D', glow: 'rgba(230,18,45,0.5)' },
  { name: 'Roche', initials: 'R', color: '#0B41CD', glow: 'rgba(11,65,205,0.55)' },
  { name: 'Novartis', initials: 'N', color: '#F25C05', glow: 'rgba(242,92,5,0.5)' },
  { name: 'Merck', initials: 'M', color: '#00857C', glow: 'rgba(0,133,124,0.55)' },
  { name: 'AbbVie', initials: 'A', color: '#D2472A', glow: 'rgba(210,71,42,0.5)' },
  { name: 'Sanofi', initials: 'S', color: '#7A00E6', glow: 'rgba(122,0,230,0.5)' },
  { name: 'GSK', initials: 'GSK', color: '#F36633', glow: 'rgba(243,102,51,0.55)' },
  { name: 'Bristol Myers Squibb', initials: 'BMS', color: '#F5804F', glow: 'rgba(245,128,79,0.5)' },
  { name: 'Amgen', initials: 'A', color: '#2E7D32', glow: 'rgba(46,125,50,0.55)' },
  { name: 'Eli Lilly', initials: 'L', color: '#D52B1E', glow: 'rgba(213,43,30,0.5)' },
];

export function CapabilityMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section aria-label="Brands we have worked with" className="overflow-hidden bg-navy-700 py-12">
      <p className="container-site mb-8 text-center text-[0.72rem] font-extrabold uppercase tracking-eyebrow text-sage-200">
        Brands we have worked with
      </p>
      <div className="relative">
        <div className="flex w-max animate-marquee items-stretch motion-reduce:animate-none" aria-hidden="true">
          {row.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="mx-3 flex items-center gap-4 rounded-2xl bg-navy-600/90 px-7 py-4 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1"
              style={{ boxShadow: `0 8px 24px -8px rgba(0,0,0,0.6), 0 0 22px -6px ${brand.glow}` }}
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-serif text-lg font-bold text-white"
                style={{ background: brand.color, boxShadow: `0 4px 14px -2px ${brand.glow}` }}
              >
                {brand.initials}
              </span>
              <span className="whitespace-nowrap font-serif text-xl tracking-wide text-white md:text-2xl">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-navy-700 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-navy-700 to-transparent" aria-hidden="true" />
      </div>
      <ul className="sr-only">
        {BRANDS.map((b) => (
          <li key={b.name}>{b.name}</li>
        ))}
      </ul>
    </section>
  );
}
