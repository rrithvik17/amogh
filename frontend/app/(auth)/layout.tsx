import Link from "next/link"
import { BrainCircuit } from "lucide-react"

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-[#F0F4FF] to-[#F8FAFC]">

            <div className="w-full max-w-[440px] bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 relative">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-2xl" />

                <div className="mb-8 flex justify-center">
                    <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900 transition-opacity hover:opacity-80">
                        <BrainCircuit className="h-6 w-6 text-blue-600" />
                        <span>TenderTitan</span>
                    </Link>
                </div>

                {children}

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-xs text-slate-400 font-medium">
                        Secured by Enterprise SSO &middot; <Link href="#" className="hover:text-blue-600 transition-colors">Privacy</Link> &middot; <Link href="#" className="hover:text-blue-600 transition-colors">Terms</Link>
                    </p>
                </div>
            </div>

            {/* Background Pattern - Subtle Grid */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        </div>
    )
}
