"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Lock, Loader2, ChevronRight, BrainCircuit } from "lucide-react"

export default function LoginPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState<boolean>(false)

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)

        // Simulate a more realistic delay
        await new Promise(resolve => setTimeout(resolve, 800))

        try {
            // Bypass API and allow any email/password
            if (typeof window !== "undefined") {
                localStorage.setItem("token", "dummy-bypass-token")
                localStorage.setItem("user", JSON.stringify({ email: "corporate@user.com", role: "admin" }))
            }
            toast.success("Login successful")
            router.push("/dashboard")
        } catch (error) {
            toast.error("An unexpected error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <div className="flex justify-center mb-6">
                    <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                        <BrainCircuit className="h-7 w-7 text-white" />
                    </div>
                </div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900">
                    Welcome Back
                </h1>
                <p className="text-sm text-slate-500 font-medium">
                    Log in to your enterprise account.
                </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Email Address
                        </Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@company.com"
                                className="pl-10 h-12 bg-white border-slate-200 text-slate-900 transition-all focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                Password
                            </Label>
                            <Link href="/forgot-password" title="Forgot?" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                Forgot?
                            </Link>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="pl-10 h-12 bg-white border-slate-200 text-slate-900 transition-all focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Checkbox id="remember" className="border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" />
                    <Label
                        htmlFor="remember"
                        className="text-sm font-medium text-slate-600 select-none cursor-pointer"
                    >
                        Remember me on this device
                    </Label>
                </div>

                <Button className="w-full h-12 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all rounded-xl" disabled={isLoading}>
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <span className="flex items-center gap-2">
                            Log in to Dashboard <ChevronRight className="h-4 w-4" />
                        </span>
                    )}
                </Button>
            </form>

            <p className="text-center text-sm font-medium text-slate-500">
                Don&apos;t have an account?{" "}
                <button type="button" className="text-blue-600 font-bold hover:underline underline-offset-4">
                    Contact Admin
                </button>
            </p>
        </div>
    )
}
