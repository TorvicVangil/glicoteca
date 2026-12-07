import type { Lesson } from '../../lib/types'

export const lesson: Lesson = {
  id: 'matematica-da-correcao',
  module: 2,
  title: 'A matemática da correção',
  subtitle: 'De onde vêm o FS e a relação I:C — as regras 1800, 1500 e 500',
  oneLiner:
    'Dividir 1800 e 500 pela sua dose total do dia dá as duas réguas da conta — um chute inicial que a sua equipe refina.',
  minutes: 7,
  quizId: 'insulina-correcao',
  sections: [
    {
      id: 'tres-reguas',
      title: 'As três réguas da dose',
      body: 'Toda conta de dose usa até três réguas:\n\n1. **[FS](gloss:fs)** — quanto 1 U de insulina **derruba** a glicose.\n2. **[I:C](gloss:ic)** — quantos gramas de carboidrato 1 U **cobre**.\n3. **Subida por grama** — quanto 1 g de carboidrato **sobe** a glicose se ninguém cobrir.\n\nNinguém nasce sabendo esses números. Eles começam como estimativa e vão sendo ajustados com a vida real.',
    },
    {
      id: 'regra-1800',
      title: 'Regra 1800: estimar o FS',
      body: 'Para insulina **rápida**:\n\nFS ≈ 1800 ÷ [DDT](gloss:ddt)\n\nA DDT é a dose diária total (basal + bolus de um dia típico). Para a **Regular**, usa-se 1500.',
      callout: {
        type: 'exemplo-ficticio',
        body: 'DDT de 40 U → FS ≈ 1800 ÷ 40 = **45 mg/dL por unidade**. Glicemia 250, alvo 100: (250 − 100) ÷ 45 ≈ 3,3 U de correção.',
      },
    },
    {
      id: 'regra-500',
      title: 'Regra 500: estimar a relação I:C',
      body: 'A mesma DDT estima quanto de comida 1 U cobre:\n\nI:C ≈ 500 ÷ DDT\n\nQuanto **maior** a sua dose total, **menos** gramas cada unidade cobre — faz sentido: quem precisa de mais insulina é menos sensível a ela.',
      callout: {
        type: 'exemplo-ficticio',
        body: 'DDT de 50 U → 500 ÷ 50 = 10. Relação **1:10**: cada unidade cobre 10 g de carboidrato. Um prato com 60 g pediria 6 U.',
      },
    },
    {
      id: 'subida-por-grama',
      title: 'Quanto 1 grama de carboidrato sobe',
      body: 'Derivada das duas anteriores:\n\nsubida por grama ≈ FS ÷ I:C\n\nDá perto de **3 a 4 mg/dL por grama**. Corpo menor sobe mais — o mesmo açúcar em menos sangue. Quer praticar? Vá ao [treino](/treino).',
      callout: {
        type: 'exemplo-ficticio',
        body: 'FS 45 e relação 1:10 → 45 ÷ 10 = **4,5 mg/dL por grama**. Um suco com 30 g de carboidrato, sem cobertura, subiria ~135 mg/dL.',
      },
    },
    {
      id: 'conferir',
      title: 'Regra de bolso não é lei: confira',
      body: 'As regras vêm de médias de população — são o **ponto de partida**, não o seu número. Conferindo o FS: momento calmo, sem comida recente e sem [IOB](gloss:iob), corrigir uma alta e medir 3–4 h depois. Caiu mais que o previsto? Seu FS é maior. Menos? É menor. Anote o combinado na sua [caderneta](/caderneta).',
      callout: {
        type: 'alerta',
        body: 'Esta lição ensina o raciocínio com números fictícios. O seu FS, a sua relação I:C e qualquer mudança de dose são definidos **com a sua equipe de saúde** — nunca por uma fórmula sozinha.',
      },
    },
  ],
}
