import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'hipoglicemia',
  title: 'Hipoglicemia na vida real',
  description: 'Madrugadas, setas caindo e as decisões dos minutos que importam.',
  relatedLessons: ['hipoglicemia-e-regra-dos-15', 'hipo-grave-e-glucagon'],
  questions: [
    {
      id: 'q1',
      scenario: 'Sensor marca 62 mg/dL. Você está em casa, consciente e com fome de leão.',
      prompt: 'Qual o melhor tratamento?',
      lessonId: 'hipoglicemia-e-regra-dos-15',
      options: [
        {
          text: '15 g de carboidrato rápido (ex.: 1 colher de açúcar na água), esperar 15 min e medir de novo',
          correct: true,
          explanation: 'Exato: regra dos 15. Quantidade medida, espera disciplinada, remedição — trata sem causar rebote.',
        },
        {
          text: 'Uma barra de chocolate: é doce e resolve rápido',
          correct: false,
          explanation: 'A gordura do chocolate atrasa a absorção do açúcar — o resgate fica lento justamente quando você precisa de velocidade.',
        },
        {
          text: 'Comer até os sintomas passarem',
          correct: false,
          explanation: 'Os sintomas demoram a passar mesmo com a glicose já subindo. Comer até aliviar quase sempre termina em alta de rebote horas depois.',
        },
        {
          text: 'Esperar 30 min: o corpo corrige sozinho',
          correct: false,
          explanation: 'Com insulina injetada agindo, a queda pode continuar. Abaixo de 70 se trata agora, antes de cair mais.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Sensor mostra 95 mg/dL com seta de queda rápida. Você ia sair para dirigir.',
      prompt: 'O que fazer?',
      lessonId: 'sensor-cgm',
      options: [
        {
          text: 'Tratar/comer antes, confirmar que está em pelo menos 70 e estável, e só então dirigir',
          correct: true,
          explanation: 'O sensor atrasa 5–15 min na queda: um 95 caindo rápido pode já ser menos de 70 no sangue. Diretrizes pedem pelo menos 70 confirmado antes de dirigir.',
        },
        {
          text: 'Dirigir normalmente: 95 está dentro do alvo',
          correct: false,
          explanation: 'O número isolado engana — a seta diz que você está caindo, e o valor real já pode estar abaixo do que a tela mostra.',
        },
        {
          text: 'Dirigir e tratar se sentir sintomas',
          correct: false,
          explanation: 'Hipoglicemia ao volante prejudica reação antes de você perceber os sintomas — e quem tem hipos frequentes pode nem senti-los.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Você tratou uma hipo com 15 g há 15 minutos. Nova medição: 65 mg/dL.',
      prompt: 'Próximo passo?',
      lessonId: 'hipoglicemia-e-regra-dos-15',
      options: [
        {
          text: 'Mais 15 g e mais 15 minutos de espera',
          correct: true,
          explanation: 'A regra repete até passar de 70. Persistência disciplinada, sem dobrar a dose por ansiedade.',
        },
        {
          text: 'Dobrar: 30–40 g de uma vez, porque a primeira não funcionou',
          correct: false,
          explanation: 'A primeira dose está agindo — a absorção leva tempo. Dobrar agora é rebote garantido. (Exceção combinada com equipe: abaixo de 54, alguns protocolos usam 20–30 g.)',
        },
        {
          text: 'Aplicar um pouco de insulina para "equilibrar" o que comeu',
          correct: false,
          explanation: 'Nunca durante uma hipo. A insulina que você já tem a bordo é parte da causa.',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'Madrugada de jogo. Fone na cabeça, energético na mesa, última refeição há 6 h.',
      prompt: 'Qual combinação protege a sessão?',
      lessonId: 'hipo-grave-e-glucagon',
      options: [
        {
          text: 'Alarmes do sensor audíveis por cima do fone + kit de carboidrato na mesa',
          correct: true,
          explanation: 'Os dois juntos: o alarme fura o foco do jogo, e o kit ao alcance da mão evita "depois eu pego na cozinha".',
        },
        {
          text: 'Confiar nos sintomas: tremor e suor avisam na hora',
          correct: false,
          explanation: 'O foco no jogo faz ignorar os primeiros sinais — e hipos frequentes reduzem os próprios sintomas.',
        },
        {
          text: 'Deixar a glicose alta de propósito a noite toda',
          correct: false,
          explanation: 'Troca um risco agudo por dano crônico e ainda piora reflexo e concentração. Alarme + kit protege sem sabotar.',
        },
      ],
    },
    {
      id: 'q5',
      scenario: 'Seu irmão te encontra desacordado no sofá, suando frio. Ele sabe que você tem DM1.',
      prompt: 'O que ele deve fazer?',
      lessonId: 'hipo-grave-e-glucagon',
      options: [
        {
          text: 'Nada pela boca; posição de lado, glucagon se houver e SAMU (192)',
          correct: true,
          explanation: 'Pessoa inconsciente não engole com segurança — líquido na boca pode ir para o pulmão. Glucagon qualquer pessoa treinada aplica; 192 completa o socorro.',
        },
        {
          text: 'Colocar açúcar ou refrigerante na boca, aos poucos',
          correct: false,
          explanation: 'Risco de aspiração para o pulmão. Via oral só com a pessoa acordada e capaz de engolir.',
        },
        {
          text: 'Aplicar a insulina que está na mesa, pois é o remédio do diabetes',
          correct: false,
          explanation: 'Perigo extremo: insulina derrubaria ainda mais. Inconsciência em quem usa insulina deve ser tratada como hipoglicemia até prova em contrário.',
        },
      ],
    },
    {
      id: 'q6',
      scenario: 'Hipo tratada, glicemia em 85. O almoço é só daqui a 2 horas.',
      prompt: 'Falta algum passo?',
      lessonId: 'hipoglicemia-e-regra-dos-15',
      options: [
        {
          text: 'Sim: lanche com carboidrato + proteína para segurar até o almoço',
          correct: true,
          explanation: 'Com mais de 1 h até a próxima refeição, o lanche misto evita a segunda queda — a proteína dá sustentação que o açúcar rápido não dá.',
        },
        {
          text: 'Não: acima de 70 está resolvido',
          correct: false,
          explanation: 'O açúcar rápido resolve o agora, mas se esgota rápido. Com insulina ativa a bordo, a queda pode voltar antes do almoço.',
        },
        {
          text: 'Sim: aplicar insulina pelo lanche que vai comer',
          correct: false,
          explanation: 'O lanche pós-hipo é proteção, não refeição comum — em geral não se cobre com bolus. Confirme a orientação com sua equipe.',
        },
      ],
    },
  ],
}
