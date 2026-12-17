interface AvailabilityBadgeProps {
  label: string
  animated?: boolean
  className?: string
}

function AvailabilityBadge({
  label,
  animated = true,
  className,
}: AvailabilityBadgeProps) {
  return (
    <div
      className={[
        'inline-flex items-center gap-2.5 text-sm font-medium text-muted',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="relative flex size-2 shrink-0" aria-hidden="true">
        {animated ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-spark opacity-60 motion-reduce:hidden" />
        ) : null}
        <span className="relative inline-flex size-2 rounded-full bg-spark" />
      </span>
      <span>{label}</span>
    </div>
  )
}

export default AvailabilityBadge
