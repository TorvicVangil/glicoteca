import { Link } from 'react-router'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import {
  IlloHipo,
  IlloPrato,
  IlloSensor,
  IlloSim,
} from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'

const sims = [
  {
    id: 'refeicao',
    title: 'A pizza das 21h',
    text: 'Refeição gordurosa vs normal — e o que o bolus dividido muda no pico tardio.',
    illo: IlloPrato,
  },
  {
    id: 'pre-bolus',
    title: 'O momento de aplicar',
    text: 'Arraste o pré-bolus de −30 a +15 min e veja o pico pós-refeição mudar.',
    illo: IlloSensor,
  },
  {
    id: 'empilhamento',
    title: 'Empilhamento de insulina',
    text: 'Duas correções próximas demais — e a hipo que chega horas depois.',
    illo: IlloSim,
  },
  {
    id: 'regra-dos-15',
    title: 'Regra dos 15',
    text: 'Pratique o tratamento da hipo passo a passo, sem pressa e sem exagero.',
    illo: IlloHipo,
  },
]

export function SimIndex() {
  return (
    <PageShell
      eyebrow="Simulador"
      title="Veja as curvas"
      lead="Brinque com um corpo de exemplo e entenda o formato de cada fenômeno — os fenômenos são reais, o corpo é fictício. Serve para aprender o raciocínio, nunca para calcular dose."
      width="wide"
    >
      <div className="mb-5">
        <FictitiousBadge />
      </div>
      <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
        {sims.map((sim) => (
          <li key={sim.id}>
            <Link
              to={`/simulador/${sim.id}`}
              className="flex h-full items-center gap-4 rounded-3xl border border-hairline bg-surface p-4 transition-[border-color,box-shadow,transform] active:scale-[0.99] lg:hover:border-silver lg:hover:shadow-sm"
            >
              <sim.illo size={72} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl font-light text-ink">{sim.title}</p>
                <p className="mt-1 text-[14px] leading-snug text-ash">{sim.text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
