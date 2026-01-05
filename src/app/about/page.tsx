"use client"

import { Users, Target, Heart, Code2 } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="pb-20 pt-28">
            {/* Hero */}
            <section className="relative overflow-hidden py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="mb-6 font-orbitron text-5xl font-black text-light-50 md:text-7xl">
                        FOR GAMERS. <br />
                        <span className="text-cyan-500">BY GAMERS.</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-xl text-light-300">
                        Indie Haven is a sanctuary for independent developers and players who crave unique experiences beyond the mainstream.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="border-y border-white/5 bg-white/5 py-12">
                <div className="container mx-auto grid grid-cols-2 gap-8 px-4 text-center md:grid-cols-4">
                    <div>
                        <div className="mb-2 font-orbitron text-4xl font-bold text-gold-500">10k+</div>
                        <div className="text-sm font-medium uppercase tracking-wider text-light-400">Games</div>
                    </div>
                    <div>
                        <div className="mb-2 font-orbitron text-4xl font-bold text-magenta-500">500+</div>
                        <div className="text-sm font-medium uppercase tracking-wider text-light-400">Developers</div>
                    </div>
                    <div>
                        <div className="mb-2 font-orbitron text-4xl font-bold text-cyan-500">1M+</div>
                        <div className="text-sm font-medium uppercase tracking-wider text-light-400">Players</div>
                    </div>
                    <div>
                        <div className="mb-2 font-orbitron text-4xl font-bold text-light-50">24/7</div>
                        <div className="text-sm font-medium uppercase tracking-wider text-light-400">Support</div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="container mx-auto px-4 py-24">
                <div className="grid gap-16 md:grid-cols-2">
                    <div className="space-y-6">
                        <h2 className="font-orbitron text-3xl font-bold text-light-50">Our Mission</h2>
                        <p className="text-lg leading-relaxed text-light-300">
                            We started Indie Haven with a simple goal: to give independent creators a platform where their work is celebrated, not buried.
                        </p>
                        <p className="text-lg leading-relaxed text-light-300">
                            The gaming industry is becoming increasingly corporate. We believe the future of gaming lies in the hands of small, passionate teams who dare to innovate. We are here to bridge the gap between these creators and the millions of players looking for something new.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-dark-800 p-6 shadow-lg shadow-cyan-900/10">
                            <Target className="mb-4 h-8 w-8 text-cyan-500" />
                            <h3 className="mb-2 font-bold text-light-100">Curated Quality</h3>
                            <p className="text-sm text-light-400">We hand-pick every title to ensure quality over quantity.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-dark-800 p-6 shadow-lg shadow-magenta-900/10">
                            <Heart className="mb-4 h-8 w-8 text-magenta-500" />
                            <h3 className="mb-2 font-bold text-light-100">Dev Friendly</h3>
                            <p className="text-sm text-light-400">Fair revenue shares ensuring creators can keep creating.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-dark-800 p-6 shadow-lg shadow-gold-900/10">
                            <Users className="mb-4 h-8 w-8 text-gold-500" />
                            <h3 className="mb-2 font-bold text-light-100">Community First</h3>
                            <p className="text-sm text-light-400">Built around feedback and direct engagement.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-dark-800 p-6 shadow-lg shadow-light-900/10">
                            <Code2 className="mb-4 h-8 w-8 text-light-100" />
                            <h3 className="mb-2 font-bold text-light-100">Open Tech</h3>
                            <p className="text-sm text-light-400">Powered by modern web tech for speed and reliability.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="bg-dark-800/50 py-24">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="mb-12 font-orbitron text-3xl font-bold text-light-50">Meet the Team</h2>
                    <div className="flex flex-wrap justify-center gap-12">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group text-center">
                                <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full border-2 border-cyan-500/30 transition-all group-hover:border-cyan-500 group-hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]">
                                    <div className="h-full w-full bg-gradient-to-br from-dark-700 to-dark-900" />
                                </div>
                                <h3 className="font-orbitron font-bold text-light-100">Alex C.</h3>
                                <p className="text-sm text-cyan-400">Founder & Lead Dev</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
