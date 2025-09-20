"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Edit, Trash2, Calendar, Clock, GripVertical, Pause, Play, Timer, Target } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
  order?: number
  timeSpent?: number
  estimatedTime?: number
  subtasks?: { id: number; title: string; completed: boolean }[]
  tags?: string[]
}

interface DraggableTaskCardProps {
  task: Task
  onToggleComplete: (id: number) => void
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
  isDragging?: boolean
  dragHandleProps?: any
  activeTaskId?: number | null
  onStartTimer?: (taskId: number) => void
  onStopTimer?: (taskId: number) => void
  isMobile?: boolean
}

export function DraggableTaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  isDragging = false,
  dragHandleProps,
  activeTaskId,
  onStartTimer,
  onStopTimer,
  isMobile = false,
}: DraggableTaskCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggleComplete = () => {
    setIsAnimating(true)
    setTimeout(() => {
      onToggleComplete(task.id)
      setIsAnimating(false)
    }, 200)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/30 text-red-600 dark:text-red-400 border-red-500/50 dark:border-red-500/30"
      case "medium":
        return "bg-yellow-500/30 text-yellow-600 dark:text-yellow-400 border-yellow-500/50 dark:border-yellow-500/30"
      case "low":
        return "bg-green-500/30 text-green-600 dark:text-green-400 border-green-500/50 dark:border-green-500/30"
      default:
        return "bg-gray-500/30 text-gray-600 dark:text-gray-400 border-gray-500/50 dark:border-gray-500/30"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return (
    <Card
      className={`glass p-4 sm:p-6 md:p-6 cursor-pointer group transition-all duration-300 touch-manipulation ${
        task.completed ? "opacity-75" : ""
      } ${isAnimating ? "animate-pulse" : ""} ${
        isDragging ? "rotate-3 scale-105 shadow-2xl animate-glow z-50" : "hover:animate-scale-in"
      } ${isMobile ? "active:scale-95" : ""}`}
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4 md:mb-4">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Drag Handle */}
          {!isMobile && (
            <div
              {...dragHandleProps}
              className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-1 hover:bg-accent/20 rounded touch-manipulation"
            >
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </div>
          )}

          <button
            onClick={handleToggleComplete}
            className={`h-4 w-4 sm:h-5 sm:w-5 rounded-full border-2 transition-all duration-300 hover:scale-110 touch-manipulation ${
              task.completed
                ? "bg-accent border-accent animate-glow"
                : "border-muted-foreground hover:border-accent focus:border-accent focus:ring-2 focus:ring-accent/20"
            }`}
          >
            {task.completed && (
              <div className="flex items-center justify-center h-full">
                <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-accent-foreground rounded-full" />
              </div>
            )}
          </button>
          <Badge className={`${getPriorityColor(task.priority)} text-xs font-medium`} variant="outline">
            {task.priority}
          </Badge>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Badge variant="outline" className="text-xs bg-card/50 border-border/50 text-card-foreground font-medium">
            {task.category}
          </Badge>

          {/* Time tracking button */}
          {onStartTimer && onStopTimer && !task.completed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation()
                if (activeTaskId === task.id) {
                  onStopTimer(task.id)
                } else {
                  onStartTimer(task.id)
                }
              }}
              className={`h-6 w-6 sm:h-8 sm:w-8 transition-all touch-manipulation ${
                isMobile ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              } ${
                activeTaskId === task.id
                  ? "bg-red-500/20 text-red-500 dark:text-red-400 hover:bg-red-500/30"
                  : "hover:bg-accent/20 text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeTaskId === task.id ? (
                <Pause className="h-3 w-3 sm:h-4 sm:w-4" />
              ) : (
                <Play className="h-3 w-3 sm:h-4 sm:w-4" />
              )}
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`h-7 w-7 sm:h-8 sm:w-8 transition-all touch-manipulation ${
                  isMobile ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                } hover:bg-accent/20 text-muted-foreground hover:text-foreground`}
              >
                <MoreHorizontal className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass border-border/50 bg-popover/95 backdrop-blur-xl">
              <DropdownMenuItem
                onClick={() => onEdit(task)}
                className="hover:bg-accent/20 text-popover-foreground focus:bg-accent/20 focus:text-accent-foreground"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(task.id)}
                className="hover:bg-destructive/20 text-destructive focus:bg-destructive/20 focus:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <h3
        className={`font-semibold mb-2 text-sm sm:text-base md:text-lg group-hover:text-accent transition-colors leading-tight ${
          task.completed ? "line-through text-muted-foreground" : "text-card-foreground"
        }`}
      >
        {task.title}
      </h3>

      {task.description && (
        <p
          className={`text-xs sm:text-sm mb-3 sm:mb-4 md:mb-4 leading-relaxed ${
            task.completed ? "text-muted-foreground" : "text-muted-foreground"
          }`}
        >
          {task.description}
        </p>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
          <div className="flex items-center gap-2 sm:gap-4">
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{formatDate(task.dueDate)}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 flex-shrink-0" />
              <span>Today</span>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <div
              className={`h-2 w-2 rounded-full ${
                task.completed
                  ? "bg-accent"
                  : activeTaskId === task.id
                    ? "bg-green-500 animate-pulse"
                    : "bg-orange-500 animate-pulse"
              }`}
            />
            <span className="text-xs whitespace-nowrap">
              {task.completed ? "Complete" : activeTaskId === task.id ? "Tracking" : "Active"}
            </span>
          </div>
        </div>

        {(task.timeSpent || task.estimatedTime) && (
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/30">
            {task.timeSpent && (
              <div className="flex items-center gap-1">
                <Timer className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">
                  {Math.floor(task.timeSpent / 60)}h {task.timeSpent % 60}m spent
                </span>
              </div>
            )}
            {task.estimatedTime && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <Target className="h-3 w-3" />
                <span className="whitespace-nowrap">
                  {Math.floor(task.estimatedTime / 60)}h {task.estimatedTime % 60}m est.
                </span>
              </div>
            )}
          </div>
        )}

        {task.subtasks && task.subtasks.length > 0 && (
          <div className="pt-2 border-t border-border/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>Subtasks</span>
              <span className="font-medium">
                {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
              </span>
            </div>
            <div className="w-full bg-muted/30 rounded-full h-1.5">
              <div
                className="bg-accent h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: `${(task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100}%`,
                }}
              />
            </div>
          </div>
        )}

        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-2">
            {task.tags.slice(0, isMobile ? 2 : 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full font-medium border border-accent/30"
              >
                #{tag}
              </span>
            ))}
            {task.tags.length > (isMobile ? 2 : 3) && (
              <span className="text-xs text-muted-foreground font-medium">
                +{task.tags.length - (isMobile ? 2 : 3)} more
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
