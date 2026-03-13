# EmergeEd LMS - Supabase Setup Checklist

Use this checklist to ensure you've completed all setup steps correctly.

## 📋 Pre-Setup

- [ ] Node.js installed (v16 or higher)
- [ ] npm or yarn installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Supabase account created

## 🗄️ Supabase Project Setup

- [ ] Created new Supabase project
- [ ] Project is fully provisioned (green status)
- [ ] Noted down project URL
- [ ] Noted down anon/public key
- [ ] Opened SQL Editor

## 📊 Database Migration

- [ ] Opened `supabase_migration.sql` file
- [ ] Copied entire SQL content
- [ ] Pasted into Supabase SQL Editor
- [ ] Executed migration successfully
- [ ] Verified all tables created (10 tables)
- [ ] Verified all indexes created
- [ ] No error messages in SQL Editor

### Tables to Verify
- [ ] users
- [ ] teachers
- [ ] students
- [ ] courses
- [ ] lectures
- [ ] enrollments
- [ ] assignments
- [ ] assignment_submissions
- [ ] announcements
- [ ] payments

## 🌱 Sample Data Seeding

- [ ] Opened `supabase_seed_data.sql` file
- [ ] Copied entire SQL content
- [ ] Pasted into Supabase SQL Editor
- [ ] Executed seed script successfully
- [ ] Verified 4 teachers created
- [ ] Verified 6 courses created
- [ ] Verified 8 lectures created
- [ ] Verified 3 announcements created

## 🔧 Local Project Setup

- [ ] Cloned/downloaded project repository
- [ ] Opened project in code editor
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed without errors

## 🔐 Environment Configuration

- [ ] Created `.env.local` file in project root
- [ ] Added `VITE_SUPABASE_URL` with your project URL
- [ ] Added `VITE_SUPABASE_ANON_KEY` with your anon key
- [ ] Saved `.env.local` file
- [ ] Verified `.env.local` is in `.gitignore`

### Environment Variables Format
```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🚀 Development Server

- [ ] Ran `npm run dev` command
- [ ] Server started successfully
- [ ] No error messages in terminal
- [ ] Opened browser to http://localhost:8080
- [ ] Application loaded successfully

## ✅ Feature Testing

### Home Page
- [ ] Home page loads without errors
- [ ] Course preview section displays
- [ ] Courses load from Supabase (check console)
- [ ] No "Loading..." stuck state
- [ ] No error messages displayed

### Courses Page
- [ ] Navigated to /courses
- [ ] Courses display in grid layout
- [ ] All 6 sample courses visible
- [ ] Course cards show correct information
- [ ] Filtering by class works
- [ ] Filtering by subject works
- [ ] Loading spinner appears briefly
- [ ] No error messages

### Course Detail Page
- [ ] Clicked on a course card
- [ ] Course detail page loads
- [ ] Course information displays correctly
- [ ] Teacher information shows
- [ ] Price displays correctly
- [ ] Enrollment count shows
- [ ] Back button works

## 🔍 Browser Console Check

- [ ] Opened browser DevTools (F12)
- [ ] Checked Console tab
- [ ] No red error messages
- [ ] No Supabase connection errors
- [ ] No CORS errors
- [ ] React Query working (check Network tab)

## 📱 Responsive Design Check

- [ ] Tested on desktop (1920x1080)
- [ ] Tested on tablet (768px width)
- [ ] Tested on mobile (375px width)
- [ ] All layouts responsive
- [ ] No horizontal scrolling
- [ ] Touch interactions work

## 🐛 Common Issues Resolved

- [ ] If "Missing env variables" → Created `.env.local`
- [ ] If "No courses" → Ran seed data script
- [ ] If CORS errors → Verified Supabase URL/key
- [ ] If TypeScript errors → Ran `npm install`
- [ ] If port 8080 busy → Changed port in vite.config.ts

## 📚 Documentation Review

- [ ] Read QUICK_START.md
- [ ] Read SUPABASE_SETUP.md
- [ ] Bookmarked IMPLEMENTATION_NOTES.md
- [ ] Reviewed SUPABASE_INTEGRATION_SUMMARY.md

## 🎯 Optional Advanced Setup

- [ ] Installed React Query DevTools
- [ ] Configured VS Code extensions
- [ ] Set up ESLint
- [ ] Set up Prettier
- [ ] Configured Git hooks

## 🔒 Security Checklist (Production)

- [ ] Changed default passwords
- [ ] Enabled Row Level Security (RLS)
- [ ] Created RLS policies
- [ ] Configured authentication
- [ ] Set up API rate limiting
- [ ] Enabled HTTPS only
- [ ] Configured CORS properly
- [ ] Removed seed data (if sensitive)

## 📊 Performance Checklist

- [ ] React Query caching working
- [ ] Images loading properly
- [ ] No memory leaks
- [ ] Bundle size acceptable
- [ ] Lighthouse score > 90

## 🚢 Deployment Checklist

- [ ] Environment variables set in hosting platform
- [ ] Production Supabase project created
- [ ] Migration run on production database
- [ ] Seed data added (if needed)
- [ ] DNS configured
- [ ] SSL certificate active
- [ ] Monitoring set up
- [ ] Backup strategy in place

## ✨ Success Criteria

You've successfully completed setup when:

✅ Development server runs without errors  
✅ Courses page displays 6 sample courses  
✅ Course filtering works correctly  
✅ Course detail page loads properly  
✅ No console errors in browser  
✅ Loading states appear and disappear  
✅ Data loads from Supabase (not mock data)  

## 🎉 Next Steps

After completing this checklist:

1. **Explore the codebase**
   - Review service functions
   - Check React Query hooks
   - Understand data flow

2. **Start development**
   - Migrate remaining pages
   - Add new features
   - Implement authentication

3. **Join the community**
   - Share your progress
   - Ask questions
   - Contribute improvements

## 📞 Need Help?

If you're stuck on any step:

1. Check the troubleshooting section in SUPABASE_SETUP.md
2. Review browser console for specific errors
3. Verify Supabase dashboard for data
4. Check environment variables are correct
5. Restart development server

## 📝 Notes

Use this space to track any custom configurations or issues:

```
Date: ___________
Issue: ___________
Solution: ___________

Date: ___________
Issue: ___________
Solution: ___________
```

---

**Checklist Version**: 1.0.0  
**Last Updated**: 2026-03-13  
**Status**: Ready for Use ✅
