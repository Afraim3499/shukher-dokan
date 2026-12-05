# সুখের দোকান · Shukher Dokan

A bilingual (Bangla + English) luxury intimacy, endurance, craving, and bedroom fantasy e-commerce boutique built for Bangladesh.

## Stack
- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Motion, Lucide React
- **Backend:** Express + TypeScript (`tsx`)
- **Database:** Supabase PostgreSQL + Drizzle ORM (`pg` pooled TLS connection)
- **Admin CRM:** Protected `/crm` workspace with native Supabase-backed Admin Auth + live order, inventory & store settings management
- **SEO & Localization:** Per-route dynamic meta/OG/JSON-LD (`Product`, `CollectionPage`, `FAQPage`, `Article`, `BreadcrumbList`), dynamic `/sitemap.xml` & `/robots.txt`, Bangla (`Noto Serif Bengali`, `Hind Siliguri`) + English (`Fraunces`, `Plus Jakarta Sans`)

## Local Setup

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
2. Copy `.env.example` to `.env` and add your Supabase `DATABASE_URL` (port `6543` pooler) and `DIRECT_URL` (port `5432` session pooler):
   ```bash
   cp .env.example .env
   ```
3. Push the PostgreSQL schema & seed the catalog into Supabase:
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. Start the full-stack dev server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run lint
   npm run build
   NODE_ENV=production npm start
   ```

## Security Notes
- Never commit `.env` or local credential notes to Git.
- Always configure `DATABASE_URL`, `DIRECT_URL`, and `SQL_SSL=true` via your hosting provider's environment variables.
