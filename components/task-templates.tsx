"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { X, Search, Briefcase, Heart, Code, Palette, BookOpen, Zap } from "lucide-react"

interface TaskTemplate {
  id: string
  title: string
  description: string
  category: string
  priority: "low" | "medium" | "high"
  estimatedTime: number
  tags: string[]
  icon: React.ReactNode
  subtasks?: { title: string; completed: boolean }[]
}

const templates: TaskTemplate[] = [
  {
    id: "work-meeting",
    title: "Team Meeting Preparation",
    description: "Prepare agenda and materials for team meeting",
    category: "Work",
    priority: "medium",
    estimatedTime: 60,
    tags: ["meeting", "preparation"],
    icon: <Briefcase className="h-4 w-4" />,
    subtasks: [
      { title: "Create meeting agenda", completed: false },
      { title: "Gather relevant documents", completed: false },
      { title: "Send calendar invites", completed: false },
    ],
  },
  {
    id: "health-workout",
    title: "Daily Workout Session",
    description: "Complete daily exercise routine",
    category: "Health",
    priority: "high",
    estimatedTime: 45,
    tags: ["fitness", "health"],
    icon: <Heart className="h-4 w-4" />,
    subtasks: [
      { title: "Warm-up exercises", completed: false },
      { title: "Main workout routine", completed: false },
      { title: "Cool-down stretches", completed: false },
    ],
  },
  {
    id: "dev-feature",
    title: "Implement New Feature",
    description: "Develop and test new application feature",
    category: "Development",
    priority: "high",
    estimatedTime: 240,
    tags: ["coding", "feature"],
    icon: <Code className="h-4 w-4" />,
    subtasks: [
      { title: "Write feature specifications", completed: false },
      { title: "Implement core functionality", completed: false },
      { title: "Write unit tests", completed: false },
      { title: "Code review", completed: false },
    ],
  },
  {
    id: "design-mockup",
    title: "Create UI Mockups",
    description: "Design user interface mockups for new project",
    category: "Design",
    priority: "medium",
    estimatedTime: 120,
    tags: ["ui", "design", "mockup"],
    icon: <Palette className="h-4 w-4" />,
  },
  {
    id: "learning-course",
    title: "Complete Online Course Module",
    description: "Study and complete assigned course materials",
    category: "Learning",
    priority: "low",
    estimatedTime: 90,
    tags: ["education", "course"],
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: "quick-task",
    title: "Quick 15-minute Task",
    description: "Small task that can be completed quickly",
    category: "General",
    priority: "low",
    estimatedTime: 15,
    tags: ["quick", "simple"],
    icon: <Zap className="h-4 w-4" />,
  },
]

interface TaskTemplatesProps {
  onSelectTemplate: (template: any) => void
  onClose: () => void
}

export function TaskTemplates({ onSelectTemplate, onClose }: TaskTemplatesProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(templates.map((t) => t.category)))]

  return (
    <Card className="glass p-6 animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Task Templates</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-destructive/20">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass border-0 focus:ring-2 focus:ring-accent pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category ? "gradient-primary text-primary-foreground" : "glass bg-transparent"
              }
            >
              {category === "all" ? "All" : category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        {filteredTemplates.map((template) => (
          <Card
            key={template.id}
            className="glass p-4 cursor-pointer hover:animate-scale-in transition-all duration-200"
            onClick={() => onSelectTemplate(template)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground">
                  {template.icon}
                </div>
                <Badge variant="outline" className="text-xs">
                  {template.category}
                </Badge>
              </div>
              <Badge
                variant="outline"
                className={
                  template.priority === "high"
                    ? "bg-red-500/20 text-red-400 border-red-500/30"
                    : template.priority === "medium"
                      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      : "bg-green-500/20 text-green-400 border-green-500/30"
                }
              >
                {template.priority}
              </Badge>
            </div>

            <h4 className="font-semibold mb-2">{template.title}</h4>
            <p className="text-sm text-muted-foreground mb-3">{template.description}</p>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{template.estimatedTime} min</span>
              <div className="flex gap-1">
                {template.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="bg-accent/20 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {template.subtasks && (
              <div className="mt-3 pt-3 border-t border-border/50">
                <p className="text-xs text-muted-foreground mb-1">{template.subtasks.length} subtasks included</p>
              </div>
            )}
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No templates found matching your criteria</p>
        </div>
      )}
    </Card>
  )
}
