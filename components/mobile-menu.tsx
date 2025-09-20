"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  X,
  LayoutGrid,
  List,
  CalendarDays,
  Award,
  BarChart3,
  Plus,
  BookTemplate as Template,
  Timer,
  Settings,
} from "lucide-react"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  viewMode: string
  onViewModeChange: (mode: string) => void
  onAddTask: () => void
  onOpenTemplates: () => void
}

export function MobileMenu({
  isOpen,
  onClose,
  viewMode,
  onViewModeChange,
  onAddTask,
  onOpenTemplates,
}: MobileMenuProps) {
  if (!isOpen) return null

  const viewModes = [
    { id: "grid", label: "Grid View", icon: LayoutGrid },
    { id: "list", label: "List View", icon: List },
    { id: "calendar", label: "Calendar", icon: CalendarDays },
    { id: "gamification", label: "Achievements", icon: Award },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  ]

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex">
      <Card className="glass w-80 h-full rounded-none p-6 animate-slide-in-left">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold">Menu</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button
                onClick={() => {
                  onAddTask()
                  onClose()
                }}
                className="w-full justify-start gradient-primary text-primary-foreground"
              >
                <Plus className="h-4 w-4 mr-3" />
                Add New Task
              </Button>
              <Button
                onClick={() => {
                  onOpenTemplates()
                  onClose()
                }}
                variant="outline"
                className="w-full justify-start glass bg-transparent"
              >
                <Template className="h-4 w-4 mr-3" />
                Task Templates
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">View Modes</h3>
            <div className="space-y-2">
              {viewModes.map((mode) => {
                const Icon = mode.icon
                return (
                  <Button
                    key={mode.id}
                    onClick={() => {
                      onViewModeChange(mode.id)
                      onClose()
                    }}
                    variant={viewMode === mode.id ? "default" : "outline"}
                    className={`w-full justify-start ${
                      viewMode === mode.id ? "gradient-primary text-primary-foreground" : "glass bg-transparent"
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    {mode.label}
                  </Button>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Tools</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start glass bg-transparent">
                <Timer className="h-4 w-4 mr-3" />
                Time Tracker
              </Button>
              <Button variant="outline" className="w-full justify-start glass bg-transparent">
                <Settings className="h-4 w-4 mr-3" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex-1" onClick={onClose} />
    </div>
  )
}
