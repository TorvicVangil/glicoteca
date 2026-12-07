import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'basal-bolus',
  module: 2,
  title: 'O esquema basal-bolus',
  subtitle: 'Uma insulina para o fundo, outra para o que acontece',
  oneLiner: 'Uma insulina lenta segura o dia inteiro; a rápida entra quando você come ou quando a glicose sobe.',
  minutes: 5,
  sections: [
    {
      id: 'duas-funcoes',
      title: 'Duas insulinas, três funções',
      body: 'A [basal](gloss:basal) cobre o corpo em repouso, o dia todo. O [bolus](gloss:bolus) (rápida) cobre **duas coisas**: a comida — régua da [relação I:C](gloss:ic) — e a glicose acima do alvo — régua do [FS](gloss:fs).',
    },
    {
      id: 'formula',
      title: 'A fórmula do bolus completo',
      body: 'Bolus = (gramas de carboidrato ÷ relação I:C) + correção',
      callout: {
        type: 'exemplo-ficticio',
        body: 'Almoço com 75 g de carboidrato, relação 1:15, glicemia 180, alvo 100, FS 40 → 75 ÷ 15 = 5 U da refeição + (180 − 100) ÷ 40 = 2 U de correção → **7 U**. Números fictícios: os seus são definidos com sua equipe.',
      },
    },
    {
      id: 'tipos-de-insulina',
      title: 'Velocidades diferentes',
      body: 'Cada insulina tem seu ritmo — e é ele que define o [pré-bolus](gloss:pre-bolus).',
      table: {
        headers: ['Insulina', 'Começa', 'Pico', 'Dura'],
        rows: [
          ['Rápida (lispro, asparte)', '10–20 min', '1–2,5 h', '4–5 h'],
          ['Ultrarrápida (Fiasp, Lyumjev)', '~5 min', '1–2 h', '4 h'],
          ['Regular humana', '30–60 min', '2–4 h', '6 h'],
        ],
      },
    },
    {
      id: 'registro',
      title: 'Sem registro, não há ajuste',
      body: 'Registre doses, horários e glicemias (app do sensor, app da SBD ou [Nightscout](gloss:nightscout)). Sem registro, a consulta vira adivinhação.',
    },
  ],
}
