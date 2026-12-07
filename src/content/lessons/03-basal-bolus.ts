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
      body: 'No esquema basal-bolus (múltiplas aplicações ou bomba), a [insulina basal](gloss:basal) cobre as necessidades de fundo. Já a insulina rápida — o [bolus](gloss:bolus) — cobre **duas coisas diferentes**: o que você come e a glicemia que já está acima do alvo. Cada uma dessas partes tem seu próprio parâmetro: a [relação I:C](gloss:ic) para a comida e o [FS](gloss:fs) para a correção.',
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
      body: 'As insulinas rápidas (lispro, asparte, glulisina) começam a agir em 10–20 min, picam entre 1 e 2,5 h e seguem agindo por 4–5 h ou mais. As ultrarrápidas (Fiasp, Lyumjev) encurtam o início. A Regular humana é mais lenta em tudo. Essa diferença de velocidade é o que define o [pré-bolus](gloss:pre-bolus) de cada uma.',
    },
    {
      id: 'registro',
      title: 'Sem registro, não há ajuste',
      body: 'Registre doses, horários e glicemias (no app do sensor, no app da SBD ou no [Nightscout](gloss:nightscout)). Sem registro não dá para saber se o problema foi a relação I:C, o FS, o horário ou a contagem — e a consulta vira adivinhação.',
    },
  ],
}
