export default function ProgressBar({ value, colorClass = 'bg-accent-600', label = 'Progress' }) {
  const safeValue = Math.min(100, Math.max(0, value))

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100"
      role="progressbar"
      aria-label={label}
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ease-out ${colorClass}`}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  )
}
