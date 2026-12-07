import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'hipo-grave-e-glucagon',
  module: 5,
  title: 'Hipo grave, glucagon e madrugadas',
  subtitle: 'O plano para quando você não puder agir sozinho',
  oneLiner: 'Se a pessoa desmaiar: nada pela boca, deitar de lado, glucagon se tiver e ligar 192. Quem está perto precisa saber disso.',
  minutes: 7,
  sections: [
    {
      id: 'grave',
      title: 'Quando a pessoa não consegue engolir',
      body: 'Desacordada, convulsionando ou sem engolir com segurança: **nada pela boca** (risco de aspiração para o pulmão). Deite a pessoa **de lado**, aplique [glucagon](gloss:glucagon) se houver e ligue para o **SAMU (192)**. O passo a passo completo está na aba SOS.',
    },
    {
      id: 'glucagon',
      title: 'Glucagon: quem deve ter e quem pode aplicar',
      body: 'A ADA recomenda que o glucagon seja prescrito para **todas** as pessoas em risco de hipo grave, e que familiares, colegas de casa e amigos próximos aprendam a usar — não é preciso ser profissional de saúde. Formas no mundo: kit injetável (pó + diluente), canetas prontas e glucagon nasal. Pergunte ao seu médico qual está disponível no Brasil e peça a receita.\n\nDepois que a pessoa acordar e conseguir engolir: açúcar rápido e uma refeição. Náusea e vômito após glucagon são comuns. **Todo episódio nível 2 ou 3 deve ser comunicado à equipe.**',
    },
    {
      id: 'madrugadas',
      title: 'Madrugadas, jogos e sessões longas',
      body: 'Horas na frente do computador ou console misturam vários riscos: refeições puladas, lanches gordurosos, álcool ou energético, horas sem medir e o foco que faz ignorar os primeiros sintomas.\n\n- Alarmes do sensor com som que você **realmente escute por cima do fone** (ou vibração no relógio).\n- Kit na mesa, ao alcance da mão — não na cozinha.\n- Lanche na sessão = bolus como em qualquer refeição; gordurosos seguem a [lição da pizza](/aprender/refeicoes-gordurosas).\n- Dirigir (inclusive voltar de madrugada): glicemia de pelo menos **70 mg/dL confirmada** antes.',
      callout: {
        type: 'alerta',
        body: 'Álcool reduz a liberação de glicose pelo fígado e aumenta o risco de hipo por muitas horas, até a manhã seguinte. Coma junto e não durma sem conferir a glicemia.',
      },
    },
  ],
}
