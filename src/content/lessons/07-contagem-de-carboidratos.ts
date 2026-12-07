import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'contagem-de-carboidratos',
  module: 3,
  title: 'Contagem de carboidratos',
  subtitle: 'O método que devolve a liberdade de comer',
  oneLiner: 'Contar os carboidratos do prato é o que permite comer de (quase) tudo cobrindo com a dose certa.',
  minutes: 7,
  sections: [
    {
      id: 'niveis',
      title: 'Dois níveis de contagem',
      body: 'A [SBD](gloss:sbd) descreve dois níveis: o **básico**, com listas de equivalentes, e o **avançado**, em gramas, indicado para quem usa múltiplas aplicações ou bomba em esquema basal-bolus. É o avançado que permite comer com flexibilidade e calcular o bolus exato.',
    },
    {
      id: 'fontes',
      title: 'Onde achar os números',
      body: '- **Rótulo nutricional**: carboidrato total da porção (atenção ao tamanho da porção!).\n- **Tabela TACO**: alimentos brasileiros sem rótulo (arroz, feijão, frutas).\n- **App oficial de contagem da SBD**: busca alimentos e também calcula bolus.\n- **Tabelas de bolso** de medidas caseiras (colher de arroz ≈ X g).',
    },
    {
      id: 'pesar',
      title: 'Pese no começo, calibre o olho',
      body: 'Nas primeiras semanas, pese arroz, macarrão, pão e frutas. Depois de calibrado o olho, pese só de vez em quando para conferir. O erro de estimativa é a causa mais comum de pós-refeição fora do alvo — e ninguém acerta sempre.',
      callout: {
        type: 'dica',
        body: 'Fotografe o prato junto com o registro da dose: na consulta, a foto responde o que a memória esquece.',
      },
    },
    {
      id: 'escondido',
      title: 'Carboidrato escondido (e o que quase não tem)',
      body: '**Contam**: molhos prontos, empanados, sucos, bebidas alcoólicas doces, leite. **Quase não contam**: carnes, ovos, queijos e folhas. **Fibras**: algumas equipes descontam quando passam de ~5 g na porção — pergunte se isso vale no seu caso.',
    },
  ],
}
