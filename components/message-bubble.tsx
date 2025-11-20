"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Message } from "@/lib/types"
import { Sparkles } from "lucide-react"

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user"

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("flex w-full max-w-3xl gap-3 p-4", isUser ? "ml-auto flex-row-reverse" : "")}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm",
          isUser ? "bg-slate-200 text-slate-600" : "bg-amber-100 text-amber-600",
        )}
      >
        {isUser ? <div className="h-4 w-4 rounded-full bg-slate-400" /> : <Sparkles className="h-4 w-4" />}
      </div>

      <div
        className={cn(
          "relative max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm",
          isUser
            ? "bg-white text-slate-700 rounded-tr-sm"
            : "bg-liear-to-br from-sky-50 to-white text-slate-800 border border-sky-100/50 rounded-tl-sm",
        )}
      >
        {message.content}
        <span className="mt-1 block text-[10px] opacity-50">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
        </span>
      </div>
    </motion.div>
  )
}
