import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'pre-bolus',
  module: 3,
  title: 'Pré-bolus',
  subtitle: 'Dar largada para a insulina antes da comida',
  oneLiner: 'A comida é mais rápida que a insulina — aplicar 15 minutos antes deixa as duas chegarem juntas.',
  minutes: 6,
  sections: [
    {
      id: 'por-que',
      title: 'Por que aplicar antes',
      body: 'A insulina rápida injetada sob a pele ainda é **mais lenta** que a digestão de carboidratos. Aplicá-la antes faz o pico de ação coincidir com a subida da glicose. Uma revisão de estudos concluiu que aplicar **15 a 20 minutos antes** melhora a glicemia pós-refeição e reduz hipoglicemia tardia, comparado a aplicar na hora ou depois. Veja o efeito no [simulador de pré-bolus](/simulador/pre-bolus).',
    },
    {
      id: 'tempos',
      title: 'Tempo usual por tipo de insulina',
      body: 'Valores usuais de literatura — o seu tempo é combinado com a equipe:',
      table: {
        headers: ['Tipo', 'Exemplos', 'Momento usual'],
        rows: [
          ['Análogos rápidos', 'Lispro (Humalog), asparte (NovoRapid), glulisina (Apidra)', '~15–20 min antes, quando seguro'],
          ['Ultrarrápidas', 'Fiasp, Lyumjev', 'Até 2 min antes ou no início da refeição (podem até 20 min após começar)'],
          ['Regular (humana)', 'Insulina R', '20–30 min antes'],
        ],
      },
    },
    {
      id: 'quando-nao',
      title: 'Quando encurtar ou pular o pré-bolus',
      body: '- Glicemia perto de 90 mg/dL ou **seta de queda** no sensor.\n- Refeição incerta: restaurante demorado, apetite ruim, criança que pode não comer.\n- Refeição muito gordurosa (a subida vem tarde de qualquer jeito).\n\nNesses casos, aplicar no início ou durante a refeição é mais seguro. Muitas pessoas também precisam de pré-bolus **mais longo de manhã**, por causa do [fenômeno do alvorecer](gloss:alvorecer).',
      callout: {
        type: 'alerta',
        body: 'Pré-bolus longo + refeição que atrasa = hipoglicemia na mesa. Se pediu o prato e a cozinha demora, acompanhe o sensor.',
      },
    },
  ],
}
