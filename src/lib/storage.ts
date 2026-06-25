import { format, isBefore, isToday, parseISO, startOfDay } from 'date-fns'
import type { AppData, ArchivedTask, Task, TaskZone } from './types'
import { DEFAULT_CATEGORIES } from './types'

const STORAGE_KEY = 'life-tracker-data'

export function todayStr(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function getDefaultData(): AppData {
  return {
    tasks: [],
    archivedTasks: [],
    categories: [...DEFAULT_CATEGORIES],
    expenses: [],
  }
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultData()
    const parsed = JSON.parse(raw) as AppData
    return {
      tasks: parsed.tasks ?? [],
      archivedTasks: parsed.archivedTasks ?? [],
      categories: parsed.categories?.length ? parsed.categories : [...DEFAULT_CATEGORIES],
      expenses: parsed.expenses ?? [],
    }
  } catch {
    return getDefaultData()
  }
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function getTaskZone(task: Task, today: string): TaskZone {
  if (task.pinnedToToday || task.dueDate === today) return 'today'
  if (!task.dueDate) return 'backlog'
  if (task.dueDate > today) return 'future'
  return 'today'
}

export function isOverdue(task: Task, today: string): boolean {
  if (task.completed || !task.dueDate) return false
  return task.dueDate < today
}

export function archiveCompletedTasks(tasks: Task[], archived: ArchivedTask[]): {
  tasks: Task[]
  archivedTasks: ArchivedTask[]
} {
  const today = todayStr()
  const toArchive: ArchivedTask[] = []
  const remaining: Task[] = []

  for (const task of tasks) {
    if (task.completed && task.completedAt && task.completedAt < today) {
      toArchive.push({ ...task, archivedAt: today })
    } else {
      remaining.push(task)
    }
  }

  return {
    tasks: remaining,
    archivedTasks: [...toArchive, ...archived],
  }
}

export function sortTasksInZone(tasks: Task[], zone: TaskZone, today: string): Task[] {
  const filtered = tasks.filter((t) => getTaskZone(t, today) === zone)

  if (zone === 'future') {
    return filtered.sort((a, b) => {
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate)
      return a.order - b.order
    })
  }

  return filtered.sort((a, b) => a.order - b.order)
}

export function formatDateLabel(dateStr: string): string {
  const date = parseISO(dateStr)
  if (isToday(date)) return '今天'
  return format(date, 'M月d日')
}

export function isDateBeforeToday(dateStr: string): boolean {
  return isBefore(startOfDay(parseISO(dateStr)), startOfDay(new Date()))
}
