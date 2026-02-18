"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import {
    LayoutDashboard,
    FileText,
    Upload,
    History,
    MessageSquare,
    Building2,
    BarChart3,
    Settings,
    LogOut,
    BrainCircuit
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Tenders",
        href: "/dashboard/tenders",
        icon: FileText,
    },
    {
        title: "Upload Tender",
        href: "/dashboard/tenders/upload",
        icon: Upload,
    },
    {
        title: "Analysis History",
        href: "/dashboard/history",
        icon: History,
    },
    {
        title: "AI Chat",
        href: "/dashboard/chat",
        icon: MessageSquare,
    },
    {
        title: "Company Profile",
        href: "/dashboard/profile",
        icon: Building2,
    },
    {
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
]

export function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()

    const handleLogout = () => {
        if (typeof window !== "undefined") {
            // Clear all auth tokens
            localStorage.removeItem("token")
            localStorage.removeItem("refreshToken") // Ensure refresh token is cleared if it exists
            localStorage.removeItem("user") // Clear user data

            // Clear session storage if used
            sessionStorage.clear()

            // Redirect to landing page
            router.replace("/") // Use replace to prevent back navigation
        }
    }

    return (
        <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-[#EEF2F8] hidden md:flex flex-col">
            <div className="h-20 flex items-center px-8">
                <Link href="/dashboard" className="flex items-center gap-3 font-black text-xl text-slate-900 tracking-tight">
                    <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                        <BrainCircuit className="h-5 w-5" />
                    </div>
                    <span>TenderTitan</span>
                </Link>
            </div>

            <div className="flex-1 py-8 flex flex-col gap-2 px-6 overflow-y-auto">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
                    Main Menu
                </div>
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href))
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-4 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200",
                                isActive
                                    ? "bg-blue-100 text-blue-700 shadow-sm"
                                    : "text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5", isActive ? "text-blue-600" : "text-slate-400")} />
                            {item.title}
                        </Link>
                    )
                })}
            </div>

            <div className="p-6">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-slate-500 font-semibold hover:text-red-600 hover:bg-red-50 transition-colors h-12 rounded-xl px-4"
                    onClick={handleLogout}
                >
                    <LogOut className="h-5 w-5" />
                    Logout
                </Button>
            </div>
        </aside>
    )
}
