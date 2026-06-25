import { format, parseISO } from 'date-fns'
import { Archive, RotateCcw, Trash2 } from 'lucide-react'
import type { ArchivedTask } from '@/lib/types'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface ArchiveDialogProps {
  archivedTasks: ArchivedTask[]
  onRestore: (id: string) => void
  onPermanentDelete: (id: string) => void
}

export function ArchiveDialog({
  archivedTasks,
  onRestore,
  onPermanentDelete,
}: ArchiveDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Archive className="h-4 w-4" />
          归档 ({archivedTasks.length})
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>归档任务</DialogTitle>
          <DialogDescription>
            已完成或删除的任务会保存在这里，可恢复或彻底删除。
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] space-y-2 overflow-y-auto">
          {archivedTasks.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">暂无归档任务</p>
          ) : (
            archivedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start justify-between gap-2 rounded-lg border p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm line-through">{task.text}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    归档于 {format(parseISO(task.archivedAt), 'yyyy/M/d')}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onRestore(task.id)}
                    title="恢复"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={() => onPermanentDelete(task.id)}
                    title="彻底删除"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
