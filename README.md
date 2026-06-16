# Resume AI - ATS Resume Tailorer for Indian Companies

A full-stack SaaS app inspired by CVReady.ai that helps Indian job seekers create tailored resumes and cover letters for each job application. Includes authentication, payments, subscriptions, job tracker, and design studio.

## Features

### Core Resume Builder (Application Kit)
- ✅ Select target company from 50+ Indian companies
- ✅ Paste text or upload files (PDF, DOCX, TXT) for both JD and Resume
- ✅ AI-powered resume rewriting matched to job description and company format
- ✅ AI-generated matching cover letter
- ✅ Integrated ATS score checker with issues and fixes
- ✅ Edit generated resume manually
- ✅ Download resume and cover letter as PDF
- ✅ Save all generated resumes in history

### SaaS Features
- ✅ User authentication (email/password) via Supabase Auth
- ✅ Subscription management with credits system
- ✅ Razorpay payment integration (₹99 one-time, ₹499/month)
- ✅ Database records for users, subscriptions, payments, and resumes
- ✅ Web search for company resume templates (Serper API)
- ✅ Account dashboard with stats, payment history, resume history

### Job Tracker
- ✅ Kanban board with 5 stages: Wishlist, Applied, Interview, Offer, Rejected
- ✅ Add/edit/delete job applications
- ✅ Track job URL, location, salary, applied date, follow-up date, notes
- ✅ Move jobs between stages with one click

### Design Studio
- ✅ Choose resume theme: Modern, Minimal, Professional, Bold
- ✅ Select accent color: Purple, Blue, Green, Pink, Orange
- ✅ Choose font: Sans-serif, Serif, Monospace

### Landing Page
- ✅ Hero section with stats and CTA
- ✅ Problem/solution section
- ✅ How it works (3 steps)
- ✅ Feature cards
- ✅ Testimonials
- ✅ FAQ accordion
- ✅ Final CTA

### Design
- 🌙 Dark professional UI with glassmorphism
- 📱 Mobile responsive
- ⚡ Smooth animations and loading states

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL + Auth)
- **AI:** OpenAI GPT-3.5-turbo
- **Payments:** Razorpay
- **File Processing:** pdf-parse, mammoth (DOCX)
- **PDF Generation:** jsPDF
- **Web Search:** Serper API (optional)

## Pricing Plans

| Plan | Price | Features |
|------|-------|----------|
| **Free** | ₹0 | 1 resume generation, basic ATS, 50+ companies |
| **Starter Pack** | ₹99 one-time | 5 tailored resumes, never expires, full ATS analysis |
| **Pro Monthly** | ₹499/month | Unlimited resumes, web search templates, save history |

## Setup Instructions

### 1. Prerequisites

- Node.js 18+
- Supabase account (free)
- OpenAI API key
- Razorpay account (for test mode: free)
- (Optional) Serper API key for web search

### 2. Install Dependencies

```bash
cd resume-tailorer
npm install
```

### 3. Environment Variables

Create `.env.local` file:

```env
# OpenAI
OPENAI_API_KEY=sk-...

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Razorpay (test keys)
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...

# Optional: Web search
SERPER_API_KEY=...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Setup Supabase Database

1. Go to [Supabase Dashboard](https://supabase.com)
2. Create new project
3. Open SQL Editor
4. Copy contents of `sql/schema.sql`
5. Run the SQL

This creates:
- `profiles` table (user details)
- `subscriptions` table (plans, credits, expiry)
- `payments` table (payment history)
- `resumes` table (generated resumes)
- `company_templates` table (web search cache)
- Auth trigger to create free subscription on signup

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Razorpay Test Mode

Use Razorpay test keys to test payments without real money:
- Test card: `5267 3181 8797 5449`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `1234`

## Important Logic

### Credits System
- **Free user:** 1 credit on signup
- **₹99 Starter Pack:** Adds 5 credits, never expires
- **₹499 Pro Monthly:** Sets unlimited credits, expires 1 month from payment date
- Example: Pay on May 28 → expires June 28
- Each resume generation uses 1 credit (except Pro users with active subscription)
- When Pro expires, remaining credits from before are still usable

### Resume Generation Flow
1. User selects company, pastes JD + resume
2. API checks if user is logged in
3. API checks subscription/credits
4. Decrement credit if not Pro
5. Generate resume with OpenAI
6. Run ATS analysis
7. Save to database
8. Return result + remaining credits

## Project Structure

```
resume-tailorer/
├── app/
│   ├── page.tsx              # Landing page (CVReady-style)
│   ├── layout.tsx            # Root layout
│   ├── dashboard/page.tsx    # Main app (resume + cover letter)
│   ├── job-tracker/page.tsx  # Job tracker Kanban board
│   ├── account/page.tsx      # Account dashboard
│   ├── pricing/page.tsx      # Pricing page
│   ├── auth/
│   │   ├── login/page.tsx    # Sign in
│   │   ├── signup/page.tsx   # Sign up
│   │   └── callback/route.ts # Email confirmation callback
│   └── api/
│       ├── generate-resume/  # AI resume generation
│       ├── generate-cover-letter/ # AI cover letter
│       ├── check-ats/        # ATS analysis
│       ├── upload/           # File text extraction
│       ├── jobs/             # Job tracker CRUD
│       ├── razorpay/         # Payment endpoints
│       └── web-search/       # Company template search
├── components/
│   ├── landing/              # Landing page sections
│   ├── DashboardClient.tsx   # Dashboard UI (client)
│   ├── JobTracker.tsx        # Kanban board
│   ├── CoverLetterGenerator.tsx
│   ├── DesignStudio.tsx
│   └── ...other UI components
├── lib/
│   ├── db/                   # Database helpers
│   ├── supabase/             # Supabase clients
│   ├── companies.ts          # 50+ company data
│   ├── prompts.ts            # AI prompts
│   ├── utils.ts              # Helpers
│   └── razorpay.ts           # Razorpay config
├── sql/schema.sql            # Database schema
├── styles/globals.css
└── README.md
```

## Deployment

### Build

```bash
npm run build
```

### Deploy to Vercel (recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy

### Deploy to Netlify

1. Push code to GitHub
2. Connect to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Add environment variables

## Next Steps / Improvements

1. Add email confirmation bypass for quick signup (optional)
2. Add more payment methods (UPI, cards, etc. via Razorpay)
3. Add subscription renewal reminders
4. Add admin panel to manage company templates
5. Add resume templates preview gallery
6. Add referral program
7. Add WhatsApp support integration
8. Add more file types (DOC, images with OCR)

## Support

Built for Indian job seekers. For questions, open an issue on GitHub or DM on Twitter.
