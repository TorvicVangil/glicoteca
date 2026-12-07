import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'tipos-e-mitos',
  module: 1,
  title: 'Tipos de diabetes e mitos',
  subtitle: 'DM1, DM2, LADA — e as frases que você vai ouvir por aí',
  oneLiner: 'Existem vários tipos de diabetes, e nenhum deles foi causado por comer doce.',
  minutes: 5,
  sections: [
    {
      id: 'tipos',
      title: 'Não é tudo o mesmo diabetes',
      body: 'Os nomes parecidos confundem até profissionais.',
      table: {
        headers: ['Tipo', 'O que é', 'Tratamento típico'],
        rows: [
          ['DM1', 'Autoimune: o corpo destrói as células produtoras de insulina. Costuma surgir na infância ou juventude, mas pode vir em qualquer idade.', 'Insulina sempre, desde o diagnóstico'],
          ['DM2', 'Resistência à insulina + produção insuficiente. Ligado a genética e metabolismo; o mais comum.', 'Comprimidos, injetáveis e às vezes insulina'],
          ['LADA', 'Autoimune de progressão lenta no adulto. Começa parecendo DM2.', 'Evolui para insulina'],
          ['Gestacional', 'Surge na gravidez pela resistência hormonal.', 'Dieta, e insulina se preciso'],
        ],
      },
    },
    {
      id: 'mitos',
      title: 'Mitos que não sobrevivem a esta lição',
      body: '- **"Comeu muito doce, deu diabetes."** DM1 é autoimune; açúcar não causa.\n- **"Diabético não pode comer carboidrato."** Pode — contando e cobrindo com insulina. É o que a contagem avançada permite.\n- **"Insulina vicia / é o último recurso."** No DM1 ela é o primeiro e único recurso desde o dia 1; não existe tratamento sem ela.\n- **"Glicemia alta é falta de disciplina."** Dezenas de fatores mexem na glicose — hormônios, sono, estresse, doença, calor, exercício. Oscilar faz parte; o objetivo é tendência, não perfeição.\n- **"Chá de alguma coisa cura."** Nada reverte a destruição autoimune. Promessa de cura é golpe.',
      callout: {
        type: 'dica',
        body: 'Você não deve explicação a ninguém — mas ter essas respostas prontas ajuda nos almoços de família.',
      },
    },
  ],
}
