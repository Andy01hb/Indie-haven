"use client"

import * as React from "react"
import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useCartStore, CartItem } from "@/store/cart"

interface AddToCartButtonProps {
    item: CartItem
    showLabel?: boolean
}

export function AddToCartButton({ item, showLabel = false }: AddToCartButtonProps) {
    const addItem = useCartStore((state) => state.addItem)
    const items = useCartStore((state) => state.items)
    const [added, setAdded] = React.useState(false)

    const isInCart = items.some((i) => i.id === item.id)

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        addItem(item)
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    if (isInCart) {
        return (
            <Button
                size={showLabel ? "lg" : "icon"}
                variant="secondary"
                className={showLabel ? "w-full gap-2 border-green-500/50 text-green-400 bg-green-500/10" : "h-10 w-10 rounded-full border-green-500/50 text-green-400 hover:bg-green-500/20 hover:text-green-300 hover:border-green-500"}
                onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                }}
            >
                <Check className="h-4 w-4" />
                {showLabel && "In Cart"}
            </Button>
        )
    }

    return (
        <Button
            size={showLabel ? "lg" : "icon"}
            variant="secondary"
            className={showLabel ? "w-full gap-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500 hover:text-dark-900" : "h-10 w-10 rounded-full border-cyan-500/50 text-cyan-400 hover:bg-cyan-500 hover:text-dark-900 hover:border-transparent transition-all"}
            onClick={handleAdd}
        >
            <ShoppingCart className="h-4 w-4" />
            {showLabel && "Add to Cart"}
        </Button>
    )
}
