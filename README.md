# Help Study Abroad - Admin Dashboard

A modern admin dashboard built with Next.js, MUI, Zustand, and NextAuth.

## Tech Stack
- **Next.js 16** (App Router)
- **Material UI (MUI)** - UI components
- **Zustand** - State management
- **NextAuth.js** - Authentication
- **DummyJSON API** - Mock backend data

## Features
- Admin login with NextAuth + DummyJSON API
- Protected dashboard routes
- Users list with search and pagination
- Single user detail page
- Products list with search, category filter, and pagination
- Single product detail page with image carousel
- Client-side caching in Zustand to avoid repeat API calls

## Why Zustand?
- Zero boilerplate compared to Redux
- Built-in async support — just use async functions in the store
- Tiny bundle size (~1KB)
- Perfect for small to medium apps like this dashboard

## Caching Strategy
Each Zustand store has a `cache` object keyed by `searchQuery-category-skip`.
Before making an API call, we check the cache first.
If data exists, we use it directly without a network request.
This avoids redundant API calls when paginating or revisiting the same search.

## Setup Instructions

### 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/help-study-abroad.git
cd help-study-abroad

### 2. Install dependencies
npm install

### 3. Create environment file
Create a `.env.local` file in the root:

NEXTAUTH_SECRET=mysupersecretkey123
NEXTAUTH_URL=http://localhost:3000

### 4. Run the development server
npm run dev

Open http://localhost:3000

## Demo Login Credentials
- Username: emilys
- Password: emilyspass