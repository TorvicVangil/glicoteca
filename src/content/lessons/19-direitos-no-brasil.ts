import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'direitos-no-brasil',
  module: 8,
  title: 'Seus direitos no Brasil',
  subtitle: 'O que o SUS deve fornecer e como pedir',
  oneLiner: 'Insulina e insumos de graça são direito por lei — e negativa se resolve com protocolo, ouvidoria e Defensoria.',
  minutes: 7,
  sections: [
    {
      id: 'lei',
      title: 'A base legal',
      body: 'A **Lei 11.347/2006** garante a quem tem diabetes, cadastrado em programa de educação do SUS, o recebimento **gratuito** de medicamentos e insumos necessários ao monitoramento — insulinas, seringas/agulhas, fitas e lancetas. A disponibilidade prática varia por município, mas o direito existe e é cobrável.',
    },
    {
      id: 'onde-pegar',
      title: 'Onde retirar',
      body: '- **Unidade Básica de Saúde (UBS)**: cadastro, receita e retirada de insulinas NPH/Regular e insumos.\n- **Farmácia Popular**: insulinas também disponíveis gratuitamente com receita e documento.\n- **Farmácias de componente especializado do estado**: insulinas análogas (lispro, asparte, glargina) foram incorporadas ao SUS para DM1 — o acesso passa por processo administrativo com laudo (LME), receita e relatório médico.\n- Sensores de glicose: a incorporação no SUS começou por grupos específicos (como crianças e adolescentes com DM1) e muda com o tempo — pergunte à sua equipe o estado atual e os critérios no seu estado.',
      callout: {
        type: 'dica',
        body: 'Negativa de item incorporado? Registre por escrito (protocolo), procure a ouvidoria do SUS (136) e a Defensoria Pública — a via judicial para insumos de diabetes é comum e costuma ser rápida.',
      },
    },
    {
      id: 'outros-direitos',
      title: 'Outros direitos úteis',
      body: '- **Laudo médico detalhado** abre portas: abatimento em plano de saúde, prioridade em filas quando previsto em lei municipal, justificativas escolares e de trabalho.\n- **Escola**: criança com DM1 tem direito a aplicar insulina, medir glicemia e se alimentar quando necessário no horário escolar.\n- **Trabalho**: diabetes não é motivo legal de demissão nem de recusa em concurso, salvo funções com restrição específica regulamentada.\n- **Plano de saúde**: não pode recusar cobertura por doença pré-existente após os prazos de carência legais.',
    },
    {
      id: 'confira',
      title: 'Confira sempre a regra vigente',
      body: 'Listas de medicamentos e critérios de dispensação mudam. Fontes confiáveis para conferir: site da **SBD**, portal do **Ministério da Saúde/CONITEC** e a farmácia do seu município. Esta lição orienta o caminho — a regra válida é a publicada.',
    },
  ],
}
