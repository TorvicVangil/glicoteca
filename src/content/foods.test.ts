import { describe, expect, it } from 'vitest'
import { foodGroups, foods } from './foods'

describe('foods', () => {
  it('todos os itens têm medida, gramas e carbo válidos', () => {
    for (const food of foods) {
      expect(food.name.length, food.id).toBeGreaterThan(2)
      expect(food.measure.length, food.id).toBeGreaterThan(2)
      expect(food.grams, food.id).toBeGreaterThan(0)
      expect(food.carbs, food.id).toBeGreaterThanOrEqual(0)
      // sanidade: carbo não pode passar do peso da porção
      expect(food.carbs, food.id).toBeLessThanOrEqual(food.grams)
      expect(foodGroups).toContain(food.group)
    }
  })

  it('ids são únicos', () => {
    const ids = foods.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('tem pelo menos 80 alimentos cobrindo todos os grupos', () => {
    expect(foods.length).toBeGreaterThanOrEqual(80)
    for (const group of foodGroups) {
      expect(foods.some((f) => f.group === group), group).toBe(true)
    }
  })
})
