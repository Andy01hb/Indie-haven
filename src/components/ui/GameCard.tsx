"use client"

import * as React from "react"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { Button } from "./Button"
import { cn } from "@/lib/utils"
import { AddToCartButton } from "@/components/cart/AddToCartButton"

interface GameCardProps {
    id: string
    title: string
    price: number
    image: string
    genre?: string
    className?: string
    onAddToCart?: (id: string) => void
}

import Link from "next/link"

// ... imports remain the same

export function GameCard({
    id,
    title,
    price,
    image,
    genre,
    className,
    onAddToCart,
}: GameCardProps) {
    return (
        <Link
            href={`/game/${id}`}
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl bg-dark-800 border border-dark-600 transition-all duration-300 hover:scale-[1.02] hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(0,217,255,0.15)]",
                className
            )}
        >
            {/* Image Container with Gradient Overlay */}
            <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-80" />

                {/* Genre Badge */}
                {genre && (
                    <div className="absolute top-3 right-3 rounded-full bg-dark-900/80 px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur-sm border border-cyan-900/50">
                        {genre}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-1 font-orbitron text-lg font-bold text-light-50 group-hover:text-cyan-300 transition-colors line-clamp-1">
                    {title}
                </h3>


                <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex flex-col">
                        <span className="text-xs text-light-400">Price</span>
                        <span className="font-mono text-lg font-bold text-gold-500">
                            ${price.toFixed(2)}
                        </span>
                    </div>

                    <AddToCartButton item={{ id, title, price, image, genre: genre || 'Indie' }} />
                </div>
            </div>
        </Link>
    )
}
