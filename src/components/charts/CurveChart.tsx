import type { SimPoint } from '../../lib/simModels'

export interface ChartSeries {
  label: string
  color: string
  points: SimPoint[]
  dashed?: boolean
}

export interface ChartMarker {
  atMin: number
  label: string
}

interface Props {
  series: ChartSeries[]
  horizonMin: number
  markers?: ChartMarker[]
  maxBg?: number
  title: string
}

const W = 640
const H = 300
const PAD = { top: 16, right: 12, bottom: 34, left: 40 }

export function CurveChart({ series, horizonMin, markers = [], maxBg = 300, title }: Props) {
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const x = (min: number) => PAD.left + (min / horizonMin) * plotW
  const y = (bg: number) => PAD.top + plotH - (Math.min(bg, maxBg) / maxBg) * plotH

  const path = (pts: SimPoint[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.min).toFixed(1)},${y(p.bg).toFixed(1)}`).join(' ')

  const hours = Array.from({ length: Math.floor(horizonMin / 60) + 1 }, (_, i) => i)

  return (
    <figure className="m-0">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        className="block w-full rounded-3xl border border-hairline bg-surface"
      >
        {/* faixa-alvo 70–180 */}
        <rect
          x={PAD.left}
          y={y(180)}
          width={plotW}
          height={y(70) - y(180)}
          className="fill-sage-pale"
          opacity={0.45}
        />
        <text x={PAD.left + 6} y={y(180) + 14} className="fill-olive" fontSize={11}>
          alvo 70–180
        </text>

        {/* linhas de grade horizontais */}
        {[70, 180, 250].map((v) => (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(v)}
              y2={y(v)}
              className="stroke-hairline"
              strokeDasharray="3 4"
            />
            <text x={PAD.left - 6} y={y(v) + 4} textAnchor="end" className="fill-ash" fontSize={11}>
              {v}
            </text>
          </g>
        ))}

        {/* eixo X em horas */}
        {hours.map((h) => (
          <text
            key={h}
            x={x(h * 60)}
            y={H - PAD.bottom + 18}
            textAnchor="middle"
            className="fill-ash"
            fontSize={11}
          >
            {h}h
          </text>
        ))}

        {/* marcadores de eventos */}
        {markers.map((m) => (
          <g key={`${m.atMin}-${m.label}`}>
            <line
              x1={x(m.atMin)}
              x2={x(m.atMin)}
              y1={PAD.top}
              y2={PAD.top + plotH}
              className="stroke-stone"
              strokeDasharray="2 4"
              opacity={0.6}
            />
            <text
              x={x(m.atMin) + 4}
              y={PAD.top + 12}
              className="fill-stone"
              fontSize={11}
            >
              {m.label}
            </text>
          </g>
        ))}

        {/* curvas */}
        {series.map((s) => (
          <path
            key={s.label}
            d={path(s.points)}
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            strokeDasharray={s.dashed ? '6 5' : undefined}
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-stone">
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="inline-block h-0.5 w-5 rounded-full"
              style={{ backgroundColor: s.color, borderBottom: s.dashed ? '2px dashed' : undefined }}
            />
            {s.label}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
