const ITEMS = [
  'Oncology',
  'Infectious Diseases',
  'Hepatitis C',
  'HEOR',
  'Pharmacoepidemiology',
  'Treatment Patterns',
  'Survival Analysis',
  'Healthcare Resource Utilisation',
  'Administrative Claims Data',
  'Electronic Health Records',
  'Medicare',
  'Medicaid',
  'IBM MarketScan',
  'SAS',
  'SQL',
];

export function CapabilityMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section
      aria-label="Therapy areas, capabilities, and data environments"
      className="overflow-hidden border-y border-navy-600/10 bg-white py-7"
    >
      <p className="container-site mb-5 text-center text-[0.7rem] font-bold uppercase tracking-eyebrow text-charcoal/50">
        Focus Areas · Data Environments · Tools
      </p>
      <div className="relative">
        <div
          className="flex w-max animate-marquee items-center motion-reduce:animate-none"
          aria-hidden="true"
        >
          {row.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center">
              <span className="whitespace-nowrap px-7 text-sm font-bold uppercase tracking-eyebrow text-navy-600/75">
                {item}
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            </span>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />
      </div>
      <ul className="sr-only">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
