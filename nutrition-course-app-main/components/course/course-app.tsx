"use client"

import { useState, useMemo } from "react"
import { courseData, type Block, type Lesson } from "@/lib/course-data"
import { useProgress } from "@/hooks/use-progress"
import { useTelegram } from "@/hooks/use-telegram"
import { CourseHome } from "./course-home"
import { BlockView } from "./block-view"
import { LessonView } from "./lesson-view"

type View = "home" | "block" | "lesson"

export function CourseApp() {
  const [currentView, setCurrentView] = useState<View>("home")
  const [selectedBlock, setSelectedBlock] = useState<Block | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)

  const { isReady } = useTelegram()
  const {
    isLessonComplete,
    markLessonComplete,
    getBlockProgress,
    getTotalProgress,
    isLoaded,
  } = useProgress()

  // Get all lesson IDs for total progress
  const allLessonIds = useMemo(() => {
    return courseData.flatMap((block) => block.lessons.map((lesson) => lesson.id))
  }, [])

  const totalProgress = getTotalProgress(allLessonIds)

  // Navigation handlers
  const handleSelectBlock = (block: Block) => {
    setSelectedBlock(block)
    setCurrentView("block")
  }

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setCurrentView("lesson")
  }

  const handleBackToHome = () => {
    setSelectedBlock(null)
    setCurrentView("home")
  }

  const handleBackToBlock = () => {
    setSelectedLesson(null)
    setCurrentView("block")
  }

  const handleCompleteLesson = () => {
    if (selectedLesson) {
      markLessonComplete(selectedLesson.id)
    }
  }

  // Loading state
  if (!isReady || !isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    )
  }

  // Render views
  if (currentView === "lesson" && selectedLesson && selectedBlock) {
    return (
      <LessonView
        lesson={selectedLesson}
        blockTitle={selectedBlock.title}
        isCompleted={isLessonComplete(selectedLesson.id)}
        onBack={handleBackToBlock}
        onComplete={handleCompleteLesson}
      />
    )
  }

  if (currentView === "block" && selectedBlock) {
    return (
      <BlockView
        block={selectedBlock}
        isLessonComplete={isLessonComplete}
        onBack={handleBackToHome}
        onSelectLesson={handleSelectLesson}
      />
    )
  }

  return (
    <CourseHome
      blocks={courseData}
      getBlockProgress={getBlockProgress}
      totalProgress={totalProgress}
      onSelectBlock={handleSelectBlock}
    />
  )
}
