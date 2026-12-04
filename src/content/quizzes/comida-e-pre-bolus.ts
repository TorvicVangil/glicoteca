import type { Quiz } from '../../lib/types'

export const quiz: Quiz = {
  id: 'comida-e-pre-bolus',
  title: 'Comida e pré-bolus',
  description: 'Contagem, pizza às 21h e o momento certo de aplicar.',
  relatedLessons: ['contagem-de-carboidratos', 'refeicoes-gordurosas', 'pre-bolus'],
  questions: [
    {
      id: 'q1',
      scenario: 'Pizza no jantar. Contagem certa, bolus normal aplicado. Uma hora depois: glicemia estável. Você comemora.',
      prompt: 'Cedo demais?',
      lessonId: 'refeicoes-gordurosas',
      options: [
        {
          text: 'Sim: refeição gordurosa típica fica estável na primeira hora e sobe de 3 a 6 h depois — na madrugada',
          correct: true,
          explanation: 'Gordura atrasa o esvaziamento do estômago e aumenta a resistência à insulina. Alarme de alta ligado e conferir antes de dormir.',
        },
        {
          text: 'Não: 1 h estável significa que a dose foi perfeita',
          correct: false,
          explanation: 'Com pizza, a primeira hora calma é o padrão mesmo quando a dose vai se provar insuficiente. O teste de verdade é das 3 às 6 h.',
        },
        {
          text: 'Sim: devia ter aplicado o dobro de insulina na hora',
          correct: false,
          explanation: 'Dobrar tudo na hora derruba na primeira hora (quando a comida ainda nem absorveu) e falta depois. A estratégia estudada é dividir a dose no tempo, definida com a equipe.',
        },
      ],
    },
    {
      id: 'q2',
      scenario: 'Você usa caneta e quer uma estratégia para o hambúrguer de sexta.',
      prompt: 'O que a literatura descreve para múltiplas aplicações?',
      lessonId: 'refeicoes-gordurosas',
      options: [
        {
          text: 'Dose normal antes de comer + pequeno bolus extra ~3 h depois (total ~130%)',
          correct: true,
          explanation: 'É a versão em caneta do bolus estendido: a segunda dose chega junto com a onda tardia da gordura. Divisão exata se define com a equipe.',
        },
        {
          text: 'Pular o bolus e corrigir quando subir',
          correct: false,
          explanation: 'Correr atrás da subida é sempre pior que antecipá-la — a insulina leva tempo para agir e a alta já se instalou.',
        },
        {
          text: 'Caneta não permite estratégia; só bomba resolve gordura',
          correct: false,
          explanation: 'A bomba facilita (dual wave automático), mas o bolus dividido em caneta mostrou bom resultado em estudo, sem aumento de hipoglicemia.',
        },
      ],
    },
    {
      id: 'q3',
      scenario: 'Glicemia 92 mg/dL com seta estável, almoço num restaurante com fama de demorar.',
      prompt: 'E o pré-bolus de 15–20 min?',
      lessonId: 'pre-bolus',
      options: [
        {
          text: 'Encurtar ou aplicar quando a comida chegar: glicemia perto de 90 + refeição incerta pedem cautela',
          correct: true,
          explanation: 'Pré-bolus longo + cozinha lenta = hipo na mesa. Nessa combinação, aplicar no início da refeição é o mais seguro.',
        },
        {
          text: 'Manter os 20 min: regra é regra',
          correct: false,
          explanation: 'O pré-bolus é ferramenta, não dogma. Com glicemia baixa-normal e horário de comida imprevisível, ele vira risco.',
        },
        {
          text: 'Aplicar o dobro para compensar a demora',
          correct: false,
          explanation: 'Dose extra não acelera a cozinha — só aprofunda a queda enquanto o prato não vem.',
        },
      ],
    },
    {
      id: 'q4',
      scenario: 'Rótulo do biscoito: 20 g de carboidrato por porção de 30 g. O pacote tem 90 g e você comeu tudo.',
      prompt: 'Quantos gramas de carboidrato entraram?',
      lessonId: 'contagem-de-carboidratos',
      options: [
        {
          text: '60 g',
          correct: true,
          explanation: 'Três porções de 30 g → 3 × 20 g = 60 g. A pegadinha clássica do rótulo é mostrar a porção, não o pacote.',
        },
        {
          text: '20 g',
          correct: false,
          explanation: '20 g é só uma porção de 30 g — um terço do pacote. Comeu o pacote, multiplicou por três: 60 g.',
        },
        {
          text: '90 g',
          correct: false,
          explanation: '90 g é o peso do biscoito, não o carboidrato. Biscoito também tem gordura e proteína; o carboidrato declarado é 20 g por porção → 60 g no total.',
        },
      ],
    },
    {
      id: 'q5',
      scenario: 'Montando o prato: bife, ovo frito, salada de folhas e uma concha de feijão.',
      prompt: 'O que entra na contagem?',
      lessonId: 'contagem-de-carboidratos',
      options: [
        {
          text: 'Praticamente só o feijão',
          correct: true,
          explanation: 'Carnes, ovos e folhas quase não têm carboidrato. Feijão tem — e molhos, empanados e bebidas doces também teriam.',
        },
        {
          text: 'Tudo: comida é comida',
          correct: false,
          explanation: 'A contagem é de carboidratos, não de calorias. Proteína e gordura pura pouco mexem na conta do bolus comum (salvo grandes quantidades — aí vale a lição da pizza).',
        },
        {
          text: 'Nada: prato salgado não tem açúcar',
          correct: false,
          explanation: 'Carboidrato não é só doce: feijão, arroz, farinhas e tubérculos contam ainda que o sabor seja salgado.',
        },
      ],
    },
  ],
}
