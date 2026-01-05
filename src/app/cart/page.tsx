"use client"

import Link from "next/link"
import Image from "next/image"
import { Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useCartStore } from "@/store/cart"
import * as React from "react"

export default function CartPage() {
    const items = useCartStore((state) => state.items)
    const removeItem = useCartStore((state) => state.removeItem)
    const [hydrated, setHydrated] = React.useState(false)

    React.useEffect(() => {
        setHydrated(true)
    }, [])

    const subtotal = items.reduce((acc, item) => acc + item.price, 0)
    const tax = subtotal * 0.1
    const total = subtotal + tax

    if (!hydrated) return null // Prevent hydration mismatch

    return (
        <div className="container mx-auto px-4 pb-20 pt-28">
            <h1 className="mb-8 font-orbitron text-3xl font-bold text-light-50">Shopping Cart ({items.length})</h1>

            <div className="grid gap-12 lg:grid-cols-3">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.length === 0 && (
                        <div className="p-8 text-center border border-white/5 rounded-2xl bg-dark-800">
                            <p className="text-light-400">Your cart is empty.</p>
                            <Link href="/catalog" className="text-cyan-400 hover:underline mt-2 inline-block">Browse Games</Link>
                        </div>
                    )}
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 rounded-xl border border-white/5 bg-dark-800 p-4 transition-colors hover:border-white/10">
                            <div className="relative h-24 w-40 shrink-0 overflow-hidden rounded-lg bg-dark-900">
                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                            </div>

                            <div className="flex flex-1 flex-col justify-between">
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="font-orbitron font-bold text-light-100">{item.title}</h3>
                                        <p className="text-sm text-light-400">{item.genre}</p>
                                    </div>
                                    <p className="font-mono font-bold text-gold-500">${item.price.toFixed(2)}</p>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-light-400">
                                        <span>Digital Key</span>
                                        <span className="h-1 w-1 rounded-full bg-light-600" />
                                        <span>Instant Delivery</span>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" /> Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="h-fit space-y-6 rounded-2xl border border-white/10 bg-dark-800 p-6">
                    <h2 className="font-orbitron text-xl font-bold text-light-100">Order Summary</h2>

                    <div className="space-y-3 border-b border-white/5 pb-6">
                        <div className="flex justify-between text-light-300">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-light-300">
                            <span>Taxes (10%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="flex justify-between text-lg font-bold text-light-50">
                        <span>Total</span>
                        <span className="text-cyan-400">${total.toFixed(2)}</span>
                    </div>

                    <Link href="/checkout" className="block w-full">
                        <Button className="w-full gap-2 shadow-[0_0_20px_rgba(0,217,255,0.2)]">
                            Proceed to Checkout <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>

                    <p className="text-center text-xs text-light-500">
                        Secure checkout powered by Stripe
                    </p>
                </div>
            </div>
        </div>
    )
}
