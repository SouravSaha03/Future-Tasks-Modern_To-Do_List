"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X, SortAsc, SortDesc } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Task {
  id: number
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  category: string
  dueDate?: string
}

interface FilterBarProps {
  tasks: Task[]
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedPriority: string
  onPriorityChange: (priority: string) => void
  selectedStatus: string
  onStatusChange: (status: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
  sortOrder: "asc" | "desc"
  onSortOrderChange: (order: "asc" | "desc") => void
}

export function FilterBar({
  tasks,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  sortOrder,
  onSortOrderChange,
}: FilterBarProps) {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)

  const categories = Array.from(new Set(tasks.map((task) => task.category)))
  const priorities = ["low", "medium", "high"]
  const statuses = ["all", "completed", "pending"]

  const getTaskCount = (filterType: string, filterValue: string) => {
    switch (filterType) {
      case "category":
        return filterValue === "all" ? tasks.length : tasks.filter((t) => t.category === filterValue).length
      case "priority":
        return filterValue === "all" ? tasks.length : tasks.filter((t) => t.priority === filterValue).length
      case "status":
        if (filterValue === "completed") return tasks.filter((t) => t.completed).length
        if (filterValue === "pending") return tasks.filter((t) => !t.completed).length
        return tasks.length
      default:
        return 0
    }
  }

  const clearAllFilters = () => {
    onSearchChange("")
    onCategoryChange("all")
    onPriorityChange("all")
    onStatusChange("all")
    onSortChange("title")
    onSortOrderChange("asc")
  }

  const hasActiveFilters =
    searchQuery || selectedCategory !== "all" || selectedPriority !== "all" || selectedStatus !== "all"

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks by title, description, or category..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 glass border-0 focus:ring-2 focus:ring-accent"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="glass bg-transparent"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && <div className="ml-2 h-2 w-2 rounded-full bg-accent animate-pulse" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="glass bg-transparent">
                {sortOrder === "asc" ? <SortAsc className="h-4 w-4 mr-2" /> : <SortDesc className="h-4 w-4 mr-2" />}
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass border-0">
              <DropdownMenuItem onClick={() => onSortChange("title")}>
                <span className={sortBy === "title" ? "text-accent" : ""}>Title</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("priority")}>
                <span className={sortBy === "priority" ? "text-accent" : ""}>Priority</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("dueDate")}>
                <span className={sortBy === "dueDate" ? "text-accent" : ""}>Due Date</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("category")}>
                <span className={sortBy === "category" ? "text-accent" : ""}>Category</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")}>
                {sortOrder === "asc" ? "Descending" : "Ascending"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Quick Filter Badges */}
      <div className="flex flex-wrap gap-2">
        <Badge
          variant={selectedStatus === "all" ? "default" : "outline"}
          className={`cursor-pointer transition-all hover:scale-105 ${
            selectedStatus === "all" ? "gradient-primary text-primary-foreground" : "hover:bg-accent/20"
          }`}
          onClick={() => onStatusChange("all")}
        >
          All ({getTaskCount("status", "all")})
        </Badge>
        <Badge
          variant={selectedStatus === "pending" ? "default" : "outline"}
          className={`cursor-pointer transition-all hover:scale-105 ${
            selectedStatus === "pending" ? "gradient-primary text-primary-foreground" : "hover:bg-accent/20"
          }`}
          onClick={() => onStatusChange("pending")}
        >
          Active ({getTaskCount("status", "pending")})
        </Badge>
        <Badge
          variant={selectedStatus === "completed" ? "default" : "outline"}
          className={`cursor-pointer transition-all hover:scale-105 ${
            selectedStatus === "completed" ? "gradient-primary text-primary-foreground" : "hover:bg-accent/20"
          }`}
          onClick={() => onStatusChange("completed")}
        >
          Completed ({getTaskCount("status", "completed")})
        </Badge>

        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            className={`cursor-pointer transition-all hover:scale-105 ${
              selectedCategory === category ? "gradient-secondary text-secondary-foreground" : "hover:bg-accent/20"
            }`}
            onClick={() => onCategoryChange(selectedCategory === category ? "all" : category)}
          >
            {category} ({getTaskCount("category", category)})
          </Badge>
        ))}
      </div>

      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <div className="glass p-4 rounded-lg animate-slide-up space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Advanced Filters</h3>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-muted-foreground">
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={selectedCategory} onValueChange={onCategoryChange}>
                <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-accent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category} ({getTaskCount("category", category)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Priority</label>
              <Select value={selectedPriority} onValueChange={onPriorityChange}>
                <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-accent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  {priorities.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)} ({getTaskCount("priority", priority)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Status</label>
              <Select value={selectedStatus} onValueChange={onStatusChange}>
                <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-accent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tasks</SelectItem>
                  <SelectItem value="pending">Active Tasks</SelectItem>
                  <SelectItem value="completed">Completed Tasks</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
