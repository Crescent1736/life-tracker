import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { useState } from 'react'
import type { Task, TaskZone } from '@/lib/types'
import { useTasks } from '@/hooks/useTasks'
import { OverdueBanner } from './OverdueBanner'
import { TaskForm } from './TaskForm'
import { TaskSection } from './TaskSection'
import { WeeklyReview } from './WeeklyReview'
import { ArchiveDialog } from './ArchiveDialog'

const SECTIONS: { zone: TaskZone; title: string; description: string }[] = [
  {
    zone: 'today',
    title: '今日聚焦',
    description: '今天截止或手动拖入的任务',
  },
  {
    zone: 'future',
    title: '未来截止',
    description: '截止日期在未来的任务，按日期排序',
  },
  {
    zone: 'backlog',
    title: '待定想法',
    description: '没有截止日期的任务',
  },
]

export function TaskModule() {
  const {
    overdueTasks,
    todayTasks,
    futureTasks,
    backlogTasks,
    archivedTasks,
    weeklyStats,
    addTask,
    toggleComplete,
    deleteTask,
    permanentlyDelete,
    restoreTask,
    reorderInZone,
    moveToZone,
    isOverdue,
  } = useTasks()

  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  )

  const zoneTasks: Record<TaskZone, Task[]> = {
    today: todayTasks,
    future: futureTasks,
    backlog: backlogTasks,
  }

  const findTaskZone = (taskId: string): TaskZone | null => {
    for (const section of SECTIONS) {
      if (zoneTasks[section.zone].some((t) => t.id === taskId)) return section.zone
    }
    return null
  }

  const handleDragStart = (event: DragStartEvent) => {
    const task = [...todayTasks, ...futureTasks, ...backlogTasks].find(
      (t) => t.id === event.active.id,
    )
    setActiveTask(task ?? null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null)
    const { active, over } = event
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)

    const sourceZone = findTaskZone(activeId)
    if (!sourceZone) return

    const targetZone = (['today', 'future', 'backlog'] as TaskZone[]).includes(overId as TaskZone)
      ? (overId as TaskZone)
      : findTaskZone(overId)

    if (!targetZone) return

    if (sourceZone !== targetZone) {
      moveToZone(activeId, targetZone)
      return
    }

    const tasks = zoneTasks[sourceZone]
    const oldIndex = tasks.findIndex((t) => t.id === activeId)
    const newIndex = tasks.findIndex((t) => t.id === overId)
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return

    const reordered = [...tasks]
    const [removed] = reordered.splice(oldIndex, 1)
    reordered.splice(newIndex, 0, removed)
    reorderInZone(sourceZone, reordered.map((t) => t.id))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <WeeklyReview
            completedCount={weeklyStats.completedThisWeek}
            weekLabel={weeklyStats.weekLabel}
            encouragement={weeklyStats.encouragement}
          />
        </div>
        <ArchiveDialog
          archivedTasks={archivedTasks}
          onRestore={restoreTask}
          onPermanentDelete={permanentlyDelete}
        />
      </div>

      <OverdueBanner overdueTasks={overdueTasks} />

      <TaskForm onAdd={addTask} />

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="space-y-4">
          {SECTIONS.map((section) => (
            <TaskSection
              key={section.zone}
              zone={section.zone}
              title={section.title}
              description={section.description}
              tasks={zoneTasks[section.zone]}
              isOverdue={isOverdue}
              onToggle={toggleComplete}
              onDelete={deleteTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="rounded-lg border bg-background p-3 shadow-xl opacity-90">
              <p className="text-sm">{activeTask.text}</p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
