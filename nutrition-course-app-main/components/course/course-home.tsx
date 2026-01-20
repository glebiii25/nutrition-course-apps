"use client"

import type { Block } from "@/lib/course-data"
import { BlockCard } from "./block-card"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CourseHomeProps {
  blocks: Block[]
  getBlockProgress: (lessonIds: string[]) => { completed: number; total: number; percentage: number }
  totalProgress: { completed: number; total: number; percentage: number }
  onSelectBlock: (block: Block) => void
  authorTelegram?: string
}

export function CourseHome({
  blocks,
  getBlockProgress,
  totalProgress,
  onSelectBlock,
  authorTelegram = "YaGlebii",
}: CourseHomeProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="p-4 text-center">
          <h1 className="text-xl font-bold text-foreground">YaGlebii_edu</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Курс по правильному питанию
          </p>
        </div>
      </header>

      {/* Progress overview */}
      <div className="px-4 pt-4">
        <div className="rounded-2xl bg-card p-4 shadow-sm border border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-card-foreground">
              Общий прогресс
            </span>
            <span className="text-sm font-semibold text-primary">
              {totalProgress.percentage}%
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${totalProgress.percentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Пройдено {totalProgress.completed} из {totalProgress.total} уроков
          </p>
        </div>
      </div>

      {/* Blocks grid */}
      <div className="flex-1 p-4">
        <h2 className="text-base font-semibold text-foreground mb-4">
          Разделы курса
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {blocks.map((block) => (
            <BlockCard
              key={block.id}
              block={block}
              progress={getBlockProgress(block.lessons.map((l) => l.id))}
              onClick={() => onSelectBlock(block)}
            />
          ))}
        </div>
      </div>

      {/* Contact author button */}
      <div className="p-4 pb-6">
        <Button
          variant="outline"
          asChild
          className="w-full h-12 text-sm font-medium rounded-xl border-border bg-card hover:bg-muted text-foreground"
        >
          <a
            href={`https://t.me/${authorTelegram}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Связаться с автором
          </a>
        </Button>
      </div>
    </div>
  )
}
