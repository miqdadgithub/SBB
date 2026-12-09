<p align="center">
  <img src="docs/images/quilt.svg" alt="Twelve fabric squares: Palestinian tatreez cross-stitch alternating with Central African wax prints, sewn together with red stitches" width="600">
</p>

<h1 align="center">SBB</h1>
<p align="center"><em>Learn something. Open a seat for someone else.</em></p>
<p align="center">طلاب بلا حدود</p>

> **Status:** planning. Nothing is built yet. "SBB" is a working name, and the visual design comes later; the quilt above is a first direction.

---

## What this is

SBB is a web app that connects teachers and students for live online courses. It's part startup, part mission.

- **Everyone can learn.** Anyone, anywhere, can join a course: languages, school and university subjects, or practical skills.
- **Paying students open free seats.** Students who can pay (in Europe, North America and elsewhere) pay a fair price, and part of that money lets students in Gaza, Sudan and other places hit by war attend for free.
- **Everyone learns together.** Paying and free students sit in the same live classroom.
- **Teachers are verified and paid.** Teachers apply with their documents, are reviewed, and receive a fixed amount for every student they teach, paid or free.
- **Payers see their impact.** Every paying student is told what their contribution made possible, counted in lessons that were actually taught.

This project grows out of two earlier ones: [Gaza Students Beyond Borders](https://github.com/miqdadgithub/GSBB-SITE), which helped students from Gaza study abroad, and [Shamsun (Sun) in Arabic](https://62fcc4b9e685d.site123.me/), an online Arabic school with a learner community.

---

## Who uses it

| Role | What they can do | How they get the role |
|---|---|---|
| **Visitor** | Read the mission; browse courses and teacher profiles. | Nothing needed. |
| **Student** | Enrol on a paid seat or apply for a free one; join classes; post in Community; follow their impact. | Sign up. Everyone starts here. |
| **Teacher** | Everything a student can do, plus: propose courses, host classes, see earnings and payouts. | Apply with documents and be approved. |
| **Moderator** | Review teacher applications, course proposals and free-seat requests; moderate Community; handle reports. | Appointed by an admin. |
| **Admin** | Set teacher rates, price limits and contribution amounts; manage roles; run manual payouts; watch the fund. | The founders. |

One person can hold several roles. A teacher is always a student too.

---

## The website

The header has three sections plus the account menu:

| Section | For a visitor | For a signed-in user |
|---|---|---|
| **Mission** (home) | Who we are, how this started, the live count of free lessons given, featured courses. "Find a course" and "Teach with us". | Same, with shortcuts to their next lesson. |
| **Classes** | Upcoming course start dates. | Their own calendar. A **Join** button opens the classroom 10 minutes before each lesson. Teachers see what they teach. |
| **Community** | The course board, filtered by subject, level, teaching language, time zone and free seats. Teacher profiles. | Plus enrolling, discussions, study groups and messages, all moderated. |
| **Account** | Log in or sign up (Google or email). | Profile, impact total, "Become a teacher", payments; for teachers, "My courses" and "Earnings". |

The site is in **English, Arabic (right to left) and Italian** from day one. A course has its own teaching language, separate from the language the site is shown in.

---

## How it works, step by step

### 1. Joining

```mermaid
flowchart LR
  V[Visitor lands on Mission] --> B{Browses courses}
  B --> S[Signs up<br/>Google or email]
  S --> P[Standard account<br/>role: student]
  P --> E[Enrols in a course]
  P --> T[Applies to teach]
```

### 2. Becoming a teacher

```mermaid
flowchart TD
  A[Student opens 'Become a teacher'] --> F[Fills the application<br/>subjects, levels, languages,<br/>experience, certificates,<br/>short sample or intro video]
  F --> Q[Moderation queue]
  Q --> R{Moderator review<br/>usually within 7 days}
  R -- needs more --> M[Notes sent back] --> F
  R -- rejected --> X[Reason given<br/>can reapply later]
  R -- approved --> OK[Teacher role + verified badge]
  OK --> D[Documents deleted<br/>after review]
  OK --> C[Can propose courses]
```

The applicant can always see the status of their application. Certificates are kept in private storage that only moderators can read, and are deleted once the review is finished.

### 3. Proposing a course

A teacher fills a course proposal:

- title, subject, level (CEFR for languages, school grade, university, or skill)
- teaching language
- short and full description, prerequisites
- number of lectures, with a title and summary for **each lecture**
- lecture length, weekly days and times (with time zone), start date
- enrolment deadline
- minimum students (e.g. 3–4) and maximum students (e.g. 10–12)
- price per student, within limits set by the admin
- materials

A moderator approves the proposal or sends it back with notes. Approved courses are published on the Community board.

### 4. The life of a course

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> InReview: teacher submits
  InReview --> Draft: changes requested
  InReview --> Enrolling: approved, published on the board
  Enrolling --> Confirmed: minimum reached
  Enrolling --> Cancelled: deadline passed, minimum not reached
  Cancelled --> Draft: teacher reschedules
  Confirmed --> Running: first lesson
  Running --> Completed: last lesson
  Running --> Interrupted: teacher stops
  Completed --> [*]
  Interrupted --> [*]
```

- **Enrolling:** students join until the maximum is reached or the deadline passes. Free seats count towards the minimum.
- **Confirmed:** the moment the minimum is reached. Paying students' saved cards are charged now, never earlier.
- **Cancelled:** nobody has been charged, so there is nothing to refund. Everyone is told.
- **Interrupted:** students get money back for lessons that weren't taught.

### 5. Enrolling: paid and free seats

```mermaid
flowchart TD
  C[Course on the board] --> W{Student chooses}
  W -- paid seat --> K[Stripe Checkout<br/>card saved, not charged]
  W -- free seat --> FR{How?}
  FR -- lives in Gaza, Sudan<br/>or another listed area --> SD[Says they can't pay<br/>seat given straight away]
  FR -- referred by a<br/>partner organisation --> RF[Seat given<br/>straight away]
  FR -- other case, e.g. displaced<br/>and living in Europe --> MD[Moderator decides]
  SD --> FS[Seat reserved<br/>paid from the fund]
  RF --> FS
  MD --> FS
  MD -- usually normal price --> W
  K --> L[Place held]
  FS --> L
  L --> M{Minimum reached<br/>before deadline?}
  M -- yes --> CH[Cards charged<br/>course confirmed]
  M -- no --> CA[Course cancelled<br/>nobody charged]
```

#### Who gets a free seat

Free seats are for people who can't pay. There are three ways in:

1. **Self-registration.** Anyone living in Gaza, Sudan or another listed area who can't afford a course says so when enrolling and gets a free seat. There's no paperwork, and we trust people.
2. **Referral.** Partner organisations (schools, NGOs, community groups) can recommend students. Referred students get a free seat without asking.
3. **Other cases.** Someone from Gaza or Sudan who now lives in Germany or France, for example, normally pays the normal price. If their situation calls for it, they can ask for a free seat, and a moderator decides case by case.

Things to know:
- Free seats depend on money in the fund. When a course's free seats are full, students join a waiting list.
- Moderators can look into abuse, but the default is trust.

### 6. Attending a lecture

```mermaid
sequenceDiagram
  actor S as Student
  participant App as SBB app
  participant J as Jitsi
  actor T as Teacher
  App-->>S: Reminder email, 24h and 1h before
  T->>App: Opens Classes, presses Start
  App->>J: Creates room with a teacher (host) token
  J-->>T: Classroom opens
  S->>App: Presses Join (from 10 min before)
  App->>App: Checks the student is enrolled
  App->>J: Student token for this room only
  J-->>S: Joins the class
  Note over S,T: Live lesson: video, audio, screen share, chat
  T->>App: Ends the lesson
  App->>App: Records the lesson as taught and who attended
  App-->>S: Notes or recording, if the teacher shares them
```

- Only enrolled students can enter a room, and only the teacher can open it.
- Rooms are embedded in the course page, so there's nothing to install.
- Connections in Gaza and Sudan are slow and unstable, so classes default to low video quality and have an **audio-only** option. Recordings or notes help anyone who drops out mid-lesson.
- A lesson counts as "taught" when it happens. That record drives teacher pay and the impact numbers.

---

## Money

### Principles

- A teacher receives a **fixed amount for every student**, the same for paid and free seats.
- A paying student pays for their own seat **plus a contribution** to the free-seat fund.
- When contributions don't cover the free seats, the **organisation tops up** the fund (from its own budget and donations).
- Amounts, rates and taxes are decided later.

```mermaid
flowchart LR
  PS[Paying students] -- own seat --> TP
  PS -- contribution --> FUND[(Free-seat fund<br/>one pool, all courses)]
  ORG[Organisation<br/>and donors] -- top-up --> FUND
  FUND -- pays for free seats --> TP[Teacher pay<br/>fixed amount per student]
  TP --> SC[Stripe Connect<br/>automatic, supported countries]
  TP --> MP[Manual payout<br/>monthly, e.g. Gaza and Sudan]
  PS -. receives .-> IR[Impact receipt<br/>'5 free lessons opened in Gaza']
```

### Payments in practice

- **Collecting:** Stripe Checkout (cards, Apple Pay, Google Pay, SEPA). At enrolment the card is **saved, not charged**. It's charged when the course is confirmed.
- **Paying teachers in countries Stripe supports:** Stripe Connect pays them automatically after lessons are taught (for example in instalments through the course).
- **Paying teachers in other countries:** Stripe can't pay out to Palestine or Sudan, so these teachers have the same earnings balance in the app. An admin pays them monthly by whatever route works for them (Western Union, Payoneer, a partner organisation) and marks it paid. Teachers see one earnings page either way.
- **Impact:** every paying student gets a receipt saying what their contribution did, then updates when "their" free student's course starts and finishes. Their profile keeps a running total. The numbers only count lessons that were actually taught.

> Before payments go live: a legal entity, tax advice in Italy, and a check of sanctions rules for payouts to Sudan.

---

## Community

- **Course board:** every published course as a card, with what a student needs to decide in seconds: level, teacher, lecture plan, schedule, price or free seats, and how close it is to starting.
- **Profiles:** teachers (verified badge, subjects, courses, ratings) and students (what they're learning, optional).
- **Discussions:** spaces by subject and language, so teachers can talk to teachers and students to students.
- **Moderation:** report button on everything, moderator queue, clear rules. There are no private messages between adult teachers and minors.

---

## Technology

We picked every tool for three things: **speed** (fast pages even on weak connections in Gaza and Sudan), **design freedom** (so we can build a distinctive interface, not a template), and **security**. We also prefer well-known, well-maintained tools with large communities over anything exotic.

```mermaid
flowchart TB
  U[Browser or phone] --> CDN[Vercel edge network<br/>HTTPS, firewall, caching]
  CDN --> APP[SBB web app<br/>Next.js · React · TypeScript<br/>server in the EU]
  APP --> SB[(Supabase, EU region<br/>Postgres + row-level security<br/>Auth: Google, email, 2FA<br/>Storage: private documents)]
  APP --> ST[Stripe<br/>Checkout + Connect]
  ST -- signed webhooks --> APP
  APP --> JI[Jitsi<br/>8x8 JaaS first,<br/>self-hosted later]
  APP --> EM[Email<br/>Resend]
  APP --> RL[Upstash Redis<br/>rate limiting]
  APP --> MON[Sentry<br/>errors and alerts]
```

### Front end: what people see

| Choice | Why |
|---|---|
| **Next.js (App Router) with React and TypeScript** | Pages are built on the server and arrive ready to show, so first load is fast on slow phones and connections. Images and fonts are optimised automatically. It's the most widely used React framework, so help and hiring are easy. TypeScript catches mistakes before they reach users. |
| **Tailwind CSS** | Our own design system (colours, type, spacing) defined once and used everywhere. Its logical properties make Arabic right-to-left layouts work without duplicate styles. It ships only the CSS a page uses. |
| **shadcn/ui on Radix UI** | Unstyled, accessible building blocks (menus, dialogs, forms, tabs) that we style entirely ourselves. They give us keyboard and screen-reader support without a generic look. |
| **Motion** | Small, purposeful animation (a seat filling up, a stitch appearing) that turns off for people who prefer reduced motion. |
| **next-intl** | English, Arabic and Italian, with right-to-left switching, dates, times and currencies in each language. |
| **Progressive Web App** | Students can "install" the site on their phone's home screen and get lesson reminders, with no app store needed. |

### Back end: data and services

| Choice | Why |
|---|---|
| **Supabase (EU region)** | Managed Postgres, the most trusted open-source database. **Row-level security** enforces in the database itself who may read or change each row. Built-in login with Google, email and two-factor authentication, private file storage, daily backups with point-in-time recovery. Supabase is open source, so we can move to our own servers later. |
| **Server Actions and route handlers in Next.js** | All sensitive logic (prices, enrolment, payouts) runs on the server, never in the browser. |
| **Zod** | Every input is checked against a strict schema on the server before it is used. |
| **Stripe Checkout + Connect** | Card details go straight to Stripe and never touch our servers. Saves cards so we can charge on confirmation, and pays teachers in supported countries. |
| **Jitsi via its iframe API** | Open source, no install, our branding. Starts on 8x8's hosted Jitsi (JaaS), and moves to our own server when classes grow, for lower cost and full control. |
| **Resend** | Transactional email (confirmations, reminders, impact updates), with proper sender authentication so mail doesn't land in spam. |
| **Upstash Redis** | Rate limits on login, sign-up, enrolment and messages. |
| **Sentry** | Error tracking and alerts, with personal data stripped out. |
| **Plausible** | Privacy-friendly analytics with no cookies, so no tracking banner and no profiles of our users. |

### How we build and ship

| Choice | Why |
|---|---|
| **GitHub** with protected `main` | Every change goes through a pull request and review. |
| **GitHub Actions** | On every pull request: type check, lint, tests, and a security scan (CodeQL). |
| **Vitest and Playwright** | Unit tests for rules such as fees, minimums and the fund; end-to-end tests that click through sign-up, enrolment and joining a class. |
| **Dependabot** | Keeps libraries patched against known vulnerabilities. |
| **Vercel preview deployments** | Every pull request gets its own test link, so we can review design changes before they go live. |

### Main data

| Table | Holds |
|---|---|
| `profiles` | Name, languages, country, time zone, roles. |
| `teacher_applications` | Subjects, experience, status, moderator notes; links to private documents. |
| `courses` | Proposal fields, status (see the course life above), min and max, price, deadline. |
| `lectures` | One row per lecture: title, summary, date and time, Jitsi room, taught or not. |
| `enrolments` | Student, course, seat type (paid or free), Stripe payment reference, status. |
| `attendance` | Who attended which lecture. |
| `free_seat_requests` | Request, decision, reviewer. |
| `fund_ledger` | Every movement in and out of the free-seat fund: contributions, top-ups, payments for free seats. |
| `payouts` | Teacher, amount, method (Stripe or manual), status, reference. |
| `referrals` | Partner organisations and the students they recommend. |
| `posts`, `reports` | Community discussions and moderation. |
| `audit_log` | Every admin and moderator action, append-only. |

---

## Security

Our users include people in war zones. A leak of a name, a location or a document could put someone at real risk, not only embarrass us. Security and privacy are part of the product from the first line of code.

```mermaid
flowchart LR
  subgraph Edge
    H[HTTPS only<br/>HSTS, security headers] --> F[Firewall and<br/>rate limits]
  end
  subgraph App
    A[Login + 2FA] --> Z[Server checks role<br/>and validates input]
  end
  subgraph Data
    R[Row-level security<br/>on every table] --> P[Private storage<br/>short-lived links]
    R --> L[Audit log<br/>append-only]
  end
  F --> A
  Z --> R
```

### People's safety and privacy

- **Collect as little as possible.** We store no exact address. Country and time zone are enough, and a city is optional.
- **Location stays private.** A student's country is never shown publicly. Free-seat status is never shown to other students, and the course board shows only how many free seats are taken.
- **Display names are allowed.** Students can appear by first name or a nickname.
- **Data lives in the EU** (Supabase and Vercel EU regions), under GDPR.
- **People control their data.** They can download everything we hold about them and delete their account. Teacher documents are deleted once their review is finished.
- **No ad trackers.** No third-party cookies and no selling of data, ever.

### Accounts and access

- **Login:** Google, or email with a magic link or a strong password checked against known breached passwords.
- **Two-factor authentication** is required for moderators and admins, and offered to everyone.
- **Least privilege.** Each role sees only what it needs. Moderators see a teacher's documents only during that review.
- **Row-level security on every table.** Even if a bug in the app asked for someone else's data, the database itself refuses.
- **The database master key stays on the server.** It never reaches the browser and is never written into code.
- **Sessions** use secure, HTTP-only cookies that expire, and are signed out on password change.

### Uploaded documents

- They're kept in a private bucket. They can only be opened through links that expire within minutes.
- Only PDF and image files are accepted, up to a size limit. They're scanned for malware before a moderator opens them.
- Every time a document is opened, that access is recorded.
- Documents are deleted automatically after the review.

### Payments and money

- **No card data on our side.** Stripe Checkout handles it, which keeps us in the lightest card-security category (PCI SAQ A).
- **Prices are calculated on the server**, never trusted from the browser.
- **Stripe webhooks are verified** by signature and processed only once, so a payment can't be counted twice.
- **The fund ledger is append-only.** Entries are never edited, only corrected by new entries, so every euro can be traced.
- **Manual payouts need two people:** one admin records it and a second approves it. Payees are checked against sanctions lists before paying.

### Classrooms

- **Only the right people get in.** Rooms are opened with short-lived signed tokens made on our server: the teacher gets a host token, enrolled students get a guest token for that one room only.
- **Rooms can't be guessed.** Room names are random, and the lobby is on by default, so nobody can wander in.
- **Recording only with consent.** A lesson is recorded only if the teacher turns it on and students are told. Recordings stay private to the course.
- **When we self-host Jitsi**, we'll keep the server patched and can enable end-to-end encryption.

### The website itself

- **HTTPS everywhere**, with HSTS and a strict Content Security Policy, so the page only runs our own code.
- **Protection against common web attacks:**
  - React escapes text by default.
  - Same-site cookies and origin checks stop cross-site requests.
  - Every input is validated with Zod.
- **Bot protection** on sign-up and contact forms (Cloudflare Turnstile), plus rate limits on login, sign-up, enrolment and messages.
- **Secrets** live in Vercel's encrypted environment settings. GitHub secret scanning stops keys being committed.

### Community and safeguarding

- **Users can protect themselves.** Every post, profile and message has a report button, and users can block anyone.
- **Clear rules**, enforced by moderators, with an appeal route.
- **No private messages between adult teachers and under-18 students.** Class chat only.
- **Moderators are trained, and their actions are recorded** in the audit log.

### Running it safely

- **Backups:** daily, plus point-in-time recovery. We test a restore regularly.
- **Monitoring:** Sentry alerts on errors, and we're alerted when someone keeps failing to log in or makes a burst of payments.
- **Audit log:** every admin and moderator action (approvals, role changes, payouts) is recorded and can't be edited.
- **Updates:** Dependabot and CodeQL on every pull request; security fixes are applied within days.
- **Incident plan:** who to call, how to lock things down, and how to tell affected users. GDPR requires telling the authorities within 72 hours of a data breach.
- **Independent review:** before payments go live, an outside security review of the app and the database rules.

> Security notes for contributors: never commit secrets; never turn off row-level security on a table; never trust a price, role or user id sent from the browser; and never log personal data or documents.

---

## Roadmap

1. **Foundations:** name and logo, Mission page, login with Google and email, English, Arabic and Italian.
2. **Teachers and free courses:** teacher applications and review, course proposals and review, Community board, enrolment with minimum and maximum, Classes calendar, Jitsi classrooms. Launch with free courses only, to test everything with real students before money moves.
3. **Payments and the fund:** Stripe Checkout (charge on confirmation), contributions and the free-seat fund, impact receipts, teacher payouts (automatic and manual).
4. **Community and polish:** discussions and study groups, moderation tools, low-data mode and recordings, ratings after a course, custom Jitsi look.

---

## Open questions

- [ ] **Name.** Something that works in Arabic, English and Italian.
- [ ] **Free seats:** which areas are on the list besides Gaza and Sudan? What kind of situation earns a free seat for someone living abroad?
- [ ] **Legal home:** GSBB in Italy, or a new entity? Needed for Stripe, GDPR, donations and taxes.
- [ ] **Minors:** school students at launch, or adults first?
- [ ] **Amounts:** the teacher's fixed rate, the size of the contribution, price limits.
- [ ] **Community at launch:** course board and profiles only, or discussions and messaging too?
- [ ] **Design:** visual identity, building on the tatreez and wax-print quilt.

---

## Related

- [GSBB-SITE](https://github.com/miqdadgithub/GSBB-SITE): website of Gaza Students Beyond Borders
- [Jitsi](https://github.com/jitsi): open-source video conferencing
- [Stripe](https://stripe.com/en-it): payments
