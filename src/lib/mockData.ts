export interface Game {
    id: string
    title: string
    description: string
    price: number
    image: string
    genre: string
    platform: string[]
    rating: number
}

// Using placeholder images from unsplash or similar services that support gaming themes
// In a real app these would be real assets
export const mockGames: Game[] = [
    {
        id: "1",
        title: "Neon Ascension: Zero",
        description: "Navigate a cyberpunk vertical city in this platformer with roguelike elements. Master the gravity hook mechanics to ascend.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=900&auto=format&fit=crop",
        genre: "Platformer",
        platform: ["PC", "Mac"],
        rating: 4.8
    },
    {
        id: "2",
        title: "Cyber Drifter",
        description: "High-octane racing through synthesized highways. Customize your vehicle and dominate the leaderboards.",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop",
        genre: "Racing",
        platform: ["PC"],
        rating: 4.5
    },
    {
        id: "3",
        title: "Pixel Warriors",
        description: "Classic beat-em-up action with modern RPG progression. Team up with friends in 4-player co-op.",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=900&auto=format&fit=crop",
        genre: "Action",
        platform: ["PC", "Linux"],
        rating: 4.2
    },
    {
        id: "4",
        title: "Synthwave Tactics",
        description: "Turn-based strategy game set in a retro-futuristic world. Command your squad of hackers and drones.",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=900&auto=format&fit=crop",
        genre: "Strategy",
        platform: ["PC"],
        rating: 4.7
    },
    {
        id: "5",
        title: "Void Scavenger",
        description: "Explore abandoned space stations to find loot while avoiding the horrors that lurk in the dark.",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1614720180523-05b38a7e0ed0?q=80&w=900&auto=format&fit=crop",
        genre: "Survival",
        platform: ["PC"],
        rating: 4.3
    },
    {
        id: "6",
        title: "Retro Quest Legacy",
        description: "An homage to 16-bit JRPGs. Experience an epic story of light vs darkness with a revolutionary combat system.",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=900&auto=format&fit=crop",
        genre: "RPG",
        platform: ["PC", "Switch"],
        rating: 4.9
    }
]
