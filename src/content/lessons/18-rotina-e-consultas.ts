import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'rotina-e-consultas',
  module: 7,
  title: 'Rotina e consultas que rendem',
  subtitle: 'Checklists de todo dia, da semana e do consultório',
  oneLiner: 'Registrar um pouco todo dia e investigar um problema por vez — é assim que a consulta vira ajuste de verdade.',
  minutes: 6,
  sections: [
    {
      id: 'diario',
      title: 'Diariamente',
      body: '- Contar carboidratos e registrar dose, horário e glicemia (app do sensor, app da SBD ou Nightscout).\n- [Pré-bolus](gloss:pre-bolus) quando seguro; checar a **seta** antes de aplicar.\n- Conferir a glicemia antes de dormir, de dirigir e de atividade física.',
    },
    {
      id: 'semanal',
      title: 'Semanalmente',
      body: '- Abrir o relatório de 14 dias ([AGP](gloss:agp)) e ver TIR, tempo abaixo de 70 e o horário em que altas e baixas se repetem.\n- Escolher **um problema por vez** para investigar (ex.: "alta depois do café" ou "queda na madrugada").\n- Reabastecer o kit e conferir validade de insulinas, fitas e glucagon.',
    },
    {
      id: 'consulta',
      title: 'Leve para a consulta',
      body: '- Relatório AGP/LibreView ou acesso ao seu Nightscout.\n- Registro de 2 ou 3 refeições gordurosas típicas com a curva de 6 h depois.\n- Lista de hipoglicemias (horário, causa provável, como tratou) e se você sente os sintomas.\n- Perguntas sobre: ajuste de I:C por horário, estratégia para refeições gordurosas, glucagon e plano de dias de doença.',
    },
    {
      id: 'procure-equipe',
      title: 'Procure sua equipe se',
      body: '- Tiver qualquer hipoglicemia nível 2 ou 3, ou perceber que **não sente mais** os sintomas.\n- O tempo abaixo de 70 passar de 4% ou o TIR cair de forma consistente.\n- Precisar corrigir sempre depois da mesma refeição (sinal de I:C ou pré-bolus a ajustar).',
      callout: {
        type: 'dica',
        body: 'Consulta boa é a que sai com no máximo dois ajustes combinados. Mudar tudo de uma vez impede saber o que funcionou.',
      },
    },
  ],
}
