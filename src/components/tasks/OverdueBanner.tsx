import { AlertTriangle } from 'lucide-react'
import type { Task } from '@/lib/types'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface OverdueBannerProps {
  overdueTasks: Task[]
}

export function OverdueBanner({ overdueTasks }: OverdueBannerProps) {
  if (overdueTasks.length === 0) return null

  return (
    <Alert variant="destructive" className="border-red-300 bg-red-50">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>有 {overdueTasks.length} 项任务已逾期</AlertTitle>
      <AlertDescription>
        {overdueTasks.map((t) => t.text).join('、')}
      </AlertDescription>
    </Alert>
  )
}
