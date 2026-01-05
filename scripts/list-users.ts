import { prisma } from "../src/lib/prisma"

async function main() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            name: true,
            createdAt: true
        }
    })

    console.log("Total users:", users.length)
    console.log("Users:")
    users.forEach(u => {
        console.log(`  - ${u.email} (${u.name}) - Created: ${u.createdAt}`)
    })
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect())
