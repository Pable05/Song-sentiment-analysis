# Sonalityfy - Discover Your Music Personality

Connect your Spotify account, analyze your listening history, and get a shareable breakdown of your music personality.

Built with **Next.js 16**, **Spotify Web API**, **PostgreSQL**, and **Prisma**.

## Features

- **Spotify OAuth Login** - One-click connection via Spotify
- **Listening Analysis** - Analyzes your top 50 tracks and artists (audio features: energy, danceability, valence, acousticness, instrumentalness, tempo)
- **Personality Engine** - Maps your audio DNA to one of 7 personality types (The Energizer, Groove Master, Sunshine Soul, Deep Diver, Night Owl, Melancholic Poet, The Adventurer)
- **Audio DNA Visualization** - Animated trait bars showing your scores
- **Shareable Personality Cards** - Unique URL for each personality with OG image generation
- **Social Sharing** - One-click sharing to X/Twitter with copy-to-clipboard

## Tech Stack

| Layer       | Technology                     |
|-------------|-------------------------------|
| Framework   | Next.js 16 (App Router)       |
| Language    | TypeScript                     |
| Styling     | Tailwind CSS v4               |
| Animation   | Framer Motion                  |
| Database    | PostgreSQL + Prisma 7          |
| Auth        | NextAuth.js + Spotify Provider |
| OG Images   | @vercel/og (Satori)           |

## Getting Started

### Prerequisites

- Node.js 22+
- PostgreSQL
- Spotify Developer Account

### 1. Clone and install

```bash
git clone <repo-url>
cd spotify-personality
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Fill in your values:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL` | Your app URL (http://localhost:3000 for dev) |
| `NEXTAUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `SPOTIFY_CLIENT_ID` | From [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) |
| `SPOTIFY_CLIENT_SECRET` | From Spotify Developer Dashboard |

### 3. Set up Spotify App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Add `http://localhost:3000/api/auth/callback/spotify` as a redirect URI
4. Copy Client ID and Client Secret to your `.env`

### 4. Set up database

```bash
npx prisma migrate dev
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    page.tsx                    # Landing page (redirects to /dashboard if logged in)
    dashboard/page.tsx          # Main dashboard with analysis trigger
    personality/[id]/page.tsx   # Shareable personality page
    api/
      auth/[...nextauth]/      # NextAuth route handler
      analyze/                 # POST endpoint to analyze listening data
      og/[id]/                 # Dynamic OG image generation
  components/
    PersonalityCard.tsx         # Main personality result card
    DashboardClient.tsx         # Dashboard interaction logic
    LandingHero.tsx             # Animated landing page
    TraitBar.tsx                # Animated trait visualization
    ShareButtons.tsx            # Social sharing buttons
    LoginButton.tsx             # Spotify login/logout
    Navbar.tsx                  # Navigation bar
    Providers.tsx               # NextAuth session provider
  lib/
    auth.ts                     # NextAuth configuration
    prisma.ts                   # Prisma client singleton
    spotify.ts                  # Spotify API helpers
    personality.ts              # Personality analysis engine
prisma/
  schema.prisma                 # Database schema
```

## Personality Types

| Type | Emoji | Criteria |
|------|-------|----------|
| The Energizer | ⚡ | High energy + danceability + valence |
| The Groove Master | 🕺 | Very high danceability |
| The Sunshine Soul | ☀️ | High positivity/valence |
| The Deep Diver | 🌊 | High acousticness or instrumentalness |
| The Night Owl | 🌙 | Low energy + low valence |
| The Melancholic Poet | 🎵 | Low valence + moderate acousticness |
| The Adventurer | 🌍 | Default / genre-diverse listeners |

## Deploy

Deploy on [Vercel](https://vercel.com) with a PostgreSQL database (e.g. Neon, Supabase, or Vercel Postgres).

Make sure to set all environment variables in your deployment platform.
