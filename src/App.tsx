import { useEffect, useState } from "react"
import { ExpenseForm } from "./components/ExpenseForm"
import { ExpenseList } from "./components/ExpenseList"
import { CategoryChart } from "./components/CategoryChart"
import mainVisual from "./assets/main-visual.webp"
import type { Expense } from "./types"

function loadExpenses(): Expense[] {
  try {
    const saved = localStorage.getItem("expenses")
    return saved ? (JSON.parse(saved) as Expense[]) : []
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

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)



  return (
    <main>
      <img src={mainVisual} alt="" className="main-visual" />
      <h1>家計簿</h1>
      <p>合計：{total.toLocaleString()}円</p>
      <ExpenseForm onAdd={handleAdd} />
      <CategoryChart expenses={expenses} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </main>
  )
}
