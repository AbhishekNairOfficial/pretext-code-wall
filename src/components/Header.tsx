import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { SectionShell } from './SectionShell';
import { cn } from '../lib/utils';

export type HeaderVariant = 'pretext' | 'legacy';

interface HeaderProps {
  variant?: HeaderVariant;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
    isActive ? 'bg-surface-800 text-surface-100' : 'text-surface-500 hover:text-surface-300',
  );

export function Header({ variant = 'pretext' }: HeaderProps) {
  return (
    <header className="border-b border-surface-800/40 py-4">
      <SectionShell className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-base font-semibold tracking-tight text-surface-100 sm:text-lg"
          >
            Finance Dashboard
          </motion.h1>
          <nav className="flex shrink-0 items-center gap-1" aria-label="Layout mode">
            <NavLink to="/pretext" className={navLinkClass} end>
              Pretext
            </NavLink>
            <NavLink to="/old" className={navLinkClass}>
              Legacy
            </NavLink>
          </nav>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="max-w-md text-xs text-surface-500 sm:text-right"
        >
          {variant === 'legacy' ? (
            <>
              Heights from character heuristics — no real text measurement. Compare with{' '}
              <NavLink to="/pretext" className="text-surface-400 underline decoration-surface-700 underline-offset-2 hover:text-surface-200">
                Pretext
              </NavLink>
              .
            </>
          ) : (
            <>
              Predictive layout via{' '}
              <a
                href="https://github.com/chenglou/pretext"
                target="_blank"
                rel="noopener noreferrer"
                className="text-surface-400 underline decoration-surface-700 underline-offset-2 transition-colors hover:text-surface-200"
              >
                Pretext
              </a>
              . Try{' '}
              <NavLink to="/old" className="text-surface-400 underline decoration-surface-700 underline-offset-2 hover:text-surface-200">
                Legacy
              </NavLink>{' '}
              for contrast.
            </>
          )}
        </motion.p>
      </SectionShell>
    </header>
  );
}
