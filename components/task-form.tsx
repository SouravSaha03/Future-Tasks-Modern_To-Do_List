"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { X, Plus } from "lucide-react"

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
}

interface TaskFormProps {
  task?: Task
  onSave: (task: Omit<Task, "id"> | Task) => void
  onCancel: () => void
  isEditing?: boolean
}

export function TaskForm({ task, onSave, onCancel, isEditing = false }: TaskFormProps) {
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "medium",
    category: task?.category || "General",
    dueDate: task?.dueDate || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    const taskData = {
      ...formData,
      completed: task?.completed || false,
    }

    if (isEditing && task) {
      onSave({ ...task, ...taskData })
    } else {
      onSave(taskData)
    }
  }

  return (
    <Card className="glass p-6 animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">{isEditing ? "Edit Task" : "Create New Task"}</h3>
        <Button variant="ghost" size="icon" onClick={onCancel} className="hover:bg-destructive/20">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Task Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter task title..."
            className="glass border-0 focus:ring-2 focus:ring-accent"
            required
          />
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Add task description..."
            className="glass border-0 focus:ring-2 focus:ring-accent resize-none"
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={formData.priority}
              onValueChange={(value: "low" | "medium" | "high") => setFormData({ ...formData, priority: value })}
            >
              <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-accent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-accent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="General">General</SelectItem>
                <SelectItem value="Work">Work</SelectItem>
                <SelectItem value="Personal">Personal</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="Health">Health</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="dueDate">Due Date (Optional)</Label>
          <Input
            id="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="glass border-0 focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="gradient-primary text-primary-foreground hover:animate-glow flex-1">
            <Plus className="h-4 w-4 mr-2" />
            {isEditing ? "Update Task" : "Create Task"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} className="glass bg-transparent">
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
