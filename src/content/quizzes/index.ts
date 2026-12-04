import type { Quiz } from '../../lib/types'
import { quiz as hipoglicemia } from './hipoglicemia'
import { quiz as insulinaCorrecao } from './insulina-correcao'
import { quiz as comidaEPreBolus } from './comida-e-pre-bolus'
import { quiz as sensorEMetas } from './sensor-e-metas'
import { quiz as diasDeDoenca } from './dias-de-doenca'
import { quiz as vidaReal } from './vida-real'

export const quizzes: Quiz[] = [
  insulinaCorrecao,
  comidaEPreBolus,
  sensorEMetas,
  hipoglicemia,
  diasDeDoenca,
  vidaReal,
]

export const quizById = (id: string): Quiz | undefined => quizzes.find((q) => q.id === id)
