import { createContext, useContext, type ReactNode } from 'react'
import { useExpenses as useExpensesHook } from '@/hooks/useExpenses'

type ExpensesContextValue = ReturnType<typeof useExpensesHook>

const ExpensesContext = createContext<ExpensesContextValue | null>(null)

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const value = useExpensesHook()
  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext)
  if (!ctx) throw new Error('useExpenses must be used within ExpensesProvider')
  return ctx
}
