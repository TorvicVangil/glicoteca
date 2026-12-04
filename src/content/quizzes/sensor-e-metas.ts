import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'sensor-e-metas',
  title: 'Sensor e metas',
  description: 'Setas, atraso intersticial, TIR e o relatório que guia ajustes.',
  relatedLessons: ['tempo-no-alvo', 'sensor-cgm'],
  questions: [
    {
      id: 'q1',
      scenario: 'Você acorda com o alarme: 55 mg/dL. Sem nenhum sintoma, dormindo de lado em cima do braço do sensor.',
      prompt: 'Primeira hipótese?',
      lessonId: 'sensor-cgm',
      options: [
        {
          text: 'Leitura falsamente baixa por compressão — confirmar na ponta de dedo antes de tratar',
          correct: true,
          explanation: 'Dormir apoiado sobre o sensor comprime o tecido e derruba a leitura. Sem sintomas + posição suspeita = confirmar no dedo. Se confirmar baixa de verdade, regra dos 15.',
        },
        {
          text: 'Hipoglicemia certa — tratar imediatamente sem perder tempo',
          correct: false,
          explanation: 'Na dúvida real, tratar é o caminho seguro. Mas aqui há um sinal clássico de leitura falsa (compressão) e zero sintomas: 30 segundos para confirmar no dedo evitam carboidrato desnecessário. Hipo duvidosa é exatamente o caso de confirmar.',
        },
        {
          text: 'Sensor quebrou de vez — arrancar e colocar outro',
          correct: false,
          explanation: 'Compressão passa em minutos depois que você sai de cima. Trocar sensor por isso desperdiça insumo.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Seu relatório de 14 dias: TIR 58%, com altas repetidas sempre entre 7h e 10h da manhã.',
      prompt: 'O que esse padrão sugere investigar?',
      lessonId: 'tempo-no-alvo',
      options: [
        {
          text: 'A manhã: relação I:C do café, pré-bolus matinal ou fenômeno do alvorecer',
          correct: true,
          explanation: 'O AGP serve para isso: o horário do problema aponta o parâmetro. Alta pós-café recorrente = conversa sobre I:C mais forte de manhã e/ou pré-bolus mais longo.',
        },
        {
          text: 'Nada: 58% está bom o suficiente',
          correct: false,
          explanation: 'A meta geral é >70%, mas o ponto não é culpa — é que há um padrão claro e tratável. Cada +5% de TIR já traz benefício.',
        },
        {
          text: 'Aumentar todas as doses do dia em 10%',
          correct: false,
          explanation: 'O problema mora num horário específico. Mexer no dia inteiro para consertar a manhã cria hipos à tarde.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Duas pessoas têm glicada 7,0%. Uma oscila entre 40 e 300; a outra fica quase sempre entre 80 e 180.',
      prompt: 'O que isso ilustra?',
      lessonId: 'tempo-no-alvo',
      options: [
        {
          text: 'A glicada é uma média e esconde oscilações — por isso o TIR complementa',
          correct: true,
          explanation: 'Mesma média, vidas completamente diferentes: a primeira alterna perigo de hipo com picos. O tempo no alvo revela o que a média esconde.',
        },
        {
          text: 'As duas estão igualmente bem controladas',
          correct: false,
          explanation: 'As oscilações extremas da primeira trazem risco de hipo grave e desgaste diário que a glicada não mostra.',
        },
        {
          text: 'O laboratório errou em uma das duas',
          correct: false,
          explanation: 'Nenhum erro: médias iguais podem vir de curvas muito diferentes. É matemática, e é o limite conhecido da glicada.',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'Sensor novo instalado há 2 horas marca 190; você se sente normal e o valor destoa do seu padrão.',
      prompt: 'Corrigir já?',
      lessonId: 'sensor-cgm',
      options: [
        {
          text: 'Confirmar na ponta de dedo primeiro: primeiras horas de sensor novo são as menos confiáveis',
          correct: true,
          explanation: 'Sensores recém-inseridos ainda estão "assentando" e erram mais. Confirmação antes de dose evita corrigir um número fantasma.',
        },
        {
          text: 'Sim: 190 é alto, e o sensor é novo — mais confiável ainda',
          correct: false,
          explanation: 'É o contrário: o início da vida útil é o período de maior erro de leitura em vários modelos.',
        },
        {
          text: 'Ignorar o sensor no primeiro dia inteiro',
          correct: false,
          explanation: 'Não precisa descartar o dia — basta confirmar no dedo as leituras que guiariam uma decisão de dose.',
        },
      ],
    },
    {
      id: 'q5',
      scenario: 'Meta de tempo abaixo de 70 mg/dL no consenso internacional.',
      prompt: 'Qual o limite?',
      lessonId: 'tempo-no-alvo',
      options: [
        {
          text: 'Menos de 4% do dia (menos de ~1 h)',
          correct: true,
          explanation: 'E menos de 1% abaixo de 54. Passou disso de forma consistente, é assunto prioritário de consulta — antes mesmo de melhorar o TIR.',
        },
        {
          text: 'Zero: nenhuma hipo é aceitável',
          correct: false,
          explanation: 'Zero absoluto não é meta realista com insulina injetada — buscá-lo costuma significar rodar alto demais. O consenso aceita até 4%.',
        },
        {
          text: 'Até 10%, desde que o TIR passe de 70%',
          correct: false,
          explanation: '10% do dia abaixo de 70 (2h24) é muito risco. TIR alto não compensa excesso de hipos: as metas valem juntas.',
        },
      ],
    },
  ],
}
