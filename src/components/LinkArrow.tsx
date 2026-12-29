import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type LinkArrowProps = {
  to: string;
  children: ReactNode;
  className?: string;
};

export function LinkArrow({ to, children, className = '' }: LinkArrowProps) {
  return (
    <Link to={to} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
