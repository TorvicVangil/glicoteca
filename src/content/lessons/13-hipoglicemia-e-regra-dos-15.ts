import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'hipoglicemia-e-regra-dos-15',
  module: 5,
  title: 'Hipoglicemia e a regra dos 15',
  subtitle: 'Os três níveis e o tratamento que não exagera',
  oneLiner: 'Abaixo de 70: 15 g de açúcar rápido, 15 minutos de espera, medir de novo. Simples assim — e sem exagerar.',
  minutes: 7,
  quizId: 'hipoglicemia',
  sections: [
    {
      id: 'niveis',
      title: 'Os três níveis (classificação da ADA)',
      body: 'Sintomas comuns: tremor, suor frio, palpitação, fome súbita, ansiedade, visão turva, irritabilidade, dor de cabeça, dificuldade de concentração.',
      table: {
        headers: ['Nível', 'Definição', 'O que significa'],
        rows: [
          ['Nível 1', '70 a 54 mg/dL', 'Valor de alerta: trate agora, antes de cair mais'],
          ['Nível 2', 'abaixo de 54 mg/dL', 'Clinicamente importante; aparecem sintomas neurológicos (confusão, fala enrolada)'],
          ['Nível 3', 'qualquer valor', 'Grave: a pessoa precisa de ajuda de outra para ser tratada'],
        ],
      },
      callout: {
        type: 'alerta',
        body: 'Quem tem hipoglicemias frequentes pode deixar de sentir os sintomas (hipoglicemia sem aviso). Isso precisa ser levado à equipe.',
      },
    },
    {
      id: 'regra',
      title: 'A regra dos 15',
      body: 'Para pessoa **consciente e capaz de engolir**:\n\n1. Abaixo de 70 mg/dL (ou sintomas sem como medir): **15 g de carboidrato rápido**. Glicose pura (15–20 g) é a opção preferida.\n2. Espere **15 minutos sem comer mais nada** e meça de novo (lembre do atraso do sensor; se possível, ponta de dedo).\n3. Ainda abaixo de 70? Repita os 15 g.\n4. Voltou acima de 70: se a próxima refeição demora mais de 1 h, lanche com carboidrato **e** proteína.\n\nO passo a passo com as opções de 15 g fica sempre à mão na aba **SOS** — funciona até sem internet. Pratique no [simulador da regra dos 15](/simulador/regra-dos-15).',
    },
    {
      id: 'erros',
      title: 'Os dois erros clássicos',
      body: '- **Tratar com a comida errada**: chocolate, biscoito recheado, sorvete e leite têm gordura que atrasa a absorção do açúcar.\n- **Comer a geladeira inteira**: o desespero é real, mas o exagero cobra uma alta de rebote horas depois. 15 g, relógio, remedição.',
    },
  ],
}
