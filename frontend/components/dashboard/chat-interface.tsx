"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Bot, User, Paperclip, Loader2 } from "lucide-react"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { api } from "@/lib/api"
import { ChatMessage } from "@/types"

interface ChatInterfaceProps {
    context?: "global" | "tender";
    tenderId?: string;
}

export function ChatInterface({ context = "global", tenderId }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: "1",
            role: "ai",
            content: context === "global"
                ? "Hi! I'm your TenderTitan Assistant. I can help you analyze risks across your portfolio or draft new bids."
                : "I've analyzed this tender document. Ask me about specific clauses, financial requirements, or hidden risks.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
    ])
    const [inputValue, setInputValue] = useState("")
    const scrollRef = useRef<HTMLDivElement>(null)

    const chatMutation = useMutation({
        mutationFn: (text: string) => api.chat.sendMessage(text, tenderId),
        onSuccess: (data) => {
            setMessages(prev => [...prev, data])
        }
    })

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, chatMutation.isPending])

    const handleSend = () => {
        if (!inputValue.trim()) return

        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            role: "user",
            content: inputValue,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }

        setMessages((prev) => [...prev, newMessage])
        chatMutation.mutate(inputValue)
        setInputValue("")
    }

    return (
        <div className="flex flex-col h-full bg-card rounded-lg border shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-muted/30 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    <div>
                        <h3 className="font-semibold text-sm">
                            {context === "global" ? "Global AI Assistant" : "Tender Analysis Assistant"}
                        </h3>
                        {tenderId && <p className="text-xs text-muted-foreground">Connected to {tenderId}</p>}
                    </div>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4" ref={scrollRef}>
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                        <Avatar className="h-8 w-8">
                            <AvatarFallback className={msg.role === "ai" ? "bg-primary/10 text-primary" : "bg-muted"}>
                                {msg.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                            </AvatarFallback>
                        </Avatar>
                        <div
                            className={`rounded-lg px-4 py-2 max-w-[85%] text-sm ${msg.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted/50 border"
                                }`}
                        >
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                            <span className={`text-[10px] mt-1 block ${msg.role === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                                {msg.timestamp}
                            </span>
                        </div>
                    </div>
                ))}
                {chatMutation.isPending && (
                    <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-primary">
                                <Bot className="h-4 w-4" />
                            </AvatarFallback>
                        </Avatar>
                        <div className="bg-muted/50 border rounded-lg px-4 py-3">
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t bg-card shrink-0">
                <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="shrink-0">
                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Input
                        placeholder={context === "global" ? "Ask about your tenders..." : "Ask about this document..."}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        className="flex-1"
                        disabled={chatMutation.isPending}
                    />
                    <Button size="icon" onClick={handleSend} disabled={!inputValue.trim() || chatMutation.isPending}>
                        {chatMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
