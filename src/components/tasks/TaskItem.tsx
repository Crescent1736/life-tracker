import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2 } from 'lucide-react'
import type { Task } from '@/lib/types'
import { PRIORITY_COLORS, PRIORITY_LABELS } from '@/lib/types'
import { formatDateLabel } from '@/lib/storage'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

interface TaskItemProps {
  task: Task
  overdue?: boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, overdue, onToggle, onDelete }: TaskItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-start gap-2 rounded-lg border bg-background p-3 transition-shadow',
        isDragging && 'z-10 shadow-lg opacity-90',
        overdue && !task.completed && 'border-red-300 bg-red-50',
        task.completed && 'opacity-60',
      )}
    >
      <button
        type="button"
        className="mt-0.5 cursor-grab touch-none text-muted-foreground hover:text-foreground active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="mt-0.5"
      />

      <div className="min-w-0 flex-1 space-y-1">
        <p className={cn('text-sm leading-relaxed', task.completed && 'line-through')}>
          {task.text}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {task.dueDate && (
            <Badge
              variant="outline"
              className={cn('text-xs', overdue && !task.completed && 'border-red-300 text-red-600')}
            >
              {formatDateLabel(task.dueDate)}
            </Badge>
          )}
          {task.priority && (
            <Badge variant="outline" className={cn('text-xs', PRIORITY_COLORS[task.priority])}>
              {PRIORITY_LABELS[task.priority]}
            </Badge>
          )}
          {overdue && !task.completed && (
            <Badge variant="destructive" className="text-xs">
              已逾期
            </Badge>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
        onClick={() => onDelete(task.id)}
      >
        <Trash2 className="h-4 w-4 text-muted-foreground" />
      </Button>
    </div>
  )
}
