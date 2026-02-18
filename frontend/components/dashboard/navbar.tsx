"use client"

import { Bell, User, Search, Command, LogOut, Menu } from "lucide-react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"

export function Navbar() {
    const router = useRouter()

    const handleLogout = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("token")
            localStorage.removeItem("user")
            router.push("/login")
        }
    }

    return (
        <header className="h-16 border-b bg-background/95 backdrop-blur-md flex items-center px-6 sticky top-0 z-40 justify-between transition-all">
            <div className="flex items-center gap-4 md:hidden">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                </Button>
            </div>

            <div className="hidden md:flex flex-1 max-w-md relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input
                    placeholder="Search dashboard..."
                    className="pl-10 pr-12 bg-muted/30 border-none focus-visible:ring-1 focus-visible:ring-primary/20 transition-all rounded-lg"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border bg-background text-[10px] font-bold text-muted-foreground pointer-events-none">
                    <Command className="h-2.5 w-2.5" />
                    K
                </div>
            </div>

            <div className="flex items-center gap-4">
                <ModeToggle />

                <Button variant="ghost" size="icon" className="relative hover:bg-muted/50 transition-colors">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-background" />
                </Button>

                <div className="h-6 w-px bg-border mx-1" />

                <div className="flex items-center gap-3 pl-2">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <span className="text-xs font-bold text-foreground leading-tight">Corporate User</span>
                        <span className="text-[10px] font-medium text-muted-foreground">Admin Access</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-full bg-muted/80 overflow-hidden border border-border/50 group relative"
                        onClick={handleLogout}
                        title="Logout"
                    >
                        <User className="h-5 w-5 text-muted-foreground group-hover:scale-0 transition-transform" />
                        <LogOut className="h-5 w-5 text-red-500 absolute scale-0 group-hover:scale-100 transition-transform" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
