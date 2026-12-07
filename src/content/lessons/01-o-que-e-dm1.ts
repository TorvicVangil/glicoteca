import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'o-que-e-dm1',
  module: 1,
  title: 'O que acontece no corpo',
  subtitle: 'Por que o DM1 existe e por que a insulina é inegociável',
  oneLiner: 'O corpo parou de fabricar insulina — a "chave" que deixa a energia entrar nas células. A gente repõe essa chave todos os dias.',
  minutes: 6,
  sections: [
    {
      id: 'autoimune',
      title: 'Uma doença autoimune, não um castigo',
      body: 'No diabetes tipo 1, o sistema imunológico ataca por engano as células beta do pâncreas — as únicas que produzem insulina. Com o tempo, a produção cai até praticamente zerar. **Ninguém causa o próprio DM1**: não foi o açúcar, não foi o estilo de vida. É uma combinação de predisposição genética com gatilhos ainda estudados.',
    },
    {
      id: 'papel-insulina',
      title: 'O papel da insulina',
      body: 'A insulina é a "chave" que deixa a glicose do sangue entrar nas células para virar energia. Sem ela, a glicose se acumula no sangue (hiperglicemia) enquanto as células passam fome. Por isso o corpo sem insulina começa a queimar gordura e produz cetonas — o caminho da [cetoacidose](gloss:cetoacidose).',
      callout: {
        type: 'alerta',
        body: 'No DM1 a insulina é reposição de um hormônio vital, como hormônio de tireoide para quem não tem tireoide. Não é "remédio para doença descontrolada" — é o que o pâncreas faria.',
      },
    },
    {
      id: 'duas-insulinas',
      title: 'Por que duas insulinas (ou uma bomba)',
      body: 'Um pâncreas saudável libera insulina de dois jeitos: um gotejar constante o dia inteiro e jatos rápidos nas refeições. O tratamento imita isso: a [insulina basal](gloss:basal) cobre o fundo, e o [bolus](gloss:bolus) de insulina rápida cobre refeições e correções. A bomba de insulina faz os dois papéis só com insulina rápida.',
    },
    {
      id: 'o-que-da-pra-viver',
      title: 'O que dá para viver com isso',
      body: 'Tudo: comer de (quase) tudo com contagem de carboidratos, treinar, viajar, trabalhar, ter filhos. O manejo moderno — sensor, metas de [tempo no alvo](gloss:tir), insulinas análogas — existe para a doença caber na sua vida, e não o contrário. As lições seguintes mostram o raciocínio por trás de cada ferramenta.',
    },
  ],
}
