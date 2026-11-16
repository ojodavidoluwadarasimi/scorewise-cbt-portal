# ScoreWise admin upgrade: how to install (about 10 minutes)

1. Supabase, SQL Editor, New query: paste all of `supabase/admin_upgrade.sql`, press Run. Safe to run twice.
2. Upload to GitHub (keep the folders): `admin/` (5 files), `js/attempts.js`, `js/dbcontent.js`.
3. In your live `index.html`, add these two lines near the other scripts, AFTER `js/engine.js` and `js/auth.js`:
       <script src="js/attempts.js"></script>
       <script src="js/dbcontent.js"></script>
   Without them students still work, but answers are not saved for review and admin changes do not reach students.
4. Take one exam as a student, then open /admin, Exam Results. The report should list every question.

Note: exams taken before step 3 have no saved answers, so they cannot be reviewed.
Weekly plan is 500 naira in the plans table; change with: update public.plans set price_ngn = 500 where code = 'weekly';
