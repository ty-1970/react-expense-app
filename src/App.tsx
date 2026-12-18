import { useEffect, useState } from "react"
import { ExpenseForm } from "./components/ExpenseForm"
import { ExpenseList } from "./components/ExpenseList"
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

  return (
    <main>
      <h1>家計簿</h1>
      <ExpenseForm onAdd={handleAdd} />
      <ExpenseList expenses={expenses} />
    </main>
  )
}
