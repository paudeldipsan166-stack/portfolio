# Dipsan Paudel — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Highlights

- **Interactive Pull-Cord Theme Switcher** — Drag down, tap, or press Enter/Space on the hanging pull-rope switch to toggle between Dark and Light mode with a synchronized circular reveal transition (View Transitions API + CSS fallback).
- **Motion Choreography** — Scroll-linked hero parallax, orbital accent ring, infinite tech marquee, desktop cursor spotlight, sliding nav & filter pills, and scroll-drawing education timeline (all respecting `prefers-reduced-motion`).
- **Centralized Content Data** — Update profile info, skills, projects, and education from a single file (`src/data/portfoliodata.js`).
- **Validated Contact Form** — Client-side validation with accessible error states and **EmailJS** integration for direct inbox delivery.
- **Responsive & Accessible** — Mobile navigation drawer, keyboard skip link, semantic landmarks, SEO/Open Graph metadata, and custom branding favicon.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), Vite
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React & custom SVG social icons
- **Email:** EmailJS (`@emailjs/browser`)

## Folder Structure

```text
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   └── logo.png
├── src/
│   ├── assets/
│   │   └── profile.jpeg
│   ├── components/
│   │   ├── about.jsx
│   │   ├── Contact.jsx
│   │   ├── CursorGlow.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   ├── SocialIcons.jsx
│   │   ├── TechMarquee.jsx
│   │   └── ThemePullCord.jsx
│   ├── data/
│   │   └── portfoliodata.js
│   ├── hooks/
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure EmailJS (optional for local contact form delivery):**
   Copy `.env.example` to `.env` and fill in your credentials from [emailjs.com](https://www.emailjs.com/):
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   Your EmailJS template should include `{{from_name}}`, `{{from_email}}`, `{{subject}}`, and `{{message}}`.
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Lint and build for production:**
   ```bash
   npm run lint
   npm run build
   ```

## Deployment (Vercel / Netlify)

1. Push the repository to GitHub (`.env` is ignored via `.gitignore`).
2. Import the repository into **Vercel** or **Netlify**.
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under **Environment Variables** in the hosting dashboard.
4. Connect your custom domain (`dipsanpaudel.com.np`) in the project’s **Domains** settings.

## Connect

- **GitHub:** [paudeldipsan166-stack](https://github.com/paudeldipsan166-stack)
- **LinkedIn:** [Dipsan Paudel](https://www.linkedin.com/in/dipsan-paudel-7b62b2302/)
- **Instagram:** [@paudeldipsan_07](https://www.instagram.com/paudeldipsan_07/)
