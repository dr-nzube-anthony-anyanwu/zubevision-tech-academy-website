# ZubeVision Tech Academy Website Implementation

## Overview

ZubeVision Tech Academy is a branded academy website for practical AI education. The frontend is built with Next.js App Router and React, with custom CSS for stable layout and a chatbot widget loaded globally.

The current site is a multi-page website rather than one long scrolling landing page.

## Current Routes

- `/` - Home page with hero, learning feature cards, project CTA, and footer.
- `/about` - About page with academy positioning and learning benefits.
- `/courses` - Course/program listing page.
- `/projects` - Project outcomes and live class CTA.
- `/faq` - Frequently asked questions.
- `/contact` - Contact/WhatsApp guidance page.

## Port Configuration

The frontend runs on port `3006`.

This is configured in `package.json`:

```json
"dev": "next dev --turbopack -p 3006",
"start": "next start -p 3006"
```

Reason: port `3000` is already used by another project.

## Main Files

- `app/layout.tsx` - Root layout, metadata, global CSS import, and chatbot widget script.
- `app/page.tsx` - Home route.
- `app/about/page.tsx` - About route.
- `app/courses/page.tsx` - Courses route.
- `app/projects/page.tsx` - Projects route.
- `app/faq/page.tsx` - FAQ route.
- `app/contact/page.tsx` - Contact route.
- `app/globals.css` - Main website styling.
- `components/Navbar.tsx` - Header navigation and logo.
- `components/Hero.tsx` - Home hero section.
- `components/WhyUs.tsx` - Feature/category cards.
- `components/Programs.tsx` - Courses listing.
- `components/Projects.tsx` - Project CTA and project cards.
- `components/About.tsx` - About page section.
- `components/FAQ.tsx` - FAQ page section.
- `components/Apply.tsx` - Contact/WhatsApp section.
- `components/Footer.tsx` - Footer and logo.
- `lib/data.ts` - Navigation, courses, highlights, projects, and FAQ content.
- `public/zubevision-logo.jpeg` - Website logo.

## Design Direction

The site was shaped around a bright education website layout while maintaining ZubeVision branding.

Important visual decisions:

- Deep purple header and footer.
- White/light page background.
- Purple, teal, blue, pink, and gold accent colors.
- Horizontal navigation menu.
- Separate pages for major menu items.
- Large academy-style hero layout.
- Logo placed in the header and footer only.
- Hero graphic uses an AI cohort dashboard instead of repeating the logo.
- Custom CSS classes are used for layout stability instead of relying heavily on long Tailwind utility strings.

## Responsive Design

The website includes responsive CSS in `app/globals.css` for desktop, tablet, and mobile screens.

Key responsive behavior:

- Header navigation remains horizontal and scrollable on smaller screens.
- Tablet and mobile navigation uses a hamburger button that opens the menu vertically below the header.
- Header logo scales down on mobile while keeping the logo readable.
- Hero layout changes from two columns to a stacked layout on tablet/mobile.
- The Learn/Build/Deploy hero card stacks cleanly on phones.
- The AI Cohort Dashboard card becomes static inside its panel on mobile so it does not overflow.
- Course cards change from four columns to two columns, then one column.
- Project and feature cards collapse from multi-column grids into one column.
- About and FAQ visual compositions shrink and stack on mobile.
- Contact and footer layouts stack cleanly on smaller devices.

Responsive breakpoints are currently defined around:

- `1200px`
- `980px`
- `820px`
- `720px`
- `560px`
- `420px`

## Logo Work

The logo needed several adjustments because the source image contains internal white margin.

Changes made:

- Header and footer logo containers were increased in width and height.
- The logo image is scaled inside the container to make the actual content more visible.
- The header row was made taller with top and bottom padding so the logo sits professionally inside the purple header.
- Footer logo uses similar sizing so the brand remains consistent.

Relevant CSS classes:

- `.brand-logo`
- `.brand-logo-img`
- `.footer-logo`
- `.footer-logo-img`
- `.nav-bar`

## Hero Dashboard Work

The initial hero repeated the logo in the hero artwork, but it was partly covered by the Learn/Build/Deploy card and did not look intentional.

That was replaced with an AI cohort dashboard card showing:

- `AI Cohort Dashboard`
- `Live`
- `Capstone readiness`
- progress bar
- `Progress score 82%`
- project and mentor metrics
- skill chips

The Learn/Build/Deploy card and dashboard card were later separated into a true grid layout to prevent overlap.

Relevant CSS classes:

- `.hero-art`
- `.hero-stack`
- `.hero-logo-panel`
- `.hero-dashboard-card`
- `.dashboard-metric`
- `.dashboard-progress`
- `.dashboard-score-row`
- `.dashboard-grid`
- `.dashboard-chip-row`

## Navigation Changes

The website originally behaved like a single scrolling page. It now has real page routes.

Navigation items are defined in `lib/data.ts`:

```ts
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact us", href: "/contact" },
];
```

The menu is horizontal. On smaller screens, it can scroll horizontally rather than stacking vertically.

## Payment Details Removed

The website previously showed bank/payment information:

- Bank name
- Account name
- Account number
- Payment confirmation note

Those details were removed.

The contact page now focuses on WhatsApp/program guidance only.

## Chatbot Widget Integration

The chatbot widget is loaded in `app/layout.tsx` with `next/script`.

The script is configurable for local development and deployment:

```tsx
<Script
  src={chatWidgetSrc}
  data-client-id={chatClientId}
  data-widget-url={chatWidgetUrl}
  data-color={chatWidgetColor}
  strategy="afterInteractive"
/>
```

Local defaults point to:

```text
http://localhost:3003/chat-widget.js
http://localhost:3003/widget
```

For online deployment, configure these public environment variables in the hosting platform:

```text
NEXT_PUBLIC_CHAT_WIDGET_SRC
NEXT_PUBLIC_CHAT_WIDGET_URL
NEXT_PUBLIC_CHAT_CLIENT_ID
NEXT_PUBLIC_CHAT_WIDGET_COLOR
NEXT_PUBLIC_WHATSAPP_NUMBER
```

## Tailwind / CSS Fixes

The site initially had layout issues where some Tailwind-heavy styling appeared to collapse in the browser. To make the site more reliable, the frontend was moved toward explicit CSS classes in `globals.css`.

This improved:

- Header spacing.
- Logo sizing.
- Hero card layout.
- Course cards.
- FAQ layout.
- Footer layout.
- Responsive behavior.

## PostCSS / Tailwind Fixes

The project uses Tailwind v4 dependencies.

The PostCSS config was updated from the old direct `tailwindcss` plugin usage to:

```js
plugins: {
  "@tailwindcss/postcss": {},
}
```

`autoprefixer` was removed from active PostCSS config after it caused a missing module build issue in this setup.

## Hydration Warning Fix

A browser extension added the attribute `cz-shortcut-listen="true"` to the body, causing a hydration mismatch warning. The body keeps `suppressHydrationWarning` in `app/layout.tsx` to avoid noisy warnings from extension-added attributes.

## Smooth Scroll Warning

The global CSS includes:

```css
html {
  scroll-behavior: smooth;
}
```

If Next.js warns about smooth scrolling during route transitions, update the root HTML element in `app/layout.tsx` to:

```tsx
<html lang="en" data-scroll-behavior="smooth">
```

## Common Dev Issues

### Next DevTools `removeChild` Browser Error

In development, the terminal may show:

```text
Uncaught NotFoundError: Failed to execute 'removeChild' on 'Node'
```

If the stack points to `node_modules_next_dist_compiled_next-devtools`, it is coming from Next's development overlay/devtools, not from the website build. It can be triggered by browser extensions or third-party DOM widgets.

The app disables the Next dev indicator in `next.config.ts`:

```ts
const nextConfig = {
  devIndicators: false,
};
```

If the warning persists, test in an incognito browser window with extensions disabled, or temporarily remove the chatbot script in `app/layout.tsx` while debugging.

### Port 3006 Already In Use

If `npm run dev` says port `3006` is in use, another dev server is still running.

Find the process:

```powershell
netstat -ano | Select-String ':3006'
```

Stop the process using its PID:

```powershell
Stop-Process -Id <PID> -Force
```

### Stale Turbopack Module Errors

Sometimes Turbopack can report missing components that already exist after files were replaced while the dev server was running.

Fix:

```powershell
Ctrl + C
Remove-Item -Recurse -Force .next
npm run dev
```

If Windows struggles with long paths in `.next`, stop all Next/node processes first, then delete `.next` again.

## Verification

The latest build passes:

```bash
npm run build
```

Expected routes:

```text
/
/about
/courses
/projects
/faq
/contact
```

## Current Status

The website is functional, multi-page, branded, connected to the chatbot widget, and configured to run locally on port `3006`.
