import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting seed...')

    // Cleanup existing data
    await prisma.orderItem.deleteMany()
    await prisma.order.deleteMany()
    await prisma.product.deleteMany()

    // Mock Products (matching src/lib/mockData.ts style)
    const products = [
        {
            cwProductId: 'mock-001',
            title: 'Neon Ascension: Cyber Protocol',
            description: 'A lightning-fast roguelike platformer where every pixel pulses with neon energy. Hack your way through the corporate mainframe in this adrenaline-fueled adventure.',
            price: 19.99,
            image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=900&auto=format&fit=crop',
            genre: 'Platformer',
            platform: 'Steam'
        },
        {
            cwProductId: 'mock-002',
            title: 'Cyber Drifter',
            description: 'High-octane racing through procedurally generated synthwave cityscapes. Customize your hover-car and drift to the beat of an original retrowave soundtrack.',
            price: 14.99,
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop',
            genre: 'Racing',
            platform: 'Steam'
        },
        {
            cwProductId: 'mock-003',
            title: 'Pixel Warriors Arena',
            description: 'Classic arcade beat-em-up action with a modern twist. Team up with friends in 4-player local co-op and fight through waves of cyberpunk thugs.',
            price: 9.99,
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=900&auto=format&fit=crop',
            genre: 'Action',
            platform: 'Steam'
        },
        {
            cwProductId: 'mock-004',
            title: 'Void Glitch',
            description: 'A mysterious puzzle game set in a glitching simulation. Manipulate the corrupted code of the world to solve mind-bending puzzles.',
            price: 12.99,
            image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=900&auto=format&fit=crop',
            genre: 'Puzzle',
            platform: 'Steam'
        },
        {
            cwProductId: 'mock-005',
            title: 'Synth Strategy',
            description: 'Turn-based tactical combat in a virtual reality grid. Command your units and outsmart the AI in this strategic deep-dive.',
            price: 24.99,
            image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=900&auto=format&fit=crop',
            genre: 'Strategy',
            platform: 'Steam'
        }
    ]

    for (const p of products) {
        await prisma.product.create({
            data: {
                cwProductId: p.cwProductId,
                title: p.title,
                description: p.description,
                costPrice: p.price * 0.7, // 70% of selling price
                sellingPrice: p.price,
                stock: 100,
                isAvailable: true,
                imageUrl: p.image,
                coverImageUrl: p.image,
                platform: p.platform,
                region: 'Global',
                tags: [p.genre.toLowerCase(), 'indie'],
                developer: 'Neon Indies',
                publisher: 'Indie Haven'
            }
        })
        console.log(`Created product: ${p.title}`)
    }

    console.log('✅ Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
