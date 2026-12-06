# Shri Ganesh and Company — Business Portfolio Website

A bilingual (English & Hindi) business portfolio website for **Shri Ganesh and Company**, providing reliable manpower and official staffing solutions to manufacturing industries with specialized focus on the Glass, UPVC & Aluminium Door, and Paper industries.

## Business Details

- **Business Name:** Shri Ganesh and Company
- **Phones:** +91 9354634515, +91 9450011337
- **Email:** shriganeshandcompany.337@gmail.com
- **Office Address:** Plot No. 12 & 12A, Keshavkunj, Govindpuram, PIN 201013, India
- **Core Sectors:** Glass Sector, UPVC & Aluminium Doors, Paper Industries
- **Staffing Services:** Skilled, Semi-Skilled, Unskilled Manpower, and Official/Administrative Staff

---

## Tech Stack & Architecture

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS (with official color tokens)
- **Internationalization:** `next-intl` (Route-based `/en` and `/hi`, preserving paths)
- **Forms & Validation:** React Hook Form + Zod
- **Package Manager:** `pnpm` (with `pnpm-lock.yaml` preserved)
- **Code Quality:** ESLint & SonarQube configuration

---

## Brand Colors

| Token | Hex | Usage |
|---|---|---|
| Primary Navy | `#0B2D4F` | Header, footer, dark sections, primary buttons |
| Secondary Blue | `#1E5AA8` | Links, badges, secondary actions |
| Accent Amber | `#F5A623` | CTAs, emphasis highlights, badges |
| Background Light | `#F8FAFC` | Page body background |
| Dark Text | `#17212B` | Primary headings and body copy |
| Muted Text | `#64748B` | Secondary copy, metadata |
| Border | `#E2E8F0` | Dividers, card borders |

---

## Project Structure

```text
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx         # Locale root layout with fonts & providers
│   │   ├── page.tsx           # Homepage (Hero, Stats, Sectors, Services, Process)
│   │   ├── about/page.tsx     # About Us (Mission, Vision, Core Values)
│   │   ├── services/page.tsx  # Services (Skilled, Semi-Skilled, Unskilled, Admin)
│   │   ├── contact/page.tsx   # Contact Information & Query Form
│   │   └── register/page.tsx  # Candidate Registration Form
│   ├── api/
│   │   ├── enquiries/route.ts # Staffing Query Form endpoint
│   │   └── registrations/route.ts # Candidate Registration endpoint
│   ├── globals.css            # Tailwind & typography styling
│   ├── robots.ts              # Search engine robots definition
│   └── sitemap.ts             # Dynamic multilingual sitemap
├── components/
│   ├── layout/                # TopBar, Header, Footer, LanguageSwitcher
│   ├── sections/              # HeroSection, StatsSection, ExpertiseSection, ServicesSection, ProcessSection, JobBannerSection
│   └── forms/                 # ContactQueryForm, CandidateRegistrationForm
├── lib/
│   ├── fonts.ts               # Google Fonts (Inter + Noto Sans Devanagari)
│   └── validation/            # Zod schemas for enquiry & candidate registration
├── messages/
│   ├── en.json                # English copy dictionary
│   └── hi.json                # Hindi copy dictionary
├── public/
│   ├── brand/                 # SVG logos and vectors
│   └── images/                # Industrial photography assets
├── AGENT.md                   # AI Coding and compliance instructions
├── sonar-project.properties   # SonarQube quality configuration
└── package.json
```

---

## Getting Started

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
pnpm dev
```
Open `http://localhost:3000` to preview in English (`/en`) or Hindi (`/hi`).

### 4. Build for Production
```bash
pnpm build
```

### 5. Typecheck & Lint
```bash
pnpm typecheck
pnpm lint
```
