import { Link } from 'react-router'
import { ProgressRing } from '../components/ProgressRing'
import { useProgress } from '../lib/progress'
import { lessons } from '../content/lessons'
import { quizzes } from '../content/quizzes'

export function Home() {
  const { progress } = useProgress()
  const lessonsDone = lessons.filter((l) => progress.lessons[l.id]?.completedAt).length
  const quizzesDone = quizzes.filter((q) => progress.quizzes[q.id]).length

  return (
    <main className="mx-auto max-w-lg px-4 pb-28 pt-8">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">Glicoteca</p>
      <h1 className="mt-1 font-display text-[40px] font-light leading-[1.08] text-ink">
        Entenda o seu
        <br />
        diabetes.
      </h1>
      <p className="mt-3 text-[17px] leading-relaxed text-stone">
        O raciocínio por trás de cada decisão — insulina, comida, sensor e emergências — em
        lições curtas, simuladores e cenários. Educativo, com números fictícios: as doses reais
        são suas e da sua equipe.
      </p>

      <div className="mt-6 flex items-center gap-4 rounded-3xl border border-hairline bg-surface p-5">
        <ProgressRing fraction={lessons.length ? lessonsDone / lessons.length : 0} size={56} />
        <div>
          <p className="font-semibold text-ink">
            {lessonsDone} de {lessons.length} lições
          </p>
          <p className="text-sm text-ash">
            {quizzesDone} de {quizzes.length} quizzes feitos
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <HomeCard
          to="/aprender"
          title="Aprender"
          text="Trilha em 8 módulos, do básico aos direitos no SUS"
        />
        <HomeCard
          to="/simulador"
          title="Simular"
          text="Veja a pizza, o pré-bolus e o empilhamento em curvas"
        />
        <HomeCard to="/quiz" title="Quiz" text="Cenários reais com resposta explicada" />
        <HomeCard to="/glossario" title="Glossário" text="FS, I:C, TIR, IOB… sem mistério" />
      </div>

      <Link
        to="/emergencia"
        className="mt-6 block rounded-3xl bg-error p-5 text-on-dark"
      >
        <p className="text-xs font-bold uppercase tracking-[0.08em] opacity-80">SOS · funciona offline</p>
        <p className="mt-1 font-display text-2xl font-light">Hipoglicemia agora?</p>
        <p className="mt-1 text-sm opacity-90">Regra dos 15, glucagon e quando ligar 192.</p>
      </Link>

      <p className="mt-8 text-[13px] leading-relaxed text-ash">
        Material educativo baseado em diretrizes (ADA, SBD, ISPAD) e no guia escrito pelo autor.
        Não substitui orientação médica. Decisões de dose são sempre suas e da sua equipe de
        saúde.
      </p>
    </main>
  )
}

function HomeCard({ to, title, text }: { to: string; title: string; text: string }) {
  return (
    <Link to={to} className="rounded-3xl border border-hairline bg-surface p-4">
      <p className="font-display text-xl font-light text-ink">{title}</p>
      <p className="mt-1 text-[13px] leading-snug text-ash">{text}</p>
    </Link>
  )
}
