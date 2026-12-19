import { categories, type Expense } from "../types"

type Props = {
  expenses: Expense[]
}

export function CategoryChart({ expenses }: Props) {
  const outgoings = expenses.filter((expense) => expense.type === "expense")
  const total = outgoings.reduce((sum, expense) => sum + expense.amount, 0)

  if (total === 0) {
    return null
  }

  return (
    <section>
      <h2>カテゴリ別</h2>
      {categories.map((category) => {
        const amount = outgoings
          .filter((expense) => expense.category === category)
          .reduce((sum, expense) => sum + expense.amount, 0)
        const percent = Math.round((amount / total) * 100)

        return (
          <div key={category}>
            <span>
              {category}：{amount.toLocaleString()}円（{percent}%）
            </span>
            <div className="bar-track">
              <div className="bar" style={{ width: `${percent}%` }} />
            </div>
          </div>
        )
      })}
    </section>
  )
}
