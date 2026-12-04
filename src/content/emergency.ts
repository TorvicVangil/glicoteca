export interface EmergencyStep {
  title: string
  body: string
}

export const rule15Steps: EmergencyStep[] = [
  {
    title: 'Meça (ou confie nos sintomas)',
    body: 'Glicemia abaixo de **70 mg/dL** — ou sintomas de hipo e sem como medir — é hora de tratar. Lembre do atraso do sensor: se possível, confirme na ponta de dedo.',
  },
  {
    title: 'Coma 15 g de carboidrato rápido',
    body: 'Glicose pura (15–20 g) é a opção preferida. Alternativas: 1 colher de sopa de açúcar dissolvido em água, ~150 ml de refrigerante normal (não diet), ~120–150 ml de suco adoçado, 3–4 tabletes de glicose ou 3–6 balas de goma.',
  },
  {
    title: 'Espere 15 minutos sem comer mais nada',
    body: 'Resista ao desespero: comer demais agora causa alta de rebote horas depois. Espere os 15 minutos e meça de novo.',
  },
  {
    title: 'Ainda abaixo de 70? Repita',
    body: 'Mais 15 g e mais 15 minutos de espera. Abaixo de 54 mg/dL, alguns protocolos usam 20–30 g — combine com sua equipe.',
  },
  {
    title: 'Voltou acima de 70: proteja as próximas horas',
    body: 'Se a próxima refeição for daqui a mais de 1 h, faça um lanche com carboidrato **e** proteína (pão com queijo, biscoito simples com leite) para não cair de novo.',
  },
]

export const severeSteps: EmergencyStep[] = [
  {
    title: 'Nada pela boca',
    body: 'Se a pessoa está desacordada, convulsionando ou sem conseguir engolir com segurança, **não ofereça nada pela boca** — há risco de aspiração para o pulmão.',
  },
  {
    title: 'Posição lateral',
    body: 'Coloque a pessoa deitada de lado (posição de recuperação).',
  },
  {
    title: 'Aplique glucagon, se houver',
    body: 'Qualquer pessoa pode aplicar — kit injetável, caneta pronta ou nasal, conforme o que estiver disponível. Não é preciso ser profissional de saúde.',
  },
  {
    title: 'Ligue 192 (SAMU)',
    body: 'Chame o SAMU, principalmente se não houver glucagon ou se a pessoa não melhorar em poucos minutos.',
  },
  {
    title: 'Quando acordar',
    body: 'Depois que a pessoa acordar e conseguir engolir: açúcar de ação rápida e, em seguida, uma refeição. Náusea e vômito após glucagon são comuns. Avise a equipe de saúde: todo episódio grave pede revisão do tratamento.',
  },
]

export const avoidList = [
  'Chocolate, biscoito recheado, sorvete e leite — a gordura atrasa a absorção do açúcar.',
  '"Comer a geladeira inteira" — leva a uma alta de rebote horas depois.',
  'Confiar só no sensor durante a queda — ele atrasa 5–15 min; confirme na ponta de dedo se puder.',
  'Dirigir antes de confirmar glicemia de pelo menos 70 mg/dL.',
]

export const survivalKit = [
  'Glicosímetro com fitas e lancetas (backup do sensor) e um sensor reserva, se tiver',
  'Canetas de insulina rápida e basal, agulhas extras, ou insumos da bomba',
  'Carboidrato rápido em dose medida: sachês de mel ou açúcar, glicose em gel/tabletes, balas de goma, uma latinha de refrigerante normal',
  'Glucagon e alguém por perto que saiba usar',
  'Identificação de que você tem diabetes e usa insulina (pulseira, cartão ou ficha médica no celular)',
  'Lanche de reforço (biscoito simples, castanhas, pão) para depois da correção',
]

export const erSigns = [
  'Vômitos repetidos sem conseguir se hidratar',
  'Cetonas moderadas ou altas',
  'Respiração rápida e profunda',
  'Confusão ou sonolência intensa',
  'Glicemia que não baixa apesar das correções',
]
