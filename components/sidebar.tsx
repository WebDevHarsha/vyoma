"use client"

import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import type { Verse } from "@/lib/types"

interface SidebarProps {
  verses: Verse[]
}

export function Sidebar({ verses }: SidebarProps) {
  return (
    <aside className="flex h-full w-72 lg:w-80 flex-col bg-white shadow-lg border-l border-slate-100 shrink-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-4 shrink-0">
        <div className="flex items-center gap-2 text-slate-700">
          <BookOpen className="h-4 w-4 text-sky-500" />
          <h2 className="font-medium">Referenced Verses</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4">
        <div className="space-y-4">
          {verses.map((verse) => (
            <motion.div
              key={verse.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group relative overflow-hidden rounded-xl bg-white p-4 shadow-sm transition-all hover:shadow-md border border-slate-100"
            >
              <div className="absolute top-0 left-0 h-full w-1 bg-sky-400 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-2 flex items-center justify-between">
                <span className="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700">
                  Chapter {verse.chapter}
                </span>
                <span className="text-xs text-slate-400">Verse {verse.verse}</span>
              </div>

              <p className="mb-3 font-serif text-sm italic text-slate-600">"{verse.text}"</p>

              <div className="space-y-2">
                <div>
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Summary</h4>
                  <p className="text-xs text-slate-600">{verse.summary}</p>
                </div>

                <div className="pt-2 border-t border-slate-50">
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Interpretation</h4>
                  <p className="text-xs text-slate-500">{verse.interpretation}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {verses.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
              <BookOpen className="mb-2 h-8 w-8 opacity-20" />
              <p className="text-sm">No verses referenced yet.</p>
              <p className="text-xs opacity-60">Ask a question to explore wisdom.</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
