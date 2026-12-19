import { useState } from "react"
import {
  categories,
  incomeCategories,
  type Category,
  type EntryType,
  type Expense,
} from "../types"

type Props = {
  onAdd: (expense: Omit<Expense, "id">) => void
}

export function ExpenseForm({ onAdd }: Props) {
  const today = new Date().toISOString().slice(0, 10)
  const [type, setType] = useState<EntryType>("expense")
  const [date, setDate] = useState(today)
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Category>("食費")
  const [memo, setMemo] = useState("")

  const options = type === "expense" ? categories : incomeCategories

  function handleTypeChange(next: EntryType) {
    setType(next)
    setCategory(next === "expense" ? categories[0] : incomeCategories[0])
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const value = Number(amount)
    if (!date || value <= 0) return
    onAdd({ type, date, amount: value, category, memo })
    setAmount("")
    setMemo("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        種類
        <select value={type} onChange={(e) => handleTypeChange(e.target.value as EntryType)}>
          <option value="expense">支出</option>
          <option value="income">収入</option>
        </select>
      </label>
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
          {options.map((c) => (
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
