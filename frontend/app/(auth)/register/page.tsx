"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Mail, Lock, Loader2, ChevronRight, User, Building2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function RegisterPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState<boolean>(false)

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)

        // Simulate a more realistic delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        try {
            // Bypass API logic
            if (typeof window !== "undefined") {
                localStorage.setItem("token", "dummy-bypass-token")
                localStorage.setItem("user", JSON.stringify({ email: "new@user.com", role: "admin" }))
            }
            toast.success("Account created successfully")
            router.push("/dashboard")
        } catch (error: any) {
            toast.error("Registration failed")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                    Get Started
                </h1>
                <p className="text-sm text-slate-500 font-medium">
                    Create your enterprise account today.
                </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="full_name" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Full Name
                        </Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="full_name"
                                placeholder="John Doe"
                                className="pl-10 h-12 bg-slate-50 border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 transition-all focus:ring-2 focus:ring-primary/20"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Work Email
                        </Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@company.com"
                                className="pl-10 h-12 bg-slate-50 border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 transition-all focus:ring-2 focus:ring-primary/20"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="company" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Company Name
                        </Label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="company"
                                placeholder="Acme Inc."
                                className="pl-10 h-12 bg-slate-50 border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 transition-all focus:ring-2 focus:ring-primary/20"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Create Password
                        </Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="pl-10 h-12 bg-slate-50 border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 transition-all focus:ring-2 focus:ring-primary/20"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-start space-x-2">
                    <Checkbox id="terms" className="mt-1 border-slate-300 dark:border-slate-700 data-[state=checked]:bg-primary" required />
                    <Label
                        htmlFor="terms"
                        className="text-xs font-medium text-slate-500 leading-relaxed select-none cursor-pointer"
                    >
                        I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
                    </Label>
                </div>

                <Button className="w-full h-12 text-sm font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all rounded-xl" disabled={isLoading}>
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <span className="flex items-center gap-2">
                            Create Enterprise Account <ChevronRight className="h-4 w-4" />
                        </span>
                    )}
                </Button>
            </form>

            <p className="text-center text-sm font-medium text-slate-500">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-bold hover:underline underline-offset-4">
                    Log in
                </Link>
            </p>
        </div>
    )
}
