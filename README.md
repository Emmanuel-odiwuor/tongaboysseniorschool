Tonga Boys Senior School — School In Hand App

School
Status
Mode
Offline
Motto

    ASPIRE FOR EXCELLENCE

Live App: https://tongaboysseniorschool.vercel.app/app

One Website. Two Modes. Works Offline.

A complete school system for Tonga Boys Senior School — Public Website for visitors + School App for students, teachers, parents, staff and alumni — in the SAME website. No external link. Button switches inside.
🏫 About The School
Item	Detail
Full Name	Tonga Boys Senior School
Former Name	Tonga Boys Secondary School
Type	Public, Boys, Boarding, C2, Regular
Location	Suba, Homa Bay, Nyanza, Kenya
UIC	L8WJ
KNEC Code	41709201
Learners	700+ learners, Grade 10–12
System	CBE — Competency Based Education
Joining	Learners join after KJSEA
Principal	Mr. Kennedy Ojero
Phone	0722 329 676
School Email	tongaboys@yahoo.com
Motto	ASPIRE FOR EXCELLENCE
✨ The Big Idea — Mode B

There are NOT two separate websites. There is ONE website with TWO modes:
Mode 1 — Public Website (Opens First)

For visitors. No login.

    Home, About Us, Academics, Admissions, School Life, Gallery, News, Contact
    Beautiful like JKUAT website, big photos, big titles, clean, fits phones first

Mode 2 — School App (Opens When Button Is Clicked)

For school members. Login needed.

    Dashboards, Fees, Results, Homework, Friends, Chat, Feed, Activities, Tonga AI, Settings

The Main Button

One big Maroon button on every page of Mode 1:

    Open School App - Login

When clicked, it SWITCHES inside the SAME website from Mode 1 to Mode 2.

    ❌ NOT a new link
    ❌ NOT another website
    ❌ NOT asking for a link
    ✅ Works OFFLINE — no "No internet" error

Back button in Mode 2:

    Back to Public Website — switches back to Mode 1 inside the same website.

🚀 Features
Public Website

    No login, no anthem
    Gallery — Add by Text only, NO Upload button
    News from Admin (same news as School App)
    Real crest only — no fake badge, no AI/stock images
    Grey placeholders until real photos are uploaded

School App — Login & Accounts

    No auto-logout
    Multi-account, Saved accounts, 1-tap switch, + Add Another Account
    Student login = Admission No + Password only — no email, no phone
    Passwords show as dots only
    Cursor stays while typing (no disappearing cursor bug)

Registration & Approval

    Roles: Teacher, Parent, Student, Alumni, Staff — NO Admin registration
    All new users go to Pending
    Admin approves / rejects
    Parent Linking: Admission No + Full Name → Wrong = Student Not Found
    Rule: 1 student = max 2 parents

Dashboards By Role
Role	Sees
Super Admin	All school — everything
Principal	All school — everything
Teacher	My Subjects / My Classes / My Duties / My Collections
Parent	My Children / Fees / Results
Student	My Results / My Homework / My Teachers
Alumni	Alumni News / Donation
Staff	My Duty / My Department

Admin owns/edits: WhatsApp, Paybill/Till, Fees, Dorms, Sports, Results, News, Gallery, Calendar, Teachers/Staff, Clubs.
School Work

    Fees — structure, paid, balance, Paybill/Till
    Results — teacher enters, Admin/Principal publish, student/parent view
    Homework — give, due date, submit
    Attendance, Timetable, Notes, Calendar
    Dorms, Sports, Clubs

Facebook-Like — School Only

    Friends — Add / Accept / People You May Know / Unfriend / Block
    Chat — Groups: Class / Dorm / Teachers / Parents / Alumni
    Feed — Post, Like, Comment, Share
    Notifications

Activities Hub — 16 Activities

Football, Basketball, Volleyball, Athletics, Rugby, Music, Drama, Debate, Science Club, Maths Club, Computer/ICT Club, Scouts, Environmental Club, Christian Union (CU), Journalism/Media, Chess/Board Games.

Each with Join / Members / Leaderboard.
Tonga AI — Free Mode

    FREE — no plan, no payment
    School questions (motto, principal, fees, timetable) + general + code + images
    Floating button, English / Kiswahili

Settings

    Theme: Maroon / Dark Grey / Blue / Light / Dark — changes whole app instantly and saves
    Font Size: Small / Medium / Large
    Language: English / Kiswahili
    Notifications, Change Password
    Backup / Restore — code and data are separate, updating code must NOT delete data

📱 Offline & PWA

The app is a PWA (Progressive Web App) and works offline.

    Open app once with internet — phone saves Mode 1 + Mode 2 with Service Worker + Cache.
    Turn on Flight Mode / go offline.
    Open app again — opens from saved version.
    Click Open School App - Login — still switches, no error.
    When internet returns, app updates automatically.

Add to Home Screen: Browser → Menu → Add to Home Screen → App icon on phone.
No download messages, no countdown, no forced Install.
🎨 Design System
Colour	Use
Maroon #7A1C22	Main — buttons, headers, main button
Dark Grey #2B2F33	Text, footer, secondary headers
Blue #1D4ED8	Links, second colour, button click colour
White	Background, cards
Gold #C9A227	Small lines, highlights
Green	ONLY for WhatsApp

    Buttons: Hover grows + glow, Click Maroon → Blue + ripple/bounce
    Mobile-first: 320px = 1 column, no horizontal scroll. Tablet = 2 cols, Laptop = 3 cols. 48px+ buttons.
    Images: Real crest only. No AI, no stock, no Lovable images. Grey placeholders until real photos uploaded.

📁 Project Structure

tonga-boys-senior-school-app/
├── public/                 # Public Website (Mode 1) - Lovable build
│   ├── index.html
│   ├── about.html
│   ├── academics.html
│   ├── admissions.html
│   ├── gallery.html
│   └── assets/
│       ├── badge.jpg       # REAL crest - do not replace with AI badge
│       ├── emmanuel.jpg    # Emmanuel Odiwuor
│       └── crispine.jpg    # Crispine Yambo
├── app/                    # School App (Mode 2)
│   ├── index.html
│   ├── login.html
│   ├── dashboard/
│   ├── fees/
│   ├── results/
│   ├── homework/
│   ├── friends/
│   ├── chat/
│   ├── activities/
│   └── tonga-ai/
├── sw.js                   # Service Worker - offline cache
├── manifest.json           # PWA manifest
├── README.md               # This file
└── docs/
    └── Tonga-Boys-Senior-School-App-Complete-Documents.pdf  # 20-page docs

    If your folder looks different, keep the same idea: one project, two modes, one Service Worker, one manifest.

🛠️ Getting Started
1. Clone / Download

git clone https://github.com/YOUR-USERNAME/tonga-boys-senior-school-app.git
cd tonga-boys-senior-school-app

Or: GitHub → Code → Download ZIP → Unzip.
2. Open Locally (No Build Needed)

Just open index.html in a browser, or use a local server:

# Python
python -m http.server 8000

# Node
npx serve .

Then open: http://localhost:8000
3. Use The App

    Public Website opens first.
    Click Open School App - Login.
    Register → Wait for Admin approval → Login.
    Student: Login with Admission No + Password.

4. Deploy (Vercel)

    Push to GitHub.
    Vercel → New Project → Import this repo.
    Deploy.
    Live link stays the same on every update — do NOT create a new Vercel project for updates.

5. Lovable (Public Website)

If you build Mode 1 in Lovable:

    New Project → Upload ZIP + crest + Emmanuel + Crispine photos
    Prompt must say: DO NOT ASK FOR A PLAN. START CODING IMMEDIATELY.
    Prompt must say: ONE WEBSITE, TWO MODES, NO LINK. BUTTON SWITCHES INSIDE, WORKS OFFLINE.
    Paste School App link only if Lovable needs it — for Mode B, no external link is needed.

🔐 Admin & Data Rules

    Admin account is system only — no Admin registration.
    Totals start at 0. No sample / fake data.
    Admin adds everything real: users, fees, results, dorms, sports, news, calendar.
    Code and data are separate. Updating the app must NOT delete users, results, fees, posts, chats.
    Backup weekly and before any big update.
    Never create a new app to fix a bug — edit the SAME app, so data stays.
    Never share admin password. Passwords show as dots only.

🚫 Rules — Never Add

    ❌ NO School Anthem — no lyrics, no Play, no anthem word anywhere
    ❌ NO Download messages, countdown, Download App, Install App
    ❌ NO Upload button — Gallery is Add by Text only
    ❌ NO Pre-filled / sample data
    ❌ NO Fake / AI / Stock images — real crest + real photos only
    ❌ NO Public website link/button in standalone app — button switches INSIDE
    ❌ NO Password in plain text

👨‍💻 Authors

Shown ONLY via Who Created This App button popup — in Footer and About page only, NOT on every page.
Photo	Name	Role
emmanuel.jpg	Emmanuel Odiwuor	Co-Developer & Author — Helped design and build this app so students, teachers, parents and staff can learn, connect and manage school life easily in one place.
crispine.jpg	Crispine Yambo	Co-Developer & Author — Helped build and improve this app so the whole school family can stay connected, informed and organised.

Popup: Round photos, 120px phone / 140px desktop, 3px Maroon border, object-fit: cover, dark background, X to close. No initials, no grey box.

Footer only: © 2026 Tonga Boys Senior School App.
📄 Documents

Full 20-page manual: docs/Tonga-Boys-Senior-School-App-Complete-Documents.pdf

Covers: School identity, both modes, all roles, fees/results/homework, friends/chat/feed, activities, Tonga AI, settings, offline, design, admin checklist, deployment, QR, rules, FAQs, final checklist.
📱 QR Code — Easy Access

Print the QR code from the docs / repo and stick it on the gate, notice board, and classrooms.

Scan → Opens: https://tongaboysseniorschool.vercel.app/app

Share the link on WhatsApp groups: Parents, Teachers, Students, Alumni.
❓ FAQ

Q: Button does not switch offline?
A: Open app once with internet first, so it is saved. Then test in Flight Mode. Check Service Worker is on.

Q: Parent sees "Student Not Found"?
A: Admission No or Full Name is wrong. Check exact name in school records.

Q: Cursor disappears while typing?
A: Form is re-rendering. Do not re-render while typing. Report to developer.

Q: App shows old version after update?
A: Clear cache, close app, open again. Or Publish / Update link.

Q: I forgot password?
A: Tap Forgot Password or ask Admin to reset.
📞 Contact

    School: Tonga Boys Senior School, Suba, Homa Bay, Kenya
    Phone: 0722 329 676
    Email: tongaboys@yahoo.com
    Live App: https://tongaboysseniorschool.vercel.app/app

📜 License

© 2026 Tonga Boys Senior School App. Developed by Emmanuel Odiwuor & Crispine Yambo.

For school use. If you reuse this project for another school, replace school name, crest, contacts, UIC/KNEC, and author photos with your own.

ASPIRE FOR EXCELLENCE
