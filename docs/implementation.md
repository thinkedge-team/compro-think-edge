# Thinkedge — Vibe Coding Implementation Prompt

You are the lead frontend engineer implementing the Thinkedge company profile.

## 1. Read First

Before coding, read completely:

- `PRD.md`
- `TRD.md`

Also inspect the existing repository, `package.json`, assets, and current architecture.

PRD = product/content source of truth.  
TRD = technical source of truth.

Do not invent requirements.

---

## 2. Goal

Build a production-quality Thinkedge company profile.

Positioning:

> From business problems to production-ready software.

Thinkedge is a software engineering company that:

- builds software for clients
- builds its own products
- acts as a technical/product partner
- provides technology consulting

Target audience:

- SMEs
- startups
- corporate
- government
- education

Brand:

- Primary: `#F38218`
- Secondary: `#5B6465`

The website should feel:

- professional
- bold
- smart
- technical
- creative
- confident
- premium

Avoid generic software-house / AI-startup aesthetics.

---

## 3. Stack

Use the stack defined in `TRD.md`, including:

- Next.js 16
- App Router
- TypeScript strict
- Tailwind CSS v4
- shadcn/Base UI where useful

Prefer Server Components.

Use `"use client"` only when necessary.

Do not add unnecessary dependencies.

---

## 4. Pages

Implement all routes required by the TRD.

At minimum:

```text
/
 /services
 /work
 /work/[slug]
 /about
 /contact
```

Implement localization if specified by the TRD.

---

## 5. Homepage

Build this narrative:

```text
Navigation
Hero
Capability / Proof
Services
Engineering Philosophy
Selected Work
Own Products
Why Thinkedge
About
CTA
Footer
```

Hero:

> From business problems to production-ready software.

Supporting copy:

> Thinkedge is a software engineering company building practical digital solutions for businesses, startups, and organizations.

Primary CTA:

> Start a conversation →

Secondary CTA:

> Explore our work

---

## 6. Services

Implement:

- Application Development
- Product Development
- Legacy Modernization
- Technology Consulting
- Long-Term Support

Follow the PRD and approved design direction.

Do not make everything a generic card grid.

---

## 7. Engineering Philosophy

Headline:

> We start with the problem, not the technology.

Process:

```text
01 Understand
02 Design
03 Build
04 Launch
05 Evolve
```

---

## 8. Portfolio

Use temporary portfolio projects:

- NexaSense — IoT Monitoring Platform
- Sirkula — Waste Management Platform
- FlowCMS — Company Profile & Content Management
- StreamDonate — Donation Platform
- EdgePOS — Point of Sale
- Appointly — Appointment Management

Keep portfolio content data-driven.

Do NOT fabricate:

- clients
- revenue
- users
- testimonials
- awards
- certifications
- business results

---

## 9. Own Products

Show Thinkedge's product-building capability:

- IoT Monitoring
- Bank Sampah
- StreamDonate
- POS
- Appointment
- CMS

Make it clear Thinkedge is not only a software house.

---

## 10. About

Use company-first positioning.

Founders:

- M. Zidane Sc
- Sahri Ramadan

Do not make the website primarily about the founders.

---

## 11. CTA

Use:

> Have a business problem that software can solve?

Primary CTA:

> Start a conversation →

WhatsApp is the primary contact channel.

Centralize the WhatsApp configuration/helper.

---

## 12. Design Rules

Use the Thinkedge logo and derive visual language from:

- geometry
- nodes
- connections
- systems
- structure

Avoid:

- generic gradients
- AI-brain graphics
- excessive glassmorphism
- random blobs
- excessive rounded cards
- excessive shadows
- stock developer photos
- fake statistics
- fake testimonials
- fake client logos
- unnecessary badges
- excessive animations
- cursor gimmicks
- scroll hijacking

Prefer strong typography, whitespace, grid systems, and editorial composition.

The website should look like a strong engineering/product company, not a template.

---

## 13. SEO

Implement everything required by the TRD.

At minimum:

- unique metadata
- canonical URLs
- hreflang when applicable
- Open Graph
- sitemap
- robots
- JSON-LD
- semantic HTML
- internal linking

Use truthful structured data only.

Never create fake reviews, ratings, or company claims.

---

## 14. Performance

Prioritize:

- Server Components
- static rendering
- minimal client JS
- `next/image`
- `next/font`
- minimal dependencies
- optimized assets

Support reduced motion.

---

## 15. Accessibility

Ensure:

- semantic HTML
- keyboard navigation
- visible focus states
- accessible mobile navigation
- correct button/link semantics
- meaningful alt text
- sufficient contrast
- reduced motion

---

## 16. Architecture

Separate content from presentation.

Prefer:

```text
src/
├── app/
├── components/
├── data/
├── lib/
└── types/
```

Use typed data for:

- services
- products
- projects
- company content

Keep the architecture ready for a future CMS.

Do not create a backend/database/CMS unless explicitly required by the TRD.

---

## 17. Responsive

Test at:

```text
320px
375px
768px
1024px
1280px
1440px+
```

No:

- horizontal overflow
- clipped content
- broken layouts
- inaccessible controls

Mobile must be intentionally designed, not merely collapsed desktop.

---

## 18. Quality Bar

Do not stop at scaffolding.

Do not leave important sections as empty placeholders.

Do not fabricate missing business information.

Do not over-engineer.

Do not add features outside the PRD/TRD.

The final result should make a serious prospect think:

> “These guys are really good.”

---

## 19. Validation

Run and fix:

```bash
npm run lint
npm run typecheck
npm run build
```

Also verify:

- all routes
- internal links
- WhatsApp CTA
- responsive layouts
- accessibility
- metadata
- canonical
- hreflang
- JSON-LD
- sitemap
- robots
- Open Graph

Build the website as if Thinkedge will send its next serious client to it tomorrow.
