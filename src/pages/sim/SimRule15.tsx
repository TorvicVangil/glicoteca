import { useState } from 'react'
import { Link } from 'react-router'
import { PageShell } from '../../components/layout/PageShell'
import { Markdown } from '../../components/Markdown'

interface Step {
  bg: number
  situation: string
  options: { text: string; good: boolean; feedback: string }[]
}

const steps: Step[] = [
  {
    bg: 62,
    situation:
      'O sensor alarma: **62 mg/dL**, seta caindo devagar. Você está em casa, consciente, com uma fome repentina e as mãos tremendo.',
    options: [
      {
        text: '15 g de carboidrato rápido (1 colher de açúcar na água)',
        good: true,
        feedback:
          'Isso. Quantidade medida de açúcar rápido — nada de gordura junto, que atrasaria a absorção.',
      },
      {
        text: 'Um pote de sorvete: doce e ainda alivia o estresse',
        good: false,
        feedback:
          'A gordura do sorvete atrasa o açúcar justamente quando você precisa de velocidade — e a quantidade descontrolada cobra rebote depois. 15 g medidos resolvem melhor.',
      },
      {
        text: 'Aguentar firme até a próxima refeição',
        good: false,
        feedback:
          'Com insulina ativa a bordo, a queda continua. Abaixo de 70 se trata agora — é o nível 1, o momento barato de resolver.',
      },
    ],
  },
  {
    bg: 62,
    situation: 'Você tomou os 15 g. O relógio marca 5 minutos. A fome continua enorme.',
    options: [
      {
        text: 'Esperar os 15 minutos completos sem comer mais nada',
        good: true,
        feedback:
          'A parte difícil da regra é esta: a absorção leva tempo, e os sintomas passam depois da glicose subir. Esperar evita o rebote.',
      },
      {
        text: 'Comer mais um pouco "para garantir"',
        good: false,
        feedback:
          'O desespero é fisiológico, mas os primeiros 15 g ainda estão absorvendo. Comer de novo agora é a receita da alta de rebote em 2 h.',
      },
    ],
  },
  {
    bg: 66,
    situation:
      '15 minutos. Nova medição (ponta de dedo, lembrando do atraso do sensor): **66 mg/dL**.',
    options: [
      {
        text: 'Repetir: mais 15 g e mais 15 minutos',
        good: true,
        feedback: 'Ainda abaixo de 70 → repete o ciclo. Sem dobrar a dose, sem pânico.',
      },
      {
        text: 'Já subiu de 62 para 66 — considerar resolvido',
        good: false,
        feedback:
          'A regra usa o limiar de 70, não a direção. 66 ainda é hipoglicemia; o ciclo se repete até cruzar os 70.',
      },
    ],
  },
  {
    bg: 88,
    situation:
      'Mais 15 minutos: **88 mg/dL**, seta estável. O almoço é só daqui a 2 horas.',
    options: [
      {
        text: 'Lanche com carboidrato + proteína (pão com queijo) para segurar até o almoço',
        good: true,
        feedback:
          'Fechamento correto: com mais de 1 h até a refeição, o lanche misto evita a segunda queda. Hipo tratada, rebote evitado, padrão anotado para a consulta.',
      },
      {
        text: 'Nada: está acima de 70, caso encerrado',
        good: false,
        feedback:
          'O açúcar rápido se esgota rápido. Com insulina ativa e 2 h até o almoço, a queda pode voltar — o lanche misto é o passo final da regra.',
      },
    ],
  },
]

export function SimRule15() {
  const [stepIdx, setStepIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const step = steps[stepIdx]
  const finished = stepIdx >= steps.length

  if (finished) {
    return (
      <PageShell
        eyebrow="Simulador"
        title="Hipo tratada."
        lead="15 g → 15 minutos → remedição → lanche de proteção. Sem exagero, sem rebote."
        backTo={{ to: '/simulador', label: 'Simuladores' }}
      width="medium"
      >
        <div className="space-y-3">
          <div className="rounded-2xl border border-sage bg-sage-pale/40 p-4 text-[15px] leading-relaxed text-ink">
            <p>
              Na vida real, dois lembretes: confirme hipos duvidosas na ponta de dedo (o sensor
              atrasa na queda) e comunique episódios abaixo de 54 à sua equipe.
            </p>
          </div>
          <Link
            to="/emergencia"
            className="block rounded-full bg-error px-6 py-3 text-center font-semibold text-on-dark"
          >
            Ver o passo a passo completo no SOS
          </Link>
          <button
            type="button"
            onClick={() => {
              setStepIdx(0)
              setPicked(null)
            }}
            className="block w-full rounded-full border border-stone px-6 py-3 text-center font-semibold text-stone"
          >
            Refazer o cenário
          </button>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell
      eyebrow={`Simulador · passo ${stepIdx + 1} de ${steps.length}`}
      title="Regra dos 15"
      lead="Um cenário guiado. Escolha o que faria — e veja o porquê de cada resposta."
      backTo={{ to: '/simulador', label: 'Simuladores' }}
      width="medium"
    >
      <div className="space-y-4">
        <div className="rounded-3xl border border-hairline bg-surface p-5">
          <p className="font-display text-3xl font-light text-error">{step.bg} mg/dL</p>
          <div className="mt-2 text-[15px]">
            <Markdown>{step.situation}</Markdown>
          </div>
        </div>

        <div className="space-y-2">
          {step.options.map((opt, i) => {
            const chosen = picked === i
            return (
              <button
                key={opt.text}
                type="button"
                disabled={picked !== null}
                onClick={() => setPicked(i)}
                className={`block w-full rounded-2xl border p-4 text-left text-[15px] leading-snug ${
                  chosen
                    ? opt.good
                      ? 'border-olive bg-sage-pale/50 text-ink'
                      : 'border-error bg-error/10 text-ink'
                    : 'border-hairline bg-surface text-ink disabled:opacity-50'
                }`}
              >
                {opt.text}
                {chosen && (
                  <span className="mt-2 block text-[14px] text-stone">{opt.feedback}</span>
                )}
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <button
            type="button"
            onClick={() => {
              if (step.options[picked].good) {
                setStepIdx(stepIdx + 1)
                setPicked(null)
              } else {
                setPicked(null)
              }
            }}
            className="w-full rounded-full bg-primary px-6 py-3 font-semibold text-on-primary"
          >
            {step.options[picked].good ? 'Continuar' : 'Tentar de novo'}
          </button>
        )}
      </div>
    </PageShell>
  )
}
