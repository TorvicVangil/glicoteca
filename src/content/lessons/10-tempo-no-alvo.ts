import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'tempo-no-alvo',
  module: 4,
  title: 'Tempo no alvo (TIR)',
  subtitle: 'A métrica que enxerga o que a glicada esconde',
  oneLiner: 'A meta é passar a maior parte do dia entre 70 e 180 — e cada pedacinho a mais já conta.',
  minutes: 6,
  sections: [
    {
      id: 'por-que-tir',
      title: 'Por que não só a glicada',
      body: 'A [glicada](gloss:hba1c) é uma **média** — esconde as oscilações. Duas pessoas com a mesma glicada podem ter dias completamente diferentes. Para quem usa sensor, a métrica do dia a dia é o tempo no alvo.',
    },
    {
      id: 'metas',
      title: 'As metas (DM1/DM2 em geral)',
      body: 'Cada aumento de 5 pontos percentuais no [TIR](gloss:tir) já está associado a benefício clínico — a ideia é evoluir aos poucos, não buscar perfeição.',
      table: {
        headers: ['Métrica', 'Faixa', 'Meta', 'Equivale por dia'],
        rows: [
          ['Tempo no alvo (TIR)', '70–180 mg/dL', '> 70%', 'mais de ~17 h'],
          ['Abaixo do alvo', '< 70 mg/dL', '< 4%', 'menos de ~1 h'],
          ['Muito abaixo', '< 54 mg/dL', '< 1%', 'menos de ~15 min'],
          ['Acima do alvo', '> 180 mg/dL', '< 25%', 'menos de ~6 h'],
          ['Muito acima', '> 250 mg/dL', '< 5%', 'menos de ~1h12'],
        ],
      },
      callout: {
        type: 'dica',
        body: 'Para idosos ou alto risco de hipo grave, a meta é mais conservadora (TIR > 50% e < 1% abaixo de 70). Na gestação as faixas são outras.',
      },
    },
    {
      id: 'agp',
      title: 'O relatório que guia os ajustes',
      body: 'O [AGP](gloss:agp) de 14 dias (app do sensor) mostra **em que horário** o problema se repete. Abra uma vez por semana e investigue **um** problema por vez.',
    },
  ],
}
