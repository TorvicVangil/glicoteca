import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'exercicio-fisico',
  module: 7,
  title: 'Exercício físico',
  subtitle: 'Por que corrida derruba, musculação às vezes sobe, e a hipo chega de madrugada',
  oneLiner: 'Correr derruba a glicose na hora; treino pesado pode subir — e a queda de verdade pode vir só de madrugada.',
  minutes: 8,
  sections: [
    {
      id: 'dois-efeitos',
      title: 'Aeróbico e anaeróbico agem diferente',
      body: '- **Aeróbico** (caminhada, corrida leve, bicicleta, natação): o músculo consome glicose e a sensibilidade à insulina sobe → a glicemia tende a **cair durante** o exercício.\n- **Anaeróbico/intenso** (musculação pesada, tiros, esportes de explosão, jogos competitivos): adrenalina e outros hormônios liberam glicose do fígado → a glicemia pode **subir** na hora e cair depois.\n\nMuita atividade mistura os dois. O seu padrão se descobre como sempre: sensor + registro + repetição.',
    },
    {
      id: 'antes',
      title: 'Antes de começar',
      body: 'Pontos de partida comuns na literatura (ajuste com sua equipe):\n\n- Conferir glicemia e seta. Faixa confortável para começar aeróbico: ~**90–250 mg/dL** em consensos internacionais; abaixo disso, lanche antes.\n- Exercício com muita [insulina ativa](gloss:iob) a bordo (até ~2–3 h após bolus) derruba mais — é o horário de mais cuidado.\n- Quem usa bomba pode reduzir basal temporária antes/durante; quem usa caneta às vezes reduz o bolus da refeição anterior ao treino.',
    },
    {
      id: 'hipo-tardia',
      title: 'A hipoglicemia tardia (até 24 h depois)',
      body: 'Depois do treino, os músculos passam horas **repondo estoques de glicogênio**, puxando glicose do sangue. Resultado: risco de hipo aumentado por até 24 h — com destaque para a madrugada seguinte a treinos longos ou intensos.\n\n- Alarme de baixa do sensor ligado na noite pós-treino.\n- Conferir glicemia antes de dormir; lanche com carboidrato + proteína se estiver na parte baixa do alvo.\n- Álcool pós-treino soma dois riscos de hipo — cuidado dobrado.',
      callout: {
        type: 'dica',
        body: 'Registre tipo de treino, horário, glicemias e o que comeu. Três repetições do mesmo treino já desenham seu padrão para a consulta.',
      },
    },
  ],
}
