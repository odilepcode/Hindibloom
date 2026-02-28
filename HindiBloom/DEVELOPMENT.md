# HindiBloom Development Guide

This document provides setup instructions and architecture details for developers.

## Environment Setup

### 1. Database Setup

#### Option A: Supabase (Recommended for Production)
```bash
# Sign up at https://supabase.com
# Create a new project
# Copy the connection string from Project Settings > Database > Connection Pooling > URI
POSTGRES_PRISMA_URL="postgresql://[user]:[password]@[host]:[port]/[database]"
```

#### Option B: Neon (PostgreSQL Cloud)
```bash
# Sign up at https://neon.tech
# Create a new database
# Copy the connection string
POSTGRES_PRISMA_URL="postgresql://[user]:[password]@[host]/[database]"
```

#### Option C: Local PostgreSQL
```bash
# Install PostgreSQL locally
# Create a database
createdb hindibloom

# Set up .env.local
DATABASE_URL="postgresql://[user]:[password]@localhost:5432/hindibloom"
```

### 2. Environment Variables

Create `.env.local`:
```
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
NEXTAUTH_URL="http://localhost:3000"

# Optional: OAuth (sign up at respective portals if using)
# GITHUB_ID=""
# GITHUB_SECRET=""
# GOOGLE_ID=""
# GOOGLE_SECRET=""
```

### 3. Initialize Database

```bash
# Create tables
npm run prisma:migrate

# Populate with 10 lessons + 100+ vocabulary items
npm run prisma:seed
```

## Architecture Overview

### Authentication Flow
1. User signs up → POST /api/auth/signup
2. Password hashed with bcryptjs
3. User created in database
4. Redirects to login
5. Login uses NextAuth Credentials provider
6. JWT session token created
7. `useSession()` provides user context throughout app

### Lesson Flow
1. Lesson page (GET /lessons) → shows all 10 lessons
2. Start lesson → GET /api/lessons/[id]
3. Fetch lesson with cards from database
4. LessonPlayer component renders cards sequentially
5. Card types: teach_vocab, mc_listen, tile_build, dictation
6. On completion → items added to user's ReviewState

### Spaced Repetition Flow
1. Lesson complete → ReviewState entries created for each item
2. Daily: GET /api/review → fetch items with dueAt <= now
3. User reviews items (Again / Hard / Good / Easy)
4. SM-2 algorithm recalculates: ease, nextInterval, dueDate
5. POST /api/review → updates ReviewState + logs attempt
6. Error tracking for weak area analysis (future feature)

### Display Toggle
- Stored in component state (can persist to user preferences later)
- Affects display of all content across lessons, review, vocabulary
- Three modes: devanagari | transliteration | both
- Renders in ContentDisplay component

## Key Components

### LessonPlayer.tsx
Main card-based lesson interface:
- Renders different card types
- Handles user interactions (tap, select, type)
- Updates progress
- Integrates display toggle

### DisplayToggle.tsx
Script mode switcher (हि / hi / हि/hi)

### ContentDisplay.tsx
Renders content with:
- Devanagari script
- Transliteration
- English meaning
- Audio player

## Data Flow

```
HomePage
  → Dashboard (streak, lessons, due items)
  
  → Lessons
    → LessonDetail (GET /api/lessons/[id])
    → LessonPlayer (render cards)
    → On complete: create ReviewState entries
  
  → Review (GET /api/review)
    → Flashcard review flow
    → POST /api/review (record response)
    → SM-2 state update
  
  → Vocabulary (GET /api/vocabulary)
    → Search + filter
    → Display all items with toggle
```

## Database Relationships

```
User
  ├── LessonProgress (many)
  ├── ReviewState (many)
  │   └── Item (one)
  └── AttemptLog (many)
      └── Item (one)

Lesson
  ├── LessonCard (many)
  │   └── Item (one)
  └── UserProgress (many)

Item
  ├── LessonCard (many)
  ├── ReviewState (many)
  └── AttemptLog (many)
```

## Common Tasks

### Add a New Lesson

1. Add lesson data to `prisma/seed.ts` under `contentData` array
2. Include lesson metadata and 5-10 vocabulary items
3. Run `npx prisma migrate reset` to reseed
4. Items automatically get teach_vocab and mc_listen cards

### Add Audio Files

1. Upload MP3s to Supabase Storage or S3
2. Get public URLs
3. Add `audioUrl` to items in seed data
4. Audio will appear on every card

### Track Error Categories

Current categories: script, meaning, word_order, postposition, gender

To expand:
1. Update AttemptLog schema in `prisma/schema.prisma`
2. Modify error logging in `/api/review` route
3. Build dashboard to aggregate errors by type

### Implement Settings Page

1. Create `/app/settings/page.tsx`
2. Fetch user preferences (daily goal, display mode)
3. Update via `POST /api/user/preferences`
4. Call `session.update()` after changes

## Testing

### Manual Testing Checklist
- [ ] Sign up works
- [ ] Login works
- [ ] Onboarding saves preferences
- [ ] Lesson cards render correctly
- [ ] Display toggle affects all content
- [ ] Audio plays
- [ ] Review records responses
- [ ] SM-2 intervals update correctly
- [ ] Vocabulary search works
- [ ] Tags filter correctly

### Browser DevTools
- Check Network tab for API calls
- Check Application > Cookies for auth token
- Use Prisma Studio to inspect database

### Database Inspection
```bash
npx prisma studio
# Opens GUI at http://localhost:5555
```

## Performance Optimization (Future)

- [ ] Cache lesson cards in Redis
- [ ] Lazy load vocabulary items
- [ ] Compress audio files (MP3 → AAC)
- [ ] Pre-load next lesson cards
- [ ] Optimize database queries with indexes

## Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrated in production
- [ ] Seed run on production database
- [ ] Auth secret is secure random string
- [ ] NEXTAUTH_URL matches domain
- [ ] Audio URLs are public & accessible
- [ ] Test sign up / login flow
- [ ] Test lesson playback
- [ ] Test review system

## Troubleshooting

### Database Connection Error
```bash
# Check .env.local has correct DATABASE_URL
# Verify database is running
# Try: npm run prisma:migrate again
```

### Session Not Persisting
```bash
# Verify NEXTAUTH_SECRET is set
# Check cookies in DevTools
# Restart dev server: npm run dev
```

### Lesson Cards Not Loading
```bash
# Check /api/lessons/[id] returns data
# Verify cards exist in database (Prisma Studio)
# Check console for errors
```

### Vocabulary Not Showing
```bash
# Verify items seeded: prisma studio > Item table
# Check query params in API call
# Test search without filters first
```

## Further Reading

- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js](https://next-auth.js.org)
- [Next.js App Router](https://nextjs.org/docs/app)
- [SM-2 Algorithm](https://en.wikipedia.org/wiki/Spaced_repetition#SM-2)
