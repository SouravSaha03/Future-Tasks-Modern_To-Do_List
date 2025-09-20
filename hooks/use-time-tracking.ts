"use client"

import { useState, useCallback, useRef } from "react"

interface TimeSession {
  taskId: number
  startTime: number
  endTime?: number
}

export function useTimeTracking() {
  const [activeSessions, setActiveSessions] = useState<Map<number, TimeSession>>(new Map())
  const intervalRefs = useRef<Map<number, NodeJS.Timeout>>(new Map())

  const startTimer = useCallback((taskId: number) => {
    const startTime = Date.now()
    const session: TimeSession = { taskId, startTime }

    setActiveSessions((prev) => new Map(prev).set(taskId, session))

    // Clear any existing interval for this task
    const existingInterval = intervalRefs.current.get(taskId)
    if (existingInterval) {
      clearInterval(existingInterval)
    }
  }, [])

  const stopTimer = useCallback(
    (taskId: number) => {
      const session = activeSessions.get(taskId)
      if (session) {
        const endTime = Date.now()
        const updatedSession = { ...session, endTime }

        setActiveSessions((prev) => {
          const newMap = new Map(prev)
          newMap.delete(taskId)
          return newMap
        })

        // Clear interval
        const interval = intervalRefs.current.get(taskId)
        if (interval) {
          clearInterval(interval)
          intervalRefs.current.delete(taskId)
        }

        return Math.floor((endTime - session.startTime) / 1000 / 60) // Return minutes
      }
      return 0
    },
    [activeSessions],
  )

  const getTimeSpent = useCallback(
    (taskId: number) => {
      const session = activeSessions.get(taskId)
      if (session) {
        const currentTime = Date.now()
        return Math.floor((currentTime - session.startTime) / 1000 / 60) // Return minutes
      }
      return 0
    },
    [activeSessions],
  )

  const isActive = useCallback(
    (taskId: number) => {
      return activeSessions.has(taskId)
    },
    [activeSessions],
  )

  return {
    startTimer,
    stopTimer,
    getTimeSpent,
    isActive,
  }
}
