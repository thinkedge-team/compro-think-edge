# Thinkedge Company Profile — TRD v1

**Status:** Ready for implementation  
**Project:** Thinkedge Company Profile  
**Framework:** Next.js 16  
**Rendering:** Server-first, static-first  
**Scope:** Frontend only  
**Backend:** None  
**CMS:** None for v1  
**Database:** None for v1  
**Primary priority:** Performance, SEO, accessibility, maintainability, and polished UX

---

# 1. Technical Goals

The Thinkedge company profile must be:

1. Fast.
2. SEO-first.
3. Accessible.
4. Fully responsive.
5. Production-ready.
6. Easy to maintain.
7. Easy to replace dummy content with real portfolio data later.
8. Easy to migrate to a CMS later without rebuilding the UI.
9. Free from unnecessary client-side JavaScript.
10. Free from generic AI-generated UI patterns.

The website is a **marketing/company-profile website**, not an application.

Do not introduce backend infrastructure unless explicitly required later.

---

# 2. Technology Stack

## Core

- Next.js 16
- React
- TypeScript
- App Router
- Tailwind CSS v4

## UI

- shadcn/ui
- Base UI where applicable

Use UI libraries selectively.

Do not build the website as a collection of default shadcn cards.

## Animation

Use Motion only where interaction meaningfully improves UX.

Prefer:

1. CSS transitions for simple interactions.
2. CSS animations for simple decorative motion.
3. Motion for coordinated UI transitions.

Avoid animation-heavy implementations.

## Fonts

Use `next/font`.

Do not load fonts through external CSS/CDN.

Recommended font direction:

- Primary: Geist Sans or a comparable modern sans-serif.
- Optional display font only if the final visual direction requires it.

Font selection must support Indonesian and English.

---

# 3. Architectural Principles

## 3.1 Server-first

Default to React Server Components.

Do not add `"use client"` unless a component requires:

- browser APIs
- state
- event handlers
- interactive animation
- client-only libraries

Examples of likely client components:

- Mobile navigation
- Interactive portfolio filters, if added later
- Motion-heavy sections, if necessary

Everything else should remain server-rendered.

---

## 3.2 Static-first

The website should be statically optimized wherever possible.

Preferred approach:

```text
Content
  ↓
Typed local data
  ↓
Server Components
  ↓
Static HTML
  ↓
CDN
```

Avoid runtime data fetching for content that does not change dynamically.

---

## 3.3 Data-driven content

Do not hardcode portfolio content directly inside page components.

Use typed data modules.

Example:

```text
src/
├── data/
│   ├── company.ts
│   ├── services.ts
│   ├── products.ts
│   └── projects.ts
```

This allows future migration to a CMS.

---

# 4. Project Structure

Recommended structure:

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── work/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── opengraph-image.tsx
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   │
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── process.tsx
│   │   ├── selected-work.tsx
│   │   ├── products.tsx
│   │   ├── why-thinkedge.tsx
│   │   ├── about-preview.tsx
│   │   └── contact-cta.tsx
│   │
│   ├── project/
│   │   ├── project-card.tsx
│   │   └── project-gallery.tsx
│   │
│   └── ui/
│
├── data/
│   ├── company.ts
│   ├── services.ts
│   ├── products.ts
│   └── projects.ts
│
├── lib/
│   ├── seo.ts
│   ├── site.ts
│   ├── whatsapp.ts
│   └── utils.ts
│
├── types/
│   ├── company.ts
│   ├── project.ts
│   └── service.ts
│
└── public/
    ├── brand/
    ├── projects/
    └── icons/
```

Adjust the structure if implementation experience shows a simpler structure is cleaner. Do not create directories without a real need.

---

# 5. Routing

The website supports Indonesian and English.

Recommended URL structure:

```text
/id
/id/services
/id/work
/id/work/[slug]
/id/about
/id/contact

/en
/en/services
/en/work
/en/work/[slug]
/en/about
/en/contact
```

English should be the default language only if the final business decision selects English as the canonical primary language.

Otherwise Indonesian should be the default.

Language switching must use real alternate URLs, not client-side text swapping.

---

# 6. Internationalization

Do not duplicate entire page implementations for each language.

Content should be separated from presentation.

Example:

```text
src/
├── content/
│   ├── id/
│   │   ├── home.ts
│   │   ├── services.ts
│   │   ├── work.ts
│   │   └── about.ts
│   │
│   └── en/
│       ├── home.ts
│       ├── services.ts
│       ├── work.ts
│       └── about.ts
```

Alternatively, use a typed translation/data structure if it remains easier to maintain.

The important requirement is:

> One UI implementation, localized content.

---

# 7. Rendering Strategy

## Home

Static.

## Services

Static.

## Work

Static.

## Project detail

Static generation using project data.

Use:

```text
generateStaticParams()
```

for known project slugs.

## About

Static.

## Contact

Static.

No server actions.

No API routes.

No database queries.

---

# 8. Content Model

## Company

```ts
type Company = {
  name: string
  tagline: string
  description: string
  founded?: number
  location: string
  whatsapp?: string
  email?: string
  socialLinks?: {
    linkedin?: string
    instagram?: string
    github?: string
  }
}
```

---

## Service

```ts
type Service = {
  slug: string
  title: string
  shortDescription: string
  description: string
  problems: string[]
  capabilities: string[]
  relatedProjectSlugs: string[]
}
```

---

## Project

```ts
type Project = {
  slug: string
  name: string
  category: string
  industry: string
  shortDescription: string
  description: string
  challenge?: string
  solution?: string
  features: string[]
  technologies?: string[]
  images: string[]
  featured: boolean
  status?: "client" | "internal" | "placeholder"
}
```

Dummy projects must be clearly marked internally as placeholders.

Do not expose `status: placeholder` publicly unless needed.

---

## Product

```ts
type Product = {
  slug: string
  name: string
  category: string
  description: string
  image?: string
  projectSlug?: string
}
```

---

# 9. Current Dummy Portfolio

Use the following temporary projects:

1. **NexaSense**
   - IoT Monitoring
   - Real-time monitoring and operational visibility

2. **Sirkula**
   - Waste Management
   - Bank sampah management platform

3. **FlowCMS**
   - CMS
   - Company profile + content management platform

4. **StreamDonate**
   - Donation Platform
   - Creator/community donation platform

5. **EdgePOS**
   - POS
   - Retail point-of-sale system

6. **Appointly**
   - Appointment Management
   - Scheduling and appointment platform

These are placeholders.

Do not fabricate:

- client names
- testimonials
- revenue
- user counts
- performance metrics
- awards
- certifications
- business outcomes

---

# 10. Design System

## Brand Colors

Primary:

```text
#F38218
```

Secondary:

```text
#5B6465
```

Use neutral colors for the remaining interface.

Recommended semantic tokens:

```css
--background
--foreground
--muted
--muted-foreground
--border
--primary
--primary-foreground
--secondary
--secondary-foreground
```

Do not scatter raw hex values throughout components.

Define brand colors centrally.

---

# 11. Typography

Typography must establish a professional, technical, modern identity.

Requirements:

- Strong headline hierarchy.
- Comfortable body line-height.
- No excessive font weights.
- No overly condensed typography.
- No decorative font unless deliberately justified.

Use responsive typography with `clamp()` or Tailwind responsive utilities.

Hero headline must remain readable on mobile.

---

# 12. Layout System

Use a consistent container.

Recommended:

```text
max-width: 1280px
```

with responsive horizontal padding.

Suggested spacing scale:

```text
4
8
12
16
24
32
48
64
80
96
128
```

Avoid arbitrary spacing values unless required by design.

Sections should have deliberate vertical rhythm.

---

# 13. Navigation

Desktop:

```text
Logo
Services
Work
About
CTA
```

Mobile:

```text
Logo
Menu
```

Requirements:

- Sticky or intelligently positioned navigation.
- Accessible keyboard navigation.
- Visible focus state.
- Escape closes mobile menu.
- Body scroll should be handled correctly when mobile navigation is open.
- Active route should have a clear visual state.

Do not create an oversized dashboard-style navbar.

---

# 14. Hero

Primary message:

> **From business problems to production-ready software.**

Supporting copy:

> Thinkedge is a software engineering company building practical digital solutions for businesses, startups, and organizations.

Primary CTA:

> Start a conversation

Secondary CTA:

> Explore our work

Hero must communicate the company value proposition within the first viewport.

Do not bury the core message beneath animations.

---

# 15. CTA / WhatsApp

WhatsApp is the primary conversion channel.

Centralize the destination:

```ts
const THINKEDGE_WHATSAPP_NUMBER = "..."
```

Do not duplicate the number throughout the codebase.

Generate the URL through a helper.

Optional prefilled message:

```text
Hi Thinkedge, I'd like to discuss a software project.
```

CTA clicks should be trackable if analytics is added later.

---

# 16. Image Handling

All images must use Next.js `next/image` unless there is a documented reason not to.

Requirements:

- Explicit dimensions or fill with controlled parent.
- Proper `sizes`.
- Modern formats where appropriate.
- Lazy loading for below-the-fold images.
- Priority only for above-the-fold critical imagery.
- Meaningful alt text.

Do not ship huge source images when a smaller optimized asset is sufficient.

---

# 17. Logo Handling

Use the provided Thinkedge logo.

Recommended assets:

```text
public/brand/thinkedge-logo.svg
public/brand/thinkedge-logo-mark.svg
public/brand/thinkedge-logo-dark.svg
```

If only a raster logo exists initially, optimize it and later replace it with an SVG/vector source.

Do not recreate the logo using CSS.

---

# 18. SEO Architecture

SEO is a first-class requirement.

The site must optimize:

1. Crawlability.
2. Indexability.
3. Semantic HTML.
4. Metadata.
5. Structured data.
6. Canonical URLs.
7. Internationalization.
8. Open Graph.
9. Social sharing.
10. Performance.
11. Core Web Vitals.
12. Internal linking.

---

# 19. Metadata

Use Next.js Metadata API.

Each route must have:

- `title`
- `description`
- `metadataBase`
- `alternates.canonical`
- `alternates.languages`
- Open Graph metadata
- Twitter/X metadata
- appropriate robots configuration

Do not duplicate the same title and description across every page.

---

# 20. Title Strategy

Homepage:

> Thinkedge — From Business Problems to Production-Ready Software

Services:

> Software Development Services | Thinkedge

Work:

> Our Work — Software & Digital Products | Thinkedge

About:

> About Thinkedge — Software Engineering Company

Contact:

> Contact Thinkedge — Let's Build Something Useful

Project pages:

```text
{Project Name} — Thinkedge
```

Titles should remain concise and descriptive.

---

# 21. Meta Description Strategy

Descriptions must:

- describe the actual page
- contain the primary topic naturally
- avoid keyword stuffing
- be useful to humans
- remain reasonably concise

Do not generate keyword-stuffed metadata.

---

# 22. Canonical URLs

Every indexable page must have a canonical URL.

Canonical URLs must use the production domain.

Do not canonicalize Indonesian and English pages to the same URL.

Each localized page should canonicalize to itself.

Example:

```text
https://thinkedge.example/id
https://thinkedge.example/en
```

Replace the domain with the final Thinkedge domain.

---

# 23. Hreflang

For bilingual pages, provide alternate language references.

Example concept:

```text
/id/about
/en/about
```

with:

```text
hreflang="id"
hreflang="en"
```

Also include:

```text
hreflang="x-default"
```

where appropriate.

The language alternates must point to actual corresponding pages.

---

# 24. Sitemap

Implement:

```text
src/app/sitemap.ts
```

Include all indexable routes:

- Homepage
- Services
- Work
- Project pages
- About
- Contact

Do not include:

- 404
- redirects
- private pages
- duplicate pages
- non-canonical URLs

Set `lastModified` from content data when meaningful.

---

# 25. Robots

Implement:

```text
src/app/robots.ts
```

Production:

- Allow public crawling.
- Reference sitemap.

Development/staging:

- Prevent accidental indexing.

Never rely solely on `robots.txt` to protect private information.

There must be no private information in this frontend anyway.

---

# 26. Structured Data

Implement JSON-LD using server-rendered structured data.

Recommended schemas:

## Organization

Use for the company.

Fields where available:

- name
- url
- logo
- description
- sameAs
- address
- contactPoint

## WebSite

Include:

- name
- url

## WebPage

Use where useful for important pages.

## BreadcrumbList

Use on project detail pages and nested content pages.

## Service

Use on individual service pages when the content genuinely represents a service.

Do not add schema simply to increase schema count.

Do not create fake ratings, reviews, or aggregate ratings.

---

# 27. Organization Identity

Thinkedge should have one consistent canonical identity across:

- title metadata
- Open Graph
- JSON-LD
- footer
- logo
- social profiles

Avoid inconsistent spelling such as:

```text
Think Edge
ThinkEdge
Thinkedge Software
Think Edge Indonesia
```

The canonical brand name is:

> **Thinkedge**

---

# 28. Semantic HTML

Use semantic elements:

```html
<header>
<nav>
<main>
<section>
<article>
<footer>
```

Use headings logically:

```text
h1
  h2
    h3
```

Only one primary `h1` per page unless there is a strong semantic reason otherwise.

Do not use heading tags only for visual sizing.

---

# 29. Internal Linking

Important pages should be reachable through internal links.

Example:

```text
Home
 ├── Services
 ├── Work
 │    ├── Project A
 │    ├── Project B
 │    └── Project C
 ├── About
 └── Contact
```

Project pages should link to relevant services.

Services should link to relevant projects.

This creates a meaningful internal SEO graph.

---

# 30. Open Graph

Every important page must have appropriate Open Graph metadata.

Default OG image:

```text
public/og/thinkedge-default.png
```

Project pages should eventually have project-specific OG images.

Use `opengraph-image.tsx` where dynamic generation is useful.

OG image should include:

- Thinkedge branding
- page/project title
- clean visual hierarchy

Do not create overly dense OG graphics.

---

# 31. Favicon / Icons

Provide:

- favicon
- Apple touch icon
- web app icon where useful

Use the Thinkedge logo mark where appropriate.

---

# 32. Performance Requirements

Target:

- Excellent Lighthouse Performance
- Excellent Lighthouse SEO
- Excellent Lighthouse Accessibility
- Excellent Lighthouse Best Practices

Primary performance principles:

- Server Components by default.
- Minimal client JavaScript.
- Static rendering wherever possible.
- Optimized images.
- `next/font`.
- No unnecessary third-party scripts.
- No autoplay background video.
- Avoid layout shifts.
- Avoid large JS bundles.
- Avoid client-side fetching for static content.

---

# 33. Core Web Vitals

Target strong real-world performance for:

- LCP
- INP
- CLS

Particular attention:

### LCP

Hero content and primary visual must load quickly.

### CLS

Reserve image dimensions and avoid late layout changes.

### INP

Avoid unnecessary client-side event handlers and heavy animation work.

Do not sacrifice actual UX simply to maximize synthetic scores.

---

# 34. Accessibility

Minimum requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Correct button/link semantics.
- Accessible mobile navigation.
- Form labels if forms are added later.
- `aria-*` only where semantic HTML is insufficient.
- Reduced-motion support.
- Sufficient contrast.
- Alt text for meaningful images.
- Decorative images marked appropriately.

Do not use accessibility attributes as a substitute for correct HTML.

---

# 35. Animation Rules

Animation should communicate hierarchy or provide feedback.

Allowed:

- subtle section entrance
- button hover
- card hover
- navigation transitions
- geometric hero motion
- page transitions where useful

Avoid:

- constant movement
- parallax everywhere
- spinning logo
- excessive spring animations
- scroll-jacking
- animations that delay content access

Respect:

```css
prefers-reduced-motion
```

---

# 36. Error and Loading States

Even though the website is mostly static, implement:

```text
not-found.tsx
error.tsx
global-error.tsx
```

where appropriate.

404 page should:

- preserve Thinkedge branding
- explain that the page does not exist
- provide links back to Home and Work

Do not expose stack traces or internal implementation details.

---

# 37. Security

Although this is a frontend-only site:

- Do not expose secrets.
- Do not place private API keys in client code.
- Do not put credentials in environment variables prefixed with `NEXT_PUBLIC_`.
- Validate any external URLs/configuration.
- Avoid unnecessary third-party scripts.
- Keep dependencies minimal and updated.

The WhatsApp number is intentionally public and is not a secret.

---

# 38. Environment Variables

Only use environment variables for values that genuinely need configuration.

Potential example:

```text
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_THINKEDGE_WHATSAPP
```

Public values may use `NEXT_PUBLIC_`.

No secret should ever use `NEXT_PUBLIC_`.

The production site URL should be configurable.

---

# 39. Analytics

Analytics is optional for the first implementation.

If added, keep it lightweight.

Events to support:

```text
page_view
whatsapp_click
project_view
service_view
```

Do not add multiple analytics vendors.

Analytics must not significantly degrade page performance.

---

# 40. SEO-Friendly URL Rules

Use short, readable slugs.

Good:

```text
/services
/work
/work/nexasense
/about
/contact
```

Avoid:

```text
/services/software-development-services
/work/project?id=123
/page?category=software
```

Use lowercase kebab-case.

---

# 41. Content Rules

Copy should be:

- concise
- direct
- professional
- human
- business-oriented
- technically credible

Avoid:

- generic agency jargon
- keyword stuffing
- exaggerated claims
- fake metrics
- fake testimonials
- fake awards
- fake certifications

Preferred:

> Build software around your business.

> Solve the problem first.

> Production-ready software.

> Engineering that works for the business.

Avoid:

> Innovative cutting-edge digital transformation solutions.

> We leverage state-of-the-art technologies to empower businesses.

---

# 42. Dummy Content Rules

Temporary portfolio data may be used during development.

However:

- Do not imply fictional clients are real.
- Do not invent measurable business outcomes.
- Do not invent testimonials.
- Do not invent recognizable brands.
- Do not use fake logos.
- Do not add fake ratings.
- Do not create misleading structured data.

When real data becomes available, replace the data layer.

---

# 43. Component Rules

Components should have one clear responsibility.

Prefer:

```text
ProjectCard
ServiceCard
SectionHeading
CTAButton
Navbar
Footer
```

over giant components such as:

```text
Everything.tsx
HomePage.tsx with 1000+ lines
```

Pages should compose sections.

---

# 44. Styling Rules

Use Tailwind utilities for local styling.

Use CSS variables for design tokens.

Avoid:

- arbitrary inline styles
- duplicated CSS
- one-off magic numbers
- uncontrolled CSS overrides
- deeply nested selectors

Use reusable utility classes only when repetition genuinely justifies them.

---

# 45. Client Component Rules

Before adding `"use client"`, ask:

1. Does this require browser APIs?
2. Does this require state?
3. Does this require event handlers?
4. Does this require a client-only library?

If the answer is no, keep the component server-side.

Do not convert an entire page to a Client Component because one small child needs interactivity.

---

# 46. Dependency Rules

Do not add a package for functionality that can be implemented cleanly with:

- HTML
- CSS
- React
- Next.js
- existing project utilities

Every new dependency must have a clear reason.

Avoid dependency bloat.

---

# 47. Code Quality

Use:

- strict TypeScript
- meaningful names
- small components
- predictable data structures
- explicit types
- no `any` unless unavoidable and justified

Avoid:

```ts
// @ts-ignore
```

and:

```ts
as any
```

as shortcuts.

---

# 48. Linting and Formatting

Recommended:

- ESLint
- Prettier
- TypeScript type checking

CI should fail when:

- lint fails
- type checking fails
- production build fails

---

# 49. Build Requirements

Before deployment:

```bash
npm run lint
npm run typecheck
npm run build
```

All must pass.

If the project does not have a `typecheck` script yet, add one.

Example:

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "build": "next build"
  }
}
```

---

# 50. Deployment

Recommended deployment:

**Vercel**

Requirements:

- Production domain configured.
- HTTPS enabled.
- Environment variables configured.
- Preview deployments enabled.
- Production robots configuration verified.
- Sitemap verified.
- Canonical domain verified.

Do not index preview deployments.

---

# 51. SEO Verification Checklist

Before launch:

### Technical

- [ ] Production URL configured.
- [ ] Canonical URLs correct.
- [ ] `robots.txt` accessible.
- [ ] `sitemap.xml` accessible.
- [ ] No accidental `noindex`.
- [ ] All important pages crawlable.
- [ ] No broken internal links.
- [ ] Correct status codes.
- [ ] 404 works correctly.
- [ ] HTTPS works.

### Metadata

- [ ] Unique title per page.
- [ ] Unique description per page.
- [ ] Correct canonical.
- [ ] Open Graph metadata.
- [ ] Social image.
- [ ] Correct language metadata.
- [ ] Hreflang configured.

### Structured Data

- [ ] Organization JSON-LD.
- [ ] WebSite JSON-LD.
- [ ] Breadcrumb JSON-LD where applicable.
- [ ] Service schema where applicable.
- [ ] No fake reviews/ratings.

### Content

- [ ] One clear H1 per page.
- [ ] Logical headings.
- [ ] Descriptive URLs.
- [ ] Useful page content.
- [ ] Internal links.
- [ ] Meaningful image alt text.

---

# 52. Production Quality Checklist

## Functionality

- [ ] Navigation works.
- [ ] Mobile navigation works.
- [ ] All CTAs work.
- [ ] WhatsApp CTA works.
- [ ] Portfolio links work.
- [ ] Language switching works.
- [ ] 404 works.
- [ ] External links use correct destinations.

## Responsive

- [ ] 320px
- [ ] 375px
- [ ] 768px
- [ ] 1024px
- [ ] 1280px
- [ ] 1440px+
- [ ] No horizontal overflow.
- [ ] No broken typography.
- [ ] No overlapping content.

## Accessibility

- [ ] Keyboard navigation.
- [ ] Focus states.
- [ ] Screen-reader-friendly navigation.
- [ ] Contrast.
- [ ] Reduced motion.

## Performance

- [ ] Images optimized.
- [ ] Fonts optimized.
- [ ] Minimal client JS.
- [ ] No unnecessary third-party scripts.
- [ ] No major layout shifts.

## SEO

- [ ] Metadata.
- [ ] Sitemap.
- [ ] Robots.
- [ ] Canonicals.
- [ ] Hreflang.
- [ ] JSON-LD.
- [ ] Open Graph.

---

# 53. Non-Goals

The following are explicitly outside v1:

- Backend
- Database
- Authentication
- Admin dashboard
- CMS
- Blog CMS
- Contact form backend
- Payment integration
- Client portal
- Project management
- CRM
- User accounts
- Dynamic content management

These can be added later without changing the core frontend architecture.

---

# 54. Future CMS Migration

The current architecture should allow:

```text
Current:

Local typed data
      ↓
UI

Future:

CMS/API
      ↓
Adapter / data layer
      ↓
UI
```

Do not couple UI components directly to a future CMS.

The UI should consume stable domain types.

---

# 55. Future SEO Expansion

The architecture should allow future addition of:

- Blog
- Engineering articles
- Case studies
- Service landing pages
- Industry landing pages
- Location pages
- Product pages
- FAQ sections

Do not create these pages now without content.

SEO quality comes from useful content, not URL quantity.

---

# 56. Core Technical Principle

The implementation should follow:

> **Static-first. Server-first. Semantic-first. SEO-first.**

In practical terms:

```text
Less JavaScript
      +
More server rendering
      +
Better semantic HTML
      +
Better content structure
      +
Better metadata
      +
Better internal linking
      +
Optimized assets
      =
Fast, crawlable, maintainable company profile
```

---

# 57. Definition of Done

The TRD is considered successfully implemented when:

- [ ] Next.js 16 App Router is used.
- [ ] TypeScript strict mode is enabled.
- [ ] Server Components are the default.
- [ ] Static rendering is used wherever possible.
- [ ] Content is data-driven.
- [ ] Indonesian and English routes exist.
- [ ] Responsive layouts work from 320px upward.
- [ ] Thinkedge branding is implemented.
- [ ] Dummy portfolio is centralized.
- [ ] WhatsApp CTA works.
- [ ] Metadata is implemented per route.
- [ ] Canonical URLs are correct.
- [ ] Hreflang is correct.
- [ ] Sitemap exists.
- [ ] Robots exists.
- [ ] JSON-LD exists.
- [ ] Open Graph metadata exists.
- [ ] Images are optimized.
- [ ] Fonts use `next/font`.
- [ ] Accessibility requirements are met.
- [ ] Reduced motion is supported.
- [ ] No fake structured data exists.
- [ ] No fake business claims exist.
- [ ] No unnecessary client components exist.
- [ ] No unnecessary dependencies exist.
- [ ] Lint passes.
- [ ] Typecheck passes.
- [ ] Production build passes.
- [ ] No console errors.
- [ ] No broken links.
- [ ] No horizontal overflow.
- [ ] No accidental indexing of preview/staging deployments.

---

# 58. Final Implementation Principle

Do not interpret this document as permission to invent additional product requirements.

If a requirement is not specified:

1. Prefer the simplest implementation.
2. Prefer server-side/static implementation.
3. Prefer semantic HTML.
4. Prefer existing project primitives.
5. Do not add a library without a reason.
6. Do not add a new page without a content/SEO reason.
7. Do not add visual effects merely to make the page look “fancy”.
8. Do not fabricate company information.

The final result should feel like a **real software engineering company built its own website**, not a template generated from a generic “modern software agency” prompt.
