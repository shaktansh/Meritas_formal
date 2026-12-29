import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-600">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#9BAF9E" strokeOpacity="0.12" fill="none">
          <path d="M-80 480 C 300 380, 620 520, 900 380 S 1300 240, 1560 320" />
          <path d="M-80 380 C 320 300, 640 430, 940 300 S 1320 160, 1560 230" />
          <path d="M-80 580 C 280 480, 600 620, 880 480 S 1280 340, 1560 420" />
        </g>
        <g fill="#9BAF9E" fillOpacity="0.3">
          <circle cx="300" cy="428" r="3.5" />
          <circle cx="900" cy="380" r="3" />
          <circle cx="1240" cy="264" r="4" />
          <circle cx="620" cy="472" r="2.5" />
        </g>
      </svg>
      <div className="container-site relative py-24 md:py-32">
        <Reveal>
          <p className="eyebrow text-sage-300">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.15] text-white md:text-5xl lg:text-6xl">{title}</h1>
          {description && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/90 md:text-xl">{description}</div>}
          {children && <div className="mt-9 flex flex-wrap items-center gap-4">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
