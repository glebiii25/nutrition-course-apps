"use client"

import type { Block } from "@/lib/course-data"

interface BlockCardProps {
  block: Block
  progress: { completed: number; total: number; percentage: number }
  onClick: () => void
}

export function BlockCard({ block, progress, onClick }: BlockCardProps) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="w-full rounded-2xl bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 active:scale-[0.98] text-left border border-border/50"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="text-5xl">{block.emoji}</span>
        <h3 className="text-base font-medium text-card-foreground text-center leading-snug">
          {block.title}
        </h3>
        
        {/* Progress bar */}
        <div className="w-full mt-2">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>{progress.completed} из {progress.total}</span>
            <span>{progress.percentage}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  )
}
