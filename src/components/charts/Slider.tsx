interface Props {
  label: string
  value: number
  min: number
  max: number
  step?: number
  format?: (v: number) => string
  onChange: (v: number) => void
}

export function Slider({ label, value, min, max, step = 1, format, onChange }: Props) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm text-stone">
        <span>{label}</span>
        <span className="font-semibold text-ink">{format ? format(value) : value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-primary"
      />
    </label>
  )
}
