"use client"

import type React from "react"
import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Plus,
  Calendar,
  Trophy,
  Moon,
  Sun,
  Target,
  LayoutGrid,
  List,
  CalendarDays,
  Award,
  BarChart3,
  Search,
  Menu,
} from "lucide-react"
import { useTheme } from "next-themes"
import { TaskForm } from "@/components/task-form"
import { DraggableTaskCard } from "@/components/draggable-task-card"
import { DroppableZone } from "@/components/droppable-zone"
import { FilterBar } from "@/components/filter-bar"
import { CalendarView } from "@/components/calendar-view"
import { GamificationStats } from "@/components/gamification-stats"
import { ProgressDashboard } from "@/components/progress-dashboard"
import { AchievementNotification } from "@/components/achievement-notification"
import { TaskTemplates } from "@/components/task-templates"
import { TimeTracker } from "@/components/time-tracker"
import { NotificationCenter } from "@/components/notification-center"
import { MobileMenu } from "@/components/mobile-menu"
import { QuickActions } from "@/components/quick-actions"
import { useDragAndDrop } from "@/hooks/use-drag-and-drop"
import { useNotifications } from "@/hooks/use-notifications"
import { useTimeTracking } from "@/hooks/use-time-tracking"
import { useMobile } from "@/hooks/use-mobile"
import type { Achievement } from "@/types/achievement" // Import Achievement type

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
  order?: number
  completedAt?: string
  subtasks?: Subtask[]
  timeSpent?: number
  estimatedTime?: number
  tags?: string[]
  reminder?: string
  recurring?: "none" | "daily" | "weekly" | "monthly"
  attachments?: string[]
}

interface Subtask {
  id: number
  title: string
  completed: boolean
}

export default function HomePage() {
  const { theme, setTheme } = useTheme()
  const isMobile = useMobile()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [quickSearchOpen, setQuickSearchOpen] = useState(false)
  const [templatesOpen, setTemplatesOpen] = useState(false)
  const [timeTrackerOpen, setTimeTrackerOpen] = useState(false)
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null)

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Design futuristic UI components",
      description: "Create glassmorphism cards with smooth animations",
      completed: false,
      priority: "high",
      category: "Design",
      dueDate: "2024-01-15",
      order: 0,
      estimatedTime: 240, // minutes
      tags: ["ui", "design", "glassmorphism"],
      subtasks: [
        { id: 1, title: "Research glassmorphism trends", completed: true },
        { id: 2, title: "Create component mockups", completed: false },
        { id: 3, title: "Implement animations", completed: false },
      ],
    },
    {
      id: 2,
      title: "Implement glassmorphism effects",
      description: "Add backdrop blur and transparency effects",
      completed: true,
      priority: "medium",
      category: "Development",
      dueDate: "2024-01-12",
      order: 1,
      completedAt: "2024-01-12T10:00:00Z",
      timeSpent: 180,
      estimatedTime: 120,
      tags: ["css", "effects"],
    },
    {
      id: 3,
      title: "Add drag and drop functionality",
      completed: false,
      priority: "high",
      category: "Development",
      dueDate: "2024-01-20",
      order: 2,
    },
    {
      id: 4,
      title: "Create user onboarding flow",
      description: "Design welcome screens and tutorials",
      completed: false,
      priority: "medium",
      category: "Design",
      dueDate: "2024-01-18",
      order: 3,
    },
    {
      id: 5,
      title: "Set up CI/CD pipeline",
      completed: true,
      priority: "low",
      category: "DevOps",
      dueDate: "2024-01-10",
      order: 4,
      completedAt: "2024-01-10T14:30:00Z",
    },
    {
      id: 6,
      title: "Write unit tests",
      description: "Add comprehensive test coverage",
      completed: false,
      priority: "medium",
      category: "Development",
      dueDate: "2024-01-25",
      order: 5,
    },
    {
      id: 7,
      title: "Review design system",
      completed: false,
      priority: "low",
      category: "Design",
      dueDate: "2024-01-16",
      order: 6,
    },
    {
      id: 8,
      title: "Client presentation prep",
      description: "Prepare slides and demo",
      completed: false,
      priority: "high",
      category: "Work",
      dueDate: "2024-01-14",
      order: 7,
    },
  ])

  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list" | "calendar" | "gamification" | "dashboard">("grid")
  const [selectedDateForNewTask, setSelectedDateForNewTask] = useState<string | undefined>()
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null)

  // Filter states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPriority, setSelectedPriority] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [sortBy, setSortBy] = useState("order")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  // Drag and drop
  const { draggedTask, dragOverIndex, handleDragStart, handleDragEnd, handleDragOver, handleDrop } = useDragAndDrop(
    tasks,
    setTasks,
  )

  const { notifications, addNotification, removeNotification } = useNotifications()
  const { startTimer, stopTimer, getTimeSpent } = useTimeTracking()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey) {
        switch (e.key) {
          case "k":
            e.preventDefault()
            setQuickSearchOpen(true)
            break
          case "n":
            e.preventDefault()
            setShowTaskForm(true)
            break
          case "t":
            e.preventDefault()
            setTemplatesOpen(true)
            break
        }
      }
      if (e.key === "Escape") {
        setQuickSearchOpen(false)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const checkForNewAchievements = (updatedTasks: Task[]) => {
    const completedTasks = updatedTasks.filter((t) => t.completed)
    const highPriorityCompleted = completedTasks.filter((t) => t.priority === "high").length

    // Check for first task achievement
    if (completedTasks.length === 1 && tasks.filter((t) => t.completed).length === 0) {
      setNewAchievement({
        id: "first-task",
        title: "Getting Started",
        description: "Complete your first task",
        icon: <Target className="h-4 w-4" />,
        unlocked: true,
        rarity: "common",
      })
    }

    // Check for task master achievement
    if (completedTasks.length === 10 && tasks.filter((t) => t.completed).length < 10) {
      setNewAchievement({
        id: "task-master",
        title: "Task Master",
        description: "Complete 10 tasks",
        icon: <Trophy className="h-4 w-4" />,
        unlocked: true,
        rarity: "rare",
      })
    }

    // Check for priority hunter achievement
    if (highPriorityCompleted === 5 && tasks.filter((t) => t.completed && t.priority === "high").length < 5) {
      setNewAchievement({
        id: "priority-hunter",
        title: "Priority Hunter",
        description: "Complete 5 high-priority tasks",
        icon: <Target className="h-4 w-4" />,
        unlocked: true,
        rarity: "rare",
      })
    }
  }

  const handleAddTaskFromTemplate = (template: any) => {
    const newTask: Task = {
      ...template,
      id: Math.max(...tasks.map((t) => t.id), 0) + 1,
      order: tasks.length,
      completed: false,
    }
    setTasks([...tasks, newTask])
    setTemplatesOpen(false)
    addNotification({
      id: Date.now().toString(),
      title: "Task created from template",
      message: `"${newTask.title}" has been added to your tasks`,
      type: "success",
    })
  }

  const handleToggleComplete = (id: number) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return

    if (!task.completed && activeTaskId === id) {
      stopTimer(id)
      setActiveTaskId(null)
    }

    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            completed: !task.completed,
            completedAt: !task.completed ? new Date().toISOString() : undefined,
            timeSpent: !task.completed ? (task.timeSpent || 0) + getTimeSpent(id) : task.timeSpent,
          }
        : task,
    )
    setTasks(updatedTasks)
    checkForNewAchievements(updatedTasks)

    if (!task.completed) {
      addNotification({
        id: Date.now().toString(),
        title: "Task completed! 🎉",
        message: `"${task.title}" has been marked as complete`,
        type: "success",
      })
    }
  }

  const handleStartTimer = (taskId: number) => {
    if (activeTaskId && activeTaskId !== taskId) {
      stopTimer(activeTaskId)
    }
    startTimer(taskId)
    setActiveTaskId(taskId)

    const task = tasks.find((t) => t.id === taskId)
    if (task) {
      addNotification({
        id: Date.now().toString(),
        title: "Timer started",
        message: `Working on "${task.title}"`,
        type: "info",
      })
    }
  }

  const handleStopTimer = (taskId: number) => {
    const timeSpent = getTimeSpent(taskId)
    stopTimer(taskId)
    setActiveTaskId(null)

    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, timeSpent: (task.timeSpent || 0) + timeSpent } : task)),
    )
  }

  const handleAddTask = (taskData: Omit<Task, "id">) => {
    const newTask: Task = {
      ...taskData,
      id: Math.max(...tasks.map((t) => t.id), 0) + 1,
      order: tasks.length,
      dueDate: selectedDateForNewTask || taskData.dueDate,
    }
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    setShowTaskForm(false)
    setSelectedDateForNewTask(undefined)
  }

  const handleEditTask = (updatedTask: Task) => {
    const updatedTasks = tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    setTasks(updatedTasks)
    setEditingTask(null)
  }

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const handleCalendarTaskClick = (task: Task) => {
    setEditingTask(task)
  }

  const handleCalendarAddTask = (date?: string) => {
    setSelectedDateForNewTask(date)
    setShowTaskForm(true)
  }

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch =
        !searchQuery ||
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.category.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === "all" || task.category === selectedCategory

      const matchesPriority = selectedPriority === "all" || task.priority === selectedPriority

      const matchesStatus =
        selectedStatus === "all" ||
        (selectedStatus === "completed" && task.completed) ||
        (selectedStatus === "pending" && !task.completed)

      return matchesSearch && matchesCategory && matchesPriority && matchesStatus
    })

    filtered.sort((a, b) => {
      let aValue: string | number = ""
      let bValue: string | number = ""

      switch (sortBy) {
        case "title":
          aValue = a.title.toLowerCase()
          bValue = b.title.toLowerCase()
          break
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          aValue = priorityOrder[a.priority]
          bValue = priorityOrder[b.priority]
          break
        case "dueDate":
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : 0
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : 0
          break
        case "category":
          aValue = a.category.toLowerCase()
          bValue = b.category.toLowerCase()
          break
        case "order":
          aValue = a.order || 0
          bValue = b.order || 0
          break
        default:
          return 0
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [tasks, searchQuery, selectedCategory, selectedPriority, selectedStatus, sortBy, sortOrder])

  const completedTasks = tasks.filter((t) => t.completed).length
  const inProgressTasks = tasks.filter((t) => !t.completed).length
  const highPriorityTasks = tasks.filter((t) => t.priority === "high" && !t.completed).length

  const handleNativeDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData("text/plain", task.id.toString())
    handleDragStart(task)
  }

  const handleNativeDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    handleDragOver(index)
  }

  const handleNativeDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    handleDrop(index)
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <div className="min-h-screen p-2 sm:p-4 md:p-8">
      {/* Achievement Notification */}
      <AchievementNotification achievement={newAchievement} onClose={() => setNewAchievement(null)} />

      {/* Header */}
      <header className="flex items-center justify-between mb-4 sm:mb-8">
        <div className="flex items-center gap-2 sm:gap-4">
          {isMobile && (
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(true)} className="glass rounded-full">
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div>
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-[family-name:var(--font-playfair)]">
              FutureTasks
            </h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base hidden sm:block">
              Your futuristic productivity companion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {!isMobile && (
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "gradient-primary text-primary-foreground" : "glass bg-transparent"}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "gradient-primary text-primary-foreground" : "glass bg-transparent"}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "calendar" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("calendar")}
                className={
                  viewMode === "calendar" ? "gradient-primary text-primary-foreground" : "glass bg-transparent"
                }
              >
                <CalendarDays className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "gamification" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("gamification")}
                className={
                  viewMode === "gamification" ? "gradient-primary text-primary-foreground" : "glass bg-transparent"
                }
              >
                <Award className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "dashboard" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("dashboard")}
                className={
                  viewMode === "dashboard" ? "gradient-primary text-primary-foreground" : "glass bg-transparent"
                }
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuickSearchOpen(true)}
            className="glass rounded-full hover:animate-glow"
          >
            <Search className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>

          <NotificationCenter notifications={notifications} onRemoveNotification={removeNotification} />

          <Button variant="ghost" size="icon" onClick={toggleTheme} className="glass rounded-full hover:animate-glow">
            {theme === "dark" ? <Sun className="h-4 w-4 sm:h-5 sm:w-5" /> : <Moon className="h-4 w-4 sm:h-5 sm:w-5" />}
          </Button>

          <Button
            onClick={() => setShowTaskForm(true)}
            className="gradient-primary text-primary-foreground hover:animate-glow"
            size={isMobile ? "sm" : "default"}
          >
            <Plus className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Add Task</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-8">
        <Card className="glass p-3 sm:p-6 hover:animate-float">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground">Total Tasks</p>
              <p className="text-lg sm:text-2xl font-bold">{tasks.length}</p>
            </div>
            <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-full gradient-primary flex items-center justify-center">
              <Calendar className="h-3 w-3 sm:h-6 sm:w-6 text-primary-foreground" />
            </div>
          </div>
        </Card>

        <Card className="glass p-3 sm:p-6 hover:animate-float">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground">Completed</p>
              <p className="text-lg sm:text-2xl font-bold">{completedTasks}</p>
            </div>
            <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-full gradient-secondary flex items-center justify-center">
              <Trophy className="h-3 w-3 sm:h-6 sm:w-6 text-secondary-foreground" />
            </div>
          </div>
        </Card>

        <Card className="glass p-3 sm:p-6 hover:animate-float">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground">In Progress</p>
              <p className="text-lg sm:text-2xl font-bold">{inProgressTasks}</p>
            </div>
            <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-accent/20 flex items-center justify-center">
              <div className="h-3 w-3 sm:h-6 sm:w-6 rounded-full bg-accent animate-pulse" />
            </div>
          </div>
        </Card>

        <Card className="glass p-3 sm:p-6 hover:animate-float">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground">High Priority</p>
              <p className="text-lg sm:text-2xl font-bold">{highPriorityTasks}</p>
            </div>
            <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-red-500/20 flex items-center justify-center">
              <Target className="h-3 w-3 sm:h-6 sm:w-6 text-red-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions Bar for Mobile */}
      {isMobile && (
        <QuickActions
          onAddTask={() => setShowTaskForm(true)}
          onOpenTemplates={() => setTemplatesOpen(true)}
          onOpenTimeTracker={() => setTimeTrackerOpen(true)}
          activeTaskId={activeTaskId}
          onStartTimer={handleStartTimer}
          onStopTimer={handleStopTimer}
        />
      )}

      {/* View Content */}
      {viewMode === "calendar" ? (
        <CalendarView tasks={tasks} onTaskClick={handleCalendarTaskClick} onAddTask={handleCalendarAddTask} />
      ) : viewMode === "gamification" ? (
        <GamificationStats tasks={tasks} />
      ) : viewMode === "dashboard" ? (
        <ProgressDashboard tasks={tasks} />
      ) : (
        <>
          {/* Filter Bar */}
          <FilterBar
            tasks={tasks}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedPriority={selectedPriority}
            onPriorityChange={setSelectedPriority}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
          />

          {/* Tasks Grid/List */}
          <div
            className={`mt-4 sm:mt-8 ${
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4"
                : "flex flex-col gap-2 sm:gap-4 max-w-4xl mx-auto"
            }`}
          >
            {filteredAndSortedTasks.map((task, index) => (
              <div
                key={task.id}
                draggable={!isMobile}
                onDragStart={(e) => !isMobile && handleNativeDragStart(e, task)}
                onDragOver={(e) => !isMobile && handleNativeDragOver(e, index)}
                onDrop={(e) => !isMobile && handleNativeDrop(e, index)}
                onDragEnd={handleDragEnd}
                className={`${dragOverIndex === index ? "border-t-2 border-accent" : ""}`}
              >
                <DraggableTaskCard
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onEdit={setEditingTask}
                  onDelete={handleDeleteTask}
                  isDragging={draggedTask?.id === task.id}
                  dragHandleProps={{
                    onMouseDown: () => !isMobile && handleDragStart(task),
                  }}
                  activeTaskId={activeTaskId}
                  onStartTimer={handleStartTimer}
                  onStopTimer={handleStopTimer}
                  isMobile={isMobile}
                />
              </div>
            ))}

            <DroppableZone
              onAddTask={() => setShowTaskForm(true)}
              isOver={dragOverIndex === filteredAndSortedTasks.length}
              canDrop={!!draggedTask}
            />

            {filteredAndSortedTasks.length === 0 && (
              <div className="col-span-full text-center py-8 sm:py-12">
                <div className="glass p-6 sm:p-8 rounded-lg">
                  <Target className="h-8 w-8 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold mb-2">No tasks found</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4">
                    {searchQuery || selectedCategory !== "all" || selectedPriority !== "all" || selectedStatus !== "all"
                      ? "Try adjusting your filters or search query"
                      : "Create your first task to get started"}
                  </p>
                  <Button onClick={() => setShowTaskForm(true)} className="gradient-primary text-primary-foreground">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Task
                  </Button>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Task Form Modal */}
      {(showTaskForm || editingTask) && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <TaskForm
              task={editingTask || undefined}
              isEditing={!!editingTask}
              onSave={editingTask ? handleEditTask : handleAddTask}
              onCancel={() => {
                setShowTaskForm(false)
                setEditingTask(null)
                setSelectedDateForNewTask(undefined)
              }}
            />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddTask={() => {
          setShowTaskForm(true)
          setMobileMenuOpen(false)
        }}
        onOpenTemplates={() => {
          setTemplatesOpen(true)
          setMobileMenuOpen(false)
        }}
      />

      {/* Task Templates */}
      {templatesOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <TaskTemplates onSelectTemplate={handleAddTaskFromTemplate} onClose={() => setTemplatesOpen(false)} />
          </div>
        </div>
      )}

      {/* Time Tracker */}
      {timeTrackerOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <TimeTracker
              tasks={tasks}
              activeTaskId={activeTaskId}
              onStartTimer={handleStartTimer}
              onStopTimer={handleStopTimer}
              onClose={() => setTimeTrackerOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
