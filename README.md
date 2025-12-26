# PropFirmGo

A web application that helps traders discover proprietary trading firm (prop firm) discount codes and compare top firms to find the best industry options.

## Features

- **Public Landing Page**: Hero section with search, featured discount carousel, and interactive comparison table
- **Firm Comparison Tool**: Sortable/filterable table comparing profit splits, max funding, platforms, and ratings
- **Discount Codes**: Browse and copy exclusive discount codes (20-90% off)
- **User Authentication**: Optional sign-up/sign-in via email/password or Google OAuth
- **Admin Dashboard**: Content management for firms, discounts, and users (admin-only)
- **Glassmorphism UI**: Clean, modern design with frosted glass effects and dark/light mode

## Tech Stack

- **Frontend**: Next.js 15 + React 18 + TypeScript
- **Styling**: Tailwind CSS + Custom glassmorphism utilities
- **Animations**: Framer Motion
- **Backend/DB**: Supabase (Postgres + Auth + Realtime + Storage)
- **Deployment**: Vercel (frontend) + Supabase (backend)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Muniir1/propfirmgo2.git
   cd propfirmgo2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Set up the database:
   - Go to your Supabase project
   - Run the SQL migrations in `supabase/migrations/` in order:
     - `001_initial_schema.sql` - Creates tables and RLS policies
     - `002_seed_data.sql` - Adds sample prop firms and discount codes

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/              # Admin dashboard pages
│   │   ├── auth/               # Authentication pages
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── providers.tsx       # Context providers
│   ├── components/
│   │   ├── admin/              # Admin-specific components
│   │   ├── landing/            # Landing page components
│   │   ├── layout/             # Header, Footer, etc.
│   │   └── ui/                 # Reusable UI components
│   └── lib/
│       ├── auth/               # Auth context and hooks
│       └── supabase/           # Supabase client and types
├── supabase/
│   └── migrations/             # SQL migration files
├── public/                     # Static assets
└── package.json
```

## Database Schema

### Tables

- **user_profiles**: Extends Supabase auth.users with `is_admin` flag
- **prop_firms**: Prop firm details (name, profit_split, max_funding, platforms, rating)
- **discount_codes**: Discount codes linked to firms (code, percent, expiration, usage)

### Row Level Security

- Public users can view active firms and codes
- Admins have full CRUD access to all tables
- Users can only view/update their own profile

## Admin Access

To make a user an admin:

1. Sign up through the app
2. Go to Supabase Dashboard > Table Editor > user_profiles
3. Find the user and set `is_admin` to `true`
4. The user can now access `/admin`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For questions or issues, please open a GitHub issue.
