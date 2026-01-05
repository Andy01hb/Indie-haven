"use server"

import { signIn } from "@/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

export async function loginAction(prevState: string | undefined, formData: FormData) {
    try {
        const email = formData.get("email")
        const password = formData.get("password")
        console.log("Attempting login for:", email)

        await signIn("credentials", {
            email,
            password,
            redirectTo: "/dashboard?welcome=true",
        })
    } catch (error) {
        const err = error as Error & { type?: string }
        console.log("Login error:", err.message, err.type)

        if (err.message.includes("CredentialsSignin") || err.type === "CredentialsSignin") {
            return "Invalid credentials."
        }
        throw error
    }
}

export async function socialLoginAction(provider: string) {
    await signIn(provider, { redirectTo: "/dashboard?welcome=true" })
}

export async function registerAction(prevState: string | undefined, formData: FormData) {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    if (!name || !email || !password) {
        throw new Error("Missing fields")
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    try {
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        })
    } catch (error) {
        console.error("Registration error:", error)
        // User might already exist, handling gracefully would involve returning error state
        return "User already exists or error occurred"
    }

    redirect("/login")
}
