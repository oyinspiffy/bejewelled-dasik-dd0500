# LearnPath — Online Learning Platform

LearnPath is a modern online learning platform that provides high-quality, expert-led courses and interactive lessons to help students, professionals, and lifelong learners gain valuable skills from anywhere in the world.

## Key Technologies

- **TanStack Start** — Full-stack React framework with file-based routing and SSR
- **TanStack Router** — Type-safe, file-based client routing
- **Tailwind CSS v4** — Utility-first styling
- **Lucide React** — Icon library
- **Netlify** — Hosting and deployment platform

## Project Structure

```
src/
  routes/
    __root.tsx    # Root layout with sticky navigation bar
    index.tsx     # Homepage (hero, features, courses, pricing, CTA)
    faq.tsx       # FAQ page with accordion interactions
  styles.css      # Global styles and Tailwind import
  router.tsx      # Router configuration
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

3. To run with Netlify features (functions, edge, etc.):
   ```bash
   netlify dev
   ```

## Pages

- `/` — Landing page with hero, features, featured courses, stats, and pricing
- `/faq` — Frequently asked questions with animated accordion
