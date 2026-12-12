# GP Tech — Global Podium Technologies Corporate Website

Official corporate website for **Global Podium Technologies (GP Tech)** (*A Global Podium Group Company*), aligned with [Global_Podium_Technologies_Brochure.pdf](Company%20Doc/Global_Podium_Technologies_Brochure.pdf). Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, and Resend.

## Core Capabilities & Pages

- **Home (`/`)**: Hero (*"Technology Partner for a Smarter Tomorrow."* — `BUILD | AUTOMATE | INNOVATE | SCALE`), Company Overview (*"Technology With a Purpose."* + 4 pillars), 5 Service Verticals (*"What We Do"*), Why Partner With Us (*"Technology Grounded in Business Outcomes"*), Portfolio Showcase, 5-Stage Process (*"From Idea to Impact."*), FAQ Accordion, Final Consultation CTA (*"Let's Build What Moves Tomorrow."*), and Global Footer.
- **Services (`/services` & `/services/[slug]`)**: Overview page plus individual pages for all five official service verticals:
  - `/services/web-app-development` — 01 Web & App Development
  - `/services/business-automation` — 02 Business Automation
  - `/services/ai-agent-workflows` — 03 AI & Agent Workflows
  - `/services/cloud-custom-software` — 04 Cloud & Custom Software
  - `/services/autonomous-infrastructure` — 05 Autonomous Infrastructure
  *(Legacy spec URLs redirect permanently to the matching official vertical.)*
- **About Us (`/about`)**: Company profile, Vision, four pillars (`BUILD`, `AUTOMATE`, `INTELLIGENCE`, `SCALE`), leadership profile (**Karan Maloo**, Founder & Chief Executive Officer), Why Partner With Us, and remaining configuration placeholders.
- **Our Work (`/portfolio`)**: Category-filterable project gallery powered by `src/data/projects.ts` with a clean empty state until verified projects are added.
- **Our Process (`/process`)**: Five-stage methodology (`01 Discover`, `02 Strategise`, `03 Build`, `04 Deploy`, `05 Evolve`).
- **Contact (`/contact`)**: Direct verified contact details (`karan.m@globalpodiumllp.in`, `+91 70147 53889`) and consultation entry point.
- **Schedule a Consultation (`/schedule-consultation`)**: Request-based consultation workflow with `Asia/Kolkata` timezone validation, service pre-selection (`?service=<slug>`), spam protection, rate limiting, and dual-email notifications via `POST /api/consultation`.
- **Privacy Policy (`/privacy-policy`)** & **404 Page (`not-found.tsx`)**
- **SEO**: `sitemap.xml`, `robots.txt`, Open Graph metadata, and semantic HTML.

---

## Project Setup & Installation

### Prerequisites

- Node.js 20+ (tested on Node 24.x)
- npm 10+

### Installation

```bash
npm install
```

### Environment Variable Configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Configure the required backend email variables:

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes (for email) | Resend API key from [resend.com](https://resend.com) |
| `GP_TECH_EMAIL` | Yes (for email) | GP Tech inbox receiving new consultation requests (e.g., `karan.m@globalpodiumllp.in`) |
| `GP_TECH_FROM_EMAIL` | Yes (for email) | Verified sender email address in Resend (e.g., `GP Tech <consultations@yourdomain.com>`) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production site URL (e.g., `https://gptech.example`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public email override (defaults to `karan.m@globalpodiumllp.in`) |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | Public phone override (defaults to `+91 70147 53889`) |
| `NEXT_PUBLIC_OFFICE_LOCATION` | Optional | Public office location displayed in footer/contact page |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Optional | LinkedIn profile URL |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | Optional | GitHub organization URL |
| `NEXT_PUBLIC_SOCIAL_X` | Optional | X (Twitter) profile URL |

---

## Email Provider Setup (Resend)

1. Create a Resend account and add/verify your sending domain in the Resend dashboard.
2. Generate an API key and set `RESEND_API_KEY` in `.env.local`.
3. Set `GP_TECH_FROM_EMAIL` using an address on your verified Resend domain.
4. Set `GP_TECH_EMAIL` to the team inbox (`karan.m@globalpodiumllp.in`).
5. Behavior on missing configuration: `/api/consultation` returns HTTP `503` with an explicit configuration error rather than falsely reporting that an email was sent.

---

## Development & Build Commands

```bash
# Run local development server (http://localhost:3000)
npm run dev

# Run TypeScript type check
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server locally
npm run start
```

---

## Pending Company Information & Assets Before Launch

1. **Email Provider Credentials**: `RESEND_API_KEY`, verified `GP_TECH_FROM_EMAIL`, and confirmed `GP_TECH_EMAIL`.
2. **Office Location**: Update `NEXT_PUBLIC_OFFICE_LOCATION` or `src/data/site.ts` when an official street address/city is ready for publication.
3. **Official Social Media Links**: `NEXT_PUBLIC_SOCIAL_LINKEDIN`, `NEXT_PUBLIC_SOCIAL_GITHUB`, `NEXT_PUBLIC_SOCIAL_X`.
4. **Canonical Production Domain**: `NEXT_PUBLIC_SITE_URL` for Open Graph, canonical links, `sitemap.xml`, and `robots.txt`.
5. **High-Resolution Transparent Logo (Optional Enhancement)**: `public/logo/gp-tech-logo.jpeg` is currently active in `src/components/layout/BrandLogo.tsx`. Supply a transparent SVG/PNG version if desired.
6. **Verified Portfolio Projects**: Add approved client projects and thumbnails to `src/data/projects.ts`.
