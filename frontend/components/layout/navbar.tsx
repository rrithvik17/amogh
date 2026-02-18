"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
    { title: "Why Us", href: "#problem" },
    { title: "Features", href: "#capabilities" },
    { title: "Workflow", href: "#process" },
    { title: "Impact", href: "#impact" },
    { title: "Sectors", href: "#audience" },
    { title: "AI Engine", href: "#agents" },
    { title: "Security", href: "#deployment" },
]

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [activeSection, setActiveSection] = React.useState("")

    React.useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }

            // Scroll Spy Logic
            const sections = navLinks.map(link => link.href.substring(1))
            let current = ""

            for (const section of sections) {
                const element = document.getElementById(section)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    // If section is in the upper half of viewport or taking up most of it
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        current = section
                        break
                    }
                }
            }
            setActiveSection(current)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        const element = document.querySelector(href)
        if (element) {
            const yOffset = -80 // Offset for fixed header
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
            window.scrollTo({ top: y, behavior: 'smooth' })
        }
    }

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-500",
                isScrolled
                    ? "bg-background/90 backdrop-blur-xl border-b border-border/50 h-[72px] shadow-sm"
                    : "bg-transparent h-[80px]"
            )}
        >
            <div className="container flex h-full items-center justify-between">
                <div className="flex items-center gap-10">
                    <Link href="/" className="flex items-center space-x-2" onClick={(e) => {
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}>
                        <span className="text-xl font-extrabold text-foreground tracking-tight">Tender <span className="text-primary">Titan</span></span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center gap-6">
                        {navLinks.map((item) => (
                            <a
                                key={item.title}
                                href={item.href}
                                onClick={(e) => handleScrollTo(e, item.href)}
                                className={cn(
                                    "text-sm font-bold transition-colors duration-300 relative",
                                    activeSection === item.href.substring(1)
                                        ? "text-primary"
                                        : "text-muted-foreground/80 hover:text-primary"
                                )}
                            >
                                {item.title}
                                {activeSection === item.href.substring(1) && (
                                    <span className="absolute -bottom-[26px] left-0 right-0 h-[2px] bg-primary animate-in fade-in zoom-in duration-300" />
                                )}
                            </a>
                        ))}
                    </nav>
                </div>

                {/* Right Side Actions */}
                <div className="hidden md:flex items-center gap-6">
                    <Button variant="ghost" className="text-sm font-bold text-muted-foreground hover:text-primary" asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button variant="default" className="bg-primary hover:bg-primary/90 text-white font-bold h-10 px-6 rounded-lg shadow-lg shadow-primary/20 transition-all duration-300 active:scale-95" asChild>
                        <Link href="/register">Request Demo</Link>
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 xl:hidden">
                    <Button variant="ghost" size="icon" className="text-foreground">
                        <Menu className="h-6 w-6" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
