# HSM Developer Community Platform

A modern, futuristic developer community platform built with Next.js 15, Tailwind CSS v4, and Prisma.

## Features

- **Modern Aesthetic**: Dark mode, glassmorphism, and neon cyan accents.
- **Tech Stack**: Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Database**: Prisma ORM with MySQL schema (Users, Events, Blogs).
- **Authentication**: UI structure for Login/Register (NextAuth ready).
- **Responsive Design**: Mobile-first approach.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `DATABASE_URL` with your MySQL credentials.

3. **Database Setup**:
   ```bash
   npx prisma db push
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

- `app/`: Next.js App Router pages (Home, Events, Blog, Auth).
- `components/`: Reusable UI components (Navbar, EventCard, etc.).
- `lib/`: Utilities (Prisma client, cn helper).
- `prisma/`: Database schema.

## Status

- Landing page implemented.
- Auth, Events, Blog, Resources pages scaffolded.
- Database schema defined.
- Global styles configured (Tailwind v4).
