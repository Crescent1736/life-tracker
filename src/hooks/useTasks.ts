import { useCallback, useEffect, useMemo, useState } from 'react'
import { addDays, endOfWeek, format, isWithinInterval, parseISO, startOfWeek } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { ArchivedTask, Priority, Task, TaskZone } from '@/lib/types'
import { ENCOURAGEMENTS } from '@/lib/types'
import {
  archiveCompletedTasks,
  generateId,
  getTaskZone,
  isOverdue,
  loadData,
  saveData,
  sortTasksInZone,
  todayStr,
} from '@/lib/storage'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadData().tasks)
  const [archivedTasks, setArchivedTasks] = useState<ArchivedTask[]>(
    () => loadData().archivedTasks,
  )

  const today = todayStr()

  useEffect(() => {
    const data = loadData()
    const { tasks: remaining, archivedTasks: archived } = archiveCompletedTasks(
      data.tasks,
      data.archivedTasks,
    )
    if (
      remaining.length !== data.tasks.length ||
      archived.length !== data.archivedTasks.length
    ) {
      setTasks(remaining)
      setArchivedTasks(archived)
      saveData({ ...data, tasks: remaining, archivedTasks: archived })
    }
  }, [])

  const persist = useCallback(
    (newTasks: Task[], newArchived: ArchivedTask[] = archivedTasks) => {
      setTasks(newTasks)
      setArchivedTasks(newArchived)
      const data = loadData()
      saveData({ ...data, tasks: newTasks, archivedTasks: newArchived })
    },
    [archivedTasks],
  )

  const addTask = useCallback(
    (text: string, dueDate: string | null, priority: Priority) => {
      const zone = dueDate === today ? 'today' : dueDate && dueDate > today ? 'future' : dueDate ? 'today' : 'backlog'
      const zoneTasks = sortTasksInZone(tasks, zone, today)
      const maxOrder = zoneTasks.length ? Math.max(...zoneTasks.map((t) => t.order)) + 1 : 0

      const task: Task = {
        id: generateId(),
        text,
        dueDate,
        priority,
        completed: false,
        completedAt: null,
        pinnedToToday: zone === 'today' && !dueDate,
        order: maxOrder,
        createdAt: new Date().toISOString(),
      }
      persist([...tasks, task])
    },
    [tasks, today, persist],
  )

  const toggleComplete = useCallback(
    (id: string) => {
      const updated = tasks.map((t) => {
        if (t.id !== id) return t
        const completed = !t.completed
        return {
          ...t,
          completed,
          completedAt: completed ? today : null,
        }
      })
      persist(updated)
    },
    [tasks, today, persist],
  )

  const deleteTask = useCallback(
    (id: string) => {
      const task = tasks.find((t) => t.id === id)
      if (!task) return
      const archived: ArchivedTask = {
        ...task,
        archivedAt: today,
      }
      persist(
        tasks.filter((t) => t.id !== id),
        [archived, ...archivedTasks],
      )
    },
    [tasks, archivedTasks, today, persist],
  )

  const permanentlyDelete = useCallback(
    (id: string) => {
      const updated = archivedTasks.filter((t) => t.id !== id)
      setArchivedTasks(updated)
      const data = loadData()
      saveData({ ...data, archivedTasks: updated })
    },
    [archivedTasks],
  )

  const restoreTask = useCallback(
    (id: string) => {
      const task = archivedTasks.find((t) => t.id === id)
      if (!task) return
      const { archivedAt: _, ...restored } = task
      const updatedArchived = archivedTasks.filter((t) => t.id !== id)
      persist([...tasks, { ...restored, completed: false, completedAt: null }], updatedArchived)
    },
    [archivedTasks, tasks, persist],
  )

  const reorderInZone = useCallback(
    (_zone: TaskZone, orderedIds: string[]) => {
      const updated = tasks.map((t) => {
        const idx = orderedIds.indexOf(t.id)
        if (idx === -1) return t
        return { ...t, order: idx }
      })
      persist(updated)
    },
    [tasks, persist],
  )

  const moveToZone = useCallback(
    (taskId: string, targetZone: TaskZone) => {
      const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd')
      const updated = tasks.map((t) => {
        if (t.id !== taskId) return t
        if (targetZone === 'today') {
          return { ...t, pinnedToToday: true }
        }
        if (targetZone === 'backlog') {
          return { ...t, dueDate: null, pinnedToToday: false }
        }
        if (targetZone === 'future') {
          const dueDate = t.dueDate && t.dueDate > today ? t.dueDate : tomorrow
          return { ...t, dueDate, pinnedToToday: false }
        }
        return t
      })
      persist(updated)
    },
    [tasks, today, persist],
  )

  const updateTask = useCallback(
    (id: string, updates: Partial<Pick<Task, 'text' | 'dueDate' | 'priority'>>) => {
      const updated = tasks.map((t) => {
        if (t.id !== id) return t
        const newTask = { ...t, ...updates }
        if (updates.dueDate !== undefined) {
          newTask.pinnedToToday = updates.dueDate === today
        }
        return newTask
      })
      persist(updated)
    },
    [tasks, today, persist],
  )

  const overdueTasks = useMemo(
    () => tasks.filter((t) => isOverdue(t, today) && !t.completed),
    [tasks, today],
  )

  const todayTasks = useMemo(
    () => sortTasksInZone(tasks, 'today', today),
    [tasks, today],
  )

  const futureTasks = useMemo(
    () => sortTasksInZone(tasks, 'future', today),
    [tasks, today],
  )

  const backlogTasks = useMemo(
    () => sortTasksInZone(tasks, 'backlog', today),
    [tasks, today],
  )

  const weeklyStats = useMemo(() => {
    const now = new Date()
    const weekStart = startOfWeek(now, { weekStartsOn: 1 })
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 })

    const completedThisWeek = [...tasks, ...archivedTasks].filter((t) => {
      if (!t.completed || !t.completedAt) return false
      const date = parseISO(t.completedAt)
      return isWithinInterval(date, { start: weekStart, end: weekEnd })
    }).length

    const weekLabel = `${format(weekStart, 'M月d日', { locale: zhCN })} – ${format(weekEnd, 'M月d日', { locale: zhCN })}`
    const encouragement =
      ENCOURAGEMENTS[completedThisWeek % ENCOURAGEMENTS.length]

    return { completedThisWeek, weekLabel, encouragement }
  }, [tasks, archivedTasks])

  return {
    tasks,
    archivedTasks,
    today,
    overdueTasks,
    todayTasks,
    futureTasks,
    backlogTasks,
    weeklyStats,
    addTask,
    toggleComplete,
    deleteTask,
    permanentlyDelete,
    restoreTask,
    reorderInZone,
    moveToZone,
    updateTask,
    getTaskZone: (task: Task) => getTaskZone(task, today),
    isOverdue: (task: Task) => isOverdue(task, today),
  }
}
