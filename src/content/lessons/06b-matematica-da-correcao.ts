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
      body: 'Para insulina **rápida** (lispro, asparte, glulisina):\n\nFS ≈ 1800 ÷ [DDT](gloss:ddt)\n\nA DDT é a **dose diária total**: basal + todos os bolus de um dia típico (média de vários dias é mais confiável). Para insulina **Regular**, a tradição usa 1500 no lugar de 1800. Existe também a variante 1700 — nenhuma provou ser melhor; a diretriz americana de 2022 (AACE) adotou a 1800.',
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
      body: 'Não existe regra oficial, mas dá para derivar das duas anteriores:\n\nsubida por grama ≈ FS ÷ I:C\n\nComo 1800 ÷ 500 = 3,6, a estimativa teórica fica perto de **3 a 4 mg/dL por grama** — e quanto menor o corpo, maior a subida (o mesmo açúcar se espalha em menos sangue; por isso criança dispara com pouco). Fibra e polióis contam menos: só metade (ou menos) vira glicose.',
      callout: {
        type: 'exemplo-ficticio',
        body: 'FS 45 e relação 1:10 → 45 ÷ 10 = **4,5 mg/dL por grama**. Um suco com 30 g de carboidrato, sem cobertura, subiria ~135 mg/dL.',
      },
    },
    {
      id: 'conferir',
      title: 'Regra de bolso não é lei: confira',
      body: 'As regras 1800/1500/500 vêm de médias de população — são o **ponto de partida**, não o seu número. O jeito de conferir o FS: num momento calmo, sem comida recente e sem [IOB](gloss:iob), corrigir uma glicemia alta e medir 3 a 4 h depois. Caiu bem mais que o previsto? FS real é maior. Caiu menos? É menor. O mesmo vale para a I:C, olhando a glicemia ~2 h após refeições contadas com cuidado. Proteína também mexe (35 g podem subir ~47 mg/dL em 5 h), e os números mudam com horário, exercício, doença e ciclo menstrual.',
      callout: {
        type: 'alerta',
        body: 'Esta lição ensina o raciocínio com números fictícios. O seu FS, a sua relação I:C e qualquer mudança de dose são definidos **com a sua equipe de saúde** — nunca por uma fórmula sozinha.',
      },
    },
  ],
}
