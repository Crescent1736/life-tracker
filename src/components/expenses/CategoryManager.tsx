import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useExpenses } from '@/contexts/ExpensesContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function CategoryManager() {
  const { categories, addCategory, deleteCategory } = useExpenses()
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('')

  const handleAdd = () => {
    if (!name.trim() || !emoji.trim()) return
    addCategory(name.trim(), emoji.trim())
    setName('')
    setEmoji('')
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">自定义分类</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <div className="w-16 space-y-1">
            <Label className="text-xs">图标</Label>
            <Input
              placeholder="🍕"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              className="text-center"
            />
          </div>
          <div className="flex-1 space-y-1">
            <Label className="text-xs">名称</Label>
            <Input
              placeholder="分类名称"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button type="button" size="icon" onClick={handleAdd}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-1 rounded-full border bg-background px-3 py-1 text-sm"
            >
              <span>{c.emoji}</span>
              <span>{c.name}</span>
              {!c.isDefault && (
                <button
                  type="button"
                  onClick={() => deleteCategory(c.id)}
                  className="ml-1 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
