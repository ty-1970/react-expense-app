export type Category = "食費" | "日用品" | "交通費" | "娯楽" | "その他"

export type Expense = {
  id: number
  date: string
  amount: number
  category: Category
  memo: string
}

export const categories: Category[] = ["食費", "日用品", "交通費", "娯楽", "その他"]
