"use client"

import { useState, useCallback } from "react"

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

export function useDragAndDrop(tasks: Task[], onReorder: (tasks: Task[]) => void) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const handleDragStart = useCallback((task: Task) => {
    setDraggedTask(task)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggedTask(null)
    setDragOverIndex(null)
  }, [])

  const handleDragOver = useCallback((index: number) => {
    setDragOverIndex(index)
  }, [])

  const handleDrop = useCallback(
    (targetIndex: number) => {
      if (!draggedTask) return

      const draggedIndex = tasks.findIndex((task) => task.id === draggedTask.id)
      if (draggedIndex === -1 || draggedIndex === targetIndex) return

      const newTasks = [...tasks]
      const [removed] = newTasks.splice(draggedIndex, 1)
      newTasks.splice(targetIndex, 0, removed)

      // Update order property
      const reorderedTasks = newTasks.map((task, index) => ({
        ...task,
        order: index,
      }))

      onReorder(reorderedTasks)
      setDraggedTask(null)
      setDragOverIndex(null)
    },
    [tasks, draggedTask, onReorder],
  )

  return {
    draggedTask,
    dragOverIndex,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop,
  }
}
