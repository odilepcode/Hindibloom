# HindiBloom - Quick Start Guide

Welcome to HindiBloom! This guide will get you up and running in 5 minutes.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Database

### Choose a Database Option:

#### **Option A: Cloudflare D1 (SQLite)** ⚡ FREE & BEST FOR DEPLOYMENT
1. Perfect for deploying to Cloudflare Pages (free hosting)
2. Automatically uses local SQLite for development
3. No external database dependencies
4. [Full deployment guide →](./CLOUDFLARE_DEPLOYMENT.md)

```bash
# Uses file:./prisma/dev.db (set in .env.local)
# No configuration needed for local development!
```

#### **Option B: Supabase** (Recommended for PostgreSQL)
1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Copy your database URL from Project Settings > Database > Connection Pooling
4. Paste into `.env.local`:
   ```
   DATABASE_URL="postgresql://[user]:password@[project].supabase.co:5432/postgres"
   ```

#### **Option C: Neon**
1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new database
3. Copy the connection string
4. Paste into `.env.local`:
   ```
   DATABASE_URL="postgresql://[user]:password@[project].neon.tech/[db]?sslmode=require"
   ```

#### **Option D: Local PostgreSQL**
```bash
# Install PostgreSQL (macOS with Homebrew)
brew install postgresql
brew services start postgresql

# Create database
createdb hindibloom

# Set .env.local
DATABASE_URL="postgresql://postgres:password@localhost:5432/hindibloom"
```

## Step 3: Configure Environment

Edit `.env.local`:

```bash
# 1. DATABASE_URL (from Step 2)
DATABASE_URL="your-connection-string-here"

# 2. NEXTAUTH_SECRET - generate with:
openssl rand -base64 32
# Then paste the output:
NEXTAUTH_SECRET="your-generated-secret"

# 3. NEXTAUTH_URL
NEXTAUTH_URL="http://localhost:3000"
```

## Step 4: Initialize Database

```bash
# Create tables/schema
npm run prisma:migrate

# Seed with 10 lessons + 100+ Hindi vocabulary items
npm run prisma:seed
```

You should see output like:
```
✓ Seed completed successfully!
  - 10 lessons created
  - 110 vocabulary items created
  - 220 lesson cards created
```

## Step 5: Start Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## What You'll See

### Landing Page
- Hero section about HindiBloom
- "Start Learning Free" and "Sign In" buttons

### Sign Up
- Create account with email & password
- Minimum 8 characters for password

### Onboarding
- Choose daily goal (5, 10, or 15 minutes)
- Select display mode (Devanagari, transliteration, or both)
- Optional: express interest in speaking practice

### Dashboard (Home)
- Quick stats: streak, lessons complete, items for review
- "Continue Lesson" section
- List of all 10 lessons
- Review queue (empty at start)

### Lessons
- Click any lesson to start
- Card-based flow: tap through content
- Audio on every card (click speaker icon)
- Display toggle in top-right (हि / hi / both)

### Vocabulary
- Search in English or Hindi
- Filter by category (greetings, numbers, food, etc.)
- See all 110+ vocabulary items
- Audio playback available

## Tips

### 💡 First Time Users
1. Try a full lesson first to understand the flow
2. Experiment with the display toggle (top-right)
3. Play with audio on different items
4. Notice how items get added to your review queue

### 📚 Using Display Toggle
- **हि** - Hindi Devanagari script only
- **hi** - English transliteration only
- **हि/hi** - Both (recommended for beginners)
  
Toggle is available everywhere, so you can switch on the fly!

### 🎯 Complete a Lesson
- Go through all cards
- Items automatically added to your "Review" queue
- Come back tomorrow for spaced repetition practice

### ✅ Daily Practice
1. **Learn**: Start new lesson or continue existing one
2. **Review**: Practice items using spaced repetition system
3. **Browse**: Explore vocabulary whenever you want

## Troubleshooting

### ❌ "Error connecting to database"
- Check DATABASE_URL in .env.local
- Verify database is running (`psql` command or Supabase dashboard)
- Try: `npm run prisma:migrate` again

### ❌ "NEXTAUTH_SECRET not provided"
- Generate one: `openssl rand -base64 32`
- Paste in `.env.local`
- Restart dev server: `npm run dev`

### ❌ "Items not seeding"
```bash
# Try clearing and reseeding
npx prisma migrate reset
npm run prisma:seed
```

### ❌ "Login not working"
- Check cookies enabled in browser
- Clear browser cache/cookies
- Ensure NEXTAUTH_URL="http://localhost:3000"

## Next Steps

### To Customize:
- Add more lessons in `prisma/seed.ts`
- Add audio files (upload to Supabase Storage, add URLs to items)
- Modify styling in `src/components/` and tailwind config
- Change colors in Tailwind (indigo/purple theme by default)

### To Deploy:
- Push to GitHub
- Connect to [Vercel](https://vercel.com)
- Add environment variables
- Deploy (automatic on future pushes)

### For Development:
- See [DEVELOPMENT.md](./DEVELOPMENT.md) for architecture details
- See [README.md](./README.md) for full feature list

## Database GUI

View/edit data directly:
```bash
npx prisma studio
# Opens http://localhost:5555
```

Here you can:
- See all lessons and items
- Create/edit content
- View user data
- Track review states

## Questions?

- Check [README.md](./README.md) for features & tech stack
- Check [DEVELOPMENT.md](./DEVELOPMENT.md) for architecture
- Look at comments in `src/components/` and `src/app/api/`

---

**Ready to learn Hindi?** 🌸

Start at http://localhost:3000 when dev server is running!
