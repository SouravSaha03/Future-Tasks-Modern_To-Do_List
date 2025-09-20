"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Edit, Trash2, Calendar, Clock } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
}

interface TaskCardProps {
  task: Task
  onToggleComplete: (id: number) => void
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
}

export function TaskCard({ task, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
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
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return (
    <Card
      className={`glass p-6 hover:animate-scale-in cursor-pointer group transition-all duration-300 ${
        task.completed ? "opacity-75" : ""
      } ${isAnimating ? "animate-pulse" : ""}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleComplete}
            className={`h-5 w-5 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
              task.completed ? "bg-accent border-accent animate-glow" : "border-muted-foreground hover:border-accent"
            }`}
          >
            {task.completed && (
              <div className="flex items-center justify-center h-full">
                <div className="h-2 w-2 bg-accent-foreground rounded-full" />
              </div>
            )}
          </button>
          <Badge className={getPriorityColor(task.priority)} variant="outline">
            {task.priority}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {task.category}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass border-0">
              <DropdownMenuItem onClick={() => onEdit(task)} className="hover:bg-accent/20">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(task.id)} className="hover:bg-destructive/20 text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <h3
        className={`font-semibold mb-2 group-hover:text-accent transition-colors ${
          task.completed ? "line-through text-muted-foreground" : ""
        }`}
      >
        {task.title}
      </h3>

      {task.description && (
        <p className={`text-sm mb-4 ${task.completed ? "text-muted-foreground" : "text-muted-foreground"}`}>
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          {task.dueDate && (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Today</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className={`h-2 w-2 rounded-full ${task.completed ? "bg-accent" : "bg-orange-500 animate-pulse"}`} />
          <span>{task.completed ? "Complete" : "Active"}</span>
        </div>
      </div>
    </Card>
  )
}
