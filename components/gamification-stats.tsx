"use client"

import type React from "react"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Flame, Star, Zap, Target, Award } from "lucide-react"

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

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  progress?: number
  maxProgress?: number
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface GamificationStatsProps {
  tasks: Task[]
  onAchievementClick?: (achievement: Achievement) => void
}

export function GamificationStats({ tasks, onAchievementClick }: GamificationStatsProps) {
  const stats = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.completed)
    const totalTasks = tasks.length
    const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0

    // Calculate streak (simplified - in real app would use actual dates)
    const currentStreak = 7 // Mock streak
    const longestStreak = 12 // Mock longest streak

    // Calculate points
    const points = completedTasks.reduce((total, task) => {
      const priorityPoints = { high: 15, medium: 10, low: 5 }
      return total + priorityPoints[task.priority]
    }, 0)

    // Calculate level
    const level = Math.floor(points / 100) + 1
    const pointsToNextLevel = level * 100 - points
    const levelProgress = ((points % 100) / 100) * 100

    return {
      completedTasks: completedTasks.length,
      totalTasks,
      completionRate,
      currentStreak,
      longestStreak,
      points,
      level,
      pointsToNextLevel,
      levelProgress,
    }
  }, [tasks])

  const achievements = useMemo((): Achievement[] => {
    const completedTasks = tasks.filter((t) => t.completed)
    const highPriorityCompleted = completedTasks.filter((t) => t.priority === "high").length
    const categoriesUsed = new Set(tasks.map((t) => t.category)).size

    return [
      {
        id: "first-task",
        title: "Getting Started",
        description: "Complete your first task",
        icon: <Star className="h-4 w-4" />,
        unlocked: completedTasks.length >= 1,
        rarity: "common",
      },
      {
        id: "task-master",
        title: "Task Master",
        description: "Complete 10 tasks",
        icon: <Trophy className="h-4 w-4" />,
        unlocked: completedTasks.length >= 10,
        progress: Math.min(completedTasks.length, 10),
        maxProgress: 10,
        rarity: "rare",
      },
      {
        id: "streak-warrior",
        title: "Streak Warrior",
        description: "Maintain a 7-day streak",
        icon: <Flame className="h-4 w-4" />,
        unlocked: stats.currentStreak >= 7,
        progress: Math.min(stats.currentStreak, 7),
        maxProgress: 7,
        rarity: "epic",
      },
      {
        id: "priority-hunter",
        title: "Priority Hunter",
        description: "Complete 5 high-priority tasks",
        icon: <Target className="h-4 w-4" />,
        unlocked: highPriorityCompleted >= 5,
        progress: Math.min(highPriorityCompleted, 5),
        maxProgress: 5,
        rarity: "rare",
      },
      {
        id: "category-explorer",
        title: "Category Explorer",
        description: "Use 5 different categories",
        icon: <Award className="h-4 w-4" />,
        unlocked: categoriesUsed >= 5,
        progress: Math.min(categoriesUsed, 5),
        maxProgress: 5,
        rarity: "epic",
      },
      {
        id: "perfectionist",
        title: "Perfectionist",
        description: "Achieve 100% completion rate",
        icon: <Zap className="h-4 w-4" />,
        unlocked: stats.completionRate === 100 && stats.totalTasks >= 5,
        rarity: "legendary",
      },
    ]
  }, [tasks, stats])

  const getRarityColor = (rarity: Achievement["rarity"]) => {
    switch (rarity) {
      case "common":
        return "border-gray-500 bg-gray-500/10 text-gray-400"
      case "rare":
        return "border-blue-500 bg-blue-500/10 text-blue-400"
      case "epic":
        return "border-purple-500 bg-purple-500/10 text-purple-400"
      case "legendary":
        return "border-yellow-500 bg-yellow-500/10 text-yellow-400"
      default:
        return "border-gray-500 bg-gray-500/10 text-gray-400"
    }
  }

  const unlockedAchievements = achievements.filter((a) => a.unlocked)
  const recentAchievements = unlockedAchievements.slice(-3)

  return (
    <div className="space-y-6">
      {/* Level and Points */}
      <Card className="glass p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                {stats.level}
              </div>
              Level {stats.level}
            </h3>
            <p className="text-muted-foreground">{stats.points} XP earned</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Next Level</p>
            <p className="font-semibold">{stats.pointsToNextLevel} XP to go</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Level Progress</span>
            <span>{Math.round(stats.levelProgress)}%</span>
          </div>
          <Progress value={stats.levelProgress} className="h-3" />
        </div>
      </Card>

      {/* Streak and Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass p-6 text-center">
          <div className="h-12 w-12 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
            <Flame className="h-6 w-6 text-orange-500" />
          </div>
          <p className="text-2xl font-bold">{stats.currentStreak}</p>
          <p className="text-sm text-muted-foreground">Day Streak</p>
          <div className="mt-2 flex justify-center">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full mx-0.5 ${
                  i < stats.currentStreak ? "bg-orange-500" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </Card>

        <Card className="glass p-6 text-center">
          <div className="h-12 w-12 rounded-full gradient-secondary flex items-center justify-center mx-auto mb-3">
            <Trophy className="h-6 w-6 text-secondary-foreground" />
          </div>
          <p className="text-2xl font-bold">{Math.round(stats.completionRate)}%</p>
          <p className="text-sm text-muted-foreground">Completion Rate</p>
          <Progress value={stats.completionRate} className="mt-2 h-2" />
        </Card>

        <Card className="glass p-6 text-center">
          <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center mx-auto mb-3">
            <Star className="h-6 w-6 text-primary-foreground" />
          </div>
          <p className="text-2xl font-bold">{unlockedAchievements.length}</p>
          <p className="text-sm text-muted-foreground">Achievements</p>
          <p className="text-xs text-muted-foreground mt-1">
            {unlockedAchievements.length} of {achievements.length}
          </p>
        </Card>
      </div>

      {/* Recent Achievements */}
      {recentAchievements.length > 0 && (
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-accent" />
            Recent Achievements
          </h3>
          <div className="space-y-3">
            {recentAchievements.map((achievement) => (
              <div
                key={achievement.id}
                onClick={() => onAchievementClick?.(achievement)}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-accent/5 transition-all animate-glow ${getRarityColor(
                  achievement.rarity,
                )}`}
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${getRarityColor(achievement.rarity)}`}
                >
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
                <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                  {achievement.rarity}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* All Achievements */}
      <Card className="glass p-6">
        <h3 className="text-lg font-semibold mb-4">All Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              onClick={() => onAchievementClick?.(achievement)}
              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-accent/5 transition-all ${
                achievement.unlocked ? getRarityColor(achievement.rarity) : "border-muted-foreground/30 opacity-50"
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  achievement.unlocked ? getRarityColor(achievement.rarity) : "bg-muted-foreground/20"
                }`}
              >
                {achievement.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${achievement.unlocked ? "" : "text-muted-foreground"}`}>
                  {achievement.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">{achievement.description}</p>
                {achievement.maxProgress && (
                  <div className="mt-1">
                    <Progress value={((achievement.progress || 0) / achievement.maxProgress) * 100} className="h-1" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {achievement.progress || 0} / {achievement.maxProgress}
                    </p>
                  </div>
                )}
              </div>
              {achievement.unlocked && (
                <div className="text-accent">
                  <Trophy className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
