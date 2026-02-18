import { Sidebar } from "@/components/dashboard/sidebar"
import AuthGuard from "@/components/auth/auth-guard"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <AuthGuard>
            <div className="flex min-h-screen bg-[#F4F6FA]">
                <Sidebar />
                <div className="flex-1 flex flex-col md:pl-72">
                    {/* Main Content */}
                    <main className="flex-1 overflow-x-hidden p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </main>
                </div>
            </div>
        </AuthGuard>
    )
}
