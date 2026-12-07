import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Markdown } from '../../components/Markdown'
import {
  IlloAcompanhante,
  IlloEntender,
  IlloHipo,
  IlloSos,
} from '../../components/illustrations/Illustrations'

interface Step {
  title: string
  body: string
  illo: (p: { size?: number }) => React.ReactElement
}

const STEPS: Step[] = [
  {
    title: 'O que é diabetes tipo 1',
    illo: IlloEntender,
    body: 'O corpo **parou de produzir insulina** — o hormônio que deixa o açúcar do sangue entrar nas células.\n\nNão foi excesso de doce, **não é culpa de ninguém** e não pega. A pessoa repõe insulina todos os dias para viver — e pode fazer tudo o que qualquer pessoa faz.',
  },
  {
    title: 'Reconheça o açúcar baixo',
    illo: IlloHipo,
    body: 'A **hipoglicemia** é o perigo rápido. Sinais comuns:\n\n- tremor, suor frio, palidez\n- fome súbita, coração acelerado\n- confusão, fala enrolada, irritação "do nada"\n\nParece embriaguez ou birra — **não é**. Na dúvida, trate como hipo.',
  },
  {
    title: 'Como ajudar (consciente)',
    illo: IlloAcompanhante,
    body: 'Se a pessoa está acordada e consegue engolir:\n\n1. Dê **15 g de açúcar rápido**: 1 colher de sopa de açúcar, 150 ml de suco ou refrigerante **comum** (nunca diet/zero).\n2. Espere **15 minutos** junto com ela.\n3. Melhorou? Ótimo. Não? Repita.\n\nNão ofereça chocolate ou bolacha recheada — a gordura atrasa o socorro.',
  },
  {
    title: 'Desmaiou? Faça isto',
    illo: IlloSos,
    body: '**Nada pela boca** — risco de engasgo.\n\n1. Deite a pessoa **de lado**.\n2. Ligue **192 (SAMU)**.\n3. Se houver **glucagon** (injeção ou spray nasal) e você souber onde fica, use — não tem como errar: ele só sobe o açúcar.\n\nAvise a família. Fique até o socorro chegar.',
  },
  {
    title: 'No dia a dia',
    illo: IlloAcompanhante,
    body: 'O que ajuda de verdade:\n\n- Trate normal: a pessoa **pode comer bolo** na festa — ela sabe se cobrir.\n- Evite "pode comer isso?" e "foi muito açúcar?" — cansa.\n- Saiba onde fica o kit de hipo dela.\n- Num dia difícil (acontece), ofereça companhia, não julgamento.',
  },
]

export function CompanionPage() {
  const [step, setStep] = useState(0)
  const current = STEPS[step]

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step])

  return (
    <main className="mx-auto max-w-lg px-4 pb-28 pt-8 lg:max-w-2xl lg:px-8 lg:pb-16 lg:pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">
        Para quem convive · pais, escola, amigos, trabalho
      </p>
      <h1 className="font-display text-[30px] font-light leading-[1.1] text-ink">
        Alguém que você ama tem DM1
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone">
        Cinco passos para entender e saber agir. Leva 3 minutos — e pode salvar uma vida.
      </p>

      {/* barra de progresso segmentada */}
      <div className="mt-5 flex gap-1.5" aria-hidden>
        {STEPS.map((s, i) => (
          <span
            key={s.title}
            className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-hairline'}`}
          />
        ))}
      </div>

      <section className="mt-5 rounded-3xl border border-hairline bg-surface p-5">
        <div className="flex justify-center">
          <current.illo size={110} />
        </div>
        <h2 className="mt-3 font-display text-2xl font-light text-ink">{current.title}</h2>
        <div className="prose-sm mt-2 text-[15px] leading-relaxed text-ink [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
          <Markdown>{current.body}</Markdown>
        </div>
      </section>

      <div className="mt-4 flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="rounded-full border border-hairline bg-surface px-6 py-3 font-semibold text-ink"
          >
            Voltar
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="flex-1 rounded-full bg-primary px-6 py-3 font-semibold text-on-primary"
          >
            Continuar
          </button>
        ) : (
          <Link
            to="/emergencia"
            className="flex-1 rounded-full bg-primary px-6 py-3 text-center font-semibold text-on-primary"
          >
            Ver o guia SOS completo
          </Link>
        )}
      </div>

      <p className="mt-6 text-[13px] leading-relaxed text-ash">
        Compartilhe este link com quem convive com você:{' '}
        <strong className="text-stone">glicoteca.gilvanvictor14.workers.dev/acompanhante</strong>.
        Funciona offline depois de aberto uma vez.
      </p>
    </main>
  )
}
