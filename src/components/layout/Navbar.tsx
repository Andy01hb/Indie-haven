"use client"

import * as React from "react"
import Link from "next/link"
import { ShoppingCart, User, Menu, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useCartStore } from "@/store/cart"
import { useSession, signOut } from "next-auth/react"

export function Navbar() {
    const { data: session } = useSession()
    const [scrolled, setScrolled] = React.useState(false)
    const items = useCartStore((state) => state.items)
    const [isAnimating, setIsAnimating] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    React.useEffect(() => {
        if (items.length > 0) {
            setIsAnimating(true)
            const timer = setTimeout(() => setIsAnimating(false), 300)
            return () => clearTimeout(timer)
        }
    }, [items.length])

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300",
                scrolled
                    ? "bg-dark-900/80 backdrop-blur-md border-b border-white/5 shadow-lg"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 font-orbitron text-2xl font-bold text-light-50 hover:text-cyan-400 transition-colors group"
                >
                    <Gamepad2 className="h-8 w-8 text-cyan-500 group-hover:drop-shadow-[0_0_8px_rgba(0,217,255,0.6)] transition-all" />
                    <span className="tracking-tight">
                        INDIE<span className="text-cyan-500">HAVEN</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/catalog" className="text-light-200 hover:text-cyan-400 font-medium transition-colors hover:drop-shadow-[0_0_5px_rgba(0,217,255,0.4)]">
                        Store
                    </Link>
                    <Link href="/about" className="text-light-200 hover:text-cyan-400 font-medium transition-colors hover:drop-shadow-[0_0_5px_rgba(0,217,255,0.4)]">
                        About
                    </Link>
                    <Link href="/community" className="text-light-200 hover:text-cyan-400 font-medium transition-colors hover:drop-shadow-[0_0_5px_rgba(0,217,255,0.4)]">
                        Community
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="hidden sm:flex relative" asChild>
                        <Link href="/cart">
                            <ShoppingCart
                                className={cn(
                                    "h-5 w-5 transition-transform",
                                    isAnimating && "scale-125 text-magenta-500"
                                )}
                            />
                            {items.length > 0 && (
                                <span className={cn(
                                    "absolute top-1 right-1 h-2 w-2 rounded-full bg-magenta-500 shadow-[0_0_5px_#ff00ff]",
                                    isAnimating && "animate-ping"
                                )} />
                            )}
                        </Link>
                    </Button>

                    <div className="hidden sm:flex">
                        {session ? (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/dashboard"
                                    className="text-sm font-medium text-light-200 hover:text-cyan-400 transition-colors"
                                >
                                    {session.user?.name}
                                </Link>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="gap-2"
                                    onClick={() => signOut()}
                                >
                                    <User className="h-4 w-4" />
                                    Sign Out
                                </Button>
                            </div>
                        ) : (
                            <Button variant="secondary" size="sm" className="gap-2" asChild>
                                <Link href="/login">
                                    <User className="h-4 w-4" />
                                    Sign In
                                </Link>
                            </Button>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-6 w-6" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
