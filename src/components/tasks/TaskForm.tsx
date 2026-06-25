import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Priority } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DatePicker } from '@/components/shared/DatePicker'

interface TaskFormProps {
  onAdd: (text: string, dueDate: string | null, priority: Priority) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [text, setText] = useState('')
  const [dueDate, setDueDate] = useState<string | null>(null)
  const [priority, setPriority] = useState<Priority>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim(), dueDate, priority)
    setText('')
    setDueDate(null)
    setPriority(null)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border bg-card p-4 shadow-sm">
      <div className="space-y-2">
        <Label htmlFor="task-text">新任务</Label>
        <Input
          id="task-text"
          placeholder="输入任务内容..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>截止日期（可选）</Label>
          <DatePicker value={dueDate} onChange={setDueDate} placeholder="无截止日期" />
        </div>
        <div className="space-y-2">
          <Label>优先级（可选）</Label>
          <Select
            value={priority ?? 'none'}
            onValueChange={(v) => setPriority(v === 'none' ? null : (v as Priority))}
          >
            <SelectTrigger>
              <SelectValue placeholder="无优先级" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">无优先级</SelectItem>
              <SelectItem value="high">高</SelectItem>
              <SelectItem value="medium">中</SelectItem>
              <SelectItem value="low">低</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button type="submit" className="w-full sm:w-auto">
        <Plus className="h-4 w-4" />
        添加任务
      </Button>
    </form>
  )
}
