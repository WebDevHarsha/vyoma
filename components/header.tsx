"use client"

import { Cloud } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white/80 px-4 py-3 backdrop-blur-md shadow-sm transition-all">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-600">
          <Cloud className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-800">Vyoma</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500"></span>
          </span>
          Serene Mode
        </div>
      </div>
    </header>
  )
}
