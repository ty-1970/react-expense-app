import { useState } from "react"
import { categories, type Category, type Expense } from "../types"

type Props = {
  onAdd: (expense: Omit<Expense, "id">) => void
}

export function ExpenseForm({ onAdd }: Props) {
  const today = new Date().toISOString().slice(0, 10)
  const [date, setDate] = useState(today)
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Category>("食費")
  const [memo, setMemo] = useState("")

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const value = Number(amount)
    if (!date || value <= 0) return
    onAdd({ date, amount: value, category, memo })
    setAmount("")
    setMemo("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        日付
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        金額
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="例：1200" />
      </label>
      <label>
        カテゴリ
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        メモ
        <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="例：昼食" />
      </label>
      <button type="submit">追加</button>
    </form>
  )
}
