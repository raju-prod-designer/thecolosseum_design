theColosseum v0.7 — GitHub Pages update (from Claude, 15 Dec 2026)
Repo: raju-prod-designer/thecolosseum_design

HOW TO UPDATE
Copy everything in this folder into the root of the repo (same folder structure), overwriting
files with the same name. Do NOT delete files that are in the repo but not here: images and
fonts unchanged since Claude Design aren't all included, so the repo's copies are still needed.
Every file in this folder matches the published Claude project as of today.

NEW FILES SINCE THE LAST UPDATE (3 Dec)
- Candidate - 404.html, Company - 404.html ...... page-not-found screens
- Email - Password reset.html, Email - Verification code.html ... new email templates
- first-run.js ...... new-user dashboards (4 steps + done) for both sides, phone-ready
- help-content.js ... Help questions store, edited from Admin Ops > Help content
- nav-center.js ..... centres the company top menu between logo and profile pill
- pw-eye.js ......... show/hide password toggle (eye / eye-off) on every password field

WHAT CHANGED
- Candidate & Company Settings ... email notifications (collapsible), two-step verification,
                                   sign out, password show/hide
- Admin - Operations ............. Help content editor (add/edit/hide/reorder/publish)
- Candidate/Company Help ......... Ask Vesta attach + mic + send; topic filters as text tabs
- Candidate - AI Interview copy .. full phone layout, chat attachments, plan sheet
- Candidate - Webapp copy ........ timeline pill shows time remaining; follow pill centred;
                                   company tagline hidden in profile popup
- Company - Challenges ........... tier step (Bronze/Gold/Platinum) when publishing;
                                   closed bounty shows its finalists and correct prize split;
                                   #new in the address opens a new challenge
- Candidate & Company Dashboard .. open as a New user at Step 1 by default (desktop + phone);
                                   switch to Active account in Tweaks
- Company - Dashboard ............ phone briefing buttons centred; new-user card now introduces
                                   New challenge (button opens Company - Challenges.html#new)
- Sign up ........................ creative roles and skills for candidates
- Email templates ................ text centred in all emails
- app-shell.css, pulse-dock.css, challenge-setup.js, pool-threshold.js, help.js,
  admin/admin-app.js ............. supporting changes for the above

NOTE
Help content edits made in Admin Ops are saved in the editor's own browser for now, so they
won't show for other visitors to the GitHub Pages site until a shared database is added.
