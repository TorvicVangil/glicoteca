import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'nightscout',
  module: 4,
  title: 'Nightscout e o mundo open-source',
  subtitle: 'Seus dados, seu servidor, sua URL',
  oneLiner: 'Uma comunidade criou ferramentas abertas para ver a glicose em tempo real onde você quiser — com cuidados.',
  minutes: 7,
  sections: [
    {
      id: 'o-que-e',
      title: 'O que é o Nightscout',
      body: 'O [Nightscout](gloss:nightscout) é uma plataforma de código aberto mantida pela comunidade que recebe os dados do sensor, guarda em um banco **seu** e mostra a curva em tempo real numa URL própria, com tendências, previsões e alarmes. Para quem trabalha com desenvolvimento, é um projeto natural: tem API REST, pode ser hospedado por você e conversa com relógios, widgets e painéis.',
    },
    {
      id: 'pecas',
      title: 'As peças do ecossistema',
      body: '',
      table: {
        headers: ['Peça', 'Papel'],
        rows: [
          ['Fonte de dados (Libre)', 'LibreLinkUp (nuvem oficial da Abbott), Juggluco (leitura direta, open-source) ou xDrip+ no Android'],
          ['Servidor Nightscout', 'Recebe e armazena as leituras (MongoDB) e expõe interface web e API; auto-hospedado ou em serviços prontos'],
          ['Visualização', 'Navegador, relógios (Wear OS, Garmin), widgets e monitores; acompanhantes seguem remotamente'],
          ['Integrações', 'AndroidAPS, Loop e iAPS publicam doses e carboidratos; o perfil guarda FS, I:C, basal e alvo'],
        ],
      },
    },
    {
      id: 'cuidados',
      title: 'Cuidados com soluções DIY',
      body: 'São ferramentas da comunidade, **sem aprovação regulatória**, usadas por sua conta e risco:\n\n- Não desligue os alarmes do app oficial confiando só no Nightscout.\n- Trate o `API_SECRET` como senha — é dado de saúde.\n- Mantenha o servidor atualizado e tenha um plano B se o servidor ou a internet cair.\n- Antes de usar qualquer sistema que **automatize doses** (AndroidAPS, Loop), converse com sua equipe.',
    },
  ],
}
