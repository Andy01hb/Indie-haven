# IndieHaven 🎮

> Your cozy corner for indie games, puzzles, and relaxing digital experiences.

## About

IndieHaven is an e-commerce platform specializing in indie cozy games and puzzle titles. We curate a selection of games perfect for unwinding after a long day.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS + shadcn/ui
- **Database:** PostgreSQL (Prisma ORM)
- **Authentication:** NextAuth.js v5
- **Payments:** Stripe
- **Email:** Resend
- **Testing:** Vitest + Playwright
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+ installed
- PostgreSQL database (local or cloud)
- npm or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd indiehaven
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env.local
   # Edit .env.local with your actual values
   ```

4. **Setup database**

   ```bash
   # Push schema to database
   npm run db:push

   # (Optional) Seed with sample data
   npm run db:seed
   ```

5. **Run development server**

   ```bash
   npm run dev
   ```

6. **Open** [http://localhost:3000](http://localhost:3000)

## Development Workflow

### Branch Strategy

```
main (production)
  ↑
staging (pre-production)
  ↑
develop (integration)
  ↑
feature/* (your work)
```

### Creating a Feature

```bash
# Start from develop
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/my-feature

# Make changes, commit often
git add .
git commit -m "feat(scope): description"

# Push to remote
git push origin feature/my-feature

# Create Pull Request on GitHub
```

### Commit Message Format

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

**Examples:**

```bash
feat(auth): add user registration
fix(checkout): prevent duplicate orders
docs(readme): update installation steps
```

## Available Scripts

### Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

### Code Quality

- `npm run lint` - Check for linting errors
- `npm run lint:fix` - Auto-fix linting errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Check TypeScript types

### Testing

- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate coverage report
- `npm run test:e2e` - Run E2E tests

### Database

- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:migrate:dev` - Create and apply migration
- `npm run db:seed` - Seed database with sample data

## Project Structure

```
indiehaven/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/              # Utilities and configurations
│   ├── services/         # Business logic
│   ├── hooks/            # Custom React hooks
│   └── types/            # TypeScript type definitions
├── prisma/
│   └── schema.prisma     # Database schema
├── tests/
│   ├── unit/             # Unit tests
│   ├── integration/      # Integration tests
│   └── e2e/              # End-to-end tests
└── public/               # Static assets
```

## Environment Variables

See `.env.example` for all required environment variables.

**Key variables:**

- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Secret for NextAuth.js
- `CW_CLIENT_ID` - CodesWholesale API client ID
- `STRIPE_SECRET_KEY` - Stripe secret key
- `RESEND_API_KEY` - Resend API key

## Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Write/update tests
4. Ensure all tests pass
5. Create a Pull Request
6. Wait for code review

## License

Private - All rights reserved

## Support

For questions or issues, contact the development team.

---

Built with ❤️ for indie game lovers
