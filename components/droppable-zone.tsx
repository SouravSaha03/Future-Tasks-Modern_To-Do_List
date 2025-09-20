"use client"

import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"

interface DroppableZoneProps {
  isOver?: boolean
  canDrop?: boolean
  onAddTask: () => void
}

export function DroppableZone({ isOver, canDrop, onAddTask }: DroppableZoneProps) {
  return (
    <Card
      onClick={onAddTask}
      className={`glass p-6 border-dashed border-2 cursor-pointer group flex items-center justify-center min-h-[200px] transition-all duration-300 ${
        isOver && canDrop
          ? "border-accent/80 bg-accent/10 animate-glow scale-105"
          : "border-muted-foreground/30 hover:border-accent/50"
      }`}
    >
      <div className="text-center">
        <div
          className={`h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
            isOver && canDrop ? "bg-accent/30 animate-glow" : "bg-accent/20 group-hover:animate-glow"
          }`}
        >
          <Plus className="h-6 w-6 text-accent" />
        </div>
        <p className="text-muted-foreground group-hover:text-accent transition-colors">
          {isOver && canDrop ? "Drop task here" : "Add New Task"}
        </p>
      </div>
    </Card>
  )
}
