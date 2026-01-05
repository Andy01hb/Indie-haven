import { NextResponse } from 'next/server'
import { prisma } from "@/lib/prisma"

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            where: {
                isAvailable: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })

        // Transform Decimal to number for JSON serialization
        const formattedProducts = products.map(product => ({
            ...product,
            costPrice: Number(product.costPrice),
            sellingPrice: Number(product.sellingPrice),
            price: Number(product.sellingPrice) // Alias for frontend compatibility
        }))

        return NextResponse.json(formattedProducts)
    } catch (error) {
        console.error('Failed to fetch products:', error)
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        )
    }
}
