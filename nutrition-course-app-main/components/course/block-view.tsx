"use client"

import type { Block, Lesson } from "@/lib/course-data"
import { ArrowLeft } from "lucide-react"
import { LessonCard } from "./lesson-card"

interface BlockViewProps {
  block: Block
  isLessonComplete: (lessonId: string) => boolean
  onBack: () => void
  onSelectLesson: (lesson: Lesson) => void
}

export function BlockView({
  block,
  isLessonComplete,
  onBack,
  onSelectLesson,
}: BlockViewProps) {
  const completedCount = block.lessons.filter((l) => isLessonComplete(l.id)).length

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={onBack}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-sm transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-semibold text-foreground truncate">
              {block.emoji} {block.title}
            </h1>
            <p className="text-xs text-muted-foreground">
              {completedCount} из {block.lessons.length} уроков пройдено
            </p>
          </div>
        </div>
      </header>

      {/* Lessons list */}
      <div className="flex-1 p-4">
        <div className="space-y-3">
          {block.lessons.map((lesson, index) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              index={index}
              isCompleted={isLessonComplete(lesson.id)}
              onClick={() => onSelectLesson(lesson)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
