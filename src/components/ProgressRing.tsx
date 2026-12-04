interface Props {
  /** 0 a 1 */
  fraction: number
  size?: number
  label?: string
}

export function ProgressRing({ fraction, size = 44, label }: Props) {
  const r = (size - 6) / 2
  const c = 2 * Math.PI * r
  const done = Math.max(0, Math.min(1, fraction))
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label ?? `${Math.round(done * 100)}% concluído`}
    >
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="stroke-hairline" strokeWidth={4} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-olive"
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={`${c * done} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        className="fill-stone"
        fontSize={size * 0.26}
        fontWeight={600}
      >
        {Math.round(done * 100)}%
      </text>
    </svg>
  )
}
