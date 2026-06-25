import { Sparkles, Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface WeeklyReviewProps {
  completedCount: number
  weekLabel: string
  encouragement: string
}

export function WeeklyReview({ completedCount, weekLabel, encouragement }: WeeklyReviewProps) {
  return (
    <Card className="border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base text-violet-900">
          <Trophy className="h-5 w-5" />
          每周复盘
        </CardTitle>
        <p className="text-xs text-violet-600">{weekLabel}</p>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-violet-700">{completedCount}</span>
          <span className="text-sm text-violet-600">项任务已完成</span>
        </div>
        <p className="flex items-start gap-1.5 text-sm text-violet-800">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
          {encouragement}
        </p>
      </CardContent>
    </Card>
  )
}
