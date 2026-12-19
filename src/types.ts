export type EntryType = "expense" | "income"

export type ExpenseCategory = "食費" | "日用品" | "交通費" | "娯楽" | "その他"
export type IncomeCategory = "給与" | "副業" | "その他収入"
export type Category = ExpenseCategory | IncomeCategory

export type Expense = {
  id: number
  type: EntryType
  date: string
  amount: number
  category: Category
  memo: string
}

export const categories: ExpenseCategory[] = ["食費", "日用品", "交通費", "娯楽", "その他"]
export const incomeCategories: IncomeCategory[] = ["給与", "副業", "その他収入"]
