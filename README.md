# Sushant Kumar Gupta — Portfolio

Personal portfolio site for **Sushant Kumar Gupta**, AI/ML Engineer & Python Developer.
Built with **React**, **Vite** and **Tailwind CSS**.

## Features

- **Hero** — identity card with focus areas, portrait, and proof metrics (92.0% ML accuracy, 300+ DSA problems solved)
- **Engineering Projects** — five featured projects (Daytona, Niyama, DevPath, DebtRadar, folio) shown two at a time with a "See more projects" button, filterable cards (`All projects` / `AI & ML` / `Backend Systems`), expandable architecture drawers, and Live Demo / GitHub links
- **Experience & Education** — work experience at Damodar Valley Corporation, education, awards and certifications
- **Technical Stack** — four domain skill groups
- **Contact** — copy-to-clipboard email button and a contact dialog form with inline success feedback
- **Dark mode** — light/dark theme toggle (class-based Tailwind dark mode)
- **Hover polish** — lift + shadow on cards and buttons, animated underlines, icon motion, portrait zoom, and tech-pill highlights (disabled on touch devices and with reduced-motion preferences)
- **Phone-friendly** — fluid paddings, wrapping headers/actions, edge-to-edge buttons, compact header with an icon-only Resume button, and a mobile navigation menu

## Getting Started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Project Structure

```
index.html                        Page shell: fonts, title, body theme classes
tailwind.config.js                Design tokens (colors, typography, spacing, radii, transitions)
postcss.config.js                 Tailwind + Autoprefixer
public/
  favicon.svg                     "SK" monogram favicon
  Sushant_Kumar_Gupta_Python_Developer_Resume.pdf
src/
  main.tsx                        React entry point
  App.tsx                         Page layout + theme state
  constants.ts                    Contact/social links and asset paths
  index.css                       Tailwind layers + glassmorphism/neomorphism styles
  assets/hero-portrait.png        Portrait shown in the hero
  components/
    Header.tsx                    Sticky glass header, nav, theme toggle, Resume button
    Hero.tsx                      Intro card, call-to-action buttons, portrait, metrics
    Projects.tsx                  Project filter chips + expandable project cards
    Experience.tsx                Work experience, education, awards & certifications
    Skills.tsx                    Technical stack grid
    Contact.tsx                   Copy-email button, phone link, contact form
    Footer.tsx                    Minimal footer with resume link
```

## Notes

- The **Resume** button in the header and the **Open Resume PDF** link in the footer both open
  `public/Sushant_Kumar_Gupta_Python_Developer_Resume.pdf` in a new tab.
- The contact form and copy-email button work client-side only (no backend is wired up); the form
  shows a confirmation message and resets after submission, and the email button copies the address
  to the clipboard.
