import { PrismaClient } from '@prisma/client';
import { URL } from 'url';

const prisma = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
});

async function main() {
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
        console.error('DATABASE_URL is not set');
        return;
    }

    try {
        const parsed = new URL(dbUrl);
        console.log(`Protocol: ${parsed.protocol}`);
        console.log(`Host: ${parsed.hostname}`);
        console.log(`Port: ${parsed.port}`);
        console.log(`Path: ${parsed.pathname}`);
        console.log(`Search: ${parsed.search}`);
    } catch (e) {
        console.log('Could not parse DATABASE_URL');
    }

    try {
        console.log('Testing connection with simple query...');
        const result = await prisma.$queryRaw`SELECT 1`;
        console.log('Query SELECT 1 result:', result);

        console.log('Counting users...');
        const count = await prisma.user.count();
        console.log('User count:', count);

        console.log('Creating test user...');
        try {
            const user = await prisma.user.create({
                data: {
                    email: `test-${Date.now()}@example.com`,
                    name: 'Test Connectivity',
                    password: 'hashedpassword'
                }
            });
            console.log('Created user:', user.id);

            // clean up
            await prisma.user.delete({ where: { id: user.id } });
            console.log('Deleted test user');
        } catch (createError) {
            console.error('Create failed:', createError);
        }

    } catch (e) {
        console.error('Test failed:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
