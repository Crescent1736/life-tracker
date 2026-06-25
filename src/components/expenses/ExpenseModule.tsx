import { ExpensesProvider } from '@/contexts/ExpensesContext'
import { ExpenseForm } from './ExpenseForm'
import { ExpenseCharts } from './ExpenseCharts'
import { ExpenseList } from './ExpenseList'

function ExpenseContent() {
  return (
    <div className="space-y-4">
      <ExpenseForm />
      <ExpenseCharts />
      <ExpenseList />
    </div>
  )
}

export function ExpenseModule() {
  return (
    <ExpensesProvider>
      <ExpenseContent />
    </ExpensesProvider>
  )
}
