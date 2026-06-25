import { CheckSquare, Wallet } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TaskModule } from '@/components/tasks/TaskModule'
import { ExpenseModule } from '@/components/expenses/ExpenseModule'

export function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Tabs defaultValue="tasks" className="w-full">
        <div className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-md">
          <div className="mx-auto max-w-3xl px-4 py-4">
            <h1 className="mb-3 text-center text-xl font-bold tracking-tight">生活助手</h1>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tasks" className="gap-2">
                <CheckSquare className="h-4 w-4" />
                任务
              </TabsTrigger>
              <TabsTrigger value="expenses" className="gap-2">
                <Wallet className="h-4 w-4" />
                记账
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <main className="mx-auto max-w-3xl px-4 py-4">
          <TabsContent value="tasks">
            <TaskModule />
          </TabsContent>
          <TabsContent value="expenses">
            <ExpenseModule />
          </TabsContent>
        </main>
      </Tabs>
    </div>
  )
}
