"use client"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  Calendar,
  Clock,
  Target,
  CheckCircle,
  AlertCircle,
  BarChart3,
  PieChartIcon,
  Activity,
} from "lucide-react"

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
}

interface ProgressDashboardProps {
  tasks: Task[]
}

export function ProgressDashboard({ tasks }: ProgressDashboardProps) {
  const analytics = useMemo(() => {
    const now = new Date()
    const completedTasks = tasks.filter((t) => t.completed)
    const pendingTasks = tasks.filter((t) => !t.completed)

    // Category breakdown
    const categoryStats = tasks.reduce(
      (acc, task) => {
        if (!acc[task.category]) {
          acc[task.category] = { total: 0, completed: 0, pending: 0 }
        }
        acc[task.category].total++
        if (task.completed) {
          acc[task.category].completed++
        } else {
          acc[task.category].pending++
        }
        return acc
      },
      {} as Record<string, { total: number; completed: number; pending: number }>,
    )

    // Priority breakdown
    const priorityStats = tasks.reduce(
      (acc, task) => {
        if (!acc[task.priority]) {
          acc[task.priority] = { total: 0, completed: 0, pending: 0 }
        }
        acc[task.priority].total++
        if (task.completed) {
          acc[task.priority].completed++
        } else {
          acc[task.priority].pending++
        }
        return acc
      },
      {} as Record<string, { total: number; completed: number; pending: number }>,
    )

    // Due date analysis
    const overdueTasks = pendingTasks.filter((task) => {
      if (!task.dueDate) return false
      return new Date(task.dueDate) < now
    })

    const dueSoonTasks = pendingTasks.filter((task) => {
      if (!task.dueDate) return false
      const dueDate = new Date(task.dueDate)
      const diffTime = dueDate.getTime() - now.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays >= 0 && diffDays <= 3
    })

    // Weekly progress (mock data for demo)
    const weeklyProgress = [
      { day: "Mon", completed: 3, created: 2 },
      { day: "Tue", completed: 5, created: 4 },
      { day: "Wed", completed: 2, created: 3 },
      { day: "Thu", completed: 4, created: 1 },
      { day: "Fri", completed: 6, created: 5 },
      { day: "Sat", completed: 1, created: 2 },
      { day: "Sun", completed: 2, created: 1 },
    ]

    // Completion rate trend (mock data)
    const completionTrend = [
      { week: "Week 1", rate: 65 },
      { week: "Week 2", rate: 72 },
      { week: "Week 3", rate: 68 },
      { week: "Week 4", rate: 85 },
    ]

    const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0
    const avgTasksPerDay = 2.3 // Mock data
    const productivityScore = Math.min(100, completionRate + avgTasksPerDay * 10)

    return {
      categoryStats,
      priorityStats,
      overdueTasks,
      dueSoonTasks,
      weeklyProgress,
      completionTrend,
      completionRate,
      avgTasksPerDay,
      productivityScore,
      totalTasks: tasks.length,
      completedTasks: completedTasks.length,
      pendingTasks: pendingTasks.length,
    }
  }, [tasks])

  const categoryChartData = Object.entries(analytics.categoryStats).map(([category, stats]) => ({
    category,
    completed: stats.completed,
    pending: stats.pending,
    total: stats.total,
    completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
  }))

  const priorityChartData = Object.entries(analytics.priorityStats).map(([priority, stats]) => ({
    priority: priority.charAt(0).toUpperCase() + priority.slice(1),
    completed: stats.completed,
    pending: stats.pending,
    total: stats.total,
  }))

  const pieChartData = [
    { name: "Completed", value: analytics.completedTasks, color: "#10b981" },
    { name: "Pending", value: analytics.pendingTasks, color: "#f59e0b" },
    { name: "Overdue", value: analytics.overdueTasks.length, color: "#ef4444" },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "#ef4444"
      case "medium":
        return "#f59e0b"
      case "low":
        return "#10b981"
      default:
        return "#6b7280"
    }
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
              <p className="text-2xl font-bold">{Math.round(analytics.completionRate)}%</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-500">+12% this week</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <Progress value={analytics.completionRate} className="mt-3 h-2" />
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Productivity Score</p>
              <p className="text-2xl font-bold">{Math.round(analytics.productivityScore)}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-500">Excellent</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full gradient-secondary flex items-center justify-center">
              <Activity className="h-6 w-6 text-secondary-foreground" />
            </div>
          </div>
          <Progress value={analytics.productivityScore} className="mt-3 h-2" />
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overdue Tasks</p>
              <p className="text-2xl font-bold text-red-400">{analytics.overdueTasks.length}</p>
              <div className="flex items-center gap-1 mt-1">
                <AlertCircle className="h-3 w-3 text-red-400" />
                <span className="text-xs text-red-400">Needs attention</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full bg-red-500/20 flex items-center justify-center">
              <Clock className="h-6 w-6 text-red-400" />
            </div>
          </div>
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Due Soon</p>
              <p className="text-2xl font-bold text-yellow-400">{analytics.dueSoonTasks.length}</p>
              <div className="flex items-center gap-1 mt-1">
                <Calendar className="h-3 w-3 text-yellow-400" />
                <span className="text-xs text-yellow-400">Next 3 days</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <Target className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance */}
        <Card className="glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold">Category Performance</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="completed" fill="hsl(var(--chart-1))" name="Completed" />
              <Bar dataKey="pending" fill="hsl(var(--chart-2))" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Task Distribution */}
        <Card className="glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChartIcon className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold">Task Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4">
            {pieChartData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-sm text-muted-foreground">{entry.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Weekly Activity & Completion Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analytics.weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="completed" fill="hsl(var(--chart-1))" name="Completed" />
              <Bar dataKey="created" fill="hsl(var(--chart-3))" name="Created" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Completion Trend */}
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold mb-4">Completion Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={analytics.completionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Priority Breakdown & Category Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Breakdown */}
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold mb-4">Priority Breakdown</h3>
          <div className="space-y-4">
            {priorityChartData.map((item) => (
              <div key={item.priority} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getPriorityColor(item.priority) }}
                    />
                    <span className="font-medium">{item.priority}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {item.completed}/{item.total}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {item.total > 0 ? Math.round((item.completed / item.total) * 100) : 0}%
                    </Badge>
                  </div>
                </div>
                <Progress value={item.total > 0 ? (item.completed / item.total) * 100 : 0} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* Category Details */}
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold mb-4">Category Details</h3>
          <div className="space-y-4">
            {categoryChartData.map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {item.completed}/{item.total}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        item.completionRate >= 80
                          ? "text-green-400 border-green-400"
                          : item.completionRate >= 50
                            ? "text-yellow-400 border-yellow-400"
                            : "text-red-400 border-red-400"
                      }`}
                    >
                      {Math.round(item.completionRate)}%
                    </Badge>
                  </div>
                </div>
                <Progress value={item.completionRate} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Insights */}
      <Card className="glass p-6">
        <h3 className="text-lg font-semibold mb-4">Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <span className="font-medium text-green-400">Great Progress!</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your completion rate has improved by 12% this week. Keep up the excellent work!
            </p>
          </div>

          {analytics.overdueTasks.length > 0 && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="h-4 w-4 text-red-400" />
                <span className="font-medium text-red-400">Attention Needed</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You have {analytics.overdueTasks.length} overdue task{analytics.overdueTasks.length > 1 ? "s" : ""}.
                Consider prioritizing them.
              </p>
            </div>
          )}

          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-blue-400" />
              <span className="font-medium text-blue-400">Productivity Tip</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Focus on high-priority tasks in the morning when your energy is highest.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
