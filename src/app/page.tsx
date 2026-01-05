"use client"

import Link from "next/link"
import { ArrowRight, Zap, Shield, Heart } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { GameCard } from "@/components/ui/GameCard"
import { mockGames } from "@/lib/mockData"

export default function Home() {
  return (
    <div className="flex flex-col gap-10 pb-20">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-cyan-900)_0%,_transparent_70%)] opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-magenta-900/10 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 mr-2 animate-pulse" />
            New Collection Dropped
          </div>

          <h1 className="font-orbitron text-5xl font-black leading-tight tracking-tight sm:text-7xl lg:text-8xl">
            DISCOVER THE <br />
            <span className="bg-gradient-to-r from-cyan-400 via-magenta-500 to-gold-500 bg-clip-text text-transparent text-glow">
              INDIE UNIVERSE
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-light-300 sm:text-xl">
            The ultimate destination for curated indie gems. Support developers directly and discover your next favorite game.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/catalog">
              <Button size="lg" className="group min-w-[200px]">
                Browse Store
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="secondary" size="lg" className="min-w-[200px]">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-orbitron text-3xl font-bold text-light-50">Trending Now</h2>
            <p className="mt-2 text-light-400">Top rated games by our community this week</p>
          </div>
          <Link href="/catalog">
            <Button variant="ghost" className="hidden sm:flex">View All</Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockGames.map((game) => (
            <GameCard
              key={game.id}
              {...game}
              onAddToCart={() => console.log("Added to cart:", game.id)}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:hidden">
          <Link href="/catalog">
            <Button variant="ghost">View All Games</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-dark-800/50 py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 bg-dark-900/50 backdrop-blur-sm hover:border-cyan-500/30 transition-colors">
              <div className="mb-4 rounded-full bg-cyan-500/10 p-4 text-cyan-400">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="mb-2 font-orbitron text-xl font-bold">Instant Delivery</h3>
              <p className="text-light-400">Get your keys immediately after purchase. No waiting, just gaming.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 bg-dark-900/50 backdrop-blur-sm hover:border-magenta-500/30 transition-colors">
              <div className="mb-4 rounded-full bg-magenta-500/10 p-4 text-magenta-400">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="mb-2 font-orbitron text-xl font-bold">Support Devs</h3>
              <p className="text-light-400">We take a smaller cut than major platforms, so developers earn more.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 bg-dark-900/50 backdrop-blur-sm hover:border-gold-500/30 transition-colors">
              <div className="mb-4 rounded-full bg-gold-500/10 p-4 text-gold-500">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="mb-2 font-orbitron text-xl font-bold">Verified Games</h3>
              <p className="text-light-400">Every game is hand-picked and verified for quality and performance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
