"use client"

import { useCallback, useEffect, useState } from "react"
import { useTelegram } from "./use-telegram"

const STORAGE_KEY_PREFIX = "course_progress_"

export function useProgress() {
  const { getUserId, isReady } = useTelegram()
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())
  const [isLoaded, setIsLoaded] = useState(false)

  // Load progress from localStorage
  useEffect(() => {
    if (!isReady) return

    const userId = getUserId()
    const storageKey = `${STORAGE_KEY_PREFIX}${userId}`

    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        setCompletedLessons(new Set(parsed))
      }
    } catch (e) {
      console.error("Failed to load progress:", e)
    }

    setIsLoaded(true)
  }, [isReady])

  // Save progress to localStorage
  const saveProgress = useCallback(
    (lessons: Set<string>) => {
      if (!isReady) return

      const userId = getUserId()
      const storageKey = `${STORAGE_KEY_PREFIX}${userId}`

      try {
        localStorage.setItem(storageKey, JSON.stringify([...lessons]))
      } catch (e) {
        console.error("Failed to save progress:", e)
      }
    },
    [isReady, getUserId]
  )

  const markLessonComplete = useCallback(
    (lessonId: string) => {
      setCompletedLessons((prev) => {
        const newSet = new Set(prev)
        newSet.add(lessonId)
        saveProgress(newSet)
        return newSet
      })
    },
    [saveProgress]
  )

  const isLessonComplete = useCallback(
    (lessonId: string) => {
      return completedLessons.has(lessonId)
    },
    [completedLessons]
  )

  const getBlockProgress = useCallback(
    (lessonIds: string[]) => {
      const completed = lessonIds.filter((id) => completedLessons.has(id)).length
      return {
        completed,
        total: lessonIds.length,
        percentage: lessonIds.length > 0 ? Math.round((completed / lessonIds.length) * 100) : 0,
      }
    },
    [completedLessons]
  )

  const getTotalProgress = useCallback(
    (allLessonIds: string[]) => {
      return getBlockProgress(allLessonIds)
    },
    [getBlockProgress]
  )

  return {
    completedLessons,
    markLessonComplete,
    isLessonComplete,
    getBlockProgress,
    getTotalProgress,
    isLoaded,
  }
}
