"use client"

import type { Lesson } from "@/lib/course-data"
import { Check } from "lucide-react"

interface LessonCardProps {
  lesson: Lesson
  index: number
  isCompleted: boolean
  onClick: () => void
}

export function LessonCard({ lesson, index, isCompleted, onClick }: LessonCardProps) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="w-full rounded-xl bg-card p-4 shadow-sm transition-all duration-300 hover:shadow-md active:scale-[0.98] text-left border border-border/50"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium shrink-0 transition-colors ${
            isCompleted
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-card-foreground truncate">
            {lesson.title}
          </h4>
          {isCompleted && (
            <span className="text-xs text-primary mt-0.5 block">Пройдено</span>
          )}
        </div>
      </div>
    </button>
  )
}
