import type { Expense } from "../types"

type Props = {
  expenses: Expense[]
}

export function ExpenseList({ expenses }: Props) {
  if (expenses.length === 0) {
    return <p>まだ支出がありません。</p>
  }

  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.date} / {expense.category} / {expense.amount.toLocaleString()}円
          {expense.memo && ` / ${expense.memo}`}
        </li>
      ))}
    </ul>
  )
}
