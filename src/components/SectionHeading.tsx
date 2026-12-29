import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
};

export function SectionHeading({ eyebrow, title, description, align = 'left', dark = false }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${dark ? 'text-sage-300' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-serif text-3xl leading-tight md:text-4xl lg:text-[3rem] ${dark ? 'text-ivory' : ''}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed md:text-xl ${dark ? 'text-ivory/90' : 'text-charcoal/85'}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
