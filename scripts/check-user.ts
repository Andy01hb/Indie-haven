import { prisma } from "../src/lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
    const email = "andyxdjajaja@gmail.com"
    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        console.log(`User ${email} NOT found!`)
    } else {
        console.log(`User ${email} found.`)
        console.log(`ID: ${user.id}`)
        console.log(`Password Hash: ${user.password}`)

        // Test comparing with the likely password (I can't see the user's input, but I can test the mechanism)
        // I will verify that the hash is valid at least.
        const isHashValid = user.password && user.password.startsWith("$2")
        console.log(`Hash appears valid structure: ${isHashValid}`)
    }

    // Verify hashing mechanism
    const testPass = "test123"
    const hash = await bcrypt.hash(testPass, 10)
    const compare = await bcrypt.compare(testPass, hash)
    console.log("Self-test bcrypt:", compare ? "PASS" : "FAIL")
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect())
