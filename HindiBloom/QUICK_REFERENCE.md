# HindiBloom - Quick Reference Card

## Database Change: PostgreSQL → SQLite

```
┌─────────────────────────────────────────┐
│ Old: PostgreSQL (remote database)       │
│ New: SQLite (file-based via Cloudflare) │
└─────────────────────────────────────────┘
```

## Critical Files Changed

### 1. `prisma/schema.prisma`
```prisma
# Changed:
datasource db {
  provider = "sqlite"  # Was: "postgresql"
  url      = env("DATABASE_URL")
}
```

### 2. `.env.local`
```
# Changed:
DATABASE_URL="file:./prisma/dev.db"  # Was: "postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

### 3. `wrangler.toml` (NEW)
```toml
[[d1_databases]]
binding = "DB"
database_name = "hindibloom"
database_id = "your-id-here"  # Set during setup
```

### 4. `package.json`
```json
{
  "scripts": {
    "build:cloudflare": "next build && @cloudflare/next-on-pages"
  },
  "devDependencies": {
    "@cloudflare/next-on-pages": "^1.4.4"
  }
}
```

### 5. `.github/workflows/deploy.yml` (NEW)
- Automatic deployment on push to main
- Deploys to Cloudflare Pages
- Requires GitHub secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`

## Local Development

### Setup (first time)
```bash
npm install
npm run prisma:generate
npm run prisma:migrate    # Creates dev.db
npm run prisma:seed       # Seeds data
npm run dev               # Starts on http://localhost:3000
```

### Reset Database
```bash
rm prisma/dev.db
npm run prisma:migrate
npm run prisma:seed
```

### View Database
```bash
npx prisma studio       # Opens Prisma Studio in browser
sqlite3 prisma/dev.db   # SQLite CLI
```

## Deployment Flow

```
1. Push to GitHub main branch
   ↓
2. GitHub Actions triggers
   ├─ npm install
   ├─ npm run prisma:generate
   └─ npm run build:cloudflare
   ↓
3. Deploy to Cloudflare Pages
   ↓
4. Live at https://hindibloom.pages.dev
```

## Key Configuration Values

| Setting | Local | Production |
|---------|-------|------------|
| Database | `file:./prisma/dev.db` | Cloudflare D1 |
| NEXTAUTH_URL | `http://localhost:3000` | `https://hindibloom.pages.dev` |
| NODE_ENV | `development` | `production` |
| Build | `next build` | `build:cloudflare` |

## API Compatibility

All API routes work with SQLite:
- ✅ Authentication signup/login
- ✅ Lesson fetching
- ✅ Review tracking
- ✅ Vocabulary search (LIKE queries)

**No code changes needed in `/src/app/api/`**

## Performance

### Database Queries
- All < 100ms response time expected
- Indexes on: devanagari, transliteration, tags
- Supports concurrent users

### Page Load
- Static pages cached by CDN
- API responses < 200ms
- Total load time < 3 seconds

### Costs
- **Pages:** Unlimited bandwidth - FREE
- **D1:** $0.50/million reads - ~$5/month for small app
- **Total:** $0-5/month

## Troubleshooting Quick Access

| Issue | Solution |
|-------|----------|
| Port 3000 taken | `lsof -i :3000` → kill process |
| Database locked | Restart server: `npm run dev` |
| Build fails | `npm run build` to debug |
| DB not seeding | `npm run prisma:seed --skip-generate` |
| Auth not working | Check `NEXTAUTH_SECRET` is set |
| Page 404 | Check file in `/src/app/` not `/pages/` |
| API 404 | Check file in `/src/app/api/` |
| Database empty | Run `npm run prisma:seed` |

## GitHub Secrets (Required for Deployment)

Set in GitHub repo settings → Secrets:

```
CLOUDFLARE_API_TOKEN   = your-api-token
CLOUDFLARE_ACCOUNT_ID  = your-account-id
```

[Get API token here](https://dash.cloudflare.com/profile/api-tokens)  
[Find Account ID here](https://dash.cloudflare.com/)

## Cloudflare D1 Setup Command

```bash
# Create D1 database
wrangler d1 create hindibloom

# Copy the database_id and update wrangler.toml:
[[d1_databases]]
binding = "DB"
database_name = "hindibloom"
database_id = "COPY_ID_HERE"

# Initialize schema
wrangler d1 execute hindibloom --remote --file=./prisma/schema.prisma

# Seed data
npm run prisma:seed
```

## Building for Cloudflare

```bash
# Standard Next.js build
npm run build

# Cloudflare-optimized build (for deployment)
npm run build:cloudflare

# Output: `./.cloudflare/production/` ready to deploy
```

## Database Schema (9 Tables)

```
User ────┐
         ├─→ UserLessonProgress
         │
Lesson ──┤         ┌→ ReviewState
         ├─→ Item ─┤
         │         └→ AttemptLog
         └→ LessonCard

Account & Session (NextAuth)
```

## Important Notes

⚠️ **Before Deploying:**
1. Comprehensive local testing (see TESTING_GUIDE.md)
2. All 10 lessons + 110+ vocabulary seeded
3. Authentication working
4. Spaced repetition algorithm verified

⚠️ **Data Migration:**
If migrating from PostgreSQL:
```bash
# Backup old database
pg_dump old-db > backup.sql

# (Schema conversion needed)

# Restore to D1
wrangler d1 execute hindibloom --remote < backup.sql
```

⚠️ **Production Safety:**
- Always test locally first
- Use `NEXTAUTH_SECRET` - generate with:
  ```bash
  openssl rand -base64 32
  ```
- Set in both `.env.local` AND Cloudflare environment variables
- Use HTTPS for production

## Documentation Index

📖 **Essential Reading:**
1. [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md) - How to deploy
2. [TESTING_GUIDE.md](./TESTING_GUIDE.md) - How to test locally
3. [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) - Before you deploy

📚 **Reference:**
4. [CLOUDFLARE_ARCHITECTURE.md](./CLOUDFLARE_ARCHITECTURE.md) - How it works
5. [MIGRATION_SUMMARY.md](./MIGRATION_SUMMARY.md) - What changed
6. [CLOUDFLARE_MIGRATION_COMPLETE.md](./CLOUDFLARE_MIGRATION_COMPLETE.md) - Overview

## One-Liner Shortcuts

```bash
# Start development
npm run dev

# Test build locally
npm run build

# Test Cloudflare build
npm run build:cloudflare

# View database
npx prisma studio

# Reset database
rm prisma/dev.db && npm run prisma:migrate && npm run prisma:seed

# Deploy (after pushing to GitHub)
git push origin main && echo "Deploying..." && sleep 3 && open https://github.com/YOUR_USERNAME/hindibloom/actions

# Fresh start
npm install && npm run prisma:generate && npm run prisma:migrate && npm run prisma:seed && npm run dev
```

---

**Quick Links:**
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Cloudflare D1 Docs](https://developers.cloudflare.com/d1/)
- [Wrangler Docs](https://developers.cloudflare.com/workers/wrangler/)
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)

**Status:** ✅ Ready for deployment  
**Stack:** Next.js 16 + React 19 + SQLite + Cloudflare  
**Cost:** ~$0-5/month  

Good luck! 🚀
