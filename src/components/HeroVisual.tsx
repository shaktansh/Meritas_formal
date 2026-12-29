const STAGES: Array<{ label: string; pos: string; highlight?: boolean }> = [
  { label: 'Question', pos: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2' },
  { label: 'Design', pos: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
  { label: 'Analysis', pos: 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2' },
  { label: 'Evidence', pos: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2', highlight: true },
];

const ORBIT_SECONDS = 40;

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl select-none pb-10" aria-hidden="true">
      <div className="relative aspect-square">
        {/* static outer rings */}
        <div className="absolute inset-[2%] rounded-full border border-sage-300/30" />
        <div className="absolute inset-[16%] rounded-full border border-navy-600/10" />

        {/* rotating orbit layer */}
        <div
          className="absolute inset-[9%] animate-spin-slow motion-reduce:animate-none"
          style={{ animationDuration: `${ORBIT_SECONDS}s` }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-teal-500/30" />
          {/* traveling gold pulse on the orbit */}
          <span
            className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_16px_rgba(203,174,94,0.9)] motion-reduce:hidden"
            style={{ animation: `spin ${ORBIT_SECONDS}s linear infinite reverse`, transformOrigin: '50% 50%' }}
          />

          {/* stage pills, counter-rotated to stay upright */}
          {STAGES.map((s) => (
            <div key={s.label} className={`absolute ${s.pos}`}>
              <div
                className="animate-spin-slow motion-reduce:animate-none"
                style={{ animationDuration: `${ORBIT_SECONDS}s`, animationDirection: 'reverse' }}
              >
                <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-navy-600/10 bg-white/95 px-5 py-2.5 shadow-[0_12px_30px_-10px_rgba(20,45,56,0.35)] backdrop-blur-sm">
                  <span className={`h-2 w-2 rounded-full ${s.highlight ? 'bg-gold-400' : 'bg-teal-500'}`} />
                  <span className="text-[11px] font-bold uppercase tracking-eyebrow text-navy-600">{s.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* core */}
        <div className="absolute inset-[31%] flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-navy-600 shadow-[0_24px_60px_-18px_rgba(20,45,56,0.6)]">
          <div className="absolute inset-[-12%] rounded-full border border-teal-500/25 animate-core-pulse motion-reduce:animate-none" />
          <div className="text-center">
            <p className="text-[0.6rem] font-bold uppercase tracking-eyebrow text-sage-200">Real-World</p>
            <p className="font-serif text-xl leading-tight text-white md:text-2xl">Evidence</p>
          </div>
        </div>

        {/* satellite data dots */}
        {[
          { left: '10%', top: '28%', delay: '0s' },
          { left: '88%', top: '22%', delay: '1.2s' },
          { left: '80%', top: '84%', delay: '0.6s' },
          { left: '14%', top: '78%', delay: '1.8s' },
        ].map((d, i) => (
          <span
            key={i}
            className="absolute h-2.5 w-2.5 rounded-full bg-teal-500/70 animate-node-pulse motion-reduce:animate-none"
            style={{ left: d.left, top: d.top, animationDelay: d.delay }}
          />
        ))}
      </div>

      {/* floating lifecycle card */}
      <div className="absolute bottom-0 left-1/2 w-max -translate-x-1/2 rounded-2xl border border-navy-600/10 bg-white/95 px-6 py-3.5 text-center shadow-[0_16px_40px_-12px_rgba(20,45,56,0.4)] backdrop-blur-sm">
        <p className="text-[10px] font-bold uppercase tracking-eyebrow text-teal-500">
          Question → Design → Analysis → Evidence
        </p>
        <p className="mt-0.5 text-xs font-semibold text-charcoal/70">One continuous, principal-led study lifecycle</p>
      </div>
    </div>
  );
}
