"use client"

import Link from "next/link"
import { Gamepad2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { registerAction } from "@/app/login/actions"
import { useActionState } from "react"

export default function RegisterPage() {
    const [errorMessage, formAction, isPending] = useActionState(registerAction, undefined)
    return (
        <div className="flex min-h-[calc(100vh-80px)] items-center justify-center py-12 px-4 pt-28">
            <div className="w-full max-w-md space-y-8 rounded-2xl border border-white/10 bg-dark-800 p-8 shadow-[0_0_50px_rgba(255,0,255,0.1)]">
                <div className="flex flex-col items-center justify-center text-center">
                    <Link href="/" className="mb-6 flex items-center gap-2 font-orbitron text-3xl font-bold text-light-50">
                        <Gamepad2 className="h-10 w-10 text-magenta-500" />
                        <span>INDIE<span className="text-magenta-500">HAVEN</span></span>
                    </Link>
                    <h2 className="font-orbitron text-2xl font-bold text-light-100">Create Account</h2>
                    <p className="mt-2 text-sm text-light-400">Join the revolution</p>
                </div>

                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <Input name="name" type="text" placeholder="Username" className="bg-dark-900 border-white/10" required />
                    </div>
                    <div className="space-y-2">
                        <Input name="email" type="email" placeholder="Email address" className="bg-dark-900 border-white/10" required />
                    </div>
                    <div className="space-y-2">
                        <Input name="password" type="password" placeholder="Password" className="bg-dark-900 border-white/10" required />
                    </div>

                    {errorMessage && (
                        <p className="text-red-500 text-sm">{errorMessage}</p>
                    )}

                    <Button className="w-full bg-gradient-to-r from-magenta-500 to-cyan-500 hover:shadow-[0_0_20px_rgba(255,0,255,0.5)]" size="lg" type="submit" disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isPending ? "Signing Up..." : "Sign Up"}
                    </Button>
                </form>

                <p className="text-center text-sm text-light-400">
                    Already have an account?{" "}
                    <Link href="/login" className="font-medium text-magenta-500 hover:text-magenta-400">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    )
}
