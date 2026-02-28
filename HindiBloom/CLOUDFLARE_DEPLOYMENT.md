# HindiBloom - Cloudflare Deployment Guide

This guide explains how to deploy HindiBloom to Cloudflare Pages with Cloudflare D1 (SQLite) database.

## Prerequisites

- A Cloudflare account (free tier is sufficient)
- A GitHub account
- Node.js 18+ installed locally
- Wrangler CLI installed

## Step 1: Install Wrangler CLI

```bash
npm install -g @cloudflare/wrangler
# or
brew install wrangler
```

Verify installation:
```bash
wrangler --version
```

## Step 2: Create Cloudflare D1 Database

Create a D1 database for HindiBloom:

```bash
wrangler d1 create hindibloom
```

You'll get a database ID - save this for later.

## Step 3: Setup Local Development with D1

Update your `wrangler.toml` with the database ID from Step 2:

```toml
[[d1_databases]]
binding = "DB"
database_name = "hindibloom"
database_id = "your-database-id-here"
```

## Step 4: Initialize and Seed the Database

Run migrations to create tables:

```bash
wrangler d1 execute hindibloom --remote --file=./prisma/schema.prisma
```

Then seed the database with Hindi lessons:

```bash
npm run prisma:seed
```

## Step 5: Set Up GitHub Repository

1. Create a new GitHub repository named `hindibloom`
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial HindiBloom commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/hindibloom.git
   git push -u origin main
   ```

## Step 6: Generate Cloudflare API Token

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to My Profile → API Tokens
3. Create a token with these permissions:
   - **Account.Cloudflare Pages** - Edit
   - **Account.Workers D1** - Edit
   - **Account.Account Settings** - Read
4. Copy the token

## Step 7: Get Your Cloudflare Account ID

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click on your account name (sidebar)
3. Copy your Account ID

## Step 8: Configure GitHub Secrets

1. Go to your GitHub repository
2. Settings → Secrets and variables → Actions
3. Add these secrets:
   - `CLOUDFLARE_API_TOKEN`: Your API token from Step 6
   - `CLOUDFLARE_ACCOUNT_ID`: Your Account ID from Step 7

## Step 9: Deploy to Cloudflare Pages

The GitHub Actions workflow will automatically deploy whenever you push to `main`:

```bash
git add .
git commit -m "Deploy to Cloudflare Pages"
git push origin main
```

Watch the deployment in the Actions tab of your GitHub repository.

## Step 10: Configure Production Environment

After first deployment:

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to Pages → hindibloom
3. Settings → Environment variables
4. Add these variables for production:
   - `NEXTAUTH_URL`: `https://hindibloom.pages.dev`
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NODE_ENV`: `production`

## Local Testing with D1

To test locally with D1:

```bash
# Start local development
npm run dev

# In another terminal, run Wrangler in development mode
wrangler dev
```

## Database Migrations

To add schema changes:

```bash
# Update schema.prisma
# Then run:
npx prisma migrate dev --name name_of_migration
```

Apply to remote D1:

```bash
wrangler d1 execute hindibloom --remote --file=./prisma/migration/migration_file.sql
```

## Backup and Restore

### Backup D1 Database

```bash
wrangler d1 export hindibloom --remote > backup.sql
```

### Restore Database

```bash
wrangler d1 execute hindibloom --remote --file=backup.sql
```

## Troubleshooting

### Issue: "Pages not found"
- Ensure you pushed code to the `main` branch
- Check GitHub Actions workflow status
- Verify build script in `wrangler.toml`

### Issue: "Database connection error"
- Verify DATABASE_URL is set correctly in Cloudflare environment variables
- Ensure D1 database ID is correct in `wrangler.toml`
- Check Cloudflare Pages logs: Dashboard → Pages → hindibloom → Deployments

### Issue: "NextAuth error"
- Set NEXTAUTH_SECRET and NEXTAUTH_URL in Cloudflare environment variables
- Use HTTPS URL for production: `https://hindibloom.pages.dev`

### Issue: "Function invocation failed"
- Check API route implementation uses Cloudflare-compatible syntax
- Verify Prisma client is generated: `npm run prisma:generate`
- Review Cloudflare function logs

## Production Checklist

- [ ] D1 database created and seeded
- [ ] GitHub repository created and pushed
- [ ] Cloudflare API token and Account ID configured
- [ ] GitHub secrets configured
- [ ] First deployment successful
- [ ] Environment variables set in Cloudflare
- [ ] Tested authentication flow
- [ ] Verified lessons load correctly
- [ ] Tested spaced repetition algorithm
- [ ] Confirmed vocabulary search works

## Next Steps

- Configure custom domain (optional)
- Enable caching for static assets
- Add monitoring and error tracking
- Set up analytics with Cloudflare
- Configure R2 for audio file storage

## Support

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Cloudflare D1 Docs](https://developers.cloudflare.com/d1/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
