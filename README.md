# LiquidWords

Document research and annotation platform inspired by [LiquidText](https://www.liquidtext.net/). Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Project structure

```
src/
├── app/              # App Router pages, layouts, and global styles
│   └── api/          # Backend Route Handlers (REST endpoints)
├── components/       # Shared React UI components
└── lib/              # Utilities, helpers, and shared non-UI logic
```

## Supabase

Project ID: `ozziddctoirkxhknsknm`

1. Copy env template and add your **anon** key from the [API settings](https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/settings/api):

   ```bash
   cp .env.local.example .env.local
   ```

2. Set `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (URL is already filled).

3. In Supabase → Authentication → URL configuration, set:
   - **Site URL:** `http://localhost:3000`
   - **Redirect URLs:** `http://localhost:3000/auth/callback`

4. **Google sign-in:** set app name to **LiquidWords** in Google Cloud OAuth consent screen, then configure Supabase. See [docs/GOOGLE_OAUTH.md](docs/GOOGLE_OAUTH.md).

**Usage**

```ts
// Client Components
import { createBrowserClient } from "@/lib/supabase";

// Server Components / Route Handlers
import { createServerClient } from "@/lib/supabase";
```

Generate typed schema after adding tables:

```bash
npx supabase gen types typescript --project-id ozziddctoirkxhknsknm > src/types/database.ts
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample health endpoint is at [http://localhost:3000/api/health](http://localhost:3000/api/health).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run start`| Run production server    |
| `npm run lint` | Run ESLint               |
