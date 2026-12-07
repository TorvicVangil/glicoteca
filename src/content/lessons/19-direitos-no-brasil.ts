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
      body: '- **UBS**: cadastro, receita e retirada de NPH/Regular e insumos.\n- **Farmácia Popular**: insulinas grátis com receita e documento.\n- **Farmácia especializada do estado**: análogas (lispro, asparte, glargina) para DM1 — pede laudo (LME), receita e relatório.\n- **Sensores**: incorporação começou por grupos específicos (crianças e adolescentes) e muda com o tempo — pergunte à equipe.',
    },
    {
      id: 'negativa',
      title: 'Negaram? O caminho',
      body: '1. Peça a negativa **por escrito** (protocolo).\n2. Ouvidoria do SUS: **136**.\n3. **Defensoria Pública** — a via judicial para insumos de diabetes é comum e costuma ser rápida.',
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
