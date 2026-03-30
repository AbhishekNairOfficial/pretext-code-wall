import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface SectionShellProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionShell({ children, className, id }: SectionShellProps) {
  return (
    <section id={id} className={cn('mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </section>
  );
}
