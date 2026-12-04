import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'insulina-correcao',
  title: 'Insulina e correção',
  description: 'FS, I:C, insulina ativa e as contas por trás de cada dose (números fictícios).',
  relatedLessons: ['basal-bolus', 'fator-de-sensibilidade', 'relacao-ic', 'insulina-ativa'],
  questions: [
    {
      id: 'q1',
      scenario: 'Exemplo fictício: glicemia 250 mg/dL, alvo 100, FS 50.',
      prompt: 'Qual a correção calculada?',
      lessonId: 'fator-de-sensibilidade',
      options: [
        {
          text: '3 U',
          correct: true,
          explanation: '(250 − 100) ÷ 50 = 3 U. A correção cobre só a distância até o alvo, dividida pelo quanto 1 U derruba.',
        },
        {
          text: '5 U',
          correct: false,
          explanation: '5 U seria 250 ÷ 50 — dividir a glicemia inteira, não a distância até o alvo. A fórmula usa (atual − alvo).',
        },
        {
          text: '1,5 U',
          correct: false,
          explanation: '1,5 U corresponderia a um FS de 100. Com FS 50, cada unidade derruba 50: são 150 mg/dL a corrigir → 3 U.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Exemplo fictício: jantar com 60 g de carboidrato, relação I:C 1:15, glicemia no alvo.',
      prompt: 'Qual o bolus da refeição?',
      lessonId: 'relacao-ic',
      options: [
        {
          text: '4 U',
          correct: true,
          explanation: '60 ÷ 15 = 4 U. Glicemia no alvo = correção zero; só a comida é coberta.',
        },
        {
          text: '6 U',
          correct: false,
          explanation: '6 U seria para relação 1:10. Com 1:15, cada unidade cobre 15 g → 60 ÷ 15 = 4 U.',
        },
        {
          text: 'Depende do FS',
          correct: false,
          explanation: 'O FS só entra na parte de correção. Com glicemia no alvo, a conta usa apenas a relação I:C.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Você corrigiu uma alta há 1 hora. O sensor ainda mostra 200 mg/dL.',
      prompt: 'Corrigir de novo?',
      lessonId: 'insulina-ativa',
      options: [
        {
          text: 'Ainda não: a dose de 1 h atrás está perto do pico de ação; olhar tendência e IOB primeiro',
          correct: true,
          explanation: 'Insulina rápida age por 4–5 h, com pico entre 1 e 2,5 h. Corrigir agora empilha dose sobre dose — hipoglicemia à vista.',
        },
        {
          text: 'Sim: 200 está alto, e alto se corrige',
          correct: false,
          explanation: 'É o erro clássico do empilhamento. A correção anterior ainda nem chegou ao efeito máximo.',
        },
        {
          text: 'Sim, mas metade da dose',
          correct: false,
          explanation: 'Mesmo meia dose em cima de uma correção recente soma efeito. Primeiro a pergunta certa: quanta insulina ainda está ativa e para onde a curva aponta?',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'Seu café da manhã usa relação 1:8; almoço e jantar, 1:15.',
      prompt: 'Por que a manhã pede mais insulina?',
      lessonId: 'relacao-ic',
      options: [
        {
          text: 'Fenômeno do alvorecer: hormônios da madrugada aumentam a resistência à insulina',
          correct: true,
          explanation: 'Hormônio do crescimento e cortisol da madrugada tornam fígado e músculos mais resistentes — a mesma fatia de pão pede mais cobertura de manhã.',
        },
        {
          text: 'A insulina vence o prazo durante a noite e rende menos',
          correct: false,
          explanation: 'A insulina não se degrada da noite para o dia. A diferença está no corpo (hormônios), não no frasco.',
        },
        {
          text: 'É um erro de ajuste: a relação deveria ser igual o dia todo',
          correct: false,
          explanation: 'Relações diferentes por refeição são o ajuste correto e comum — o corpo não é constante ao longo do dia.',
        },
      ],
    },
    {
      id: 'q5',
      scenario: 'Você está doente, sem apetite, e pensa em pular a basal porque não vai comer.',
      prompt: 'Certo ou errado?',
      lessonId: 'hiperglicemia-e-dias-de-doenca',
      options: [
        {
          text: 'Errado: a basal cobre o corpo, não a comida — e doença costuma exigir até mais insulina',
          correct: true,
          explanation: 'Febre, infecção e estresse aumentam a resistência à insulina. Suspender basal no DM1 abre caminho para cetoacidose, mesmo em jejum.',
        },
        {
          text: 'Certo: sem comida, insulina causaria hipoglicemia',
          correct: false,
          explanation: 'Quem cobre comida é o bolus. A basal cobre a glicose que o próprio fígado libera — essa produção não para quando você jejua.',
        },
        {
          text: 'Depende: se a glicemia estiver normal, pode pular',
          correct: false,
          explanation: 'Glicemia normal agora é resultado da basal agindo. Sem ela, a subida (e as cetonas) vêm nas horas seguintes.',
        },
      ],
    },
  ],
}
