const BRANDS = [
  'Pfizer',
  'AstraZeneca',
  'Johnson & Johnson',
  'Roche',
  'Novartis',
  'Merck',
  'AbbVie',
  'Sanofi',
  'GSK',
  'Bristol Myers Squibb',
  'Amgen',
  'Eli Lilly',
];

export function CapabilityMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section
      aria-label="Brands we have worked with"
      className="overflow-hidden bg-navy-700 py-10"
    >
      <p className="container-site mb-7 text-center text-[0.72rem] font-extrabold uppercase tracking-eyebrow text-sage-200">
        Brands we have worked with
      </p>
      <div className="relative">
        <div
          className="flex w-max animate-marquee items-center motion-reduce:animate-none"
          aria-hidden="true"
        >
          {row.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="mx-3 flex items-center rounded-xl bg-navy-600/90 px-9 py-4 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.55)] ring-1 ring-sage-300/25"
            >
              <span className="whitespace-nowrap font-serif text-xl tracking-wide text-white md:text-2xl">
                {brand}
              </span>
              <span className="ml-9 h-2 w-2 shrink-0 rounded-full bg-gold-400 shadow-[0_0_10px_rgba(203,174,94,0.9)]" />
            </div>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-navy-700 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-navy-700 to-transparent"
          aria-hidden="true"
        />
      </div>
      <ul className="sr-only">
        {BRANDS.map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
      </ul>
    </section>
  );
}
