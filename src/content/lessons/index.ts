import type { Lesson, ModuleInfo } from '../../lib/types'
import { lesson as l01 } from './01-o-que-e-dm1'
import { lesson as l02 } from './02-tipos-e-mitos'
import { lesson as l03 } from './03-basal-bolus'
import { lesson as l04 } from './04-fator-de-sensibilidade'
import { lesson as l05 } from './05-relacao-ic'
import { lesson as l06 } from './06-insulina-ativa'
import { lesson as l06b } from './06b-matematica-da-correcao'
import { lesson as l07 } from './07-contagem-de-carboidratos'
import { lesson as l08 } from './08-refeicoes-gordurosas'
import { lesson as l09 } from './09-pre-bolus'
import { lesson as l10 } from './10-tempo-no-alvo'
import { lesson as l11 } from './11-sensor-cgm'
import { lesson as l12 } from './12-nightscout'
import { lesson as l13 } from './13-hipoglicemia-e-regra-dos-15'
import { lesson as l14 } from './14-hipo-grave-e-glucagon'
import { lesson as l15 } from './15-hiperglicemia-e-dias-de-doenca'
import { lesson as l16 } from './16-exercicio-fisico'
import { lesson as l17 } from './17-alcool-festas-viagens'
import { lesson as l18 } from './18-rotina-e-consultas'
import { lesson as l19 } from './19-direitos-no-brasil'

export const modules: ModuleInfo[] = [
  { id: 1, title: 'Entendendo o DM1', description: 'O que acontece no corpo, tipos e mitos', accentClass: 'bg-clay' },
  { id: 2, title: 'Insulina e correção', description: 'Basal-bolus, FS, I:C e insulina ativa', accentClass: 'bg-gold' },
  { id: 3, title: 'Comida', description: 'Contagem, refeições gordurosas e pré-bolus', accentClass: 'bg-ochre' },
  { id: 4, title: 'Monitoramento', description: 'Tempo no alvo, sensor e Nightscout', accentClass: 'bg-olive' },
  { id: 5, title: 'Hipoglicemia', description: 'Níveis, regra dos 15 e glucagon', accentClass: 'bg-error' },
  { id: 6, title: 'Hiperglicemia', description: 'Cetonas e dias de doença', accentClass: 'bg-espresso' },
  { id: 7, title: 'Vida real', description: 'Exercício, álcool, viagens e rotina', accentClass: 'bg-sage' },
  { id: 8, title: 'Direitos no Brasil', description: 'SUS, insumos e leis', accentClass: 'bg-forest' },
]

export const lessons: Lesson[] = [
  l01, l02, l03, l04, l05, l06, l06b, l07, l08, l09, l10,
  l11, l12, l13, l14, l15, l16, l17, l18, l19,
]

export const lessonById = (id: string): Lesson | undefined => lessons.find((l) => l.id === id)

export const lessonsByModule = (moduleId: number): Lesson[] =>
  lessons.filter((l) => l.module === moduleId)
