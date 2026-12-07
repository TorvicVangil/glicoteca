/*
 * Base educativa de alimentos brasileiros com carboidrato por medida caseira.
 * Valores aproximados, compilados da Tabela TACO (NEPA/Unicamp, 4ª ed.) e dos
 * manuais de contagem de carboidratos da SBD e da ADJ. Reprodução de dados da
 * TACO é permitida com citação da fonte.
 *
 * Uso educativo: aprender a ESTIMAR carboidrato de um prato. Valores reais
 * variam com porção, preparo e marca — a contagem fina é treinada com
 * nutricionista. Nada aqui calcula dose.
 */

export interface Food {
  id: string
  name: string
  group: FoodGroup
  /** Medida caseira de referência. */
  measure: string
  /** Peso aproximado da medida, em gramas. */
  grams: number
  /** Carboidrato aproximado da medida, em gramas. */
  carbs: number
}

export type FoodGroup =
  | 'Pães e cereais'
  | 'Arroz, massas e raízes'
  | 'Feijões'
  | 'Frutas'
  | 'Legumes e verduras'
  | 'Leite e queijos'
  | 'Carnes e ovos'
  | 'Bebidas'
  | 'Doces e açúcar'
  | 'Lanches e festas'

export const foodGroups: FoodGroup[] = [
  'Pães e cereais',
  'Arroz, massas e raízes',
  'Feijões',
  'Frutas',
  'Legumes e verduras',
  'Leite e queijos',
  'Carnes e ovos',
  'Bebidas',
  'Doces e açúcar',
  'Lanches e festas',
]

const f = (
  id: string,
  name: string,
  group: FoodGroup,
  measure: string,
  grams: number,
  carbs: number,
): Food => ({ id, name, group, measure, grams, carbs })

export const foods: Food[] = [
  // Pães e cereais
  f('pao-frances', 'Pão francês', 'Pães e cereais', '1 unidade', 50, 29),
  f('pao-forma', 'Pão de forma', 'Pães e cereais', '1 fatia', 25, 12),
  f('pao-integral', 'Pão integral', 'Pães e cereais', '1 fatia', 25, 11),
  f('pao-queijo', 'Pão de queijo', 'Pães e cereais', '1 unidade média', 35, 12),
  f('biscoito-agua-sal', 'Biscoito água e sal', 'Pães e cereais', '3 unidades', 21, 15),
  f('biscoito-maisena', 'Biscoito maisena', 'Pães e cereais', '4 unidades', 20, 15),
  f('torrada', 'Torrada', 'Pães e cereais', '2 unidades', 16, 12),
  f('aveia', 'Aveia em flocos', 'Pães e cereais', '2 colheres de sopa', 30, 17),
  f('granola', 'Granola', 'Pães e cereais', '2 colheres de sopa', 30, 19),
  f('cuscuz-milho', 'Cuscuz de milho', 'Pães e cereais', '1 fatia média', 100, 25),
  f('tapioca', 'Tapioca (goma)', 'Pães e cereais', '1 unidade média', 60, 35),
  f('milho-verde', 'Milho verde', 'Pães e cereais', '1 espiga média', 100, 17),
  f('pipoca', 'Pipoca estourada', 'Pães e cereais', '1 xícara', 20, 14),
  f('cereal-matinal', 'Cereal matinal açucarado', 'Pães e cereais', '1 xícara', 30, 26),

  // Arroz, massas e raízes
  f('arroz-branco', 'Arroz branco cozido', 'Arroz, massas e raízes', '1 escumadeira cheia', 100, 28),
  f('arroz-integral', 'Arroz integral cozido', 'Arroz, massas e raízes', '1 escumadeira cheia', 100, 26),
  f('macarrao', 'Macarrão cozido', 'Arroz, massas e raízes', '1 pegador', 110, 31),
  f('lasanha', 'Lasanha', 'Arroz, massas e raízes', '1 pedaço médio', 150, 30),
  f('nhoque', 'Nhoque', 'Arroz, massas e raízes', '1 escumadeira', 100, 23),
  f('batata-cozida', 'Batata cozida', 'Arroz, massas e raízes', '1 unidade média', 100, 12),
  f('batata-frita', 'Batata frita', 'Arroz, massas e raízes', '1 porção pequena', 100, 36),
  f('pure-batata', 'Purê de batata', 'Arroz, massas e raízes', '2 colheres de sopa', 90, 13),
  f('mandioca', 'Mandioca cozida', 'Arroz, massas e raízes', '1 pedaço médio', 100, 30),
  f('batata-doce', 'Batata-doce cozida', 'Arroz, massas e raízes', '1 fatia média', 100, 18),
  f('inhame', 'Inhame cozido', 'Arroz, massas e raízes', '1 pedaço médio', 100, 24),
  f('farofa', 'Farofa', 'Arroz, massas e raízes', '2 colheres de sopa', 30, 22),
  f('polenta', 'Polenta cozida', 'Arroz, massas e raízes', '1 fatia média', 100, 23),

  // Feijões
  f('feijao', 'Feijão carioca (caldo + grãos)', 'Feijões', '1 concha média', 85, 12),
  f('feijao-preto', 'Feijão preto', 'Feijões', '1 concha média', 85, 12),
  f('feijoada', 'Feijoada', 'Feijões', '1 concha média', 120, 15),
  f('lentilha', 'Lentilha cozida', 'Feijões', '1 concha média', 80, 13),
  f('grao-de-bico', 'Grão-de-bico cozido', 'Feijões', '2 colheres de sopa', 50, 14),
  f('ervilha', 'Ervilha', 'Feijões', '2 colheres de sopa', 50, 7),

  // Frutas
  f('banana', 'Banana', 'Frutas', '1 unidade média', 70, 18),
  f('maca', 'Maçã', 'Frutas', '1 unidade média', 130, 20),
  f('laranja', 'Laranja', 'Frutas', '1 unidade média', 140, 16),
  f('mamao', 'Mamão papaia', 'Frutas', '1/2 unidade', 150, 16),
  f('melancia', 'Melancia', 'Frutas', '1 fatia média', 150, 12),
  f('manga', 'Manga', 'Frutas', '1/2 unidade média', 100, 17),
  f('uva', 'Uva', 'Frutas', '1 cacho pequeno (10 uvas)', 80, 14),
  f('abacaxi', 'Abacaxi', 'Frutas', '1 fatia média', 100, 12),
  f('morango', 'Morango', 'Frutas', '1 xícara', 140, 10),
  f('pera', 'Pera', 'Frutas', '1 unidade média', 130, 20),
  f('goiaba', 'Goiaba', 'Frutas', '1 unidade média', 100, 13),
  f('tangerina', 'Tangerina (mexerica)', 'Frutas', '1 unidade média', 110, 13),
  f('acai-polpa', 'Açaí (polpa pura, sem xarope)', 'Frutas', '1 tigela pequena', 100, 6),
  f('acai-tigela', 'Açaí batido com xarope de guaraná', 'Frutas', '1 tigela pequena', 200, 42),
  f('abacate', 'Abacate', 'Frutas', '2 colheres de sopa', 60, 4),
  f('coco', 'Coco fresco', 'Frutas', '1 pedaço pequeno', 30, 2),

  // Legumes e verduras
  f('alface', 'Alface, rúcula, couve (folhas)', 'Legumes e verduras', '1 prato cheio', 50, 1),
  f('tomate', 'Tomate', 'Legumes e verduras', '1 unidade média', 90, 3),
  f('cenoura', 'Cenoura crua ralada', 'Legumes e verduras', '2 colheres de sopa', 30, 2),
  f('abobora', 'Abóbora cozida', 'Legumes e verduras', '2 colheres de sopa', 70, 6),
  f('beterraba', 'Beterraba cozida', 'Legumes e verduras', '2 fatias', 40, 3),
  f('chuchu', 'Chuchu, abobrinha, brócolis', 'Legumes e verduras', '2 colheres de sopa', 60, 2),
  f('pepino', 'Pepino', 'Legumes e verduras', '1/2 unidade', 70, 2),

  // Leite e queijos
  f('leite', 'Leite integral ou desnatado', 'Leite e queijos', '1 copo (200 ml)', 200, 9),
  f('iogurte-natural', 'Iogurte natural', 'Leite e queijos', '1 pote (170 g)', 170, 8),
  f('iogurte-frutas', 'Iogurte de frutas açucarado', 'Leite e queijos', '1 pote (170 g)', 170, 25),
  f('queijo', 'Queijo (mussarela, prato, minas)', 'Leite e queijos', '2 fatias', 40, 1),
  f('requeijao', 'Requeijão', 'Leite e queijos', '1 colher de sopa', 20, 1),
  f('leite-condensado', 'Leite condensado', 'Leite e queijos', '1 colher de sopa', 20, 11),

  // Carnes e ovos
  f('carne', 'Carne bovina, frango ou peixe', 'Carnes e ovos', '1 bife/filé médio', 100, 0),
  f('ovo', 'Ovo', 'Carnes e ovos', '1 unidade', 50, 0),
  f('carne-empanada', 'Frango empanado frito', 'Carnes e ovos', '1 filé médio', 100, 12),
  f('linguica', 'Linguiça', 'Carnes e ovos', '1 gomo', 60, 1),

  // Bebidas
  f('suco-laranja', 'Suco de laranja natural', 'Bebidas', '1 copo (200 ml)', 200, 21),
  f('suco-uva', 'Suco de uva integral', 'Bebidas', '1 copo (200 ml)', 200, 28),
  f('refrigerante', 'Refrigerante comum', 'Bebidas', '1 lata (350 ml)', 350, 37),
  f('refrigerante-zero', 'Refrigerante zero', 'Bebidas', '1 lata (350 ml)', 350, 0),
  f('agua-de-coco', 'Água de coco', 'Bebidas', '1 copo (200 ml)', 200, 10),
  f('cafe-com-acucar', 'Café com 1 sachê de açúcar', 'Bebidas', '1 xícara pequena', 50, 5),
  f('cafe-sem-acucar', 'Café sem açúcar', 'Bebidas', '1 xícara', 50, 0),
  f('achocolatado', 'Achocolatado pronto', 'Bebidas', '1 copo (200 ml)', 200, 26),
  f('cerveja', 'Cerveja', 'Bebidas', '1 lata (350 ml)', 350, 12),

  // Doces e açúcar
  f('acucar', 'Açúcar', 'Doces e açúcar', '1 colher de sopa', 14, 14),
  f('mel', 'Mel', 'Doces e açúcar', '1 colher de sopa', 20, 17),
  f('chocolate', 'Chocolate ao leite', 'Doces e açúcar', '1 barrinha (25 g)', 25, 15),
  f('brigadeiro', 'Brigadeiro', 'Doces e açúcar', '1 unidade', 20, 14),
  f('sorvete', 'Sorvete de massa', 'Doces e açúcar', '1 bola', 60, 15),
  f('bolo-simples', 'Bolo simples sem cobertura', 'Doces e açúcar', '1 fatia média', 60, 29),
  f('bolo-chocolate', 'Bolo de chocolate com cobertura', 'Doces e açúcar', '1 fatia média', 80, 44),
  f('goiabada', 'Goiabada', 'Doces e açúcar', '1 fatia fina', 30, 23),
  f('doce-de-leite', 'Doce de leite', 'Doces e açúcar', '1 colher de sopa', 20, 11),
  f('gelatina', 'Gelatina comum', 'Doces e açúcar', '1 taça', 110, 17),
  f('balas', 'Balas de goma', 'Doces e açúcar', '3 unidades', 15, 12),

  // Lanches e festas
  f('pizza', 'Pizza (mussarela)', 'Lanches e festas', '1 fatia média', 125, 33),
  f('hamburguer', 'Hambúrguer completo (pão + carne)', 'Lanches e festas', '1 unidade', 150, 30),
  f('cachorro-quente', 'Cachorro-quente', 'Lanches e festas', '1 unidade', 150, 32),
  f('coxinha', 'Coxinha', 'Lanches e festas', '1 unidade média', 80, 25),
  f('pastel', 'Pastel de feira', 'Lanches e festas', '1 unidade média', 80, 24),
  f('esfiha', 'Esfiha de carne', 'Lanches e festas', '1 unidade', 65, 22),
  f('pao-de-alho', 'Pão de alho', 'Lanches e festas', '1 unidade', 50, 20),
  f('salgadinho', 'Salgadinho de pacote', 'Lanches e festas', '1 pacote pequeno', 50, 28),
  f('sanduiche-natural', 'Sanduíche natural', 'Lanches e festas', '1 unidade', 130, 28),
  f('temaki', 'Temaki', 'Lanches e festas', '1 unidade', 120, 35),
]

export const foodById = (id: string): Food | undefined => foods.find((x) => x.id === id)
