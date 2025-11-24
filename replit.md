# AI Fengshui Assistant

## Overview

A mobile-first web application that provides users with AI-powered Fengshui guidance through an interactive chat interface and a digital compass for spatial placement recommendations. The application emphasizes a beautiful, calming user experience with Eastern-inspired design aesthetics, using hardcoded logic rather than real AI for demo purposes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing (currently single-page application with home route).

**UI Component Library**: Radix UI primitives with shadcn/ui components following the "new-york" style variant. Components are built with Tailwind CSS for styling and include comprehensive accessibility features.

**State Management**: 
- React Query (@tanstack/react-query) for server state management
- Local React state (useState) for UI interactions
- No global state management library currently implemented

**Design System**:
- Custom color palette focused on jade greens, warm beige/sand tones, and muted gold accents
- Typography uses serif fonts (Playfair Display/Lora) for headings and sans-serif (DM Sans/Inter) for body text
- Mobile-first responsive design with max-width containers (480px centered)
- Spacing system based on Tailwind's standard units (2, 4, 6, 8, 12, 16)

**Key Features**:
1. **Chat Interface**: Keyword-based response system with hardcoded Fengshui advice
   - User and AI message bubbles with gradient backgrounds
   - Typing indicator animation
   - Smooth message animations (slide-in effects)

2. **Digital Compass**: DeviceOrientation API integration with fallback animation
   - Circular dial with directional markings
   - CSS rotation animations
   - Placement suggestions for furniture/objects (bed, desk, plant)

3. **Tab Navigation**: Toggle between Chat and Compass views using Radix UI Tabs component

### Backend Architecture

**Server**: Express.js application with separate development and production entry points.

**Development Mode** (index-dev.ts):
- Vite middleware integration for HMR (Hot Module Replacement)
- Custom error handling with auto-restart on errors
- Live template reloading with cache busting

**Production Mode** (index-prod.ts):
- Static file serving from compiled dist/public directory
- SPA fallback routing to index.html

**API Structure**: 
- Routes are registered through a centralized registerRoutes function
- All API routes prefixed with /api
- HTTP server creation handled in routes.ts

**Storage Layer**:
- Interface-based storage pattern (IStorage) for potential database abstraction
- In-memory storage implementation (MemStorage) with User CRUD operations
- Database schema defined using Drizzle ORM but not currently connected

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL (via @neondatabase/serverless).

**Schema Definition**:
- Users table with UUID primary keys, username, and password fields
- Schema validation using Zod through drizzle-zod integration

**Current Implementation**: 
- Database configuration is present but actual database connection is not implemented
- Application currently uses in-memory storage (MemStorage class)
- Migration directory configured for Drizzle Kit

**Design Decision**: The storage interface pattern allows easy swapping between in-memory and database-backed storage without changing application logic.

### External Dependencies

**UI Framework Dependencies**:
- @radix-ui/* packages: 30+ primitive components for accessible UI building blocks
- class-variance-authority: Variant-based component styling
- tailwind-merge/clsx: Utility class merging and conditional classes
- lucide-react: Icon library

**Form Management**:
- react-hook-form with @hookform/resolvers for validation
- zod: Schema validation

**Database & ORM**:
- drizzle-orm: TypeScript ORM
- drizzle-zod: Zod schema generation from Drizzle schemas
- @neondatabase/serverless: Neon PostgreSQL serverless driver

**Build Tools**:
- Vite: Frontend build tool and dev server
- esbuild: Backend bundling for production
- TypeScript: Type checking across the stack
- PostCSS with Tailwind CSS

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal: Error overlay for development
- @replit/vite-plugin-cartographer: Replit-specific development features
- wouter: Lightweight routing library

**Session Management**:
- express-session (implied by connect-pg-simple dependency)
- connect-pg-simple: PostgreSQL session store (not currently active)

**Design Rationale**: The architecture follows a monorepo pattern with shared TypeScript types between client and server, enabling type-safe full-stack development. The component-first approach with Radix UI provides accessibility out of the box while allowing complete design customization through Tailwind CSS.