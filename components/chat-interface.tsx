"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { SendHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Message, Verse } from "@/lib/types"
import { MessageBubble } from "@/components/message-bubble"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Namaste. I am Vyoma, your guide to spiritual wisdom. How may I assist you on your journey today?",
    timestamp: new Date(),
  },
]

const PLACEHOLDER_VERSES: Verse[] = [
  {
    id: "v1",
    chapter: 2,
    verse: 47,
    text: "Karmanye vadhikaraste ma phaleshu kadachana...",
    summary:
      "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.",
    interpretation:
      "Focus on the process and your effort rather than worrying about the outcome. This brings peace of mind.",
  },
  {
    id: "v2",
    chapter: 6,
    verse: 5,
    text: "Uddhared atmanatmanam natmanam avasadayet...",
    summary: "One must deliver himself with the help of his mind, and not degrade himself.",
    interpretation:
      "The mind is the friend of the conditioned soul, and his enemy as well. Control your mind to elevate yourself.",
  },
]

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!inputValue.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot response delay
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "That is a profound thought. The ancient texts speak of this balance often. Let us reflect on the wisdom of the ages...",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-linear-to-b from-slate-50 to-blue-50/30">
      <Header />

      <main className="flex flex-1 overflow-hidden">
        <div className="flex flex-1 flex-col min-w-0">
          {/* Chat Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-6 pb-4">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}

              {isTyping && (
                <div className="flex w-full max-w-3xl gap-3 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 shadow-sm">
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                    <div className="mx-0.5 h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 sm:p-6">
            <div className="mx-auto max-w-3xl">
              <form
                onSubmit={handleSendMessage}
                className="relative flex items-center rounded-full bg-white p-2 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 focus-within:ring-2 focus-within:ring-sky-200 transition-all"
              >
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about life, dharma, or peace..."
                  className="flex-1 border-none bg-transparent px-4 py-3 text-base shadow-none focus-visible:ring-0 placeholder:text-slate-400"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!inputValue.trim() || isTyping}
                  className="h-10 w-10 rounded-full bg-sky-500 text-white hover:bg-sky-600 disabled:opacity-50 transition-colors"
                >
                  <SendHorizontal className="h-5 w-5 ml-0.5" />
                  <span className="sr-only">Send message</span>
                </Button>
              </form>
              <p className="mt-3 text-center text-xs text-slate-400">
                Vyoma can make mistakes. Verify important information.
              </p>
            </div>
          </div>
        </div>

        <Sidebar verses={PLACEHOLDER_VERSES} />
      </main>
    </div>
  )
}
