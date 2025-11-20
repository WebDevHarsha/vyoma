export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface Verse {
  id: string
  chapter: number
  verse: number
  text: string
  summary: string
  interpretation: string
}
