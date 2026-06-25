export type Priority = 'high' | 'medium' | 'low' | null

export type TaskZone = 'today' | 'future' | 'backlog'

export interface Task {
  id: string
  text: string
  dueDate: string | null
  priority: Priority
  completed: boolean
  completedAt: string | null
  pinnedToToday: boolean
  order: number
  createdAt: string
}

export interface ArchivedTask extends Task {
  archivedAt: string
}

export interface Category {
  id: string
  name: string
  emoji: string
  isDefault: boolean
}

export interface Expense {
  id: string
  amount: number
  categoryId: string
  date: string
  note?: string
  createdAt: string
}

export interface AppData {
  tasks: Task[]
  archivedTasks: ArchivedTask[]
  categories: Category[]
  expenses: Expense[]
}

export const PRIORITY_LABELS: Record<NonNullable<Priority>, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

export const PRIORITY_COLORS: Record<NonNullable<Priority>, string> = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-blue-100 text-blue-700 border-blue-200',
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'breakfast', name: '早餐', emoji: '🍳', isDefault: true },
  { id: 'lunch', name: '午餐', emoji: '🍱', isDefault: true },
  { id: 'dinner', name: '晚餐', emoji: '🍽️', isDefault: true },
  { id: 'fruit', name: '水果', emoji: '🍎', isDefault: true },
  { id: 'coffee', name: '奶茶咖啡', emoji: '☕', isDefault: true },
  { id: 'drinks', name: '瓶装饮品', emoji: '🥤', isDefault: true },
  { id: 'entertainment', name: '娱乐', emoji: '🎮', isDefault: true },
  { id: 'daily', name: '生活日用', emoji: '🧴', isDefault: true },
]

export const ENCOURAGEMENTS = [
  '太棒了！你本周的执行力令人印象深刻 🎉',
  '一步一个脚印，继续保持！💪',
  '完成就是胜利，你做得很好 ✨',
  '自律给你自由，本周表现优秀 🌟',
  '每一个完成的任务都是进步的证明 🚀',
  '坚持就是力量，为你点赞 👏',
]
