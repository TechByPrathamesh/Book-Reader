# Book Reader IPR Portal

A full-stack responsive website with a premium gradient UI for managing book uploads and user access with a token system. Built with React + Vite + Tailwind and Supabase for Auth, Database, and Storage.

## Features
- Admin Panel: Admin ID/name/mobile, upload PDF/ePub with mandatory non-copyright checkbox, stored in Supabase Storage and "books" table.
- User Panel: User ID/name/mobile, view books accessed, 5 tokens per book, token deduction when accessed.
- Landing page matching premium gradient style and template sections.
- Modular React components, clean code, error handling.

## Tech Stack
- Frontend: React 18, Vite, TailwindCSS
- Backend: Supabase (Database, Storage)
- Routing: React Router DOM

## Getting Started

### 1) Install dependencies
```
npm install
```

### 2) Create `.env`
Copy `.env.example` to `.env` and fill with your Supabase project credentials:
```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### 3) Supabase Setup
Create the following tables and storage bucket in your Supabase project.

#### Storage Bucket
- Name: `books`
- Public: false (recommended). Generate signed URLs in production if you want controlled downloads.

#### SQL (Tables + RLS)
```sql
-- Books uploaded by admins
create table if not exists public.books (
  id bigserial primary key,
  title text not null,
  author text not null,
  file_path text not null,
  admin_id text not null,
  admin_name text,
  admin_mobile text,
  non_copyrighted boolean default false,
  created_at timestamp with time zone default now()
);

-- User-book mapping with token tracking
create table if not exists public.user_books (
  id bigserial primary key,
  user_id text not null,
  user_name text,
  user_mobile text,
  book_id bigint references public.books(id) on delete cascade,
  tokens_remaining int not null default 5,
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table public.books enable row level security;
alter table public.user_books enable row level security;

-- Simple permissive policies for demo; tighten for production
create policy "Allow all read" on public.books for select using (true);
create policy "Allow insert" on public.books for insert with check (true);

create policy "Allow user read" on public.user_books for select using (true);
create policy "Allow user upsert" on public.user_books for insert with check (true);
create policy "Allow user update" on public.user_books for update using (true) with check (true);
```

> Note: For production, restrict these policies based on authenticated users and ownership. Consider Supabase Auth for Admin/User roles.

### 4) Run Dev Server
```
npm run dev
```
Open the local URL printed by Vite.

### 5) Build & Deploy
- Build: `npm run build`
- Preview: `npm run preview`
- Deploy to Vercel/Netlify: point to the root, set `NODE_VERSION`, and include `.env` vars. For Netlify, use the default build command `vite build` and publish directory `dist/`.

## Project Structure
```
windsurf-project/
├─ index.html                # Vite entry
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ .env.example
└─ src/
   ├─ main.jsx
   ├─ styles.css             # Tailwind directives + tokens
   ├─ App.jsx                # Routes + Shell
   ├─ lib/
   │  └─ supabaseClient.js
   ├─ components/
   │  ├─ Navbar.jsx
   │  ├─ Footer.jsx
   │  └─ BookCard.jsx
   └─ pages/
      ├─ Landing.jsx
      ├─ AdminPanel.jsx
      └─ UserPanel.jsx
```

## UI/Design Notes
- Premium gradients from blue→purple and teal→indigo.
- Smooth transitions and soft glassmorphism using transparency and blur.
- Google Font: Inter.

## Token Logic
- Each book has 5 tokens per user by default (`user_books.tokens_remaining`).
- Pressing Access on a book decrements tokens by 1.

## Disclaimer
Ensure all uploads are non-copyrighted or you have appropriate rights. The Admin upload form requires a certification checkbox.
