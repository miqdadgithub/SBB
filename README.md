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

## The whole system at a glance

```mermaid
mindmap
  root((SBB))
    People
      Visitor
      Student
        Paying seat
        Free seat
      Teacher
        Applies with documents
        Proposes courses
        Gets paid per student
      Moderator
        Reviews teachers
        Reviews courses
        Reviews free-seat requests
        Moderates Community
      Admin
        Sets rates and limits
        Runs manual payouts
    Website
      Mission
        Who we are
        Impact counter
      Classes
        Personal calendar
        Join button
      Community
        Course board
        Teacher profiles
        Discussions
      Account
        Profile and impact
        Become a teacher
        Payments and earnings
    Courses
      Proposal
        Lecture-by-lecture plan
        Schedule and time zone
        Min and max students
        Price
      Review
      Enrolment
        Minimum reached → confirmed
        Deadline missed → cancelled
      Live lessons
      Completion
    Money
      Paying students
        Own seat
        Free-seat contribution
      Organisation top-up
      Free-seat fund
      Teacher pay
        Stripe Connect
        Manual payouts
      Impact receipts
    Services
      Supabase
        Login with Google and email
        Database
        Private file storage
      Stripe
        Checkout
        Connect
      Jitsi
        Video classrooms
      Email
        Confirmations
        Reminders
```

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

```mermaid
flowchart TB
  U[Browser or phone] --> APP[SBB web app<br/>Next.js + TypeScript<br/>hosted on Vercel]
  APP --> SB[(Supabase, EU region<br/>Postgres database<br/>Auth: Google + email<br/>Storage: private documents)]
  APP --> ST[Stripe<br/>Checkout + Connect]
  ST -- webhooks --> APP
  APP --> JI[Jitsi<br/>8x8 JaaS at first,<br/>self-hosted later]
  APP --> EM[Email<br/>Resend]
```

| Need | Choice | Why |
|---|---|---|
| Web app | Next.js, TypeScript, Vercel | One codebase for pages and server logic; right-to-left Arabic; free to start. |
| Login, database, files | Supabase (EU region) | Google login built in, Postgres, private storage, row-level security so people only see their own data. GDPR-friendly. |
| Payments | Stripe Checkout + Connect | Handles cards and local methods; saves cards for charging later; pays teachers. |
| Video classes | Jitsi, embedded with its iframe API | Open source, no install, our branding. Signed tokens decide who is host and who may enter. Start on 8x8's hosted Jitsi (JaaS), move to our own server as classes grow. |
| Email | Resend | Confirmations, reminders, impact updates. |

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
| `posts`, `reports` | Community discussions and moderation. |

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
