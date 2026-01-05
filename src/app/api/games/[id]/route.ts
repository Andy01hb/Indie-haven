import { NextResponse } from 'next/server'
import { prisma } from "@/lib/prisma"

interface Props {
    params: Promise<{
        id: string
    }>
}

export async function GET(
    request: Request,
    { params }: Props
) {
    try {
        const { id } = await params

        const product = await prisma.product.findUnique({
            where: {
                id: id
            }
        })

        if (!product) {
            return NextResponse.json(
                { error: 'Product not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            ...product,
            costPrice: Number(product.costPrice),
            sellingPrice: Number(product.sellingPrice),
            price: Number(product.sellingPrice)
        })
    } catch (error) {
        console.error('Failed to fetch product:', error)
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        )
    }
}
