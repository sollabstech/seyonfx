# SEYON Investing – Website

Next.js 16 (App Router) + Tailwind CSS v4. Black & metallic-gold premium fintech theme, Poppins font.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route       | File                       |
| ----------- | -------------------------- |
| `/`         | `app/page.tsx`             |
| `/services` | `app/services/page.tsx`    |
| `/about`    | `app/about/page.tsx`       |
| `/blog`     | `app/blog/page.tsx`        |
| `/contact`  | `app/contact/page.tsx`     |

Header, footer and page transition are shared via `app/layout.tsx` and `app/template.tsx`.

## Where to edit

- **Contact details, social links, Login / Create Account URLs, services list** – `lib/site.ts`
- **Blog posts, categories, tags** – `lib/blog.ts`
- **Banner (same on every page)** – `components/PageBanner.tsx`, artwork `public/images/banner-bull.png`
- **Colours, buttons, card borders, animations** – `app/globals.css`
- **Logo** – `components/Logo.tsx`, mark `public/images/logo-mark.png`

## Still to connect

- Contact form and newsletter only validate and show a success message – hook them to your email/CRM (see `TODO` in `components/contact/ContactForm.tsx` and `components/blog/BlogListing.tsx`).
- Market chart on Home uses indicative sample data – connect a market-data API for live prices.
- Blog "Read More" article pages, Terms / Privacy / Disclaimer pages are not built yet.
