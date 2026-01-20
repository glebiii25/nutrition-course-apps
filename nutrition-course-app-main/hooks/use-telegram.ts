"use client"

import { useEffect, useState } from "react"

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
}

interface TelegramWebApp {
  initData: string
  initDataUnsafe: {
    user?: TelegramUser
  }
  ready: () => void
  expand: () => void
  close: () => void
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    show: () => void
    hide: () => void
    onClick: (callback: () => void) => void
  }
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

export function useTelegram() {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null)
  const [user, setUser] = useState<TelegramUser | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const tg = window.Telegram?.WebApp

    if (tg) {
      setWebApp(tg)
      setUser(tg.initDataUnsafe?.user || null)
      tg.ready()
      tg.expand()
      setIsReady(true)
    } else {
      // Fallback for testing outside Telegram
      setIsReady(true)
    }
  }, [])

  const getUserId = (): string => {
    if (user?.id) {
      return `tg_${user.id}`
    }
    // Fallback to localStorage-based ID
    if (typeof window !== "undefined") {
      let localId = localStorage.getItem("local_user_id")
      if (!localId) {
        localId = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        localStorage.setItem("local_user_id", localId)
      }
      return localId
    }
    return "anonymous"
  }

  return {
    webApp,
    user,
    isReady,
    getUserId,
    isTelegram: !!webApp,
  }
}
