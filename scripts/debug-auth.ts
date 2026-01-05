import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Connecting to database...');
    try {
        const userCount = await prisma.user.count();
        console.log(`Found ${userCount} users.`);

        const email = 'debug@example.com';
        const password = 'password123';

        // Check if user exists
        let user = await prisma.user.findUnique({
            where: { email },
        });

        if (user) {
            console.log(`User ${email} found.`);
            // Delete to reset state for testing creation if needed, but for now just check login
            if (user.password) {
                const match = await bcrypt.compare(password, user.password);
                console.log('Password match:', match);
                if (!match) {
                    console.log('Password does not match. Updating password...');
                    const hashedPassword = await bcrypt.hash(password, 10);
                    await prisma.user.update({
                        where: { email },
                        data: { password: hashedPassword }
                    });
                    console.log('Password updated.');
                }
            } else {
                console.log('User has no password set.');
            }
        } else {
            console.log(`User ${email} not found. Creating...`);
            const hashedPassword = await bcrypt.hash(password, 10);
            user = await prisma.user.create({
                data: {
                    email,
                    name: 'Debug User',
                    password: hashedPassword,
                },
            });
            console.log(`User created with id: ${user.id}`);
        }
    } catch (e) {
        console.error('Error:', e);

        // Log env var (safely)
        console.log('DATABASE_URL starts with:', process.env.DATABASE_URL ? process.env.DATABASE_URL.substring(0, 15) + '...' : 'undefined');
    } finally {
        await prisma.$disconnect();
    }
}

main();
