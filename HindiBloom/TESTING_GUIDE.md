# HindiBloom - Local Testing Guide

Before deploying to Cloudflare, thoroughly test the entire application locally to ensure everything works correctly.

## Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npm run prisma:generate

# 3. Set up environment
# The .env.local should already have: DATABASE_URL="file:./prisma/dev.db"

# 4. Create and seed database
npm run prisma:migrate
npm run prisma:seed

# 5. Start development server
npm run dev

# 6. Open browser
# Navigate to http://localhost:3000
```

## Comprehensive Testing Checklist

### 1. Application Startup

```bash
npm run dev
```

Expected output:
```
  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000
  ✓ Ready in 2.5s
```

Check:
- [ ] Server starts without errors
- [ ] No TypeScript compilation errors
- [ ] Console shows "Ready in X.Xs"
- [ ] Process doesn't crash immediately

### 2. Landing Page (Home)

Navigate to: `http://localhost:3000`

Verify:
- [ ] Page loads within 2 seconds
- [ ] HindiBloom logo/title displays
- [ ] "Start Learning Free" button visible
- [ ] "Sign In" button visible
- [ ] Hero image/section displays
- [ ] Page is fully responsive (try mobile view)

### 3. Sign Up Flow

1. Click "Start Learning Free"
2. Enter email: `test@example.com`
3. Enter password: `TestPassword123` (8+ characters)
4. Click "Sign Up"

Verify:
- [ ] Form validates (requires email format)
- [ ] Form validates (requires 8+ character password)
- [ ] Can't submit with empty fields
- [ ] Success message appears or redirects to onboarding
- [ ] User created in database (can see in Prisma Studio)

### 4. Onboarding Flow

After sign-up, you should see onboarding page.

Complete:
- [ ] Select daily time commitment (5, 10, or 15 minutes)
- [ ] Select display preference (Devanagari/Transliteration/Both)
- [ ] Optional: express interest in speaking practice
- [ ] Click "Continue" or "Start Learning"
- [ ] Redirects to dashboard

### 5. Dashboard (Home)

You should now see the main dashboard/home page.

Verify:
- [ ] Welcome message with your name/email
- [ ] Learning stats visible:
  - ✓ Days streak
  - ✓ Lessons completed
  - ✓ Total items learned
- [ ] "Continue Lesson" section (empty at start)
- [ ] List of all 10 lessons displays:
  - ✓ Lesson 1: Numbers (1-10)
  - ✓ Lesson 2: Greetings
  - ✓ Lesson 3: Colors
  - ✓ ... through Lesson 10
- [ ] Each lesson shows difficulty indicator
- [ ] "Start Review" button visible (grayed out or empty at start)
- [ ] Display toggle in top-right corner

### 6. Display Toggle Testing

Click the display toggle in top-right (should show: हि / hi / हि/hi)

Test all three modes:
1. **हि (Devanagari only)**
   - [ ] Shows Hindi Devanagari script
   - [ ] Hides transliteration
   - [ ] Hides English translation
   - [ ] Icon shows Hindi script

2. **hi (Transliteration only)**
   - [ ] Shows English transliteration
   - [ ] Hides Devanagari script
   - [ ] Hides English translation
   - [ ] Icon shows "hi"

3. **हि/hi (Both)**
   - [ ] Shows both Devanagari and transliteration
   - [ ] Hides English translation
   - [ ] Icon shows both scripts

### 7. Lesson Flow

Click on "Lesson 1: Numbers (1-10)"

Verify:
- [ ] Lesson page loads
- [ ] Lesson title displays
- [ ] Progress indicator shows (e.g., "Card 1 of 20")
- [ ] First lesson card displays with:
  - ✓ Devanagari number
  - ✓ Transliteration
  - ✓ English meaning
  - ✓ Audio icon/button
  - ✓ Pronunciation guide
- [ ] Can navigate with arrow buttons or keyboard
- [ ] Can play audio (button appears, may not have real audio)

Progress through lesson:
- [ ] Can click next button to view all ~20 cards
- [ ] Progress indicator updates
- [ ] At end, completion message appears
- [ ] Option to "Finish Lesson" or continue reviewing

### 8. Lesson Completion

After finishing a lesson:
- [ ] Completion confirmation displays
- [ ] Stats update on dashboard
- [ ] Learned items appear in review queue
- [ ] Streak counter increases
- [ ] "Lessons Completed" counter increases

### 9. Review Queue

Return to dashboard and verify:
- [ ] "Start Review" button now active (has count)
- [ ] Shows number of items ready for review

Click "Start Review":
- [ ] Review page loads
- [ ] First item displays:
  - ✓ Item content (Hindi/transliteration/meaning based on toggle)
  - ✓ Audio player (if available)
  - ✓ Difficulty rating (1-5 stars)
  - ✓ Skip button
  - ✓ Progress indicator

Rate an item:
- [ ] Click 1 star (very hard)
- [ ] Item updates (next review date moves forward)
- [ ] Move to next item
- [ ] Queue decreases

Test all ratings:
- [ ] 1 star: Item comes back tomorrow
- [ ] 2 stars: Item comes back in 2 days
- [ ] 3 stars: Item comes back in 4 days
- [ ] 4 stars: Item comes back in 8 days
- [ ] 5 stars: Item comes back in 16 days

### 10. Vocabulary Browser

Click "Vocabulary" in navigation:
- [ ] Page loads
- [ ] Grid/list of all vocabulary items displays
- [ ] Should show 110+ items
- [ ] Each item card shows:
  - ✓ Devanagari
  - ✓ Transliteration
  - ✓ English meaning
  - ✓ Category tag
  - ✓ Difficulty indicator

### 11. Vocabulary Search

In vocabulary page, use search box:

Test search by English:
- [ ] Type "hello" → filters to greeting
- [ ] Type "red" → filters to colors
- [ ] Type "water" → filters to food/drinks

Test search by Hindi (transliteration):
- [ ] Type "namaste" → finds correct item
- [ ] Type "dhanyavaad" → finds correct item

Test filtering by tag:
- [ ] Filter by "Greetings" → shows only greetings
- [ ] Filter by "Numbers" → shows only numbers
- [ ] Filter by "Colors" → shows only colors

### 12. Pagination

In vocabulary page with many results:
- [ ] Can navigate between pages
- [ ] Page number displays correctly
- [ ] Total count shows at bottom
- [ ] Previous/Next buttons work
- [ ] Results change when switching pages

### 13. Multiple Users

Test user isolation:

1. Create second account:
   ```
   Email: test2@example.com
   Password: TestPassword456
   ```

2. Complete onboarding for user 2

3. Do different lesson and review

4. Log out and log in as first user

5. Verify:
   - [ ] Each user sees their own lessons
   - [ ] Each user has separate review queue
   - [ ] Each user has separate stats
   - [ ] No data leakage between users

### 14. Authentication Security

Test password security:
- [ ] Can create account with strong password
- [ ] Cannot create account with weak password (<8 chars)
- [ ] Password not visible in form (masked)
- [ ] Password not logged or exposed in browser

Test login:
- [ ] Correct password allows login
- [ ] Wrong password shows error
- [ ] Empty email shows error
- [ ] Empty password shows error
- [ ] Session persists on page reload
- [ ] Session clears on logout

### 15. Database Verification

Open Prisma Studio while app is running:

```bash
# In another terminal
npx prisma studio
```

Verify data:
- [ ] User records created
- [ ] Can view User table
  ```
  - id: unique ID
  - email: test@example.com or test2@example.com
  - passwordHash: hashed (not plain text!)
  - dailyGoal: 5, 10, or 15
  - displayMode: selected mode
  - createdAt: current date/time
  ```

- [ ] Lesson records exist
  ```
  - 10 lessons total
  - Each has: id, title, description, sequence
  - LessonCard count: ~220 cards across all lessons
  ```

- [ ] Item (vocabulary) records
  ```
  - 110+ items total
  - Each has: devanagari, transliteration, meaning, tags, audioUrl
  ```

- [ ] UserLessonProgress records
  ```
  - Updates as lessons completed
  - Shows lesson completion status
  - Tracks date completed
  ```

- [ ] ReviewState records
  ```
  - Created after learning items
  - Shows SM-2 parameters (interval, easeFactor, etc.)
  - Updates as you review
  ```

- [ ] AttemptLog records
  ```
  - One entry per review attempt
  - Shows quality rating
  - Shows response time
  ```

### 16. Performance Testing

Use Chrome DevTools:

1. Open DevTools (F12)
2. Go to Performance tab
3. Record page load and interactions

Check:
- [ ] Page loads in < 3 seconds
- [ ] No long-running JavaScript (< 100ms)
- [ ] No layout thrashing
- [ ] Smooth animations (60 FPS)

Network tab:
- [ ] All requests complete successfully
- [ ] No 404 or 500 errors
- [ ] API responses < 200ms
- [ ] No failed requests

### 17. Responsive Design

Test mobile view (F12 → Device Toolbar):

Check at various sizes:
- [ ] 320px width (iPhone SE)
- [ ] 375px width (iPhone 12)
- [ ] 414px width (iPhone 13)
- [ ] 768px width (iPad)
- [ ] 1024px width (Tablet)

Verify:
- [ ] Layout adapts to screen size
- [ ] Buttons remain clickable
- [ ] Text remains readable
- [ ] No horizontal scrolling (except intentional)
- [ ] Images scale appropriately

### 18. Accessibility Testing

Using browser DevTools Accessibility tab:

Check:
- [ ] All buttons have accessible labels
- [ ] Images have alt text
- [ ] Color contrast meets WCAG standards
- [ ] Focus indicators visible
- [ ] Keyboard navigation works
- [ ] Form labels associated with inputs

### 19. Error Handling

Test error scenarios:

Network offline:
```javascript
// In DevTools console
navigator.onLine = false  // Simulate offline
```
- [ ] Show appropriate error message
- [ ] Offer to retry
- [ ] App doesn't crash

Invalid data:
- [ ] Try to access non-existent lesson ID
- [ ] Should show 404 or error message
- [ ] Directed back to valid page

### 20. Browser Compatibility

Test in different browsers:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

For each browser:
- [ ] All pages load
- [ ] Display toggle works
- [ ] No console errors
- [ ] Styling looks correct

## Load Testing (Optional)

Use ApacheBench or ab:

```bash
# Test home page
ab -n 100 -c 10 http://localhost:3000/

# Test API
ab -n 100 -c 10 http://localhost:3000/api/vocabulary
```

Expected:
- [ ] Handles concurrent requests
- [ ] Average response time < 500ms
- [ ] No failed requests
- [ ] No server crashes

## Database State Management

### Starting Fresh

To reset to clean state:

```bash
# Delete database
rm prisma/dev.db

# Recreate
npm run prisma:migrate
npm run prisma:seed
```

### Checking Database Issues

```bash
# View SQLite database info
sqlite3 prisma/dev.db ".tables"
sqlite3 prisma/dev.db ".schema User"

# Or via Prisma Studio
npx prisma studio
```

## Common Issues When Testing

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | `lsof -i :3000` then kill process |
| Database locked error | Restart dev server and clear browser cache |
| Build errors | `npm run build` to see full error, check TypeScript |
| Styling not loading | Clear browser cache (Cmd+Shift+R) |
| Images not showing | Check browser DevTools → Network tab |
| Auth redirects fail | Verify NEXTAUTH_URL is "http://localhost:3000" |
| API 404 errors | Check file path: `/app/api/` not `/pages/api/` |

## Success Criteria

You're ready to deploy when:

✅ All 10 lessons load and display correctly  
✅ Display toggle switches between हि / hi / both  
✅ Review items update with correct SM-2 spacing  
✅ Spaced repetition algorithm works accurately  
✅ Vocabulary search returns correct results  
✅ Multiple users isolated from each other  
✅ No console errors or warnings  
✅ No database errors  
✅ Mobile view responsive and usable  
✅ All API endpoints return 200 status  
✅ Authentication flow works end-to-end  
✅ Data persists correctly  

## Next Steps

Once all tests pass:

1. Review [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)
2. Follow [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md)
3. Deploy to Cloudflare Pages
4. Run same tests on production URL

---

If you encounter issues, check:
- Prisma status: `npx prisma db push`
- Seed data: `npx prisma studio` → check tables
- Build errors: `npm run build`
- Type errors: `npx tsc --noEmit`
