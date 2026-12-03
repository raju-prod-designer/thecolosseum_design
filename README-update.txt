theColosseum v0.7 — GitHub Pages update (from Claude, 3 Dec 2026)
Repo: raju-prod-designer/thecolosseum_design

Copy everything in this folder into the root of the repo (same folder structure), overwriting
files with the same name. Do NOT delete files that are in the repo but not here: images and
fonts unchanged since Claude Design aren't included, so the repo's copies are still needed.

New
- Testbook.html .... User journey and UI Design testbook (250 cases). Results live in Supabase:
                     anyone can view; only raju@audena.io can edit after "Sign in to edit".
                     Page must be served at https://raju-prod-designer.github.io/thecolosseum_design/Testbook.html
- assets/ext/ ...... local avatars, flags, tech and calendar icons (replace pravatar/flagcdn)

Changed this session
- Candidate/Company pages, chat.js, pool.js, pool-threshold.js, funds.js, team-settings.js,
  challenge-*.js, pulse*.js, admin/admin-app.js, applications.js ... use assets/ext images
- challenge-setup.js, Company - Challenges.html ... "Publish steps" default on desktop + mobile
- candidate-complete.js ... profile chip shortens to fit the header

Removed in Claude (delete from the repo too)
- theColosseum - Investor Briefing.html
- theColosseum - Revenue Model.html
- theColosseum - Tech Lead Brief v2.html
