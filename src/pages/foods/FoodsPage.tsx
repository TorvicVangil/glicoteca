import { useMemo, useState } from 'react'
import { IlloAlimentos } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { foodGroups, foods, type Food, type FoodGroup } from '../../content/foods'

/** Normaliza para busca sem acento. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

interface PlateItem {
  food: Food
  qty: number
}

export function FoodsPage() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<FoodGroup | null>(null)
  /** Prato: id do alimento → quantidade de medidas. */
  const [plate, setPlate] = useState<Record<string, number>>({})

  const results = useMemo(() => {
    const q = norm(query.trim())
    return foods.filter(
      (food) =>
        (!group || food.group === group) && (q.length === 0 || norm(food.name).includes(q)),
    )
  }, [query, group])

  const plateItems = useMemo(
    () =>
      Object.entries(plate)
        .map(([id, qty]) => ({ food: foods.find((f) => f.id === id)!, qty }))
        .filter((x) => x.food && x.qty > 0),
    [plate],
  )
  const totalCarbs = Math.round(plateItems.reduce((sum, x) => sum + x.food.carbs * x.qty, 0))

  const add = (food: Food) =>
    setPlate((p) => ({ ...p, [food.id]: (p[food.id] ?? 0) + 1 }))
  const remove = (food: Food) =>
    setPlate((p) => ({ ...p, [food.id]: Math.max(0, (p[food.id] ?? 0) - 1) }))
  const clear = () => setPlate({})

  return (
    <PageShell
      eyebrow="Alimentos"
      title="Quanto carbo tem?"
      lead="Alimentos do dia a dia brasileiro, em medidas caseiras. Monte um prato e veja a soma."
      width="wide"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-8">
        <div>
          <div className="mb-4 flex justify-center lg:hidden">
            <IlloAlimentos size={96} />
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="buscar: arroz, banana, pizza…"
            aria-label="Buscar alimento"
            className="w-full rounded-full border border-hairline bg-surface px-5 py-3 text-[15px] text-ink placeholder:text-ash"
          />

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
            <button
              type="button"
              onClick={() => setGroup(null)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
                group === null ? 'bg-stone text-on-stone' : 'border border-hairline bg-surface text-stone'
              }`}
            >
              Todos
            </button>
            {foodGroups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(group === g ? null : g)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
                  group === g ? 'bg-stone text-on-stone' : 'border border-hairline bg-surface text-stone'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {plateItems.length > 0 && (
            <section className="mt-4 rounded-3xl bg-stone p-4 text-on-stone lg:hidden">
              <PlateContent items={plateItems} totalCarbs={totalCarbs} onRemove={remove} onClear={clear} />
            </section>
          )}

          <ul className="mt-4 space-y-2">
            {results.map((food) => (
              <li
                key={food.id}
                className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface px-4 py-3 transition-colors lg:hover:border-silver"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug text-ink">{food.name}</p>
                  <p className="text-[12px] text-ash">{food.measure}</p>
                </div>
                <span className="shrink-0 rounded-full bg-gold-pale/50 px-2.5 py-1 text-xs font-bold text-espresso dark:text-ink">
                  {food.carbs} g
                </span>
                <button
                  type="button"
                  onClick={() => add(food)}
                  aria-label={`Adicionar ${food.name} ao prato`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-on-primary"
                >
                  +
                </button>
              </li>
            ))}
            {results.length === 0 && (
              <li className="rounded-2xl border border-hairline bg-surface px-4 py-6 text-center text-sm text-ash">
                Nada encontrado — tente outro nome ou limpe o filtro.
              </li>
            )}
          </ul>

          <p className="mt-6 text-[12px] leading-relaxed text-ash">
            Valores aproximados por medida caseira, compilados da Tabela Brasileira de Composição
            de Alimentos — TACO (NEPA/Unicamp) e dos manuais de contagem de carboidratos da SBD e
            da ADJ. Porções e preparos variam; a contagem fina se aprende com nutricionista. A
            soma é educativa — ela não vira sugestão de dose.
          </p>
        </div>

        {/* Prato fixo na lateral — só desktop; o mobile mostra o prato acima da lista. */}
        <aside className="sticky top-10 hidden rounded-3xl bg-stone p-5 text-on-stone lg:block">
          {plateItems.length > 0 ? (
            <PlateContent items={plateItems} totalCarbs={totalCarbs} onRemove={remove} onClear={clear} />
          ) : (
            <div className="flex flex-col items-center py-4 text-center">
              <IlloAlimentos size={72} />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.08em] opacity-70">
                Seu prato
              </p>
              <p className="mt-1 text-sm leading-snug opacity-80">
                Toque no + para adicionar alimentos e ver a soma de carboidratos aqui.
              </p>
            </div>
          )}
        </aside>
      </div>
    </PageShell>
  )
}

function PlateContent({
  items,
  totalCarbs,
  onRemove,
  onClear,
}: {
  items: PlateItem[]
  totalCarbs: number
  onRemove: (food: Food) => void
  onClear: () => void
}) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.08em] opacity-70">Seu prato</p>
        <p className="font-display text-2xl font-light">~{totalCarbs} g de carbo</p>
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map(({ food, qty }) => (
          <li key={food.id} className="flex items-center gap-2 text-sm">
            <span className="min-w-0 flex-1 truncate">
              {qty}× {food.name}
            </span>
            <span className="opacity-70">{Math.round(food.carbs * qty)} g</span>
            <button
              type="button"
              onClick={() => onRemove(food)}
              aria-label={`Tirar ${food.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-canvas/20 font-bold"
            >
              −
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClear}
        className="mt-3 text-xs font-semibold underline opacity-80"
      >
        limpar prato
      </button>
    </>
  )
}
