"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Calendar, Clock, Plus } from "lucide-react"

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
  order?: number
}

interface CalendarViewProps {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onAddTask: (date?: string) => void
}

export function CalendarView({ tasks, onTaskClick, onAddTask }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const formatDateKey = (date: Date) => {
    return date.toISOString().split("T")[0]
  }

  const tasksByDate = useMemo(() => {
    const grouped: Record<string, Task[]> = {}
    tasks.forEach((task) => {
      if (task.dueDate) {
        const dateKey = task.dueDate
        if (!grouped[dateKey]) {
          grouped[dateKey] = []
        }
        grouped[dateKey].push(task)
      }
    })
    return grouped
  }, [tasks])

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth()
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const days = []

    // Previous month's trailing days
    const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 0)
    const prevMonthDays = prevMonth.getDate()

    for (let i = firstDay - 1; i >= 0; i--) {
      const day = prevMonthDays - i
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, day)
      const dateKey = formatDateKey(date)
      const dayTasks = tasksByDate[dateKey] || []

      days.push(
        <div key={`prev-${day}`} className="min-h-[120px] p-2 border border-border/30 bg-muted/20 opacity-50">
          <div className="text-sm text-muted-foreground mb-2">{day}</div>
          <div className="space-y-1">
            {dayTasks.slice(0, 2).map((task) => (
              <div
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="text-xs p-1 rounded glass cursor-pointer hover:bg-accent/20 truncate"
              >
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} inline-block mr-1`} />
                {task.title}
              </div>
            ))}
            {dayTasks.length > 2 && <div className="text-xs text-muted-foreground">+{dayTasks.length - 2} more</div>}
          </div>
        </div>,
      )
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const dateKey = formatDateKey(date)
      const dayTasks = tasksByDate[dateKey] || []
      const isCurrentDay = isToday(date)

      days.push(
        <div
          key={day}
          className={`min-h-[120px] p-2 border border-border/30 hover:bg-accent/5 cursor-pointer group ${
            isCurrentDay ? "bg-accent/10 border-accent/50" : "bg-card"
          }`}
          onClick={() => onAddTask(dateKey)}
        >
          <div
            className={`text-sm mb-2 flex items-center justify-between ${
              isCurrentDay ? "text-accent font-semibold" : ""
            }`}
          >
            <span>{day}</span>
            {isCurrentDay && <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />}
          </div>

          <div className="space-y-1">
            {dayTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                onClick={(e) => {
                  e.stopPropagation()
                  onTaskClick(task)
                }}
                className={`text-xs p-1 rounded glass cursor-pointer hover:bg-accent/20 truncate transition-all ${
                  task.completed ? "opacity-60 line-through" : ""
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} inline-block mr-1`} />
                {task.title}
              </div>
            ))}
            {dayTasks.length > 3 && <div className="text-xs text-muted-foreground">+{dayTasks.length - 3} more</div>}
            {dayTasks.length === 0 && (
              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-muted-foreground flex items-center">
                <Plus className="w-3 h-3 mr-1" />
                Add task
              </div>
            )}
          </div>
        </div>,
      )
    }

    // Next month's leading days
    const remainingDays = 42 - days.length // 6 rows × 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, day)
      const dateKey = formatDateKey(date)
      const dayTasks = tasksByDate[dateKey] || []

      days.push(
        <div key={`next-${day}`} className="min-h-[120px] p-2 border border-border/30 bg-muted/20 opacity-50">
          <div className="text-sm text-muted-foreground mb-2">{day}</div>
          <div className="space-y-1">
            {dayTasks.slice(0, 2).map((task) => (
              <div
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="text-xs p-1 rounded glass cursor-pointer hover:bg-accent/20 truncate"
              >
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} inline-block mr-1`} />
                {task.title}
              </div>
            ))}
            {dayTasks.length > 2 && <div className="text-xs text-muted-foreground">+{dayTasks.length - 2} more</div>}
          </div>
        </div>,
      )
    }

    return days
  }

  const upcomingTasks = useMemo(() => {
    const today = new Date()
    const upcoming = tasks
      .filter((task) => {
        if (!task.dueDate || task.completed) return false
        const dueDate = new Date(task.dueDate)
        const diffTime = dueDate.getTime() - today.getTime()
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return diffDays >= 0 && diffDays <= 7
      })
      .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())

    return upcoming
  }, [tasks])

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <Card className="glass p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <p className="text-muted-foreground">
              {tasks.filter((t) => t.dueDate && !t.completed).length} upcoming tasks
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={goToToday} className="glass bg-transparent">
              Today
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateMonth("prev")}
              className="glass bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateMonth("next")}
              className="glass bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-0 mb-2">
          {dayNames.map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-0 border border-border/30 rounded-lg overflow-hidden">
          {renderCalendarDays()}
        </div>
      </Card>

      {/* Upcoming Tasks Sidebar */}
      <Card className="glass p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-semibold">Upcoming This Week</h3>
        </div>

        <div className="space-y-3">
          {upcomingTasks.length === 0 ? (
            <p className="text-muted-foreground text-sm">No upcoming tasks this week</p>
          ) : (
            upcomingTasks.map((task) => {
              const dueDate = new Date(task.dueDate!)
              const today = new Date()
              const diffTime = dueDate.getTime() - today.getTime()
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

              let dueDateText = ""
              if (diffDays === 0) dueDateText = "Today"
              else if (diffDays === 1) dueDateText = "Tomorrow"
              else dueDateText = `${diffDays} days`

              return (
                <div
                  key={task.id}
                  onClick={() => onTaskClick(task)}
                  className="flex items-center gap-3 p-3 rounded-lg glass hover:bg-accent/10 cursor-pointer group"
                >
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate group-hover:text-accent transition-colors">{task.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="outline" className="text-xs">
                        {task.category}
                      </Badge>
                      <span>•</span>
                      <span className={diffDays <= 1 ? "text-red-400" : ""}>{dueDateText}</span>
                    </div>
                  </div>
                  <Calendar className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              )
            })
          )}
        </div>
      </Card>
    </div>
  )
}
