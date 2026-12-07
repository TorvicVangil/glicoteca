import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'refeicoes-gordurosas',
  module: 3,
  title: 'Pizza, hambúrguer e o pico tardio',
  subtitle: 'Quando a contagem está certa e a glicose sobe mesmo assim',
  oneLiner: 'Comida gordurosa engana: fica tudo calmo na primeira hora e a glicose sobe horas depois, de madrugada.',
  minutes: 8,
  quizId: 'comida-e-pre-bolus',
  sections: [
    {
      id: 'fenomeno',
      title: 'O que a gordura faz',
      body: 'Gordura e proteína em grande quantidade **atrasam o esvaziamento do estômago** e **aumentam a resistência à insulina** depois da refeição. O resultado típico, confirmado em vários estudos: a glicemia fica estável (ou até cai) na primeira hora e sobe tarde, de 3 até 5–6 horas depois — mesmo com a contagem certinha. Hambúrguer, pizza, churrasco, fritura e massas cremosas são os clássicos. Veja a curva no [simulador de refeição gordurosa](/simulador/refeicao).',
    },
    {
      id: 'estrategias',
      title: 'Estratégias estudadas',
      body: 'Pontos de partida para testar **com a equipe**, não regras fixas:',
      table: {
        headers: ['Situação', 'O que a literatura descreve'],
        rows: [
          [
            'Bomba de insulina',
            'Bolus duplo/combinado (dual wave): parte na hora, parte estendida por ~2 a 4 h. Protocolos do NHS sugerem começar com 60%/40% e ~20% a mais de insulina; se houver hipo na primeira hora, testar 50%/50%.',
          ],
          [
            'Canetas (múltiplas aplicações)',
            'Dividir o bolus: dose normal antes de comer e um pequeno bolus extra cerca de 3 h depois (total ~130%), estratégia que mostrou bom resultado sem aumento de hipoglicemia.',
          ],
          [
            'Jantar gorduroso',
            'O mais traiçoeiro: o pico tardio cai na madrugada. Alarme de alta do sensor ligado e conferir antes de dormir.',
          ],
        ],
      },
    },
    {
      id: 'descobrir-padrao',
      title: 'Como descobrir o seu padrão',
      body: 'Escolha uma refeição gordurosa que você come com frequência (o mesmo hambúrguer, por exemplo). Faça o bolus normal, sem correções extras, e **observe o sensor por 6 horas**. Repita duas ou três vezes e leve as curvas para a consulta. Com o padrão em mãos, a equipe define quanto a mais e quando aplicar.',
      callout: {
        type: 'exemplo-ficticio',
        body: 'O [bolus estendido](gloss:dual-wave) 60/40 do simulador usa números fictícios — a divisão real é individual e definida com sua equipe.',
      },
    },
  ],
}
