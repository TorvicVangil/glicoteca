import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'dias-de-doenca',
  title: 'Dias de doença',
  description: 'Cetonas, gripe, cateter entupido e a hora de ir para a emergência.',
  relatedLessons: ['hiperglicemia-e-dias-de-doenca'],
  questions: [
    {
      id: 'q1',
      scenario: 'Gripe forte, sem apetite, comendo quase nada o dia todo.',
      prompt: 'O que fazer com a insulina basal?',
      lessonId: 'hiperglicemia-e-dias-de-doenca',
      options: [
        {
          text: 'Manter (doença pode até exigir mais) e medir glicose e cetonas com frequência',
          correct: true,
          explanation: 'Infecção aumenta a resistência à insulina mesmo em jejum. Suspender basal no DM1 é o caminho mais curto para a cetoacidose.',
        },
        {
          text: 'Suspender: sem comida, insulina sobra',
          correct: false,
          explanation: 'A basal não cobre comida — cobre a glicose que o fígado libera continuamente. Essa produção não para na gripe; costuma até subir.',
        },
        {
          text: 'Reduzir pela metade por garantia',
          correct: false,
          explanation: 'Mudança de dose em dia de doença é decisão com a equipe (o "plano de dias de doença"). O padrão é manter e vigiar — muitas vezes precisa é de correções extras.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Glicemia 280 mg/dL há 4 horas, náusea e dor de barriga.',
      prompt: 'Qual o próximo passo?',
      lessonId: 'hiperglicemia-e-dias-de-doenca',
      options: [
        {
          text: 'Medir cetonas (sangue ou urina), hidratar e seguir o plano de dias de doença',
          correct: true,
          explanation: 'Acima de 250 persistente + náusea/dor abdominal = checar cetonas agora. Elas dizem se é alta comum ou começo de cetoacidose.',
        },
        {
          text: 'Só corrigir com insulina e esperar passar',
          correct: false,
          explanation: 'A correção pode até ser parte do plano, mas sem medir cetonas você não sabe o tamanho do problema — e cetoacidose precisa de hospital, não de espera.',
        },
        {
          text: 'Comer algo para aliviar a náusea e medir amanhã',
          correct: false,
          explanation: 'Náusea + alta persistente é sinal de alerta clássico de cetose, não de fome. Amanhã pode ser tarde.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Usuário de bomba: 300 mg/dL, correção pela bomba há 1h30, glicose não se mexeu.',
      prompt: 'Hipótese principal?',
      lessonId: 'hiperglicemia-e-dias-de-doenca',
      options: [
        {
          text: 'Cateter obstruído ou dobrado: corrigir com caneta e trocar o conjunto',
          correct: true,
          explanation: 'Correção que não morde é sintoma típico de insulina que não está entrando. Caneta resolve o agora; a troca do conjunto resolve a causa.',
        },
        {
          text: 'FS desatualizado: dobrar a próxima correção pela bomba',
          correct: false,
          explanation: 'Dobrar dose por um cateter entupido é zero insulina do mesmo jeito — e uma dose dupla de risco quando você trocar o conjunto sem saber.',
        },
        {
          text: 'Normal: correção leva 6 h para agir',
          correct: false,
          explanation: 'Em 1h30 a insulina rápida já está perto do pico. Nenhum movimento na curva é anormal e pede investigação do caminho físico da insulina.',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'Vomitou 3 vezes na última hora, não segura nem água, cetonas moderadas.',
      prompt: 'Qual a conduta?',
      lessonId: 'hiperglicemia-e-dias-de-doenca',
      options: [
        {
          text: 'Emergência agora',
          correct: true,
          explanation: 'Vômitos repetidos sem hidratação + cetonas moderadas é exatamente a lista de "procure emergência imediatamente". Cetoacidose se trata com soro e insulina venosa, no hospital.',
        },
        {
          text: 'Soro caseiro e reavaliar em 6 h',
          correct: false,
          explanation: 'Quem não segura água não se hidrata por boca. As 6 h de espera são o espaço que a cetoacidose precisa para piorar.',
        },
        {
          text: 'Aplicar correção grande e dormir',
          correct: false,
          explanation: 'Dormir é perder as horas críticas de vigilância. Desidratação + cetonas moderadas já passou do ponto de manejo em casa.',
        },
      ],
    },
  ],
}
