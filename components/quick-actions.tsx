"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, BookTemplate as Template, Timer, Pause } from "lucide-react"

interface QuickActionsProps {
  onAddTask: () => void
  onOpenTemplates: () => void
  onOpenTimeTracker: () => void
  activeTaskId: number | null
  onStartTimer: (taskId: number) => void
  onStopTimer: (taskId: number) => void
}

export function QuickActions({
  onAddTask,
  onOpenTemplates,
  onOpenTimeTracker,
  activeTaskId,
  onStartTimer,
  onStopTimer,
}: QuickActionsProps) {
  return (
    <Card className="glass p-3 mb-4 sticky top-4 z-10">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1">
          <Button onClick={onAddTask} size="sm" className="gradient-primary text-primary-foreground flex-1">
            <Plus className="h-3 w-3 mr-1" />
            Add
          </Button>
          <Button onClick={onOpenTemplates} variant="outline" size="sm" className="glass bg-transparent">
            <Template className="h-3 w-3" />
          </Button>
          <Button onClick={onOpenTimeTracker} variant="outline" size="sm" className="glass bg-transparent">
            <Timer className="h-3 w-3" />
          </Button>
        </div>

        {activeTaskId && (
          <Button
            onClick={() => onStopTimer(activeTaskId)}
            variant="outline"
            size="sm"
            className="bg-red-500/20 text-red-400 border-red-500/30"
          >
            <Pause className="h-3 w-3 mr-1" />
            Stop
          </Button>
        )}
      </div>
    </Card>
  )
}
