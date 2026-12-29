const BRANCHES = [
  {
    title: 'Question & Protocol',
    detail: 'Research question, study concept, statistical analysis plan',
    pos: 'lg:left-[22%] lg:top-[22%]',
  },
  {
    title: 'Cohorts & Endpoints',
    detail: 'Populations, exposure, comparator, outcomes, follow-up',
    pos: 'lg:left-[78%] lg:top-[22%]',
  },
  {
    title: 'Hands-On Analysis',
    detail: 'SAS and SQL, inside your secure data environment',
    pos: 'lg:left-[22%] lg:top-[78%]',
  },
  {
    title: 'Interpretation',
    detail: 'Context, limitations, reports and manuscripts',
    pos: 'lg:left-[78%] lg:top-[78%]',
  },
];

export function MindMap() {
  return (
    <div className="relative mx-auto w-full max-w-4xl lg:aspect-[16/8]">
      <svg
        className="absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[
          [50, 50, 22, 22],
          [50, 50, 78, 22],
          [50, 50, 22, 78],
          [50, 50, 78, 78],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#9BAF9E"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="flex flex-col items-center gap-5 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
        <div className="w-full max-w-xs rounded-md bg-navy-600 px-8 py-7 text-center shadow-lg lg:w-64 lg:max-w-none">
          <p className="text-[0.65rem] font-bold uppercase tracking-eyebrow text-sage-300">One Focused Capability</p>
          <p className="mt-2 font-serif text-xl leading-snug text-white">
            End-to-End Observational Research
          </p>
        </div>
      </div>

      {BRANCHES.map((b) => (
        <div
          key={b.title}
          className={`w-full max-w-xs rounded-md border border-navy-600/10 bg-white p-5 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md lg:absolute lg:w-64 lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 ${b.pos}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
            <h3 className="font-serif text-lg text-navy-600">{b.title}</h3>
          </div>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-charcoal/75">{b.detail}</p>
        </div>
      ))}
    </div>
  );
}
