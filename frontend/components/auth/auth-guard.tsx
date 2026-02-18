"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Check for token in localStorage
        const token = localStorage.getItem("token")

        // If no token and we are in a protected route (dashboard)
        if (!token && pathname?.startsWith("/dashboard")) {
            router.replace("/login")
        } else {
            setIsLoading(false)
        }
    }, [router, pathname])

    // Prevent flashing content before redirect
    if (isLoading) {
        return null // Or a loading spinner
    }

    return <>{children}</>
}
