import { useCallback, useMemo, useState } from 'react'
import { compareDesc, parseISO } from 'date-fns'
import type { Category, Expense } from '@/lib/types'
import { generateId, loadData, saveData } from '@/lib/storage'

export function useExpenses() {
  const [categories, setCategories] = useState<Category[]>(() => loadData().categories)
  const [expenses, setExpenses] = useState<Expense[]>(() => loadData().expenses)
  const [filterCategoryId, setFilterCategoryId] = useState<string | null>(null)

  const persist = useCallback(
    (newExpenses: Expense[], newCategories: Category[] = categories) => {
      setExpenses(newExpenses)
      setCategories(newCategories)
      const data = loadData()
      saveData({ ...data, expenses: newExpenses, categories: newCategories })
    },
    [categories],
  )

  const addExpense = useCallback(
    (amount: number, categoryId: string, date: string, note?: string) => {
      const expense: Expense = {
        id: generateId(),
        amount,
        categoryId,
        date,
        note,
        createdAt: new Date().toISOString(),
      }
      persist([expense, ...expenses])
    },
    [expenses, persist],
  )

  const deleteExpense = useCallback(
    (id: string) => {
      persist(expenses.filter((e) => e.id !== id))
    },
    [expenses, persist],
  )

  const addCategory = useCallback(
    (name: string, emoji: string) => {
      const category: Category = {
        id: generateId(),
        name,
        emoji,
        isDefault: false,
      }
      const newCategories = [...categories, category]
      setCategories(newCategories)
      const data = loadData()
      saveData({ ...data, categories: newCategories })
    },
    [categories],
  )

  const deleteCategory = useCallback(
    (id: string) => {
      const cat = categories.find((c) => c.id === id)
      if (!cat || cat.isDefault) return
      const newCategories = categories.filter((c) => c.id !== id)
      setCategories(newCategories)
      const data = loadData()
      saveData({ ...data, categories: newCategories })
    },
    [categories],
  )

  const filteredExpenses = useMemo(() => {
    const list = filterCategoryId
      ? expenses.filter((e) => e.categoryId === filterCategoryId)
      : expenses
    return [...list].sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)))
  }, [expenses, filterCategoryId])

  const chartData = useMemo(() => {
    const totals = new Map<string, number>()
    for (const expense of expenses) {
      totals.set(expense.categoryId, (totals.get(expense.categoryId) ?? 0) + expense.amount)
    }
    return categories
      .filter((c) => totals.has(c.id))
      .map((c) => ({
        id: c.id,
        name: `${c.emoji} ${c.name}`,
        value: totals.get(c.id) ?? 0,
        emoji: c.emoji,
      }))
      .sort((a, b) => b.value - a.value)
  }, [expenses, categories])

  const totalAmount = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses],
  )

  const getCategory = useCallback(
    (id: string) => categories.find((c) => c.id === id),
    [categories],
  )

  return {
    categories,
    expenses,
    filteredExpenses,
    chartData,
    totalAmount,
    filterCategoryId,
    setFilterCategoryId,
    addExpense,
    deleteExpense,
    addCategory,
    deleteCategory,
    getCategory,
  }
}
