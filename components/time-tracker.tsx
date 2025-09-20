"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Play, Pause, Clock, Target } from "lucide-react"

interface Task {
  id: number
  title: string
  timeSpent?: number
  estimatedTime?: number
  category: string
  priority: "low" | "medium" | "high"
}

interface TimeTrackerProps {
  tasks: Task[]
  activeTaskId: number | null
  onStartTimer: (taskId: number) => void
  onStopTimer: (taskId: number) => void
  onClose: () => void
}

export function TimeTracker({ tasks, activeTaskId, onStartTimer, onStopTimer, onClose }: TimeTrackerProps) {
  const [currentTime, setCurrentTime] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (activeTaskId) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [activeTaskId])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60

    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  const incompleteTasks = tasks.filter((task) => !task.completed)
  const activeTask = tasks.find((task) => task.id === activeTaskId)

  return (
    <Card className="glass p-6 animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Time Tracker</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-destructive/20">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {activeTask && (
        <Card className="glass p-4 mb-6 border-accent/50">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Currently tracking</span>
            </div>
            <h4 className="font-semibold mb-2">{activeTask.title}</h4>
            <div className="text-3xl font-mono font-bold text-accent mb-4">{formatTime(currentTime)}</div>
            <Button
              onClick={() => onStopTimer(activeTaskId)}
              variant="outline"
              className="bg-red-500/20 text-red-400 border-red-500/30"
            >
              <Pause className="h-4 w-4 mr-2" />
              Stop Timer
            </Button>
          </div>
        </Card>
      )}

      <div className="space-y-3 max-h-96 overflow-y-auto">
        <h4 className="font-medium text-muted-foreground">Available Tasks</h4>
        {incompleteTasks.map((task) => (
          <Card
            key={task.id}
            className={`glass p-4 transition-all duration-200 ${
              task.id === activeTaskId ? "border-accent/50 bg-accent/5" : "hover:bg-accent/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h5 className="font-medium truncate">{task.title}</h5>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {task.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      task.priority === "high"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : task.priority === "medium"
                          ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                          : "bg-green-500/20 text-green-400 border-green-500/30"
                    }`}
                  >
                    {task.priority}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  {task.timeSpent && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{formatMinutes(task.timeSpent)}</span>
                    </div>
                  )}
                  {task.estimatedTime && (
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>{formatMinutes(task.estimatedTime)} est.</span>
                    </div>
                  )}
                </div>
              </div>
              <Button
                onClick={() => (task.id === activeTaskId ? onStopTimer(task.id) : onStartTimer(task.id))}
                variant={task.id === activeTaskId ? "outline" : "default"}
                size="sm"
                className={
                  task.id === activeTaskId
                    ? "bg-red-500/20 text-red-400 border-red-500/30"
                    : "gradient-primary text-primary-foreground"
                }
              >
                {task.id === activeTaskId ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {incompleteTasks.length === 0 && (
        <div className="text-center py-8">
          <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground">No tasks available for tracking</p>
        </div>
      )}
    </Card>
  )
}
