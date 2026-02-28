# HindiBloom - Cloudflare Architecture Guide

This document explains how HindiBloom is architected for deployment on Cloudflare Pages with Cloudflare D1.

## System Architecture

```
┌─────────────────────────┐
│   Cloudflare Pages      │
│   (Frontend + API)      │
│  ┌───────────────────┐  │
│  │   Next.js 16      │  │
│  │  - App Router     │  │
│  │  - React 19       │  │
│  │  - Tailwind CSS   │  │
│  └───────────────────┘  │
└──────────┬──────────────┘
           │
           ├─→ ┌─────────────────────┐
           │   │  Cloudflare D1      │
           │   │  (SQLite Database)  │
           │   └─────────────────────┘
           │
           └─→ ┌─────────────────────┐
               │   NextAuth.js       │
               │  (Authentication)   │
               └─────────────────────┘
```

## Components Breakdown

### Frontend (Next.js Pages)

**Server Components** (rendered on Cloudflare):
- `app/page.tsx` - Landing page
- `app/auth/page.tsx` - Authentication page
- `app/onboarding/page.tsx` - User setup
- `app/home/page.tsx` - Dashboard
- `app/lessons/page.tsx` - Lessons list
- `app/lessons/[id]/page.tsx` - Lesson player
- `app/review/page.tsx` - Spaced repetition review
- `app/vocabulary/page.tsx` - Vocabulary browser

**Client Components** (interactive on user device):
- `components/DisplayToggle.tsx` - Language script toggle
- `components/LessonCard.tsx` - Individual card display
- `components/ProgressBar.tsx` - Visual progress indicator
- `components/ReviewQueue.tsx` - Items due for review
- `components/SearchBar.tsx` - Vocabulary search
- `components/VocabularyCard.tsx` - Vocabulary item display
- `components/Stats.tsx` - Learning statistics
- `components/DifficultyBadge.tsx` - Difficulty indicator
- `components/AudioButton.tsx` - Audio playback control

### API Endpoints (Serverless Functions)

All API routes run as Cloudflare Functions:

**Authentication Routes**:
- `POST /api/auth/signup` - User registration
  - Validates credentials
  - Hashes password with bcryptjs
  - Creates user in D1
  - Returns authentication token

**Learning Routes**:
- `GET /api/lessons/[id]` - Fetch lesson with lesson cards
  - Queries D1 for lesson
  - Returns cards with Hindi content
  - No full-text search (D1 limitation)

**Review Routes**:
- `GET /api/review` - Get items due for review
  - Calls SM-2 algorithm
  - Returns sorted list by priority
- `POST /api/review` - Submit review response
  - Updates SM-2 state
  - Stores attempt in AttemptLog
  - Recalculates next review date

**Vocabulary Routes**:
- `GET /api/vocabulary` - Search and filter
  - Uses LIKE queries (D1 compatible)
  - Searches devanagari, transliteration, meaning
  - Supports tag filtering

### Database Schema (SQLite)

**9 Data Models**:

```
┌──────────────┐
│ User         │ - Email & hashed password
│ Lesson       │ - 10 Hindi lessons
│ LessonCard   │ - Lesson content blocks
│ Item         │ - 110+ vocabulary items
├──────────────┤
│ UserLessonProgress  │ - Lesson completion status
│ ReviewState         │ - SM-2 spaced repetition
│ AttemptLog          │ - Review history
├──────────────┤
│ Account      │ - NextAuth session management
│ Session      │ - User sessions
```

**SQLite-Specific Features**:
- Regular indexes on frequently searched columns:
  - `Item.devanagari` - Hindi script search
  - `Item.transliteration` - English search
  - `Item.tags` - Category filtering
- No full-text search (D1 limitation) - uses LIKE queries instead
- PRAGMA settings optimized for Cloudflare D1

### Business Logic

**Spaced Repetition Algorithm** (`src/lib/srs.ts`):
- SM-2 algorithm implementation
- Functions:
  - `calculateNextReview()` - Determines next review date
  - `getQuality()` - Maps user response to quality score
  - `initializeReviewState()` - Creates new review entry
  - `isItemDue()` - Checks if item needs review
  - `updateReviewState()` - Updates SM-2 parameters
  - `getReviewPriority()` - Ranks items by urgency
  - `updateAttemptLog()` - Records review attempt

**Authentication** (NextAuth.js):
- Credentials-based provider (email/password)
- Password hashing with bcryptjs
- JWT sessions
- NEXTAUTH_SECRET required for production

### Deployment Flow

```
1. Code Push to GitHub
   ↓
2. GitHub Actions Workflow
   - Install dependencies
   - Run Prisma generate
   - Build with `npm run build:cloudflare`
   - Run @cloudflare/next-on-pages
   ↓
3. Deploy to Cloudflare Pages
   - Upload build artifacts
   - Create functions from API routes
   ↓
4. Production D1 Database
   - All requests routed through Cloudflare D1
   - SQLite database handles all queries
   ↓
5. Live at https://hindibloom.pages.dev
```

## Production Configuration

### Environment Variables (Set in Cloudflare Pages)

```
NEXTAUTH_URL=https://hindibloom.pages.dev
NEXTAUTH_SECRET=your-generated-secret
NODE_ENV=production
DATABASE_URL=file:./prisma/dev.db
```

### D1 Database Binding

In `wrangler.toml`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "hindibloom"
database_id = "your-database-id"
```

### Build Configuration

In `next.config.ts`:
- Output format: `standalone`
- Image optimization: disabled (Cloudflare-compatible)
- Webpack externals: exclude `better-sqlite3`

### TypeScript Support

All files use strict TypeScript with:
- Module: `esnext`
- Target: `ES2020`
- Lib: `ES2020`, `DOM`, `DOM.Iterable`
- JSX: `preserve` (for Next.js)

## Performance Optimizations

### Frontend
- React 19 with automatic batching
- Next.js automatic code splitting
- Tailwind CSS with tree-shaking
- Server components for reduced JS bundle

### Backend
- Cloudflare D1 with SQLite (single-file database)
- Regular indexes on search/filter columns
- Parameterized queries (SQL injection prevention)
- Connection pooling handled by D1

### Caching
- Static pages cached by Cloudflare CDN
- API responses not cached (dynamic content)
- Client-side state management with React hooks

## Security Features

### Authentication
- Password hashing with bcryptjs (salt rounds: 10)
- Secure session tokens via NextAuth
- CSRF protection via NextAuth
- Secure cookies (HttpOnly, SameSite)

### Data Protection
- Parameterized SQL queries (prevents SQL injection)
- Input validation on all API routes
- User data isolated by user ID
- Environment variables for secrets

### HTTP Headers (Added by next.config.ts)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-XSS-Protection: 1; mode=block`

## Monitoring and Debugging

### Logs in Cloudflare Pages

1. **Build Logs**: GitHub Actions → Workflow Runs
2. **Runtime Logs**: Cloudflare Dashboard → Pages → hindibloom → Deployments
3. **Database Logs**: Wrangler CLI with `wrangler d1` commands

### Common Issues and Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| 502 Bad Gateway | API route error | Check Cloudflare Pages logs, verify D1 connection |
| Database error | D1 not initialized | Run `wrangler d1 execute` with schema |
| Auth fails | NEXTAUTH_SECRET missing | Set in Cloudflare environment variables |
| Vocabulary search broken | Trying full-text search | Already using LIKE queries - should work |
| Build fails | TypeScript errors | Run `npm run build` locally to debug |

## Scaling Considerations

### Current Limits (Cloudflare Free Tier)
- Pages: Unlimited bandwidth, unlimited requests
- D1: Up to 5GB storage, pay-as-you-go for compute
- Requests: Limited by Cloudflare function execution time (10 seconds)

### Future Scaling
- Add R2 for audio file storage
- Use Workers KV for caching review dates
- Enable Cloudflare Analytics
- Add more lessons (schema allows unlimited)

## Local Development vs Production

### .env.local (Local Development)
```
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_URL="http://localhost:3000"
```

### Cloudflare Pages Environment Variables (Production)
```
DATABASE_URL="file:./prisma/dev.db"  (still local, synced via D1)
NEXTAUTH_URL="https://hindibloom.pages.dev"
NEXTAUTH_SECRET="your-secret"
```

### Database Files
- Local: `prisma/dev.db` (SQLite file created by Prisma)
- Production: Managed by Cloudflare D1 (automatically synced)

## Database Seeding

Seed data is defined in `prisma/seed.ts`:
- 10 complete Hindi lessons (beginner to intermediate)
- 110+ vocabulary items across categories
- 220+ lesson cards (each lesson ~20 cards)
- Includes Devanagari, transliteration, English meaning, tags

Run locally:
```bash
npm run prisma:seed
```

Run on D1:
```bash
wrangler d1 execute hindibloom --remote < prisma/seed.ts
```

## Dependencies

### Core Dependencies
- `next` - React framework
- `react` - UI library
- `react-dom` - DOM rendering
- `typescript` - Type safety
- `prisma` - ORM for database
- `next-auth` - Authentication
- `bcryptjs` - Password hashing

### Dev Dependencies
- `@cloudflare/next-on-pages` - Cloudflare Pages adapter
- `tailwindcss` - CSS framework
- `eslint` - Code quality

## Next Steps

1. **Local Testing**: `npm run dev` and test all features
2. **Deploy Staging**: Push to GitHub to trigger CI/CD
3. **Smoke Tests**: Verify all pages load and features work
4. **Monitor Production**: Check Cloudflare dashboard for errors
5. **Gather Feedback**: Let users test and provide feedback

## Resources

- [Next.js on Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
- [NextAuth.js](https://next-auth.js.org/)
- [Prisma Documentation](https://www.prisma.io/docs/)
