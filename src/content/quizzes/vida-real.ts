import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'vida-real',
  title: 'Vida real',
  description: 'Treino, cerveja, viagem e os direitos que você talvez não use.',
  relatedLessons: ['exercicio-fisico', 'alcool-festas-viagens', 'direitos-no-brasil'],
  questions: [
    {
      id: 'q1',
      scenario: 'Treino longo de pernas à noite. Glicemia perfeita ao deitar.',
      prompt: 'Que risco ainda existe?',
      lessonId: 'exercicio-fisico',
      options: [
        {
          text: 'Hipoglicemia de madrugada: os músculos repõem glicogênio por até 24 h após o treino',
          correct: true,
          explanation: 'A reposição de estoques puxa glicose do sangue por horas. Noite pós-treino intenso = alarme de baixa ligado e, se estiver na parte baixa do alvo, lanche misto antes de dormir.',
        },
        {
          text: 'Nenhum: glicemia boa ao deitar encerra o dia',
          correct: false,
          explanation: 'O efeito tardio do exercício é exatamente o que transforma uma noite "perfeita" em hipo às 3h da manhã.',
        },
        {
          text: 'Hiperglicemia de rebote do treino',
          correct: false,
          explanation: 'A subida por adrenalina acontece durante/logo após treino intenso. Horas depois, o vetor dominante é a queda pela reposição de glicogênio.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Festa: três cervejas e pouca comida. Chegando em casa, 110 mg/dL.',
      prompt: 'Qual o cuidado antes de dormir?',
      lessonId: 'alcool-festas-viagens',
      options: [
        {
          text: 'Comer carboidrato, deixar o alarme de baixa ligado e considerar a madrugada de risco',
          correct: true,
          explanation: 'O fígado ocupado com o álcool deixa de liberar glicose por muitas horas — a hipo alcoólica chega de madrugada ou de manhã. 110 ao deitar não protege o resto da noite.',
        },
        {
          text: 'Nada: 110 está ótimo',
          correct: false,
          explanation: 'Sem álcool, talvez. Com álcool e pouca comida, 110 é ponto de partida de uma descida longa.',
        },
        {
          text: 'Aplicar correção preventiva para a cerveja',
          correct: false,
          explanation: 'Perigo invertido: o risco do álcool é hipo, não alta. Insulina extra agora soma dois vetores de queda.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Viagem de avião de 10 dias.',
      prompt: 'Onde vai a insulina?',
      lessonId: 'alcool-festas-viagens',
      options: [
        {
          text: 'Na bagagem de mão, em quantidade dobrada, com receita/laudo junto',
          correct: true,
          explanation: 'O porão congela (insulina congelada é insulina perdida) e mala extraviada não avisa antes. Receita destrava segurança de aeroporto e compra de emergência.',
        },
        {
          text: 'Na mala despachada, protegida pelas roupas',
          correct: false,
          explanation: 'Temperatura do porão pode congelar o frasco, e extravio te deixa dias sem o hormônio que te mantém vivo.',
        },
        {
          text: 'Só a quantidade exata, para não dar volume',
          correct: false,
          explanation: 'Atraso de voo, quebra de caneta, frasco que cai: a reserva dobrada é o seguro mais barato da viagem.',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'A UBS negou as fitas de glicemia alegando "falta no estoque" pela terceira vez.',
      prompt: 'O que fazer?',
      lessonId: 'direitos-no-brasil',
      options: [
        {
          text: 'Pedir a negativa por escrito/protocolo e acionar a ouvidoria do SUS (136) ou a Defensoria Pública',
          correct: true,
          explanation: 'A Lei 11.347/2006 garante os insumos de monitoramento a quem está cadastrado. Protocolo documenta; ouvidoria e Defensoria destravam — e a via para insumos de diabetes é comum.',
        },
        {
          text: 'Desistir e comprar para sempre do próprio bolso',
          correct: false,
          explanation: 'Comprar pontualmente pode ser necessário, mas desistir do direito perpetua a falha — e fita de glicemia é gasto contínuo que a lei cobre.',
        },
        {
          text: 'Voltar todo dia até ter sorte',
          correct: false,
          explanation: 'Sem registro escrito, cada "volte amanhã" desaparece. O protocolo é o que transforma a negativa em caso cobrável.',
        },
      ],
    },
    {
      id: 'q5',
      scenario: 'Dias antes da menstruação, as glicemias sobem sem mudança na rotina.',
      prompt: 'O que provavelmente está acontecendo?',
      lessonId: 'alcool-festas-viagens',
      options: [
        {
          text: 'Resistência à insulina pela progesterona — padrão real e ajustável com a equipe',
          correct: true,
          explanation: 'A fase lútea aumenta a resistência; muitas pessoas usam parâmetros mais fortes nesses dias e voltam ao normal com o fluxo. Registrar o ciclo junto com as curvas revela o padrão.',
        },
        {
          text: 'Coincidência: hormônio não mexe com glicose',
          correct: false,
          explanation: 'Hormônios são dos fatores que mais mexem — cortisol, GH, progesterona e adrenalina têm efeito documentado na resistência à insulina.',
        },
        {
          text: 'Erro de contagem que só acontece nesses dias',
          correct: false,
          explanation: 'Quando a alta se repete em fase previsível do ciclo com a mesma comida de sempre, o relógio hormonal é o suspeito — não a balança.',
        },
      ],
    },
  ],
}
