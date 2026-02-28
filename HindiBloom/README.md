# HindiBloom - Learn Hindi in 5 Minutes a Day 🌸

A modern, interactive web application for beginners and intermediate learners to master Hindi through daily lessons, spaced repetition, and engaging exercises.

## Features

### Core Learning Functionality
- **10 Beginner-Friendly Lessons** covering travel & life basics
  - Greetings & Farewells
  - Common Responses & Politeness
  - Introductions & Names
  - Basic Questions
  - Numbers 1–10
  - Expressing Wants & Needs
  - Ordering Food
  - Directions & Navigation
  - Time Expressions
  - Mini Dialogues

- **Flexible Script Display Toggle**
  - Devanagari (नमस्ते)
  - Transliteration (namaste)
  - Both (नमस्ते · namaste)
  - Toggle available everywhere

- **Exercise Types**
  - 📚 Vocabulary teaching (learn → audio → meaning)
  - 🎧 Multiple-choice listening
  - 🧩 Tile-building (arrange words)
  - ⌨️ Dictation (advanced)

- **Spaced Repetition (SM-2 Algorithm)**
  - Automatic smart scheduling
  - Error tracking & weak area analysis
  - Ease factor optimization

## Tech Stack

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: NextAuth.js

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL and NEXTAUTH_SECRET

# 3. Create database & seed content
npm run prisma:migrate
npm run prisma:seed

# 4. Start development
npm run dev
```

Open http://localhost:3000 to begin!

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Landing page
│   ├── auth/                     # Authentication
│   ├── home/                     # Dashboard
│   ├── lessons/[id]/             # Lesson player
│   ├── review/                   # Spaced repetition
│   ├── vocabulary/               # Word search
│   ├── api/                      # API endpoints
│   └── layout.tsx                # Root layout
├── components/                   # Reusable UI
│   ├── LessonPlayer.tsx         # Interactive lesson cards
│   ├── DisplayToggle.tsx        # Script toggle
│   ├── ContentDisplay.tsx       # Content display with audio
│   ├── Button.tsx, Card.tsx     # Base components
│   └── ...
├── lib/
│   ├── prisma.ts                # Prisma singleton
│   └── srs.ts                   # SM-2 algorithm
└── types/
    └── index.ts

prisma/
├── schema.prisma                # Database schema
└── seed.ts                      # Initial content
```

## Database Schema

- **User**: Accounts & preferences
- **Lesson**: Lesson metadata
- **LessonCard**: Individual cards (teach, mc_listen, tile_build, dictation)
- **Item**: Vocabulary (Devanagari, transliteration, meaning, audio)
- **ReviewState**: SM-2 state per user+item
- **AttemptLog**: Error tracking
- **UserLessonProgress**: Lesson completion tracking

## Usage

### For New Users
1. Sign up → Complete onboarding → Start Lesson 1
2. Tap through card-based lessons
3. Items auto-added to daily review queue
4. Practice spaced repetition

### For Returning Users
1. Login → View dashboard (streak, progress, reviews due)
2. Continue lessons or start new ones
3. Complete daily review queue
4. Browse vocabulary

### Always Available
- 🎨 **Display Toggle**: Switch between Devanagari, transliteration, or both
- 🔍 **Vocabulary Search**: Full-text search + category filters
- 📊 **Progress Dashboard**: Streak, lessons complete, items for review

## Development Commands

```bash
# Format & lint
npm run lint

# Build for production
npm run build
npm start

# Database management
npm run prisma:generate     # Generate Prisma client
npm run prisma:migrate      # Run migrations
npx prisma studio          # View database in GUI
```

## Spaced Repetition Algorithm

HindiBloom uses SM-2 with quality scale 0-5:
- **0-1**: Again (incorrect)
- **2**: Again (correct with difficulty)
- **3**: Good (correct after pause)
- **4-5**: Easy (quick or instant)

Intervals: 1d → 3d → 7d → 14d → (ease-based exponential)

## Deployment

Deploy to Vercel (recommended):
1. Push to GitHub
2. Connect Vercel
3. Set environment variables
4. Deploy (auto on push)

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection
- `NEXTAUTH_SECRET`: `openssl rand -base64 32`
- `NEXTAUTH_URL`: Production URL

## Future Features

- [ ] Speaking practice with audio comparison
- [ ] Advanced grammar levels
- [ ] Mobile app (React Native)
- [ ] Offline lesson caching
- [ ] Leaderboards & achievements
- [ ] Analytics dashboard

## Support & Contribution

Issues, suggestions, and contributions welcome! This is an open-source learning platform.

## License

MIT - Use freely for personal & educational projects.

---

**Happy learning!** 🌸 Start mastering Hindi in 5 minutes a day.


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
