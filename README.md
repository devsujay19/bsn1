# InfoVibex Trader — Official Brand & Market Intelligence Platform

> **Official Brand Tagline:** *"We trade, we build worth."*  
> **Brand Ethos:** *"Plan your trade, trade your plan"*

**InfoVibex Trader** is an international-grade financial trading authority and market intelligence platform. Engineered with a sophisticated dark trading-terminal aesthetic, the platform showcases the proprietary **Nifty Trend Lock™** methodology, daily institutional market levels, historical performance audits, educational trade mappings, and VIP membership onboarding.

---

## 1. Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5.7+
- **Styling:** Tailwind CSS 3.4 with bespoke dark luxury palette & glassmorphism
- **Animations:** Framer Motion 11
- **Icons:** Lucide React
- **Charting & Analytics:** Recharts
- **Forms & Validation:** React Hook Form + Zod
- **Backend & Database:** Supabase PostgreSQL with Row Level Security (RLS)

---

## 2. Project Architecture

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout with SEO & OpenGraph metadata
│   ├── page.tsx                # Master landing experience
│   ├── globals.css             # Dark terminal styling, glassmorphism, scrollbars
│   ├── admin-demo/
│   │   └── page.tsx            # Demonstration trading management console
│   ├── privacy/
│   │   └── page.tsx            # Comprehensive privacy policy
│   └── terms/
│       └── page.tsx            # Statutory terms & risk disclosures
├── components/
│   ├── Navbar.tsx              # Sticky navigation with mobile drawer & brand badge
│   ├── Hero.tsx                # High-impact hero, animated market charts, counter stats
│   ├── DailyLevels.tsx         # Daily Nifty 50 market intelligence dashboard
│   ├── Performance.tsx         # Nifty Trend Lock methodology audit & monthly chart
│   ├── TradeMappings.tsx       # Visual trade gallery with interactive blueprint modals
│   ├── About.tsx               # Brand principles (Analysis, Strategy, Risk Management)
│   ├── VIPMembership.tsx       # VIP tier presentation & admissions vetting
│   ├── Community.tsx           # Free Community vs VIP Community with status checks
│   ├── ContactForm.tsx         # Backend-functional contact form with Supabase RLS
│   ├── FAQ.tsx                 # Interactive accordion with statutory risk warnings
│   └── Footer.tsx              # Multi-column footer & legal disclaimers
├── lib/
│   ├── config.ts               # Central brand configuration & community URLs
│   ├── demo-data.ts            # Demonstration levels, audit records, and FAQs
│   ├── supabase.ts             # Supabase client initialization & submission handler
│   ├── validations.ts          # Zod validation schema with anti-spam honeypot
│   └── utils.ts                # Tailwind CSS class merge utility
├── public/
│   └── images/
│       └── infovibex-logo.jpg  # Official InfoVibex Trader brand logo
└── supabase/
    └── migrations/
        └── 001_create_contact_submissions.sql  # Supabase PostgreSQL schema with RLS
```

---

## 3. Quick Start & Development

### Prerequisites
- Node.js 18+ (tested on Node v26)
- npm or pnpm

### Installation
```bash
npm install
```

### Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Launch
```bash
npm run build
npm run start
```

---

## 4. Supabase Backend Configuration (Contact Form)

The **Contact Form** is the genuinely backend-connected feature. Submissions are securely dispatched to a PostgreSQL table named `contact_submissions`.

### Step 1: Set Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Add your project credentials from your [Supabase Project Settings -> API](https://app.supabase.com):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

### Step 2: Execute Database Migration
In your Supabase project dashboard, navigate to the **SQL Editor** and execute the script located at:
`supabase/migrations/001_create_contact_submissions.sql`

This migration creates:
- The `public.contact_submissions` table.
- Row Level Security (RLS) policies allowing public visitors to `INSERT` validated enquiries.
- Explicit restrictions preventing unauthorized users from `SELECT`, `UPDATE`, or `DELETE`.
- Administrative access reserved for trusted `service_role` credentials.

> **Note on Unconfigured Environments:** If Supabase environment variables have not yet been provided, the interface displays an informative setup prompt and safely declines submissions rather than fabricating success.

---

## 5. Functional vs Demonstration Features Breakdown

| Feature | Status | Description |
| :--- | :--- | :--- |
| **Contact Form** | **Genuinely Functional** | Validated via Zod, dispatched to Supabase `contact_submissions` table with RLS security and anti-spam honeypot. |
| **Daily Market Levels** | *Demonstration Data* | Illustrative intraday levels for layout evaluation; not connected to live NSE APIs. |
| **Trend Lock Audit** | *Demonstration Data* | Metrics and win-rates calculated directly from a sample dataset; requires client-verified historical data before commercial launch. |
| **Trade Mappings** | *Demonstration Data* | 6 visual case study cards with interactive modal blueprint inspection. |
| **Community Links** | *Configurable Safe Mode* | Controlled via `lib/config.ts`. Until URLs are provided, links display a configuration modal to prevent broken navigation. |
| **Admin Portal** (`/admin-demo`) | *Demonstration Only* | Mock management console allowing interactive testing of daily levels, performance logs, and community links in local memory. |

---

## 6. Regulatory & Statutory Risk Notice

Trading in equities, index derivatives (futures and options), and commodities carries substantial risk of capital loss. All analytical materials, sample performance statistics, and levels presented are solely for educational and technical demonstration purposes. InfoVibex Trader does not provide guaranteed returns or SEBI-registered investment advice.
