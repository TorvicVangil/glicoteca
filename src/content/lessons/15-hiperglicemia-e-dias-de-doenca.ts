import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'hiperglicemia-e-dias-de-doenca',
  module: 6,
  title: 'Hiperglicemia e dias de doença',
  subtitle: 'Cetonas, febre e o dia em que comer pouco não reduz a insulina',
  oneLiner: 'Doente e sem fome? A insulina basal continua — e glicose alta que não desce pede teste de cetonas.',
  minutes: 7,
  quizId: 'dias-de-doenca',
  sections: [
    {
      id: 'cetoacidose',
      title: 'Por que hiperglicemia pode virar emergência',
      body: 'No DM1, a falta de insulina pode levar à [cetoacidose](gloss:cetoacidose). Febre, infecções e estresse **aumentam** a necessidade de insulina — mesmo comendo pouco. Por isso a regra número 1 dos dias de doença: **nunca suspenda a insulina basal** por estar sem fome ou enjoado, salvo orientação médica.',
    },
    {
      id: 'cetonas',
      title: 'Quando e como medir cetonas',
      body: 'Glicemia acima de **250 mg/dL persistente**, ou sintomas como náusea, dor abdominal e hálito com cheiro de fruta: meça cetonas (fita de cetonemia no sangue ou de urina). Hidrate-se e meça glicose com mais frequência. Peça à sua equipe um **"plano de dias de doença" por escrito**, com doses extras de correção.',
    },
    {
      id: 'bomba',
      title: 'Usuários de bomba: o cateter suspeito',
      body: 'Glicemia alta que **não cai após uma correção** pode ser cateter obstruído ou dobrado — a insulina não está entrando. Corrija com caneta e troque o conjunto de infusão. Não insista em corrigir pela bomba.',
    },
    {
      id: 'emergencia',
      title: 'Procure emergência imediatamente se',
      body: '- Vômitos repetidos e você não consegue se hidratar.\n- Cetonas moderadas ou altas.\n- Respiração rápida e profunda.\n- Confusão ou sonolência intensa.\n- Glicemia que não baixa apesar das correções.',
      callout: {
        type: 'alerta',
        body: 'Cetoacidose se trata no hospital, com soro e insulina venosa. Esperar passar em casa é o erro que mata.',
      },
    },
  ],
}
