import { RotateCcw, Bug } from 'lucide-react';
import { SectionShell } from './SectionShell';

const CATEGORIES = ['All', 'Overview', 'Markets', 'Portfolio', 'Activity', 'Research'] as const;

interface ControlBarProps {
  activeCategory: string;
  onCategoryChange: (c: string) => void;
  debugMode: boolean;
  onDebugModeChange: (d: boolean) => void;
  onReset: () => void;
}

export function ControlBar({
  activeCategory,
  onCategoryChange,
  debugMode,
  onDebugModeChange,
  onReset,
}: ControlBarProps) {
  return (
    <SectionShell className="mb-6">
      <div className="flex flex-wrap items-center gap-2 py-2 sm:gap-3">
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-surface-800 text-surface-100'
                  : 'text-surface-500 hover:text-surface-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="hidden h-4 w-px bg-surface-800 sm:block" />

        <button
          onClick={() => onDebugModeChange(!debugMode)}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            debugMode
              ? 'bg-surface-800 text-emerald-400'
              : 'text-surface-500 hover:text-surface-300'
          }`}
        >
          <Bug className="h-3 w-3" />
          Debug
        </button>

        <button
          onClick={onReset}
          className="ml-auto flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-surface-500 transition-colors hover:text-surface-300"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>
    </SectionShell>
  );
}
