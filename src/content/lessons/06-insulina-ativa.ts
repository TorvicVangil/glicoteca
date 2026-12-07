import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'insulina-ativa',
  module: 2,
  title: 'Insulina ativa e empilhamento',
  subtitle: 'A dose anterior ainda está trabalhando',
  oneLiner: 'A insulina de agora trabalha por 4–5 horas. Corrigir de novo cedo demais é dose em cima de dose — e hipo depois.',
  minutes: 5,
  quizId: 'insulina-correcao',
  sections: [
    {
      id: 'duracao',
      title: 'Rápida não significa curta',
      body: 'As insulinas rápidas começam a agir em 10–20 minutos, mas **continuam agindo por 4 a 5 horas ou mais**. Essa cauda longa é o que o conceito de [insulina ativa (IOB)](gloss:iob) mede: quanto da dose anterior ainda vai agir.',
    },
    {
      id: 'empilhamento',
      title: 'O empilhamento',
      body: 'Ver 200 no sensor 1 h depois do almoço, corrigir, ver 180 uma hora depois, corrigir de novo... e às 17h a hipoglicemia chega. Cada correção foi aplicada **em cima** da anterior ainda ativa. Bombas e alguns apps calculam o IOB automaticamente; em canetas, a regra prática é considerar quanto tempo faz desde o último bolus antes de corrigir de novo.',
      callout: {
        type: 'alerta',
        body: 'Glicemia alta 1 h depois de comer é esperada. Corrija com base na tendência e no IOB, não no susto. Veja isso acontecendo no [simulador de empilhamento](/simulador/empilhamento).',
      },
    },
    {
      id: 'pratica',
      title: 'Regras práticas',
      body: '- Antes de nova correção, estime a insulina ainda ativa (ou consulte o app/bomba).\n- Olhe a **direção** da curva no sensor: se já está caindo, a dose anterior está trabalhando.\n- Registre doses e horários — sem isso não dá para distinguir FS errado de empilhamento.',
    },
  ],
}
