import { useCallback, useRef, useState } from 'react';

type Layer = {
  depth: number;
  content: React.ReactNode;
};

const dataPoints: Array<{ x: number; y: number; r: number; bright: boolean; delay: string }> = [
  { x: 90, y: 160, r: 4, bright: false, delay: '0s' },
  { x: 200, y: 90, r: 2.5, bright: true, delay: '0.7s' },
  { x: 310, y: 210, r: 3, bright: false, delay: '1.3s' },
  { x: 430, y: 120, r: 3.5, bright: true, delay: '0.4s' },
  { x: 520, y: 250, r: 4.5, bright: false, delay: '1.8s' },
  { x: 640, y: 150, r: 3, bright: true, delay: '1s' },
  { x: 700, y: 330, r: 3.5, bright: false, delay: '0.2s' },
  { x: 560, y: 400, r: 2.5, bright: true, delay: '1.5s' },
  { x: 180, y: 360, r: 3.5, bright: false, delay: '0.9s' },
  { x: 350, y: 420, r: 3, bright: true, delay: '2.2s' },
  { x: 660, y: 60, r: 2.5, bright: false, delay: '1.7s' },
  { x: 120, y: 280, r: 2.5, bright: true, delay: '0.5s' },
];

const cohortArcs = [40, 46, 52, 58, 64];

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(true);

  const handleMove = useCallback((e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 14 });
  }, []);

  const handleTouch = useCallback((e: React.TouchEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const t = e.touches[0];
    const px = (t.clientX - rect.left) / rect.width - 0.5;
    const py = (t.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  }, []);

  const layers: Layer[] = [
    {
      depth: -40,
      content: (
        <svg viewBox="0 0 780 520" fill="none" className="w-full opacity-40">
          <defs>
            <linearGradient id="hero-grid-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9BAF9E" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#9BAF9E" stopOpacity="0" />
            </linearGradient>
          </defs>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={60 + i * 55} x2="780" y2={60 + i * 55} stroke="url(#hero-grid-fade)" strokeWidth="1" />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={40 + i * 60} y1="60" x2={40 + i * 60} y2="460" stroke="#9BAF9E" strokeOpacity="0.12" strokeWidth="1" />
          ))}
        </svg>
      ),
    },
    {
      depth: -18,
      content: (
        <svg viewBox="0 0 780 520" fill="none" className="w-full">
          <g stroke="#1D5153" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 6" className="animate-dash-flow">
            <path d="M 90 160 C 220 80, 320 280, 430 120" />
            <path d="M 430 120 C 520 160, 560 340, 700 330" />
            <path d="M 180 360 C 280 420, 460 380, 560 400" />
          </g>
          <g transform="translate(600, 70)">
            {[...cohortArcs].reverse().map((r, i) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r + 18}
                fill="none"
                stroke={i === cohortArcs.length - 1 ? '#B8963F' : '#9BAF9E'}
                strokeOpacity={i === cohortArcs.length - 1 ? 0.5 : 0.25}
                strokeWidth="1.2"
              />
            ))}
            <circle cx="0" cy="0" r="14" fill="#1D5153" fillOpacity="0.85" />
            <circle cx="0" cy="0" r="5" fill="#F7F6F0" />
          </g>
        </svg>
      ),
    },
    {
      depth: 10,
      content: (
        <div className="relative w-full">
          <svg viewBox="0 0 780 520" fill="none" className="w-full">
            {dataPoints.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={p.r * 3} fill={p.bright ? '#B8963F' : '#1D5153'} fillOpacity="0.07" />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={p.r}
                  fill={p.bright ? '#B8963F' : '#1D5153'}
                  className="animate-node-pulse"
                  style={{ animationDelay: p.delay, transformOrigin: `${p.x}px ${p.y}px` }}
                />
              </g>
            ))}
          </svg>
          <div className="absolute right-[6%] top-[18%] rounded-lg border border-navy-600/10 bg-white/90 px-4 py-2.5 shadow-[0_10px_28px_-10px_rgba(20,45,56,0.35)] backdrop-blur-sm">
            <p className="text-[10px] font-bold uppercase tracking-eyebrow text-teal-500">Cohort identified</p>
            <p className="font-serif text-lg leading-tight text-navy-600">n = 12,470</p>
          </div>
          <div className="absolute bottom-[14%] left-[8%] rounded-lg border border-navy-600/10 bg-white/90 px-4 py-2.5 shadow-[0_10px_28px_-10px_rgba(20,45,56,0.35)] backdrop-blur-sm">
            <p className="text-[10px] font-bold uppercase tracking-eyebrow text-teal-500">Hazard ratio</p>
            <p className="font-serif text-lg leading-tight text-navy-600">0.72 <span className="font-sans text-xs text-charcoal/60">(0.61–0.85)</span></p>
          </div>
        </div>
      ),
    },
    {
      depth: 34,
      content: (
        <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-2">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-navy-600/10 bg-white/92 px-6 py-3 shadow-[0_14px_34px_-12px_rgba(20,45,56,0.4)] backdrop-blur-sm">
            {['Question', 'Design', 'Analysis', 'Evidence'].map((step, i) => (
              <span key={step} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-gold-400" aria-hidden="true" />}
                <span className={`text-[11px] font-bold uppercase tracking-eyebrow ${i === 3 ? 'text-teal-600' : 'text-charcoal/70'}`}>
                  {step}
                </span>
              </span>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div
      ref={containerRef}
      className="relative [perspective:1100px]"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setActive(false);
        setTilt({ x: 0, y: 0 });
      }}
      onMouseEnter={() => setActive(true)}
      onTouchMove={handleTouch}
      aria-hidden="true"
    >
      <div
        className="relative transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="aspect-[780/520] w-full" aria-hidden="true" />
        {layers.map((layer, i) => (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              transform: `translateZ(${layer.depth}px)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {layer.content}
          </div>
        ))}
      </div>
    </div>
  );
}
