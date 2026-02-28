# HindiBloom - Cloudflare Deployment Checklist

Use this checklist to ensure your HindiBloom installation is properly configured for Cloudflare deployment.

## Pre-Deployment Setup

### Local Environment
- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Git installed and configured
- [ ] Wrangler CLI installed (`npm install -g @cloudflare/wrangler`)

### Repository & Code
- [ ] Git repository initialized (`git init`)
- [ ] Remote added to GitHub (`git remote add origin <url>`)
- [ ] `.gitignore` configured (excludes node_modules, .env.local)
- [ ] Code committed to main branch (`git push origin main`)

### Environment Configuration
- [ ] `.env.local` file created with:
  - `DATABASE_URL="file:./prisma/dev.db"`
  - `NEXTAUTH_SECRET` generated and filled
  - `NEXTAUTH_URL="http://localhost:3000"` (for local dev)

### Local Database
- [ ] Prisma schema migrated: `npm run prisma:migrate`
- [ ] Database seeded: `npm run prisma:seed`
- [ ] `prisma/dev.db` file exists
- [ ] Seed data verified:
  - ✓ 10 lessons created
  - ✓ 110+ vocabulary items created
  - ✓ 220+ lesson cards created

### Application Testing
- [ ] Application starts: `npm run dev`
- [ ] Landing page loads at `http://localhost:3000`
- [ ] Sign-up flow works
- [ ] Login flow works
- [ ] Dashboard displays correctly
- [ ] Lesson cards load and display Hindi content
- [ ] Display toggle works (हि / hi / both)
- [ ] Vocabulary search filters correctly
- [ ] Audio buttons appear (may not load without audio files)
- [ ] Review items appear after learning lessons

## Cloudflare Setup

### Cloudflare Account
- [ ] Free Cloudflare account created
- [ ] Verified email address
- [ ] Account ID saved (found in Dashboard)

### Cloudflare D1 Database
- [ ] D1 database "hindibloom" created
- [ ] Database ID saved
- [ ] `wrangler.toml` updated with correct Database ID:
  ```toml
  [[d1_databases]]
  binding = "DB"
  database_name = "hindibloom"
  database_id = "your-id-here"
  ```
- [ ] Database tables created via migration
- [ ] Seed data loaded into D1

### Cloudflare API Token
- [ ] API token created at dashboard.cloudflare.com
- [ ] Token has these permissions:
  - ✓ Account.Cloudflare Pages - Edit
  - ✓ Account.Workers D1 - Edit  
  - ✓ Account.Account Settings - Read
- [ ] Token copied and saved securely

## GitHub & CI/CD Setup

### GitHub Repository
- [ ] Repository created with name "hindibloom"
- [ ] Code pushed to main branch
- [ ] `.github/workflows/deploy.yml` exists in repository
- [ ] Workflow file has correct configuration

### GitHub Secrets (Settings → Secrets and variables → Actions)
- [ ] `CLOUDFLARE_API_TOKEN` set with your API token
- [ ] `CLOUDFLARE_ACCOUNT_ID` set with your Account ID
- [ ] Secrets are only visible to repo maintainer

### First Deployment
- [ ] Committed and pushed a test change
- [ ] GitHub Actions workflow triggered automatically
- [ ] Build completed successfully
- [ ] No errors in "Actions" tab logs

## Production Cloudflare Configuration

### Cloudflare Pages Project
- [ ] Project "hindibloom" exists in Pages
- [ ] Project connected to GitHub repository
- [ ] Builds deploy automatically on push to main
- [ ] Production URL is `https://hindibloom.pages.dev`

### Environment Variables (Cloudflare Pages Settings)
- [ ] `NEXTAUTH_URL="https://hindibloom.pages.dev"`
- [ ] `NEXTAUTH_SECRET` set (same as local or regenerated)
- [ ] `NODE_ENV="production"`
- [ ] `DATABASE_URL="file:./prisma/dev.db"`

### Custom Domain (Optional)
- [ ] Domain configured in Cloudflare
- [ ] DNS records pointing to Pages
- [ ] SSL/TLS enabled
- [ ] Domain accessible via HTTPS

## Application Features Testing

### Authentication
- [ ] Can create new account
- [ ] Can log in with email/password
- [ ] Can log out
- [ ] Session persists on page reload
- [ ] Invalid credentials rejected

### Lessons
- [ ] All 10 lessons visible on dashboard
- [ ] Can click and load lesson cards
- [ ] Display toggle works at all times
- [ ] Lesson cards show:
  - ✓ Devanagari script
  - ✓ Transliteration
  - ✓ English meaning
  - ✓ Audio URL
- [ ] Can progress through lesson
- [ ] Items added to review queue after completion

### Review (Spaced Repetition)
- [ ] Review items appear after learning
- [ ] Can view items due for review
- [ ] Can rate difficulty (1-5)
- [ ] Can skip items
- [ ] Next review date updates based on SM-2 algorithm
- [ ] Easy items space out further
- [ ] Difficult items come back sooner

### Vocabulary
- [ ] Can access vocabulary page
- [ ] Search by English works (LIKE query)
- [ ] Search by Hindi (Devanagari) works
- [ ] Filter by category/tag works
- [ ] Results paginate correctly
- [ ] Pagination works between pages
- [ ] Total count displays correctly

### Performance
- [ ] Pages load within 3 seconds
- [ ] No 502 Bad Gateway errors
- [ ] Database queries complete quickly
- [ ] No console errors in browser DevTools

## Monitoring & Maintenance

### Cloudflare Dashboard Review
- [ ] Access dashboard.cloudflare.com
- [ ] Navigate to Pages → hindibloom
- [ ] Check recent deployments
- [ ] Review build logs for errors
- [ ] Monitor analytics/traffic

### Build & Deployment
- [ ] Logs show successful builds
- [ ] No build warnings or errors
- [ ] Deployment status shows "Active"
- [ ] Latest commit deployed matches expected version

### Database Health
- [ ] Can connect via Wrangler: `wrangler d1 info hindibloom`
- [ ] Can query data: `wrangler d1 execute hindibloom --remote "SELECT COUNT(*) FROM Item"`
- [ ] No corruption issues reported
- [ ] Backups created regularly

## Troubleshooting Checklist

### If Build Fails
- [ ] Check GitHub Actions logs for error message
- [ ] Verify `next.config.ts` exists and is valid
- [ ] Run `npm run build` locally to reproduce error
- [ ] Check that all dependencies installed: `npm install`
- [ ] Verify TypeScript compilation: `npx tsc --noEmit`

### If Database Connection Fails
- [ ] Verify D1 database ID in `wrangler.toml`
- [ ] Check DATABASE_URL format: `file:./prisma/dev.db`
- [ ] Ensure environment variables set in Cloudflare
- [ ] Test local connection: `npm run dev` locally first
- [ ] Check database exists: `wrangler d1 list`

### If Authentication Fails
- [ ] Generate new NEXTAUTH_SECRET: `openssl rand -base64 32`
- [ ] Update both local .env.local AND Cloudflare environment variables
- [ ] Use HTTPS URL in production: `https://hindibloom.pages.dev`
- [ ] Clear browser cookies and try again
- [ ] Check NextAuth.js logs in browser console

### If Search/Vocabulary Broken
- [ ] Verify API route uses LIKE queries (not full-text)
- [ ] Check response in browser DevTools → Network tab
- [ ] Test manually: `npm run dev` and try search locally
- [ ] Review API logs in Cloudflare dashboard
- [ ] Check that Item table has data from seed

## Performance Optimization Checklist (Future)

- [ ] Enable Cloudflare caching for static assets
- [ ] Add CDN cache headers to API responses
- [ ] Implement pagination for large result sets
- [ ] Add database indexes for slow queries
- [ ] Consider R2 for audio file storage
- [ ] Use Workers KV for session caching
- [ ] Enable Cloudflare Analytics

## Security Verification

- [ ] NEXTAUTH_SECRET is strong (32+ characters)
- [ ] API token has minimum required permissions
- [ ] No secrets committed to Git repository
- [ ] `.env.local` in `.gitignore`
- [ ] HTTPS enforced on all pages
- [ ] Security headers set in next.config.ts
- [ ] Passwords hashed with bcryptjs (10 salt rounds)
- [ ] SQL injection prevented via parameterized queries

## Deployment Success Criteria

You're ready to launch when:

✅ All checkboxes above are completed  
✅ Production site loads at hindibloom.pages.dev  
✅ Can sign up and log in via web interface  
✅ All 10 lessons visible and loadable  
✅ Spaced repetition algorithm working  
✅ Vocabulary search returns results  
✅ No 502 or 500 errors in production  
✅ Database is accessible and has seed data  
✅ Display toggle works (Hindi/Transliteration/Both)  

## Deployment Sign-Off

- [ ] Date deployed: ____________
- [ ] Deployed by: ____________
- [ ] All tests passed: ✓
- [ ] Ready for users: ✓

---

For detailed deployment instructions, see [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md).

For technical architecture details, see [CLOUDFLARE_ARCHITECTURE.md](./CLOUDFLARE_ARCHITECTURE.md).
