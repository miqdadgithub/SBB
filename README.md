<h1 align="center">YAZOL</h1>
<p align="center"><em>Learn something. Open a seat for someone else.</em></p>
<p align="center">طلاب بلا حدود</p>

> **Status:** Buliding V1 
>

[What this is](#what-this-is) · [How it works](#how-it-works) · [System map](#system-map) · [The journey](#the-journey) · [Free seats](#free-seats) · [Money](#money) · [Technology](#technology) · [What it costs](#what-it-costs) · [Security](#security) · [Roadmap](#roadmap) · [Open questions](#open-questions) · [Glossary](#glossary)

## What this is

A web app for live online courses (languages, school and university subjects, skills), open to everyone.

- Students who can pay take courses at a fair price, and part of every fee pays for **free seats** for students in Gaza, Sudan and other places hit by war.
- Paying and free students learn **in the same classroom**; No segregation.
- Teachers are **verified**, and paid a **fixed amount per student**, whether the seat is paid or free.
- Payers see **what their money did**, counted in lessons actually taught.

It grows out of [Gaza Students Beyond Borders](https://github.com/miqdadgithub/GSBB-SITE) and [Shamsun (Sun) in Arabic](https://62fcc4b9e685d.site123.me/).

## How it works

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif","fontSize":"14px","lineColor":"#6e7781","textColor":"#1f2328","primaryTextColor":"#1f2328","edgeLabelBackground":"#ffffff","titleColor":"#6e7781"},"flowchart":{"curve":"basis","nodeSpacing":18,"rankSpacing":58,"padding":10,"wrappingWidth":420}}}%%
flowchart TB
    accTitle: Yazol system map
    accDescr: People open the Vercel website and server directly. Cloudflare holds the web address and runs the human check beside it. The server alone talks to Supabase, Stripe, Resend and Jitsi. Card details and live video go straight from the browser to Stripe and Jitsi.

    PEOPLE(["👥 <b>People</b><br/>Students · Teachers · Moderators · Admins<br/><i>in a browser or on a phone, anywhere</i>"])

    CF("☁️ <b>Cloudflare</b><br/><i>address + human check</i><br/>holds our web address<br/>yazol.org (DNS only)<br/>Turnstile: the human check<br/><i>visits never pass through it</i>")

    HUB("▲ <b>Vercel</b> · our website and server code<br/>🖥️ Website: what people see, English · Arabic · Italian<br/>⚙️ Server code: logins, seats, payments, secret keys<br/><i>Next.js + TypeScript · set to run in Frankfurt (EU)</i>")

    subgraph SERVICES["🧩 Services we use"]
        JI("🎥 <b>Jitsi</b><br/><i>live classes</i><br/>video room in the course<br/>page, nothing to install<br/>8x8 hosts it first,<br/>our own server later<br/>recorded only with consent")
        ST("💳 <b>Stripe</b><br/><i>payments</i><br/>the student types the card<br/>on Stripe's own page<br/>we never see the card<br/>charged once class is on<br/>Connect pays the teachers")
        RS("✉️ <b>Resend</b><br/><i>email</i><br/>confirmations, reminders<br/>24 h and 1 h before class<br/>impact updates for payers<br/>sent from our own address<br/>(set up with DNS records)")
        SB("🗄️ <b>Supabase</b><br/><i>the memory</i><br/>accounts, courses, seats<br/>attendance, free-seat fund<br/>login: Google or email<br/>2-step: moderators, admins<br/>private files, access rules")
    end

    subgraph RESULTS["📦 Results"]
        FREE("🤝 <b>Free seats</b><br/>self-registration or a<br/>partner referral,<br/>while the shared fund lasts")
        PAID("🎓 <b>Teachers get paid</b><br/>a fixed amount per student<br/>Stripe Connect where it works,<br/>otherwise an admin pays")
        MAIL("📬 <b>Inboxes</b><br/>confirmations, reminders,<br/>impact updates")
    end

    PEOPLE -->|"<b>1</b> opens yazol.org,<br/>straight to Vercel"| HUB
    PEOPLE <-.->|"address lookup<br/>+ human check"| CF
    CF <-->|"<b>2</b> server confirms<br/>the check"| HUB
    HUB <-->|"<b>3</b> log in,<br/>read + write"| SB
    HUB <-->|"<b>4</b> sends the student to pay<br/><b>6</b> Stripe reports back:<br/>card saved, later paid"| ST
    PEOPLE <-.->|"<b>5</b> card typed<br/>on Stripe's page"| ST
    HUB -->|"<b>7</b> confirmations<br/>+ reminders"| RS
    HUB <-->|"<b>8</b> signs a pass for one room<br/><b>10</b> who joined and left<br/>(attendance, still open)"| JI
    PEOPLE <-.->|"<b>9</b> live video"| JI
    ST -->|"<b>11</b> pays the<br/>teacher (Connect)"| PAID
    RS -->|"delivers"| MAIL
    SB -->|"keeps the requests<br/>and the fund"| FREE

    classDef people fill:#FFF8E1,stroke:#B7791F,stroke-width:2.5px,color:#3B2F0A
    classDef cf fill:#FFF1E6,stroke:#E07A2D,stroke-width:2.5px,color:#4A2506
    classDef vercel fill:#1F1D18,stroke:#C9962B,stroke-width:2.5px,color:#F4F0E6
    classDef sb fill:#E6F6EE,stroke:#2F9E6B,stroke-width:2.5px,color:#0B3D27
    classDef st fill:#EFECFF,stroke:#6B5BD6,stroke-width:2.5px,color:#26205C
    classDef rs fill:#E6EFFF,stroke:#2F6FD6,stroke-width:2.5px,color:#0F2E63
    classDef ji fill:#E0F5F7,stroke:#1B8F9C,stroke-width:2.5px,color:#08373D
    classDef out fill:#FFFDF2,stroke:#B7791F,stroke-width:2px,color:#3B2F0A

    class PEOPLE people
    class CF cf
    class HUB vercel
    class SB sb
    class ST st
    class RS rs
    class JI ji
    class FREE,PAID,MAIL out

    style SERVICES fill:none,stroke:#afb8c1,stroke-width:1.5px,stroke-dasharray:6 5
    style RESULTS fill:none,stroke:#d4b36a,stroke-width:1.5px,stroke-dasharray:6 5

    linkStyle default stroke:#6e7781,stroke-width:2.4px
    linkStyle 0 stroke:#0969da,stroke-width:2.8px
    linkStyle 1,5,8 stroke:#0969da,stroke-width:2.4px,stroke-dasharray:7 5
    linkStyle 9,10,11 stroke:#B7791F,stroke-width:2.4px
```

*How to read the map: blue arrows are the visitor's own browser connecting (dashed means straight to a service, not through our server). Grey arrows are our server talking to a service. Gold arrows are results. The numbers follow one paid class, from the first visit to the teacher's payout.*

### Positions

| position | What they do |
|---|---|
| **Student** | Everyone starts here. Enrols in courses with a paid or free seat, joins classes and rates courses. |
| **Teacher** | A student who applied and was approved by a moderator (verified badge). Proposes courses, teaches them and sees their earnings page. |
| **Moderator** | Reviews teacher applications and course proposals, moderates the community, can look into abuse of free seats. Signs in with two-factor login. |
| **Admin** | Sets rates and the limits on course prices, manages roles, and payment for teachers where Stripe can't (a second admin approves each manual payout). Signs in with two-factor login. |

### The components

| component | What it does for YAZOL |
|---|---|
| [Vercel](https://vercel.com/docs) | Serves the website and runs the server code: logins, seats, prices, payments. The secret keys for every other service sit in its settings. |
| [Supabase](https://supabase.com) | The memory. It runs the Postgres database, login with Google or email, and private file storage. |
| [Stripe](https://stripe.com/en-it) | Takes card payments on its own page, keeps the card details, and pays teachers through Connect. |
| [Resend](https://resend.com) | Sends the emails: confirmations, reminders and impact updates. |
| [Jitsi](https://jitsi.org) | The video classroom. 8x8 hosts it at first, and we rent our own server later. |
| [Cloudflare](https://www.cloudflare.com) | Holds the web address (DNS) and runs the Turnstile human check. |

Smaller helpers sit beside the server and are not drawn: Upstash (rate limits), Sentry (error alerts), Plausible (visitor counts) and GitHub (the code). They are listed under [Technology](#technology).

### Why the server sits in the middle

Supabase, Stripe, Resend and Jitsi don't talk to each other, except that Supabase can send its login emails through Resend. The server code on Vercel passes the work between them: it asks Supabase who a person is, asks Stripe to start a payment, asks Jitsi for a room pass and asks Resend to send an email. Each service gives us a secret key. The keys stay in the server's settings, where nobody using the website can read them.

Some connections skip the server on purpose:

- **Card details** go from the student's browser to Stripe's own payment page. Stripe then sends our server a webhook with the result.
- **Live video** goes from each browser to the Jitsi room. The server only hands out the pass that lets a person in.
- **The human check** runs in the visitor's browser. The server then asks Cloudflare whether the answer is genuine.
- **Sign-in with Google** sends the browser to Google and Supabase and back to the site. After that the server reads the session from a cookie ([Supabase: server-side auth](https://supabase.com/docs/guides/auth/server-side)).

### Cloudflare

Cloudflare does two jobs for us.

1. **The web address.** It holds the domain (planned: `yazol.org`) and the DNS records that tell browsers which server shows the site ([DNS docs](https://developers.cloudflare.com/dns/)). Cloudflare Registrar sells domains at cost and includes free privacy for the owner's contact details ([Registrar](https://www.cloudflare.com/products/registrar/)).
2. **The human check.** Turnstile tells people from bots without a puzzle ([Turnstile docs](https://developers.cloudflare.com/turnstile/)). The widget runs in the browser. Cloudflare's docs add that the server must also verify every answer with Cloudflare, because the widget alone doesn't protect a form ([server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)).

Cloudflare can also sit in front of a site and pass every visit through its own network (a reverse proxy). We don't use it that way. Vercel recommends connecting visitors directly to its network: a proxy adds a hop, can hide the visitor's address from Vercel's firewall, and Vercel's Bot Protection doesn't work behind one ([Vercel: reverse proxies](https://vercel.com/docs/security/reverse-proxy)). For a site that only uses Cloudflare for DNS, Vercel says to set the records to **DNS only**, so visitors connect straight to Vercel ([Vercel: Cloudflare with Vercel](https://vercel.com/kb/guide/cloudflare-with-vercel)). The records Resend asks for in Cloudflare are also set to DNS only ([Resend: Cloudflare](https://resend.com/docs/knowledge-base/cloudflare)).

### Where the servers run

Security promises that data stays in the EU. Two settings make that true for the two main pieces:

- Supabase offers Central EU (Frankfurt, `eu-central-1`) as a region ([Supabase regions](https://supabase.com/docs/guides/platform/regions)). The project is created there.
- Vercel runs server code in Washington, D.C. (`iad1`) unless told otherwise, so the project's function region has to be set to Frankfurt (`fra1`), next to the database ([Vercel regions](https://vercel.com/docs/regions)).

The other services have not been checked yet; see [Open questions](#open-questions).

## The journey

### 1. Join

Sign up with Google or email. Everyone starts as a student.

**The person sees** a sign-up page in English, Arabic or others (right-to-left for Arabic) with a "Continue with Google" button, an email option and a short human check. After signing in they land on their account as a student.

**Behind the scenes**

1. The page comes from Vercel. A Turnstile widget from Cloudflare runs in it and gives the browser a token once the visitor passes.
2. The server sends the token to Cloudflare to check it. A sign-up without a valid token is refused.
3. The server asks Supabase Auth to create the account. With Google, the browser goes to Google and back. With email, Supabase sends a link or code to confirm the address. These emails can go out through Resend so they come from our own address ([Resend: Supabase SMTP](https://resend.com/docs/send-with-supabase-smtp)).
4. The server creates the person's profile. It holds a nickname, and only a country and a time zone, never an address.
5. The browser keeps a session cookie that page scripts can't read. The session expires after a while.
6. Upstash Redis keeps the counts for the rate limits on sign-up, login, enrolment and messages ([Upstash rate limiting](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview)).

**Saved in** `profiles`. The login itself (email, Google link, two-factor setting) lives in Supabase Auth.

### 2. Teach (optional)

```mermaid
stateDiagram-v2
    [*] --> Submitted: teacher applies
    Submitted --> Approved: verified badge
    Submitted --> SentBack: notes from the moderator
    Submitted --> Rejected: reason given
    SentBack --> Submitted: teacher updates and resubmits
    Approved --> [*]
    Rejected --> [*]
```

Apply with subjects, experience, certificates and a short sample. A moderator reviews it, usually within 7 days: approved (verified badge), sent back with notes, or rejected with a reason. Documents are deleted after review.

**The person sees** an application form, then a status on their account: waiting, approved, sent back with notes, or rejected with a reason.

**Behind the scenes**

1. The server checks every field and saves the application in `teacher_applications`.
2. Uploaded files must be PDF or images. They are scanned for viruses and stored in a private Supabase bucket, which has no public links.
3. A moderator opens a document through a link that stops working after a few minutes (a signed URL, see [Supabase: serving downloads](https://supabase.com/docs/guides/storage/serving/downloads)). Each opening is written to the `audit_log`, which can only be added to.
4. The moderator decides. Approval gives the teacher role and the verified badge. A sent-back application waits for the teacher's changes. A rejection carries a reason.
5. After the review the documents are deleted. The decision and the moderator's name stay in the log.



### 3. Propose a course

```mermaid
stateDiagram-v2
    [*] --> Proposed: teacher submits
    Proposed --> SentBack: moderator adds notes
    SentBack --> Proposed: teacher revises
    Proposed --> OnTheBoard: moderator approves
    OnTheBoard --> Confirmed: minimum reached, cards charged
    OnTheBoard --> Cancelled: deadline passed, nobody charged
    Confirmed --> Running: first lesson
    Running --> Completed: last lesson taught
    Running --> Stopped: teacher stops partway
    Completed --> [*]
    Cancelled --> [*]
    Stopped --> [*]
    note right of Cancelled
        The teacher can reschedule.
    end note
    note right of Stopped
        Students get money back for lessons not taught.
    end note
```

The proposal includes:

- title, subject, level and teaching language
- description and prerequisites
- a title and summary for each lecture
- schedule and time zone, start date and enrolment deadline
- minimum students (3–4) and maximum (10–12)
- price, within limits set by the admin
- materials (optional)

A moderator approves it or sends it back with notes.

**The teacher sees** a form with these fields. The teacher gets a status for the proposal, the same way as for the application.

**Behind the scenes**

1. The server checks the proposal, for example that the maximum isn't below the minimum, that the price sits within the admin's limits and that the deadline comes before the start date. The schedule is saved with its time zone, so each student sees lessons at their local time.
2. It saves one row in `courses` and one row per lecture in `lectures`. Materials are stored as files in Supabase.
3. The proposal waits for a moderator, who approves it or sends it back with notes. Both actions are recorded.
4. An approved course appears on the Community board. A sent-back one returns to the teacher for changes.

A course from proposal to the last lesson, which also covers steps 4 to 6:

### 4. Enrol

```mermaid
sequenceDiagram
    actor S as Student
    participant W as Website on Vercel
    participant DB as Supabase
    participant ST as Stripe
    participant EM as Resend
    S->>W: Press Enrol
    W->>DB: Check seats and price
    W->>ST: Ask for a card-saving page
    W-->>S: Send to Stripe's page
    S->>ST: Type the card
    ST-->>W: Webhook, card saved
    W->>DB: Save the enrolment
    Note over W,ST: Later, when the minimum is reached
    W->>ST: Charge each saved card
    ST-->>W: Webhook, paid
    W->>DB: Confirm the course
    W->>EM: Send confirmations
    EM-->>S: Confirmation email
```


Approved courses go on the Community board.

- **Paying students** save a card. It's only charged when the minimum is reached.
- **Free students** take a free seat, and free seats count towards the minimum.
- **If the deadline passes without the minimum**, the course is cancelled, nobody is charged, and the teacher can reschedule.

**The person sees** a course page with the schedule, the price or the free-seat button, how many students have joined so far, and the enrolment deadline. After enrolling they see a status: waiting for the minimum, confirmed, or cancelled.

**A paying student, behind the scenes**

1. The server checks that the course is open, a seat is left and the deadline hasn't passed. It works out the price itself and ignores any price sent by the browser.
2. It asks Stripe for a Checkout page in setup mode, which saves a card without charging it ([Stripe: save and reuse](https://docs.stripe.com/payments/checkout/save-and-reuse)).
3. The browser goes to Stripe's page and the student types the card there. The number never reaches our servers.
4. Stripe sends our server a webhook saying the card is saved. The server checks that the message is genuine, notes its event ID so a repeat does nothing ([Stripe: webhooks](https://docs.stripe.com/webhooks)), and saves the enrolment.

**When the minimum is reached**

5. The server charges every saved card: the student's own seat plus the contribution to the free-seat fund. A charge on a saved card made while the student is away is called an off-session payment ([Stripe: setup intents](https://docs.stripe.com/payments/setup-intents)). The contribution goes into the `fund_ledger`.
6. A bank can still ask the student to confirm a charge made this way, so the flow needs a recovery path. **Proposal:** email the student a link to confirm, and hold the seat for a fixed number of hours (see [Open questions](#open-questions)).
7. Once the charges have gone through, the course is confirmed. Each student gets an email with the schedule, and the teacher is told.

**A free student, behind the scenes**

1. The server checks the claim against the rules in [Free seats](#free-seats) and checks that the fund has money. If the fund is empty, the student joins a waiting list.
2. It saves the request in `free_seat_requests`, and the partner in `referrals` when someone recommended the student. It then adds the enrolment as free.
3. The seat counts towards the minimum straight away. Nobody else sees that it is free: the class list shows no difference.

**If the deadline passes without the minimum**, a scheduled job on the server catches it. The course is cancelled, the saved cards are never charged, students and teacher get an email, and the teacher can reschedule.


### 5. Attend


```mermaid
sequenceDiagram
    actor S as Student
    actor T as Teacher
    participant W as Website
    participant DB as Supabase
    participant J as Jitsi
    Note over S,W: Resend emails reminders 24 hours and 1 hour before
    T->>W: Open the room
    W->>DB: Teaches this lesson?
    W-->>T: Host pass
    T->>J: Enter as host
    S->>W: Press Join
    W->>DB: Enrolled?
    W-->>S: Pass, this room only
    S->>J: Enter the room
    J-->>W: Who joined and left
    W->>DB: Save attendance
```


Reminders go out 24 hours and 1 hour before each lesson. The teacher opens the Jitsi room. Enrolled students press **Join** (from 10 minutes before) and enter with a pass for that room only. Classes run inside the course page, with nothing to install, low video by default and an audio-only option for weak connections. The app records which lessons were taught and who attended.

**The person sees** the course page with a calendar of lessons. Ten minutes before the next lesson the Join button appears for enrolled students, and the teacher has a button to open the room. The video room appears inside the same page.

**Behind the scenes**

1. A scheduled job asks Resend to email each enrolled student 24 hours and 1 hour before every lesson. Phones with the app on the home screen can show the reminder too ([MDN: Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)).
2. The teacher opens the room. The server checks that this person teaches the lesson and signs a pass (a JWT) that makes them the host. The pass names the room and sets `context.user.moderator` ([8x8: JWT](https://developer.8x8.com/jaas/docs/api-keys-jwt)).
3. A student presses Join. The server checks the enrolment and signs a short-lived pass for that one room, with no host rights. Room names can't be guessed, and the room has a waiting room.
4. The course page opens the room with Jitsi's iFrame API and the pass ([8x8: iFrame API](https://developer.8x8.com/jaas/docs/iframe-api-integration)). Nothing is installed. Video starts at low quality, and a student on a weak connection can switch to audio only.
5. Nothing is recorded without consent.
6. The server records which lessons were taught and who attended in `lectures` and `attendance`.

**How attendance is captured** is still open. JaaS can send our server a message when someone joins or leaves a room (`PARTICIPANT_JOINED` and `PARTICIPANT_LEFT`, see [8x8: webhooks](https://developer.8x8.com/jaas/docs/webhooks-payload)). The other option is a register that the teacher fills in at the end of the lesson.

### 6. Finish

Students can rate the course. If a teacher stops partway, students get money back for the lessons that weren't taught.

**Behind the scenes**

1. After the last lesson the course is marked completed, and students can leave a rating.
2. Payers get updates on that student's course, and the running total on their profile goes up. Impact counts lessons actually taught, which is why the lesson and attendance records matter.
3. The teacher's earnings page shows the fixed amount per student. Stripe Connect pays it out, or an admin pays it by hand (see [Money](#money)).
4. If a teacher stops partway, the course is marked stopped. The server works out the lessons not taught and refunds the paying students for them through Stripe. How the refund is calculated is one of the amounts still to be decided.

## Free seats

```mermaid
flowchart TD
    A["A student asks for a free seat"] --> B{"How does the student qualify?"}
    B -->|"Lives in Gaza, Sudan or a listed area"| C["Self-registration"]
    B -->|"A partner organisation recommends the student"| D["Referral"]
    B -->|"Lives abroad"| E{"Does a moderator decide the case deserves a free seat?"}
    E -->|"No"| F["Normal price"]
    E -->|"Yes"| G{"Is there money in the fund?"}
    C --> G
    D --> G
    G -->|"Yes"| H["Free seat, counted towards the minimum"]
    G -->|"No"| I["Waiting list"]
```

- **Self-registration:** anyone living in Gaza, Sudan or another listed area who can't pay gets a seat.
- **Referral:** partner organisations (schools, NGOs, community groups) can recommend students.
- **Living abroad** (for example, from Gaza and now in Germany): the normal price, unless a moderator decides the case deserves a free seat.

Free seats depend on money in the fund. When it runs out, students join a waiting list.

**Saved in** `free_seat_requests` for each claim, `referrals` for each partner recommendation, and `enrolments` once the seat is granted. The fund's balance comes from `fund_ledger`, which can only be added to. A student's country is never shown publicly, and nobody sees who has a free seat. How a false claim is caught is still open; see [Open questions](#open-questions).

## Money

```mermaid
flowchart TD
    PAY["Paying student"]
    ORG["Organisation budget and donations"]
    FUND[("Free-seat fund")]
    FREE["Free student's seat"]
    TEACH["Teacher: fixed amount per student"]
    STRIPE["Stripe Connect pays automatically"]
    MANUAL["An admin pays through other means"]
    RECEIPT["Impact receipt to the payer"]

    PAY -->|"own seat"| TEACH
    PAY -->|"contribution"| FUND
    PAY -.-> RECEIPT
    ORG -->|"tops up"| FUND
    FUND -->|"pays for"| FREE
    FREE -->|"same fixed amount"| TEACH
    TEACH -->|"countries Stripe supports"| STRIPE
    TEACH -->|"elsewhere, including Gaza and Sudan"| MANUAL
```

- **Teachers:** a fixed amount for every student, the same for paid and free seats.
- **Paying students:** they pay for their own seat plus a contribution to one shared free-seat fund. When contributions fall short, the organisation tops the fund up from its own budget and donations.
- **Paying teachers:**
  - In countries Stripe supports, Stripe Connect pays them automatically.
  - Elsewhere, including Gaza and Sudan, an admin pays them monthly by a route that works (Western Union, Payoneer, a partner organisation).
  - Either way, teachers see one earnings page.
- **Impact:** every payer gets a receipt (for example "5 free lessons opened in Gaza"), updates on that student's course, and a running total on their profile (later to agree on).
- Amounts and taxes are decided later.

### How Stripe pays teachers

With Stripe's *separate charges and transfers*, the platform collects the students' money first and later sends each teacher an amount it chooses. That suits a fixed amount per student ([Stripe: separate charges and transfers](https://docs.stripe.com/connect/separate-charges-and-transfers)).

Stripe's standard Connect setup pays across borders only between platforms and teachers based in the US, UK, EEA, Canada or Switzerland. For teachers elsewhere, Stripe points to other products or to its sales team ([Stripe: cross-border payouts](https://docs.stripe.com/connect/cross-border-payouts)). Whether Stripe supports teachers in Gaza or Sudan has not been confirmed, so manual payouts are the working assumption there.

Connect fees depend on who sets prices for the connected accounts. There is no Connect fee when Stripe does, and when the platform does it is €2.00 per monthly active account, 0.25% of payout volume and €0.10 per payout sent ([Stripe pricing, Italy](https://stripe.com/en-it/pricing)). Which case applies to YAZOL is not decided.

Manual payouts follow the rule in [Security](#security): a second admin approves each one, and a sanctions check comes first.

## Technology

Every tool was chosen for **speed on weak connections, freedom to build our own design, and security**. We use well-known tools with large communities.

| Area | Choice | Why |
|---|---|---|
| App | **[Next.js](https://nextjs.org/docs) + [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)** | Pages are built on the server, so they load fast on slow phones. TypeScript catches mistakes early. |
| Styling | **[Tailwind CSS](https://tailwindcss.com)** | One design system used everywhere; right-to-left Arabic without duplicate styles. |
| Components | **[shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com)** | Accessible menus, forms and dialogs that we style entirely ourselves. |
| Animation | **[Motion](https://motion.dev)** | Small animations, switched off for people who ask their device for reduced motion. |
| Languages | **[next-intl](https://next-intl.dev)** | English, Arabic and Italian, with dates and currencies per language. |
| Phone | **[Progressive Web App](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)** | Add to the home screen and get lesson reminders, without an app store. |
| Database, login, files | **[Supabase](https://supabase.com)** (EU) | Postgres with row-level security, so the database itself decides who can see each row. Login with Google and email plus two-factor, private storage, backups. Open source, so we can self-host later. |
| Input checks | **[Zod](https://zod.dev)** | Every input is checked on the server. |
| Payments | **[Stripe](https://stripe.com/en-it) Checkout + Connect** | Card details never touch our servers. Cards are charged only when a course is confirmed. Teachers are paid automatically where Stripe can. |
| Classes | **[Jitsi](https://jitsi.org)** | Open source, with our branding. We start on 8x8's hosted version and run our own server later. The [Jitsi handbook](https://jitsi.github.io/handbook/) has a self-hosting guide, and Hetzner, which has data centres in Germany and Finland ([Hetzner Cloud](https://www.hetzner.com/cloud)), is one option for the server. |
| Email | **[Resend](https://resend.com)** | Confirmations, reminders, impact updates. |
| Rate limits | **[Upstash Redis](https://upstash.com)** | Limits on login, sign-up, enrolment and messages. |
| Errors | **[Sentry](https://sentry.io)** | Alerts when something breaks, with personal data removed ([data scrubbing](https://docs.sentry.io/security-legal-pii/scrubbing/)). |
| Analytics | **[Plausible](https://plausible.io)** | No cookies, no tracking. |
| Hosting | **[Vercel](https://vercel.com/docs)** (EU) | Fast worldwide, built-in firewall, a preview link for every change. The server code must be set to Frankfurt; see [Where the servers run](#where-the-servers-run). |
| Domain and human check | **[Cloudflare](https://www.cloudflare.com)** (Registrar, DNS, Turnstile) | The domain at cost price, with DNS only so visitors go straight to Vercel. Turnstile checks that a visitor is a person. |
| Process | **[GitHub](https://github.com)** | Protected `main` branch, review on every pull request, automatic checks, [Vitest](https://vitest.dev) and [Playwright](https://playwright.dev) tests, [CodeQL](https://codeql.github.com) and [Dependabot](https://docs.github.com/en/code-security/dependabot). |

**Main data tables:**

| Table | What it holds | Step |
|---|---|---|
| `profiles` | Each person's profile: nickname, country, time zone | 1 |
| `teacher_applications` | Teacher applications and their status | 2 |
| `courses` | Course proposals and approved courses | 3 |
| `lectures` | The lessons of each course, with title and summary | 3, 5 |
| `enrolments` (paid or free) | Who is in which course, and whether the seat is paid or free | 4 |
| `attendance` | Who attended which lesson | 5 |
| `free_seat_requests` | Free-seat claims | 4 |
| `referrals` | Recommendations from partner organisations | 4 |
| `fund_ledger` (append-only) | Money paid into and out of the free-seat fund | 4, 6 |
| `payouts` | Payments to teachers | 6 |
| `posts` | Community board posts and discussions | |
| `reports` | Reports sent with the report buttons | |
| `audit_log` (append-only) | Who did what: moderator actions and document openings | 2, 3 |

The names come from the plan. The exact columns are decided when each table is built.

## Security

Some of our users live in war zones, and a leaked name, location or document could put someone in danger. Security is part of the product from the first line of code.

- **Privacy:**
  - We collect as little as possible: country and time zone, never an address.
  - A student's country is never shown publicly, and nobody sees who has a free seat.
  - Nicknames are allowed.
  - Data stays in the EU, under GDPR (see [Where the servers run](#where-the-servers-run)).
  - People can download or delete their data.
  - No ad trackers, and we never sell data.
- **Access:**
  - Two-factor login is required for moderators and admins ([Supabase offers an authenticator app or a phone message](https://supabase.com/docs/guides/auth/auth-mfa)).
  - Each role sees only what it needs.
  - Row-level security applies on every table ([how it works](https://supabase.com/docs/guides/database/postgres/row-level-security)).
  - Secret keys stay on the server.
  - Login sessions expire, and cookies can't be read by page scripts.
- **Documents:**
  - Private storage, opened only through links that expire within minutes ([signed URLs](https://supabase.com/docs/guides/storage/serving/downloads)).
  - PDF and images only, scanned for viruses.
  - Every opening is recorded, and documents are deleted after review.
- **Money:**
  - No card data on our side (Stripe Checkout).
  - Prices are calculated on the server.
  - Messages from Stripe are checked to be genuine and counted only once ([Stripe: webhooks](https://docs.stripe.com/webhooks)).
  - The fund ledger can only be added to, never edited.
  - A manual payout needs a second admin to approve it, plus a sanctions check.
- **Classrooms:**
  - Short-lived passes: host for the teacher, one room only for each student ([8x8: JWT](https://developer.8x8.com/jaas/docs/api-keys-jwt)).
  - Room names can't be guessed, and there's a waiting room.
  - Nothing is recorded without consent.
- **Website:**
  - HTTPS with strict security headers.
  - Every input checked.
  - Cloudflare Turnstile and rate limits against bots ([Turnstile](https://developers.cloudflare.com/turnstile/), [Upstash rate limiting](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview)).
  - Secrets kept out of the code and scanned for on GitHub.
- **Safeguarding:**
  - Report and block buttons everywhere.
  - Clear rules, with moderators' actions recorded.
  - No private messages between adult teachers and under-18 students.
- **Operations:**
  - Backups, with regular restore tests.
  - Alerts and an audit log.
  - Security fixes within days.
  - A plan for a data breach (GDPR requires reporting within 72 hours, unless the breach is unlikely to put anyone at risk: [Article 33](https://gdpr-info.eu/art-33-gdpr/)).
  - An outside security review before payments go live.

> **For contributors:** never commit secrets, never disable row-level security, never trust a price, role or user id from the browser, and never log personal data.

## Open questions

- ✔️ **Name** YAZOL is the working name, with `yazol.org` as the domain.
- [ ] **Free-seat areas** beyond Gaza and Sudan, and which cases abroad deserve a free seat?
- ½ **Legal home:** Italy (Discussions are goin for SRL Vs SRLS; What about donations)
- [ ] **Minors:** school students at launch, or adults first?
- [ ] **Amounts:** the teacher's rate, the size of the contribution, price limits.
- [ ] **Community at launch:** the board and profiles only, or discussions and messaging too?
- ½ **Design:** Safa is going to hire a designer.

From the detailed steps:

- [ ] **Charges that need the bank's check.** A saved card charged later can be sent to the student's bank for approval ([Stripe](https://docs.stripe.com/payments/checkout/save-and-reuse)). How long is the seat held while the student confirms, and what happens if a failed charge leaves the class below its minimum? **Proposal:** email a confirmation link, hold the seat for a fixed number of hours, then release it.
- [ ] **When a free seat leaves the fund:** when the student claims it, or when the course is confirmed. This decides what the `fund_ledger` records and when the waiting list starts.
- [ ] **How a false free-seat claim is caught.** Self-registration relies on what the student says, and moderators can look into abuse. **Proposal:** a trusted person or partner organisation vouches for borderline cases, the database stores only the approved yes or no, and nothing tracks a student's location.
- [ ] **Teacher payouts in Gaza and Sudan.** Which routes work in practice, and how the sanctions check is done. Stripe's cross-border payout page lists neither place, and support has not been confirmed ([Stripe](https://docs.stripe.com/connect/cross-border-payouts)).
- [ ] **Where attendance comes from:** JaaS join and leave messages, or a register kept by the teacher.
- [ ] **Data location per service.** Supabase (Frankfurt) and Vercel (Frankfurt, once set) are confirmed in their docs. Not checked yet: Stripe, Resend, 8x8, Upstash, Sentry and Plausible.
- [ ] **Cloudflare Project Galileo.** Cloudflare offers free protection to at-risk public-interest organisations by application ([Galileo](https://www.cloudflare.com/galileo/)). Most of its benefits work by routing visits through Cloudflare, which Vercel does not recommend, so decide whether to apply and whether to proxy.
- [ ] **When to move to paid plans** (Vercel Pro, Supabase Pro, JaaS, Resend). The numbers are under [What it costs](#what-it-costs).

## Glossary

- **Append-only.** A table that accepts new rows but never lets old rows be changed or deleted. `fund_ledger` and `audit_log` work this way.
- **DNS.** The system that tells a browser which server to contact for a web address such as `yazol.org`. Cloudflare keeps our DNS records.
- **JWT (signed pass).** A small piece of text that our server signs for one person and one room. Jitsi trusts it because of the signature, and it stops working after a short time.
- **Off-session payment.** A charge made on a saved card while the student is away. A bank can still ask the student to confirm it.
- **Postgres.** The database software that [Supabase](https://supabase.com) runs. See [postgresql.org](https://www.postgresql.org).
- **PWA (Progressive Web App).** A website that can be added to a phone's home screen and send reminders, with no app store involved.
- **Rate limit.** A cap on how often one person or address can try something, such as logging in, within a period.
- **Reverse proxy.** A service that sits in front of a website and passes every visit through itself. Cloudflare can work this way. We don't use it for the site.
- **Row-level security (RLS).** Rules attached to each database table that say which rows each person may read or change. The database enforces them, even for requests that skip our server.
- **Secret key.** A password that lets a program act as us on another service (Stripe, Supabase, Resend, Jitsi). Only the server holds them. Supabase's `service_role` key is the strongest, because it bypasses row-level security.
- **Server code.** The part of the app that runs on Vercel's machines, out of the visitor's reach.
- **Stripe Connect.** Stripe's product for paying out to other people, here teachers.
- **Turnstile.** Cloudflare's check that a visitor is a person, without a puzzle.
- **Webhook.** A message that a service such as Stripe sends to a web address on our server when something happens, for example "this payment succeeded". The server checks the signature before believing it.

## Contributors

- **Almiqdad Yahya** ([miqdadgithub](https://github.com/miqdadgithub)): co-founder
- **Safa Yassin** ([safayassino](https://github.com/safayassino)): co-founder
- **Claude** ([Anthropic](https://www.anthropic.com/claude)): AI assistant, worked on the planning, system design and documentation

## Related

[GSBB-SITE](https://github.com/miqdadgithub/GSBB-SITE) · [Shamsun in Arabic](https://62fcc4b9e685d.site123.me/) · [Jitsi](https://github.com/jitsi) · [Stripe](https://stripe.com/en-it)
