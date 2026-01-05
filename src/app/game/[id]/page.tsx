import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Image from "next/image"
import { mockGames } from "@/lib/mockData"
import { AddToCartButton } from "@/components/cart/AddToCartButton"
import { Badge } from "lucide-react"

interface GamePageProps {
    params: Promise<{
        id: string
    }>
}

export default async function GamePage({ params }: GamePageProps) {
    const { id } = await params

    // Try finding in DB first
    let game = null
    try {
        const product = await prisma.product.findUnique({
            where: { id }
        })

        if (product) {
            game = {
                id: product.id,
                title: product.title,
                description: product.description,
                price: Number(product.sellingPrice),
                image: product.imageUrl || '',
                genre: product.tags[0] ? product.tags[0].charAt(0).toUpperCase() + product.tags[0].slice(1) : 'Indie',
                platform: [product.platform],
                rating: 5.0
            }
        }
    } catch (e) {
        console.error("Error fetching product:", e)
    }

    // Fallback to mock data if not found in DB (for dev/demo consistency)
    if (!game) {
        const mockGame = mockGames.find(g => g.id === id)
        if (mockGame) {
            game = mockGame
        }
    }

    if (!game) {
        notFound()
    }

    return (
        <div className="container mx-auto px-4 py-28 text-light-100">
            <div className="grid gap-12 lg:grid-cols-2">
                {/* Image Section */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-dark-800 shadow-[0_0_50px_rgba(0,217,255,0.15)]">
                    <Image
                        src={game.image}
                        alt={game.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60" />
                </div>

                {/* Details Section */}
                <div className="flex flex-col justify-center space-y-8">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400 border border-cyan-500/20">
                                {game.genre}
                            </span>
                            <span className="flex items-center gap-1 text-gold-500 text-sm font-medium">
                                ★ {game.rating.toFixed(1)}
                            </span>
                        </div>
                        <h1 className="font-orbitron text-4xl font-bold md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-light-50 to-light-400">
                            {game.title}
                        </h1>
                    </div>

                    <p className="text-lg text-light-300 leading-relaxed max-w-xl">
                        {game.description}
                    </p>

                    <div className="space-y-6 pt-8 border-t border-white/10">
                        <div className="flex items-end gap-4">
                            <span className="font-mono text-4xl font-bold text-gold-500">
                                ${game.price.toFixed(2)}
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-full max-w-xs">
                                <AddToCartButton item={game} showLabel={true} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm text-light-400">
                            <div>
                                <span className="block text-light-500 text-xs uppercase tracking-wider mb-1">Platform</span>
                                <div className="flex gap-2">
                                    {game.platform.map(p => (
                                        <span key={p} className="bg-dark-800 px-2 py-1 rounded border border-white/5">{p}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
