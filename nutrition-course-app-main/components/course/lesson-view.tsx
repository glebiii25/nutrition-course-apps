"use client"

import type { Lesson } from "@/lib/course-data"
import { ArrowLeft, ExternalLink, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LessonViewProps {
  lesson: Lesson
  blockTitle: string
  isCompleted: boolean
  onBack: () => void
  onComplete: () => void
}

export function LessonView({
  lesson,
  blockTitle,
  isCompleted,
  onBack,
  onComplete,
}: LessonViewProps) {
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
            <p className="text-xs text-muted-foreground truncate">{blockTitle}</p>
            <h1 className="text-sm font-medium text-foreground truncate">
              {lesson.title}
            </h1>
          </div>
        </div>
      </header>

      {/* Video */}
      <div className="aspect-video w-full bg-card">
        <iframe
          src={lesson.videoUrl}
          title={lesson.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">{lesson.title}</h2>

        {/* Complete button */}
        <Button
          onClick={onComplete}
          disabled={isCompleted}
          className={`w-full h-12 text-base font-medium rounded-xl transition-all ${
            isCompleted
              ? "bg-primary/20 text-primary cursor-default"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {isCompleted ? (
            <>
              <Check className="h-5 w-5 mr-2" />
              Урок пройден
            </>
          ) : (
            "Отметить как пройдено"
          )}
        </Button>

        {/* Materials button */}
        {lesson.materialsUrl && (
          <Button
            variant="outline"
            asChild
            className="w-full h-11 text-sm font-medium rounded-xl border-border bg-card hover:bg-muted text-foreground"
          >
            <a href={lesson.materialsUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Материалы к уроку
            </a>
          </Button>
        )}
      </div>
    </div>
  )
}
