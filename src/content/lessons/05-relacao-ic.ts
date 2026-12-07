import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'relacao-ic',
  module: 2,
  title: 'Relação insulina/carboidrato',
  subtitle: 'Quantos gramas 1 unidade cobre — e por que a manhã é diferente',
  oneLiner: 'A relação I:C diz quantos gramas de carboidrato cada unidade de insulina cobre — e de manhã ela costuma ser mais forte.',
  minutes: 6,
  sections: [
    {
      id: 'o-que-e',
      title: 'O que a I:C diz',
      body: 'A [relação I:C](gloss:ic) diz quantos gramas de carboidrato 1 U cobre. Com relação 1:15, uma refeição de 60 g pede 4 U. Uma estimativa inicial clássica é **500 ÷ dose total diária**, mas o valor real é ajustado olhando a glicemia antes e cerca de 2 h depois das refeições.',
    },
    {
      id: 'alvorecer',
      title: 'Por que a manhã costuma pedir mais insulina',
      body: 'Durante a madrugada o corpo libera hormônio do crescimento e cortisol, que aumentam a resistência à insulina no fígado e nos músculos — o [fenômeno do alvorecer](gloss:alvorecer). Por isso é comum o café da manhã ter uma relação mais "forte" (por exemplo 1:8 de manhã e 1:15 no almoço e jantar). Em quem usa bomba, a equipe também pode subir a basal perto do horário de acordar.',
    },
    {
      id: 'ajuste',
      title: 'Como saber se a relação está certa',
      body: 'Um critério usado em materiais de ensino: a glicemia **~2 h depois** da refeição não sobe muito além da glicemia de antes. Se você precisa corrigir sempre depois da mesma refeição, o sinal é de relação I:C ou [pré-bolus](gloss:pre-bolus) a ajustar — combine com sua equipe qual margem usar.',
      callout: {
        type: 'dica',
        body: 'Investigue um problema por vez: escolha "alta depois do café" OU "queda na madrugada", colete alguns dias de dados e leve para a consulta.',
      },
    },
  ],
}
