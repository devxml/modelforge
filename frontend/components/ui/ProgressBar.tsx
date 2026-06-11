interface ProgressBarProps {
  value: number;
  indeterminate?: boolean;
  className?: string;
}

export default function ProgressBar({ value, indeterminate, className = '' }: ProgressBarProps) {
  return (
    <div
      className={`h-1 rounded-full bg-surface-3 overflow-hidden ${className}`}
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {indeterminate ? (
        <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-accent to-accent-2 animate-[progress-indeterminate_1.5s_ease-in-out_infinite]" />
      ) : (
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      )}
    </div>
  );
}
