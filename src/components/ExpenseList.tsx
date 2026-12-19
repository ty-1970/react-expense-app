import type { Expense } from "../types"

type Props = {
  expenses: Expense[]
  onDelete: (id: number) => void
}

export function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return <p>まだ記録がありません。</p>
  }

  const incomes = expenses.filter((expense) => expense.type === "income")
  const outgoings = expenses.filter((expense) => expense.type === "expense")

  function renderList(items: Expense[], sign: string) {
    if (items.length === 0) return <p>まだありません。</p>
    return (
      <ul>
        {items.map((expense) => (
          <li key={expense.id}>
            {expense.date} / {expense.category} / {sign}
            {expense.amount.toLocaleString()}円
            {expense.memo && ` / ${expense.memo}`}
            <button type="button" onClick={() => onDelete(expense.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <h2>収入</h2>
      {renderList(incomes, "+")}
      <h2>支出</h2>
      {renderList(outgoings, "-")}
    </>
  )
}
