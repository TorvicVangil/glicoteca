import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'fator-de-sensibilidade',
  module: 2,
  title: 'Fator de sensibilidade e correção',
  subtitle: 'Quanto 1 unidade derruba — e como corrigir sem exagerar',
  oneLiner: 'O FS diz quanto cada unidade de insulina baixa a sua glicose — é a régua da correção.',
  minutes: 6,
  sections: [
    {
      id: 'o-que-e',
      title: 'O que o FS diz',
      body: 'O [FS](gloss:fs) diz quantos mg/dL **uma unidade** de insulina rápida reduz, em média, na sua glicemia. Um FS de 50 significa que 1 U baixa cerca de 50 mg/dL. Ele é usado **apenas** para a parte de correção da dose.',
    },
    {
      id: 'formula',
      title: 'A fórmula da correção',
      body: 'Correção (U) = (glicemia atual − glicemia alvo) ÷ FS',
      callout: {
        type: 'exemplo-ficticio',
        body: 'Glicemia 250 mg/dL, alvo 100, FS 50 → (250 − 100) ÷ 50 = **3 U**. Se a glicemia estiver abaixo do alvo, o resultado fica negativo — algumas equipes orientam descontar essa diferença do bolus da refeição.',
      },
    },
    {
      id: 'origem',
      title: 'De onde vem o número',
      body: 'O ponto de partida costuma ser estimado pela equipe a partir da dose total diária — as chamadas regras de **1500/1800 dividido pela dose total** (veja [A matemática da correção](/aprender/matematica-da-correcao)) — e depois refinado com dados reais. O FS pode mudar ao longo do dia, com atividade física, doença e ciclo menstrual.',
    },
    {
      id: 'cuidado',
      title: 'O erro clássico: corrigir em cima de correção',
      body: 'Corrigir de novo enquanto a dose anterior ainda está agindo ([IOB](gloss:iob)) é a causa clássica de hipoglicemia horas depois. Uma glicemia alta 1 h depois de comer é **esperada** — o que importa é para onde a curva vai, não o número isolado. Veja a lição de [insulina ativa](/aprender/insulina-ativa) e brinque com o [simulador de empilhamento](/simulador/empilhamento).',
    },
  ],
}
