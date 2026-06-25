import { useState } from 'react'
import { Plus, Settings2 } from 'lucide-react'
import { format } from 'date-fns'
import { useExpenses } from '@/contexts/ExpensesContext'
import { todayStr } from '@/lib/storage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DatePicker } from '@/components/shared/DatePicker'
import { CategoryManager } from './CategoryManager'

export function ExpenseForm() {
  const { categories, addExpense } = useExpenses()
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [date, setDate] = useState(todayStr())
  const [note, setNote] = useState('')
  const [showCategoryManager, setShowCategoryManager] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = parseFloat(amount)
    if (!parsed || parsed <= 0 || !categoryId) return
    addExpense(parsed, categoryId, date, note.trim() || undefined)
    setAmount('')
    setNote('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">记一笔</h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowCategoryManager(!showCategoryManager)}
          >
            <Settings2 className="h-4 w-4" />
            分类管理
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 space-y-2 sm:col-span-1">
            <Label htmlFor="amount">金额（元）</Label>
            <Input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="col-span-2 space-y-2 sm:col-span-1">
            <Label>分类</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="选择分类" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.emoji} {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2 space-y-2 sm:col-span-1">
            <Label>日期</Label>
            <DatePicker
              value={date}
              onChange={(d) => d && setDate(d)}
              placeholder={format(new Date(), 'yyyy年M月d日')}
            />
          </div>
          <div className="col-span-2 space-y-2 sm:col-span-1">
            <Label htmlFor="note">备注（可选）</Label>
            <Textarea
              id="note"
              placeholder="添加备注..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={1}
              className="min-h-[36px] resize-none"
            />
          </div>
        </div>

        <Button type="submit" className="w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          添加记录
        </Button>
      </form>

      {showCategoryManager && <CategoryManager />}
    </div>
  )
}
