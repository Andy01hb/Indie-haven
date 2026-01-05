import Link from "next/link"
import { Gamepad2, Twitter, Github, Youtube } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

export function Footer() {
    return (
        <footer className="w-full border-t border-white/5 bg-dark-900 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 font-orbitron text-xl font-bold text-light-50"
                        >
                            <Gamepad2 className="h-6 w-6 text-cyan-500" />
                            <span>INDIE<span className="text-cyan-500">HAVEN</span></span>
                        </Link>
                        <p className="text-sm text-light-400 max-w-xs">
                            The premier destination for indie game discoveries. Curated gems, direct from developers to you.
                        </p>
                    </div>

                    {/* Links Column 1 */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-orbitron font-bold text-light-100">Platform</h3>
                        <div className="flex flex-col gap-2">
                            <Link href="/catalog" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">Browse Games</Link>
                            <Link href="/new" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">New Arrivals</Link>
                            <Link href="/deals" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">Special Deals</Link>
                        </div>
                    </div>

                    {/* Links Column 2 */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-orbitron font-bold text-light-100">Support</h3>
                        <div className="flex flex-col gap-2">
                            <Link href="/help" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">Help Center</Link>
                            <Link href="/developers" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">For Developers</Link>
                            <Link href="/legal" className="text-sm text-light-400 hover:text-cyan-400 transition-colors">Privacy Policy</Link>
                        </div>
                    </div>

                    {/* Newsletter Column */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-orbitron font-bold text-light-100">Stay Updated</h3>
                        <div className="flex flex-col gap-3">
                            <p className="text-sm text-light-400">Get the latest indie drops straight to your inbox.</p>
                            <div className="flex gap-2">
                                <Input placeholder="Enter your email" className="h-10 text-sm" />
                                <Button size="sm" variant="secondary" className="px-3">Join</Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
                    <p className="text-xs text-light-500">
                        © 2026 IndieHaven. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-light-500 hover:text-cyan-400 transition-colors">
                            <Twitter className="h-5 w-5" />
                        </a>
                        <a href="#" className="text-light-500 hover:text-cyan-400 transition-colors">
                            <Github className="h-5 w-5" />
                        </a>
                        <a href="#" className="text-light-500 hover:text-cyan-400 transition-colors">
                            <Youtube className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
