import { useEffect, useState } from "react"
import { ExpenseForm } from "./components/ExpenseForm"
import { ExpenseList } from "./components/ExpenseList"
import { CategoryChart } from "./components/CategoryChart"
import mainVisual from "./assets/main-visual.webp"
import type { Expense } from "./types"

function loadExpenses(): Expense[] {
  try {
    const saved = localStorage.getItem("expenses")
    if (!saved) return []
    const parsed = JSON.parse(saved) as Expense[]
    return parsed.map((expense) => ({ ...expense, type: expense.type ?? "expense" }))
  } catch {
    return []
  }
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses)

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  function handleAdd(data: Omit<Expense, "id">) {
    setExpenses((prev) => [{ ...data, id: Date.now() }, ...prev])
  }

  function handleDelete(id: number) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const thisMonth = new Date().toISOString().slice(0, 7)
  const monthly = expenses.filter((expense) => expense.date.startsWith(thisMonth))
  const incomeTotal = monthly
    .filter((expense) => expense.type === "income")
    .reduce((sum, expense) => sum + expense.amount, 0)
  const expenseTotal = monthly
    .filter((expense) => expense.type === "expense")
    .reduce((sum, expense) => sum + expense.amount, 0)
  const balance = incomeTotal - expenseTotal



  return (
    <main>
      <img src={mainVisual} alt="" className="main-visual" />
      <h1>家計簿</h1>
      <p>
        当月の収支：{balance.toLocaleString()}円
        （収入 {incomeTotal.toLocaleString()}円 / 支出 {expenseTotal.toLocaleString()}円）
      </p>
      <ExpenseForm onAdd={handleAdd} />
      <CategoryChart expenses={expenses} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </main>
  )
}
