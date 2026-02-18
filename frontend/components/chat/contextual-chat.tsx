"use client"

import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User as UserIcon, Loader2 } from "lucide-react"
import { ChatMessage } from "@/types"

export function ContextualChat({ tenderId }: { tenderId: string }) {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 'welcome',
            role: 'ai',
            content: "I've analyzed this tender. Ask me about compliance gaps, risks, or specific clauses.",
            timestamp: new Date().toLocaleTimeString()
        }
    ])
    const [input, setInput] = useState("")

    const chatMutation = useMutation({
        mutationFn: (msg: string) => api.chat.sendMessage(msg, tenderId),
        onSuccess: (response: ChatMessage) => {
            setMessages(prev => [...prev, response])
        }
    })

    const handleSend = () => {
        if (!input.trim()) return
        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date().toLocaleTimeString()
        }
        setMessages(prev => [...prev, userMsg])
        chatMutation.mutate(input)
        setInput("")
    }

    return (
        <div className="flex flex-col h-full bg-background/50">
            <div className="p-3 border-b bg-card">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    AI Assistant
                </h3>
            </div>

            <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'ai' && (
                                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                            )}
                            <div className={`rounded-lg p-3 text-sm max-w-[80%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border'
                                }`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    {chatMutation.isPending && (
                        <div className="flex gap-3 justify-start">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div className="bg-muted border rounded-lg p-3">
                                <Loader2 className="h-4 w-4 animate-spin" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <div className="p-3 border-t bg-card">
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-2"
                >
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about this tender..."
                        className="flex-1"
                    />
                    <Button type="submit" size="icon" disabled={chatMutation.isPending}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}
