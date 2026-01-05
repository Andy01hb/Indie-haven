import { prisma } from "@/lib/prisma"

import * as React from "react"
import { Search, Filter, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { GameCard } from "@/components/ui/GameCard"
import { mockGames } from "@/lib/mockData"



export default async function CatalogPage() {
    const products = await prisma.product.findMany({
        where: { isAvailable: true },
        orderBy: { createdAt: 'desc' }
    })

    // Map Prisma Product to Game interface
    const games = products.map(p => ({
        id: p.id,
        title: p.title,
        price: Number(p.sellingPrice),
        image: p.imageUrl || '',
        genre: p.tags[0] ? p.tags[0].charAt(0).toUpperCase() + p.tags[0].slice(1) : 'Indie',
        rating: 5.0, // Default for now
        platform: [p.platform],
        description: p.description
    }))
    return (
        <div className="container mx-auto px-4 pt-28 pb-8">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="font-orbitron text-3xl font-bold md:text-4xl">CATALOG</h1>
                    <p className="text-light-400">Explore our collection of hand-picked indie titles</p>
                </div>

                <div className="flex w-full md:w-auto gap-2">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-light-500" />
                        <Input placeholder="Search games..." className="pl-10" />
                    </div>
                    <Button variant="secondary" size="icon" className="md:hidden">
                        <Filter className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="flex gap-8">
                {/* Sidebar Filters (Desktop) */}
                <aside className="hidden w-64 flex-col gap-8 md:flex">
                    <div className="space-y-4">
                        <h3 className="font-orbitron font-bold text-lg flex items-center gap-2">
                            <SlidersHorizontal className="h-4 w-4" /> Filters
                        </h3>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="font-medium text-cyan-400 text-sm uppercase tracking-wider">Genres</h4>
                                <div className="flex flex-col gap-2">
                                    {["Action", "Adventure", "RPG", "Strategy", "Simulation", "Sports"].map((genre) => (
                                        <label key={genre} className="flex items-center gap-2 cursor-pointer group">
                                            <div className="h-4 w-4 rounded border border-white/20 bg-dark-800 group-hover:border-cyan-500 transition-colors" />
                                            <span className="text-light-300 text-sm group-hover:text-light-100 transition-colors">{genre}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-white/5">
                                <h4 className="font-medium text-cyan-400 text-sm uppercase tracking-wider">Price</h4>
                                <div className="flex flex-col gap-2">
                                    {["Under $10", "$10 - $20", "$20 - $40", "$40+"].map((price) => (
                                        <label key={price} className="flex items-center gap-2 cursor-pointer group">
                                            <div className="h-4 w-4 rounded-full border border-white/20 bg-dark-800 group-hover:border-magenta-500 transition-colors" />
                                            <span className="text-light-300 text-sm group-hover:text-light-100 transition-colors">{price}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Grid */}
                <div className="flex-1">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {games.map((game) => (
                            <GameCard
                                key={game.id}
                                {...game}
                            // onAddToCart is a client action, we might need a client wrapper for the card or remove the prop for now in server list
                            />
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}
