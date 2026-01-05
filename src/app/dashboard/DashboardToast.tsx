"use client"

import { useEffect, Suspense } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

function DashboardToastContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()
    const { toast } = useToast()

    useEffect(() => {
        if (searchParams.get("welcome") === "true") {
            toast({
                title: "Welcome back!",
                description: "You have successfully logged in.",
                variant: "success",
            })
            // Clean up the URL
            router.replace(pathname)
        }

        if (searchParams.get("registered") === "true") {
            toast({
                title: "Account Created!",
                description: "Welcome to IndieHaven. Start exploring!",
                variant: "success",
            })
            router.replace(pathname)
        }
    }, [searchParams, toast, pathname, router])

    return null
}

export function DashboardToast() {
    return (
        <Suspense fallback={null}>
            <DashboardToastContent />
        </Suspense>
    )
}
