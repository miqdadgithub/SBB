<p align="center">
  <img src="docs/images/quilt.svg" alt="Twelve fabric squares: Palestinian tatreez cross-stitch alternating with Central African wax prints, sewn together with red stitches" width="600">
</p>

<h1 align="center">SBB</h1>
<p align="center"><em>Learn something. Open a seat for someone else.</em></p>
<p align="center">طلاب بلا حدود</p>

> **Status:** the home page is built (English and Arabic) from the design in [docs/design/frontend.md](docs/design/frontend.md). "Darsna / درسنا" is the working name.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev     # http://localhost:3000, redirects to /en; /ar is Arabic
npm test        # message keys and Arabic digits
npm run build   # production build
```

## What this is

A web app for live online courses (languages, school and university subjects, skills), open to everyone.

- Students who can pay take courses at a fair price, and part of every fee pays for **free seats** for students in Gaza, Sudan and other places hit by war.
- Paying and free students learn **in the same classroom**.
- Teachers are **verified**, and paid a **fixed amount per student**, whether the seat is paid or free.
- Payers see **what their money did**, counted in lessons actually taught.

It grows out of [Gaza Students Beyond Borders](https://github.com/miqdadgithub/GSBB-SITE) and [Shamsun (Sun) in Arabic](https://62fcc4b9e685d.site123.me/).

## How it works

```mermaid
mindmap
  root((SBB))
    Website
      Mission: who we are, impact counter
      Classes: calendar, Join button
      Community: course board, profiles, discussions
      Account: profile, impact, earnings
      English, Arabic, Italian
    People
      Student: everyone starts here
      Teacher: applies, is approved
      Moderator: reviews and moderates
      Admin: rates, roles, payouts
    Course life
      1. Teacher proposes
      2. Moderator approves
      3. On the board, students enrol
      4a. Minimum reached: confirmed, cards charged
      4b. Deadline missed: cancelled, nobody charged
      5. Lessons on Jitsi
      6. Completed
    Free seats
      Self-registration in Gaza, Sudan, listed areas
      Referral by partner organisations
      Living abroad: normal price, moderator may decide
    Money
      Paying students: own seat + contribution
      Organisation tops up the fund
      Teacher: fixed amount per student
      Stripe payout or manual payout
      Impact receipt to payer
    Services
      Supabase: login, data, files
      Stripe: payments
      Jitsi: classrooms
      Resend: email
```

## The journey

1. **Join.** Sign up with Google or email. Everyone starts as a student.
2. **Teach (optional).** Apply with subjects, experience, certificates and a short sample. A moderator reviews it, usually within 7 days: approved (verified badge), sent back with notes, or rejected with a reason. Documents are deleted after review.
3. **Propose a course.** The proposal includes:
   - title, subject, level and teaching language
   - description and prerequisites
   - a title and summary for each lecture
   - schedule and time zone, start date and enrolment deadline
   - minimum students (3–4) and maximum (10–12)
   - price, within limits set by the admin
   - materials

   A moderator approves it or sends it back with notes.
4. **Enrol.** Approved courses go on the Community board.
   - **Paying students** save a card. It's only charged when the minimum is reached.
   - **Free students** take a free seat, and free seats count towards the minimum.
   - **If the deadline passes without the minimum**, the course is cancelled, nobody is charged, and the teacher can reschedule.
5. **Attend.** Reminders go out 24 hours and 1 hour before each lesson. The teacher opens the Jitsi room. Enrolled students press **Join** (from 10 minutes before) and enter with a pass for that room only. Classes run inside the course page, with nothing to install, low video by default and an audio-only option for weak connections. The app records which lessons were taught and who attended.
6. **Finish.** Students can rate the course. If a teacher stops partway, students get money back for the lessons that weren't taught.

## Free seats

- **Self-registration:** anyone living in Gaza, Sudan or another listed area who can't pay says so and gets a seat.
- **Referral:** partner organisations (schools, NGOs, community groups) can recommend students.
- **Living abroad** (for example, from Gaza and now in Germany): the normal price, unless a moderator decides the case deserves a free seat.

Free seats depend on money in the fund. When it runs out, students join a waiting list. Moderators can look into abuse.

## Money

- **Teachers:** a fixed amount for every student, the same for paid and free seats.
- **Paying students:** they pay for their own seat plus a contribution to one shared free-seat fund. When contributions fall short, the organisation tops the fund up from its own budget and donations.
- **Paying teachers:**
  - In countries Stripe supports, Stripe Connect pays them automatically.
  - Elsewhere, including Gaza and Sudan, an admin pays them monthly by a route that works (Western Union, Payoneer, a partner organisation).
  - Either way, teachers see one earnings page.
- **Impact:** every payer gets a receipt (for example "5 free lessons opened in Gaza"), updates on that student's course, and a running total on their profile.
- Amounts and taxes are decided later.

## Technology

Every tool was chosen for **speed on weak connections, freedom to build our own design, and security**. We use well-known tools with large communities.

| Area | Choice | Why |
|---|---|---|
| App | **Next.js + React + TypeScript** | Pages are built on the server, so they load fast on slow phones. TypeScript catches mistakes early. |
| Styling | **Tailwind CSS** | One design system used everywhere; right-to-left Arabic without duplicate styles. |
| Components | **shadcn/ui on Radix UI** | Accessible menus, forms and dialogs that we style entirely ourselves. |
| Animation | **Motion** | Small animations, switched off for people who ask their device for reduced motion. |
| Languages | **next-intl** | English, Arabic and Italian, with dates and currencies per language. |
| Phone | **Progressive Web App** | Add to the home screen and get lesson reminders, without an app store. |
| Database, login, files | **Supabase** (EU) | Postgres with row-level security, so the database itself decides who can see each row. Login with Google and email plus two-factor, private storage, backups. Open source, so we can self-host later. |
| Input checks | **Zod** | Every input is checked on the server. |
| Payments | **Stripe Checkout + Connect** | Card details never touch our servers. Cards are charged only when a course is confirmed. Teachers are paid automatically where Stripe can. |
| Classes | **Jitsi** | Open source, with our branding. We start on 8x8's hosted version and run our own server later. |
| Email | **Resend** | Confirmations, reminders, impact updates. |
| Rate limits | **Upstash Redis** | Limits on login, sign-up, enrolment and messages. |
| Errors | **Sentry** | Alerts when something breaks, with personal data removed. |
| Analytics | **Plausible** | No cookies, no tracking. |
| Hosting | **Vercel** (EU) | Fast worldwide, built-in firewall, a preview link for every change. |
| Process | **GitHub** | Protected `main` branch, review on every pull request, automatic checks, Vitest and Playwright tests, CodeQL and Dependabot. |

**Main data tables:**
- `profiles`
- `teacher_applications`
- `courses`
- `lectures`
- `enrolments` (paid or free)
- `attendance`
- `free_seat_requests`
- `referrals`
- `fund_ledger` (append-only)
- `payouts`
- `posts`
- `reports`
- `audit_log` (append-only)

## Security

Some of our users live in war zones, and a leaked name, location or document could put someone in danger. Security is part of the product from the first line of code.

- **Privacy:**
  - We collect as little as possible: country and time zone, never an address.
  - A student's country is never shown publicly, and nobody sees who has a free seat.
  - Nicknames are allowed.
  - Data stays in the EU, under GDPR.
  - People can download or delete their data.
  - No ad trackers, and we never sell data.
- **Access:**
  - Two-factor login is required for moderators and admins.
  - Each role sees only what it needs.
  - Row-level security applies on every table.
  - Secret keys stay on the server.
  - Login sessions expire, and cookies can't be read by page scripts.
- **Documents:**
  - Private storage, opened only through links that expire within minutes.
  - PDF and images only, scanned for viruses.
  - Every opening is recorded, and documents are deleted after review.
- **Money:**
  - No card data on our side (Stripe Checkout).
  - Prices are calculated on the server.
  - Messages from Stripe are checked to be genuine and counted only once.
  - The fund ledger can only be added to, never edited.
  - A manual payout needs a second admin to approve it, plus a sanctions check.
- **Classrooms:**
  - Short-lived passes: host for the teacher, one room only for each student.
  - Room names can't be guessed, and there's a waiting room.
  - Nothing is recorded without consent.
- **Website:**
  - HTTPS with strict security headers.
  - Every input checked.
  - Cloudflare Turnstile and rate limits against bots.
  - Secrets kept out of the code and scanned for on GitHub.
- **Safeguarding:**
  - Report and block buttons everywhere.
  - Clear rules, with moderators' actions recorded.
  - No private messages between adult teachers and under-18 students.
- **Operations:**
  - Backups, with regular restore tests.
  - Alerts and an audit log.
  - Security fixes within days.
  - A plan for a data breach (GDPR requires reporting within 72 hours).
  - An outside security review before payments go live.

> **For contributors:** never commit secrets, never disable row-level security, never trust a price, role or user id from the browser, and never log personal data.

## Roadmap

1. **Foundations:** name, logo, Mission page, login, three languages.
2. **Teachers and free courses:** applications, course proposals, the board, enrolment, calendar, Jitsi. Launch with free courses only.
3. **Payments:** Stripe, the free-seat fund, impact receipts, teacher payouts.
4. **Community and polish:** discussions, moderation tools, low-data mode, recordings, ratings.

## Open questions

- [ ] **Name.** It should work in Arabic, English and Italian.
- [ ] **Free-seat areas** beyond Gaza and Sudan, and which cases abroad deserve a free seat.
- [ ] **Legal home:** GSBB in Italy, or a new entity? Needed for Stripe, GDPR, donations and taxes.
- [ ] **Minors:** school students at launch, or adults first?
- [ ] **Amounts:** the teacher's rate, the size of the contribution, price limits.
- [ ] **Community at launch:** the board and profiles only, or discussions and messaging too?
- [ ] **Design:** visual identity, building on the quilt.

## Contributors

- **Almiqdad Yahya** ([miqdadgithub](https://github.com/miqdadgithub)): co-founder
- **Safa Yassin** ([safayassino](https://github.com/safayassino)): co-founder
- **Claude** ([Anthropic](https://www.anthropic.com/claude)): AI assistant, worked on the planning, system design and documentation

## Related

[GSBB-SITE](https://github.com/miqdadgithub/GSBB-SITE) · [Shamsun in Arabic](https://62fcc4b9e685d.site123.me/) · [Jitsi](https://github.com/jitsi) · [Stripe](https://stripe.com/en-it)
