import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'sensor-cgm',
  module: 4,
  title: 'Usando bem o sensor',
  subtitle: 'Atraso, setas e leituras que mentem',
  oneLiner: 'O sensor conta a história com alguns minutos de atraso — olhe a seta, não só o número.',
  minutes: 6,
  quizId: 'sensor-e-metas',
  sections: [
    {
      id: 'atraso',
      title: 'O sensor mede outro líquido',
      body: 'O [CGM](gloss:cgm) mede o **líquido intersticial**, não o sangue. Há um atraso de cerca de **5 a 15 minutos** em relação à ponta de dedo — maior quando a glicose está caindo rápido. Esse atraso explica por que, durante uma queda, o sensor mostra mais do que você realmente tem.',
    },
    {
      id: 'setas',
      title: 'Leia a seta, não só o número',
      body: 'Um 95 mg/dL com seta de queda rápida pode já ser menos de 70 no sangue. A seta diz **para onde** a glicose vai; o número diz onde ela estava há alguns minutos. Decisões (comer, corrigir, dirigir, dormir) são sempre número + seta + contexto.',
    },
    {
      id: 'confirmar',
      title: 'Quando confirmar na ponta de dedo',
      body: '- Sintomas não batem com o valor do sensor.\n- Primeiras horas de um sensor novo.\n- Antes de corrigir uma hipoglicemia duvidosa.\n\nLeituras **falsamente baixas** acontecem ao dormir apoiado sobre o sensor (compressão). Alguns modelos sofrem interferência de vitamina C em dose alta ou paracetamol.',
      callout: {
        type: 'alerta',
        body: 'Configure os alarmes de baixa, alta e perda de sinal. Eles são a principal proteção durante o sono.',
      },
    },
  ],
}
