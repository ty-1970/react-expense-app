import type { Expense } from "../types"

type Props = {
  expenses: Expense[]
  onDelete: (id: number) => void
}

export function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return <p>まだ支出がありません。</p>
  }

  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.date} / {expense.category} / {expense.amount.toLocaleString()}円
          {expense.memo && ` / ${expense.memo}`}
          <button type="button" onClick={() => onDelete(expense.id)}>
            削除
          </button>
        </li>
      ))}
    </ul>
  )
}
