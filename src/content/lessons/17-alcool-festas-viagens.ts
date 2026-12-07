import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'alcool-festas-viagens',
  module: 7,
  title: 'Álcool, festas e viagens',
  subtitle: 'A vida social com um pâncreas manual',
  oneLiner: 'Festa, bebida e viagem combinam com DM1 — com três cuidados: comer junto, alarme ligado e insulina na bagagem de mão.',
  minutes: 8,
  quizId: 'vida-real',
  sections: [
    {
      id: 'alcool',
      title: 'Álcool: o risco é a hipo, horas depois',
      body: 'O fígado ocupado metabolizando álcool **deixa de liberar glicose** — e o risco de hipoglicemia se estende por muitas horas, inclusive na manhã seguinte. Drinques doces e cerveja ainda sobem a glicose antes de derrubar.\n\n- Nunca beba de estômago vazio; coma carboidrato junto.\n- Cuidado com corrigir a subida do drinque doce: a queda do álcool vem depois.\n- Avise alguém por perto: hipoglicemia pode ser confundida com embriaguez.\n- Antes de dormir: conferir glicemia, alarme de baixa ligado, lanche se precisar.',
    },
    {
      id: 'festas',
      title: 'Festas e restaurantes',
      body: '- Refeição demorada em restaurante = [pré-bolus](gloss:pre-bolus) curto ou dividido; a cozinha não respeita sua insulina.\n- Buffet e beliscos: somar carboidratos aos poucos e fazer bolus por etapas é mais seguro que um bolus gigante no início.\n- Comida de festa costuma ser gordurosa — vale a [lógica da pizza](/aprender/refeicoes-gordurosas).',
    },
    {
      id: 'viagens',
      title: 'Viagens',
      body: '- **Insulina sempre na bagagem de mão** (o porão congela) e em dobro do necessário, dividida em dois volumes se possível.\n- Leve receita/laudo médico para segurança de aeroporto e eventual compra no destino.\n- Scanner de raio-x de bagagem não danifica insulina; algumas fabricantes de bomba/sensor orientam evitar o body scanner — confira o manual do seu dispositivo.\n- Fuso horário: a basal precisa de plano para o deslocamento de horário — combine com a equipe antes de viagens longas.\n- Calor: insulina não pode cozinhar no carro; bolsa térmica resolve.',
      callout: {
        type: 'dica',
        body: 'Kit de sobrevivência (aba SOS) vai no mesmo lugar que você: mochila de mão, nunca despachado.',
      },
    },
    {
      id: 'ciclo',
      title: 'Ciclo menstrual',
      body: 'Nos dias antes da menstruação, a progesterona aumenta a resistência à insulina — muitas pessoas precisam de mais insulina nessa fase, e a necessidade cai quando o fluxo começa. Se as suas curvas mudam com o ciclo, registre: é padrão ajustável, e o [FS](gloss:fs) e a [I:C](gloss:ic) podem ter "versões" por fase, definidas com a equipe.',
    },
  ],
}
