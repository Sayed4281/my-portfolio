import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  animation?: string;
  delay?: number;
  duration?: number;
}

export default function ScrollReveal({ children, className, delay = 0 }: Props) {
  return <div className={['section-enter', className].filter(Boolean).join(' ')} style={{ animationDelay: delay + 's' }}>{children}</div>;
}
