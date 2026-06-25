import { format, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Trash2 } from 'lucide-react'
import { useExpenses } from '@/contexts/ExpensesContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function ExpenseList() {
  const {
    categories,
    filteredExpenses,
    filterCategoryId,
    setFilterCategoryId,
    deleteExpense,
    getCategory,
  } = useExpenses()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base">流水记录</CardTitle>
        <Select
          value={filterCategoryId ?? 'all'}
          onValueChange={(v) => setFilterCategoryId(v === 'all' ? null : v)}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="全部分类" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部分类</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.emoji} {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {filteredExpenses.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">暂无记录</p>
        ) : (
          <div className="space-y-2">
            {filteredExpenses.map((expense) => {
              const category = getCategory(expense.categoryId)
              return (
                <div
                  key={expense.id}
                  className="group flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{category?.emoji}</span>
                      <span className="font-medium">{category?.name}</span>
                      <span className="text-lg font-semibold text-red-600">
                        -¥{expense.amount.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>
                        {format(parseISO(expense.date), 'yyyy年M月d日 EEEE', { locale: zhCN })}
                      </span>
                      {expense.note && <span>· {expense.note}</span>}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
