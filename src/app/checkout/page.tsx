"use client"

import { CreditCard, Lock } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useCartStore } from "@/store/cart"
import Image from "next/image"
import * as React from "react"

export default function CheckoutPage() {
    const items = useCartStore((state) => state.items)
    const [hydrated, setHydrated] = React.useState(false)

    React.useEffect(() => {
        setHydrated(true)
    }, [])

    const subtotal = items.reduce((acc, item) => acc + item.price, 0)
    const tax = subtotal * 0.1
    const total = subtotal + tax

    if (!hydrated) return null

    return (
        <div className="container mx-auto px-4 pb-20 pt-28">
            <div className="mb-8 items-center gap-4 text-light-400 md:flex">
                <span className="text-cyan-400 font-medium">Cart</span>
                <span>/</span>
                <span className="text-light-100 font-medium">Checkout</span>
            </div>

            <div className="grid gap-12 lg:grid-cols-3">
                {/* Checkout Form */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Section 1: Email */}
                    <section className="space-y-4 rounded-2xl border border-white/10 bg-dark-800 p-6">
                        <h2 className="font-orbitron text-xl font-bold text-light-100">Contact Information</h2>
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-light-300">Email Address</label>
                                <Input placeholder="you@example.com" />
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded border border-white/20 bg-dark-900" />
                                <span className="text-sm text-light-400">Email me with news and offers</span>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Payment */}
                    <section className="space-y-4 rounded-2xl border border-white/10 bg-dark-800 p-6">
                        <h2 className="font-orbitron text-xl font-bold text-light-100">Payment Method</h2>

                        <div className="space-y-4">
                            <div className="rounded-xl border border-cyan-500/50 bg-cyan-500/5 p-4 flex items-center gap-4">
                                <CreditCard className="h-5 w-5 text-cyan-500" />
                                <span className="font-medium text-light-100">Credit Card</span>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2 col-span-2">
                                    <label className="text-sm font-medium text-light-300">Card Number</label>
                                    <Input placeholder="0000 0000 0000 0000" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-light-300">Expiration</label>
                                    <Input placeholder="MM / YY" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-light-300">CVC</label>
                                    <Input placeholder="123" />
                                </div>
                            </div>
                        </div>
                    </section>

                    <Button size="lg" className="w-full h-16 text-lg shadow-[0_0_30px_rgba(0,217,255,0.4)]">
                        Pay ${total.toFixed(2)}
                    </Button>

                    <div className="flex items-center justify-center gap-2 text-sm text-light-500">
                        <Lock className="h-3 w-3" />
                        <span>Payments are secure and encrypted</span>
                    </div>
                </div>

                {/* Sidebar Summary */}
                <div className="h-fit rounded-2xl border border-white/10 bg-dark-900 p-6">
                    <h2 className="mb-6 font-orbitron text-lg font-bold text-light-100">In Your Cart</h2>
                    <div className="space-y-4 border-b border-white/5 pb-6 mb-6">
                        {items.length === 0 && <p className="text-light-400">Your cart is empty.</p>}
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="h-16 w-12 rounded bg-dark-800 overflow-hidden relative shrink-0">
                                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                                </div>
                                <div>
                                    <p className="font-medium text-light-200 line-clamp-1">{item.title}</p>
                                    <p className="text-sm text-gold-500 font-mono">${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-light-400">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-light-400">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-light-100 pt-4 border-t border-white/5">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
