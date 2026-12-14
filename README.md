# Tonga School Hub

DO NOT ASK FOR A PLAN. DO NOT ASK QUESTIONS. DO NOT SHOW A PLAN. START CODING IMMEDIATELY. Build it now.

I am uploading the file of the Tonga Boys Senior School App + crest + 2 author photos.

WHAT I WANT - ONE WEBSITE, TWO MODES, NO LINK:
Make ONE website with TWO modes inside the SAME website. Do NOT use an external link. Do NOT send user to another website.

Mode 1 - PUBLIC WEBSITE (this opens first):
For visitors. No login.
Pages: Home, About Us, Academics, Admissions, School Life, Gallery, News, Contact.
Beautiful like Jomo Kenyatta University website. Big photos, big titles, clean, fits phones first.

Mode 2 - SCHOOL APP (this opens when button is clicked):
This is the full app from the file I uploaded. Keep all of it: Login, Dashboards, Fees, Results, Homework, Friends, Chat, Feed, Activities, Settings, Tonga AI.
Use the uploaded file as the code for Mode 2. Do NOT start Mode 2 from zero.

FILES I AM UPLOADING:
1.  file of the school app named index.html- use it for Mode 2 and for colours / design.
2. badge.jpg / crest photo - REAL crest. Use this exact crest everywhere. Do NOT generate a fake badge. Do NOT use Lovable / AI / stock images.
3. emmanuel.jpg - Emmanuel Odiwuor.
4. crispine.jpg - Crispine Yambo.
5.the other two photos you can ue them in suitable points
SCHOOL:
Tonga Boys Senior School, formerly Tonga Boys Secondary School.
Public, Boys, Boarding, C2, Regular.
Suba, Homa Bay, Nyanza, Kenya. UIC: L8WJ, KNEC: 41709201.
700+ learners, Grade 10-12, CBE, join after KJSEA.
Principal: Mr. Kennedy Ojero.
Phone: 0722 329 676. Email: tongaboys@yahoo.com.
Motto: ASPIRE FOR EXCELLENCE.

THE BUTTON - THIS IS THE MAIN POINT:
Add ONE big Maroon button on Home, on top menu, and on every page of Mode 1. Exact text: "Open School App - Login"
When clicked, this button must SWITCH inside the SAME website from Mode 1 (Public Website) to Mode 2 (School App). It must NOT open a new link. It must NOT go to another website. It must NOT ask for a link.
Add also a button in Mode 2 to go back: "Back to Public Website" - this switches back to Mode 1 inside the same website.

OFFLINE - BUTTON MUST WORK WITHOUT INTERNET:
Make the WHOLE website a PWA that works OFFLINE.
- When user opens website once with internet, save BOTH Mode 1 and Mode 2 in phone with Service Worker + Cache.
- When user clicks "Open School App - Login" OFFLINE, it must still SWITCH to Mode 2. Do NOT show "No internet" error.
- Mode 2 must also work offline after first visit.
- Add Install / Add to Home Screen, but do NOT show download countdown or download messages.

DO NOT ADD:
1. Do NOT add School Anthem. No anthem lyrics, no anthem Play, no anthem word anywhere.
2. Do NOT add login in Mode 1 Public Website. Login is only in Mode 2.
3. Do NOT add download messages, download countdown, Download App, Install App.
4. Do NOT use Lovable / AI / stock images. Use grey placeholders for other school photos I will upload later. Only use my real crest + Emmanuel + Crispine photos.
5. Do NOT show authors on every page.
6. Do NOT show admin password in plain text. Keep admin login as in uploaded file. Passwords show as dots only.

MODE 2 - KEEP ALL FROM FILE, MAKE THEM WORK:
- Login: No auto-logout, multi-account, saved accounts, 1-tap switch, + Add Another Account. Student login = Admission No + Password only. Cursor stays while typing.
- Registration: Teacher, Parent, Student, Alumni, Staff. All go to Pending, Admin approves. No Admin registration.
- Dashboards: Super Admin All. Principal All. Teacher My Subjects / Classes / Duties / Collections. Parent My Children / Fees / Results. Student My Results / Homework / Teachers. Alumni News / Donation. Staff Duty / Department.
- Parent Linking: Admission No + Full Name. Wrong = Student Not Found. Max 2 parents per student.
- Fees, Results, Homework, Notes, Timetable, Attendance, Duties, Collections, Tasks, Dorms, Sports, Clubs, News, Gallery (Add by Text only, NO Upload button), Calendar.
- Facebook: Friends Add / Accept / People You May Know / Unfriend / Block, Chat Groups Class / Dorm / Teachers / Parents / Alumni, Feed Post Like / Comment / Share, Notifications.
- Activities Hub: 16 activities with Join / Members / Leaderboard.
- Tonga AI: Floating button, Free mode, no plan / payment. School + general + code + images.
- Settings: Change Theme Maroon / Dark Grey / Blue / Light / Dark - changes whole app instantly and saves. Font Size Small / Medium / Large. Language English / Kiswahili. Notifications. Change Password. Backup / Restore.

AUTHORS:
Add ONE button with exact text: "Who Created This App"
Place it only in Footer and About page. NOT on every page.
Clicking it opens popup in middle, dark background, X to close.
Inside show 2 cards:
Card 1: emmanuel.jpg. Name: Emmanuel Odiwuor. Role: Co-Developer & Author. Short description: One of the creators of the Tonga Boys Senior School App. He helped design and build this app so students, teachers, parents and staff can learn, connect and manage school life easily in one place.
Card 2: crispine.jpg. Name: Crispine Yambo. Role: Co-Developer & Author. Short description: One of the creators of the Tonga Boys Senior School App. He helped build and improve this app so the whole school family can stay connected, informed and organised.
Both photos MUST be visible. Round, 120px phone / 140px desktop, object-fit cover, 3px maroon border. No initials, no grey box.
Footer only: "© 2026 Tonga Boys Senior School App."

DESIGN:
Colours Maroon, Dark Grey, Blue, White. Green only for WhatsApp.
Mobile-first: fits phones majorly, 320px = 1 column, big 48px+ buttons, no horizontal scroll. Then tablet 2 columns, laptop 3 columns.
Animated buttons: hover grows + glow, click Maroon to Blue + ripple.

FINAL CHECK - JUST BUILD IT:
- One website, two modes, no external link.
- Button switches inside same website, works offline.
- No anthem. No download messages. No fake badge.
- Both author photos show in popup only.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a7cfc716-f6e6-45b0-9dde-8678e1bc9d18).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
