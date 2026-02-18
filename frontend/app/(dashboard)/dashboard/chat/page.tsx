"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Send, Bot, RotateCcw, MoreHorizontal, User } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ChatPage() {
    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[#F8FAFC]">
            {/* Conversations Sidebar */}
            <div className="w-80 border-r border-slate-200 bg-white flex flex-col hidden lg:flex">
                <div className="p-6">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-xl shadow-lg shadow-blue-600/20 gap-2">
                        <Plus className="h-4 w-4" />
                        NEW CONVERSATION
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto px-4 space-y-2">
                    {[
                        { title: "Smart City RFP Inquiry", time: "2h ago", preview: "Analyzing the compliance for..." },
                        { title: "Financial Turnover Check", time: "Yesterday", preview: "Our annual turnover for 2023 was..." },
                        { title: "ISO 27001 Documentation", time: "3 days ago", preview: "Where can I find the latest ISO..." },
                    ].map((chat, i) => (
                        <div key={i} className={cn(
                            "p-4 rounded-xl cursor-pointer transition-all border",
                            i === 0 ? "bg-blue-50 border-blue-100 shadow-sm" : "border-transparent hover:bg-slate-50"
                        )}>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className={cn("font-bold text-sm truncate pr-2", i === 0 ? "text-blue-700" : "text-slate-900")}>{chat.title}</h4>
                                <span className="text-[10px] font-black text-slate-400 uppercase whitespace-nowrap">{chat.time}</span>
                            </div>
                            <p className="text-xs text-slate-500 line-clamp-1 font-medium">{chat.preview}</p>
                        </div>
                    ))}
                </div>

                <div className="p-6 border-t border-slate-100 bg-slate-50/50">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
                                <Bot className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                                <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">MODEL CONTEXT</h5>
                                <p className="text-[10px] text-slate-500 font-bold uppercase">GPT-4O + ENTERPRISE RAG</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-[#F8FAFC]">
                <div className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 shadow-sm z-10">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/20">
                            <Bot className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-black text-slate-900 text-sm">Autonomous Intelligence</h3>
                            <p className="text-[10px] text-emerald-600 font-black flex items-center gap-1.5 uppercase">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                CONTEXT SYNCHRONIZED
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg">
                            <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-8">
                    {/* Assistant Message */}
                    <div className="flex gap-4 max-w-3xl">
                        <div className="h-10 w-10 rounded-xl bg-blue-600 flex-shrink-0 flex items-center justify-center shadow-lg shadow-blue-600/20">
                            <Bot className="h-5 w-5 text-white" />
                        </div>
                        <div className="space-y-2">
                            <div className="bg-white p-6 rounded-[1.5rem] rounded-tl-none shadow-sm border border-slate-200">
                                <p className="text-[15px] text-slate-800 font-medium leading-relaxed">
                                    Hello! I am your TenderTitan AI Assistant. I have context on all your uploaded tenders and company profiles. How can I assist you today?
                                </p>
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">10:00 AM • CONTEXTUAL</span>
                        </div>
                    </div>

                    {/* User Message Example */}
                    <div className="flex gap-4 max-w-3xl ml-auto flex-row-reverse">
                        <div className="h-10 w-10 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center shadow-lg shadow-slate-900/10">
                            <User className="h-5 w-5 text-white" />
                        </div>
                        <div className="space-y-2">
                            <div className="bg-[#DBEAFE] p-6 rounded-[1.5rem] rounded-tr-none shadow-sm border border-blue-100">
                                <p className="text-[15px] text-blue-900 font-medium leading-relaxed">
                                    Can you summarize the key liabilities in the Smart City RFP regarding data privacy?
                                </p>
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1 text-right block">10:02 AM • YOU</span>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    <div className="max-w-4xl mx-auto relative group">
                        <div className="relative bg-white rounded-[1.5rem] shadow-sm border border-slate-200 focus-within:ring-2 focus-within:ring-blue-600/20 focus-within:border-blue-400 transition-all">
                            <Input
                                placeholder="Query institutional knowledge or tender analysis..."
                                className="h-16 pl-6 pr-20 bg-transparent border-none shadow-none text-[15px] font-medium placeholder:text-slate-400 focus-visible:ring-0"
                            />
                            <Button className="absolute right-3 top-3 h-10 w-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-600/20 transition-all">
                                <Send className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="mt-4 flex justify-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            <span>CROSS-TENDER REASONING</span>
                            <span>REAL-TIME PROFILE MATCHING</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
