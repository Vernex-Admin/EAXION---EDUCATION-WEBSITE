# Eaxion - Educational Platform

## Overview

Eaxion is a premium educational platform built as a modern React single-page application. It offers professional certifications, technical courses, and traditional wisdom learning tracks. The platform includes a marketing website with course catalogs, service offerings, contact forms, and YouTube content integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite with hot module replacement
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with custom emerald/slate dark theme
- **Animations**: Framer Motion for scroll-based parallax and transitions
- **UI Components**: Radix UI primitives with shadcn/ui component library

### Component Organization
- `src/pages/` - Route-level page components (Home, Courses, Services, About, Connect)
- `src/components/sections/` - Major page sections (Hero, Services, YouTube, About)
- `src/components/layout/` - Shared layout elements (Navbar, Footer)
- `src/components/ui/` - Reusable UI primitives from shadcn/ui
- `src/data/content.ts` - Static content data (services, courses)
- `src/hooks/` - Custom React hooks (use-mobile, use-toast)
- `src/lib/` - Utility functions and query client configuration

### Design Patterns
- Path aliases configured (`@/` maps to `src/`, `@assets/` maps to `attached_assets/`)
- Form handling with React Hook Form and Zod validation
- CSS custom properties for theming with dark mode as default
- Responsive design with mobile-first approach

### Current Limitations
- Frontend-only application (no backend server currently)
- Static content stored in TypeScript files
- Contact form exists but lacks backend integration

## External Dependencies

### UI Framework
- Radix UI component primitives (dialog, accordion, select, tabs, etc.)
- Framer Motion for animations
- Lucide React for icons
- class-variance-authority for component variants

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for integration

### Fonts
- Google Fonts: Outfit (headings), Inter (body text)

### Backend Preparation (Not Yet Active)
- Drizzle ORM and drizzle-zod are in dependencies but not currently configured
- connect-pg-simple for session storage (prepared for future PostgreSQL integration)
- nodemailer types present (email functionality planned)

### External Services
- YouTube oEmbed API for video metadata fetching
- Social media links (Facebook, Instagram, YouTube, LinkedIn)