import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { Task, TaskZone } from '@/lib/types'
import { cn } from '@/lib/utils'
import { TaskItem } from './TaskItem'

interface TaskSectionProps {
  zone: TaskZone
  title: string
  description: string
  tasks: Task[]
  isOverdue: (task: Task) => boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const ZONE_STYLES: Record<TaskZone, string> = {
  today: 'border-amber-200 bg-amber-50/50',
  future: 'border-blue-200 bg-blue-50/50',
  backlog: 'border-gray-200 bg-gray-50/50',
}

const ZONE_HEADER: Record<TaskZone, string> = {
  today: 'text-amber-800',
  future: 'text-blue-800',
  backlog: 'text-gray-700',
}

export function TaskSection({
  zone,
  title,
  description,
  tasks,
  isOverdue,
  onToggle,
  onDelete,
}: TaskSectionProps) {
  const { setNodeRef, isOver } = useDroppable({ id: zone })

  return (
    <section
      ref={setNodeRef}
      className={cn(
        'rounded-xl border-2 border-dashed p-4 transition-colors',
        ZONE_STYLES[zone],
        isOver && 'border-solid border-primary bg-primary/5',
      )}
    >
      <div className="mb-3">
        <h2 className={cn('text-base font-semibold', ZONE_HEADER[zone])}>{title}</h2>
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="mt-1 text-xs text-muted-foreground">{tasks.length} 项任务</p>
      </div>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2 min-h-[48px]">
          {tasks.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">
              暂无任务，拖拽任务到此处
            </p>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                overdue={isOverdue(task)}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </SortableContext>
    </section>
  )
}
