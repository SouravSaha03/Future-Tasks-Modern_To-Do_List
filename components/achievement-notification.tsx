"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Trophy } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface AchievementNotificationProps {
  achievement: Achievement | null
  onClose: () => void
}

export function AchievementNotification({ achievement, onClose }: AchievementNotificationProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (achievement) {
      setIsVisible(true)
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onClose, 300) // Wait for animation to complete
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [achievement, onClose])

  if (!achievement) return null

  const getRarityColor = (rarity: Achievement["rarity"]) => {
    switch (rarity) {
      case "common":
        return "border-gray-500 bg-gray-500/10 text-gray-400"
      case "rare":
        return "border-blue-500 bg-blue-500/10 text-blue-400"
      case "epic":
        return "border-purple-500 bg-purple-500/10 text-purple-400"
      case "legendary":
        return "border-yellow-500 bg-yellow-500/10 text-yellow-400 animate-glow"
      default:
        return "border-gray-500 bg-gray-500/10 text-gray-400"
    }
  }

  return (
    <div
      className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <Card className={`glass p-4 border-2 ${getRarityColor(achievement.rarity)} min-w-[300px] animate-scale-in`}>
        <div className="flex items-start gap-3">
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center ${getRarityColor(achievement.rarity)}`}
          >
            {achievement.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="h-4 w-4 text-accent" />
              <p className="text-sm font-medium text-accent">Achievement Unlocked!</p>
            </div>
            <p className="font-semibold">{achievement.title}</p>
            <p className="text-sm text-muted-foreground">{achievement.description}</p>
            <p className="text-xs text-muted-foreground mt-1 capitalize">{achievement.rarity} Achievement</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsVisible(false)} className="h-6 w-6">
            <X className="h-3 w-3" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
