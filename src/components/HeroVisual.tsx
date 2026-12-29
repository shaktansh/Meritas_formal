const nodes: Array<{ x: number; y: number; r: number; delay: string }> = [
  { x: 120, y: 210, r: 5, delay: '0s' },
  { x: 240, y: 120, r: 3.5, delay: '0.6s' },
  { x: 300, y: 320, r: 6.5, delay: '1.2s' },
  { x: 400, y: 200, r: 4.5, delay: '0.3s' },
  { x: 480, y: 90, r: 3, delay: '1.8s' },
  { x: 520, y: 300, r: 5, delay: '0.9s' },
  { x: 620, y: 160, r: 3.5, delay: '1.5s' },
  { x: 660, y: 380, r: 4, delay: '0.4s' },
  { x: 420, y: 420, r: 3, delay: '2.1s' },
  { x: 200, y: 400, r: 3.5, delay: '1s' },
];

const edges: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [5, 6], [5, 7],
  [2, 8], [8, 7], [0, 9], [9, 2], [4, 6], [5, 8],
];

export function HeroVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <svg viewBox="0 0 780 520" fill="none" className="w-full">
        <g stroke="#9BAF9E" strokeOpacity="0.35" strokeWidth="1.4" className="animate-dash-flow" strokeDasharray="5 7">
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
          ))}
        </g>

        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.r * 2.6} fill="#1D5153" fillOpacity="0.06" />
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={i % 3 === 0 ? '#1D5153' : '#9BAF9E'}
              className="animate-node-pulse"
              style={{ animationDelay: n.delay, transformOrigin: `${n.x}px ${n.y}px` }}
            />
          </g>
        ))}

        <g stroke="#142D38" strokeOpacity="0.18" strokeWidth="1">
          <line x1="60" y1="60" x2="720" y2="60" />
          <line x1="60" y1="470" x2="720" y2="470" />
        </g>
        <circle cx="300" cy="320" r="52" stroke="#1D5153" strokeOpacity="0.25" fill="none" />
        <circle cx="520" cy="300" r="34" stroke="#9BAF9E" strokeOpacity="0.5" fill="none" />
      </svg>

      <div className="absolute bottom-4 left-2 rounded-sm border border-navy-600/10 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-sm sm:left-6">
        <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-teal-500">Study Lifecycle</p>
        <p className="mt-1 text-xs text-charcoal/70">Question → Design → Analysis → Evidence</p>
      </div>
    </div>
  );
}
