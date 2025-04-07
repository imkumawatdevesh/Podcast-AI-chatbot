"use client"

import { useRef, useEffect } from "react"
import { useChat } from "ai/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, Headphones } from "lucide-react"

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24 bg-gradient-to-b from-slate-50 to-slate-100">
      <Card className="w-full max-w-3xl shadow-lg border-slate-200">
        <CardHeader className="bg-slate-800 text-white rounded-t-lg">
          <div className="flex items-center gap-3">
            <Headphones className="h-6 w-6" />
            <CardTitle>Podcast Recommendation Assistant</CardTitle>
          </div>
          <p className="text-slate-300 text-sm mt-2">
            Ask me about podcasts based on topics, genres, or moods you're interested in.
          </p>
        </CardHeader>
        <CardContent className="p-4 h-[60vh] overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
              <Headphones className="h-12 w-12 mb-4 text-slate-400" />
              <p className="text-lg font-medium mb-2">Welcome to Podcast Finder!</p>
              <p className="max-w-md">Try asking for podcast recommendations like:</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="bg-slate-100 p-2 rounded-lg">"Recommend podcasts about science and technology"</li>
                <li className="bg-slate-100 p-2 rounded-lg">"What are some good true crime podcasts?"</li>
                <li className="bg-slate-100 p-2 rounded-lg">"I need a podcast for my morning commute"</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === "user"
                        ? "bg-slate-800 text-white rounded-tr-none"
                        : "bg-slate-100 text-slate-800 rounded-tl-none"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </CardContent>
        <CardFooter className="p-4 border-t">
          <form onSubmit={handleSubmit} className="flex w-full gap-2">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask about podcast recommendations..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()} className="bg-slate-800 hover:bg-slate-700">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </main>
  )
}

