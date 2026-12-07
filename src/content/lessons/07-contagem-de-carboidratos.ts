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
      body: 'A [SBD](gloss:sbd) descreve dois níveis: **básico** (listas de equivalentes) e **avançado** (em gramas). O avançado é o que dá liberdade: comer de tudo e cobrir na medida.',
    },
    {
      id: 'fontes',
      title: 'Onde achar os números',
      body: '- **Rótulo**: carboidrato total da porção (olhe o tamanho da porção!).\n- **[Alimentos BR](/alimentos)** aqui no app: medidas caseiras brasileiras, offline.\n- **Tabela TACO** e **app de contagem da SBD** para o resto.',
    },
    {
      id: 'pesar',
      title: 'Pese no começo, calibre o olho',
      body: 'Nas primeiras semanas, pese arroz, macarrão, pão e frutas. Depois, o olho calibrado resolve — pese só de vez em quando. Errar a estimativa é a causa nº 1 de pós-refeição fora do alvo, e acontece com todo mundo.',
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
