# Muhammad Khizar Lodhi - Portfolio

A high-performance, animation-driven developer portfolio built with Next.js.

This project showcases cross-platform product work with advanced UI motion, section-based storytelling, and a production-ready contact pipeline.

## Live Sections

- Hero: cinematic intro with interactive 3D visuals and animated messaging
- Navigation: fixed glass-style navbar with active section detection and mobile menu
- Projects: scroll-driven project deck with immersive cards and detailed case-study routes
- Skills: animated marquee rows, categorized technical stack, and certifications grid
- Experience: timeline-style professional journey and impact highlights
- About: text scramble headline, live Pakistan time display, and profile snapshot cards
- Contact: validated form, interactive contact cards, and API integration
- Footer: clean professional credits, section links, and social access

## Core Features

- Modern App Router architecture using Next.js
- Smooth motion system with GSAP and ScrollTrigger
- Three.js powered visual depth for immersive hero/background experience
- Responsive layout optimized for desktop, tablet, and mobile
- Accessible semantic structure and focus states across interactive components
- Contact API endpoint with server-side validation and email delivery fallback
- Production-ready deployment flow for Vercel

## Tech Stack

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS + custom global CSS
- Animation: GSAP, ScrollTrigger, Framer Motion
- 3D Graphics: Three.js
- Smooth Scroll: Lenis
- API/Backend: Next.js Route Handlers
- Email Delivery: Resend (optional via environment variables)

## Project Structure

```text
app/
	api/contact/route.ts    # Contact form API handler
	layout.tsx              # Global metadata and root layout
	page.tsx                # Home page section composition
	globals.css             # Global theme, utilities, and animation styles

components/
	Navbar.tsx
	HeroSection.tsx
	ProjectsSection.tsx
	SkillsSection.tsx
	ExperienceSection.tsx
	AboutSection.tsx
	ContactSection.tsx
	Footer.tsx
	WebGLBackground.tsx
	ScrollProgress.tsx

hooks/
	animation.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 3. Create production build

```bash
npm run build
npm start
```

## Environment Variables

Create a .env.local file in the root directory.

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_inbox@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <no-reply@yourdomain.com>
```

Behavior:

- If variables are set: contact submissions are emailed using Resend.
- If variables are missing: submissions are accepted and logged as logged-only mode.

## Contact API

Endpoint:

- POST /api/contact

Validation:

- Name: 2 to 50 characters
- Email: valid email format
- Message: 10 to 1000 characters
- Honeypot field support for basic bot filtering

Response:

- Success: ok true with delivery status
- Error: descriptive validation or server message

## Performance Notes

- Optimized rendering paths for animation-heavy components
- Mobile fallbacks for heavy 3D sections where needed
- Controlled animation timelines and cleanup to prevent memory leaks
- Build tested for production readiness

## Deployment

Recommended platform: Vercel

1. Push repository to GitHub
2. Import project in Vercel
3. Add environment variables in project settings
4. Deploy and connect custom domain

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Run production server
npm run lint     # Run lint checks
```

## Author

Muhammad Khizar Lodhi

- LinkedIn: https://linkedin.com/in/khizar-lodhi
- Email: khizarlodhi04@gmail.com

---

If you want, I can also create a premium recruiter-focused version of this README with featured project summaries, outcomes, and quantified impact points for job applications.
