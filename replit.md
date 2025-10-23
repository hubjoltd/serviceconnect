# Professional Services Web Application

## Overview

This is a mobile-first web application for a professional services business offering legal consultation, business consulting, and coaching services. The application features a clean, event-list style design with service listings, contact forms, and informational pages. Built with React, Express, and TypeScript, it emphasizes privacy (no data persistence) and provides a streamlined user experience for potential clients to learn about services and submit enquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- **Technology**: React with Vite
- **Rationale**: Vite provides fast development experience with hot module replacement, while React offers component-based architecture for building interactive UIs
- **TypeScript**: Full type safety across the application

**UI Component System**
- **Library**: shadcn/ui (Radix UI primitives with Tailwind CSS)
- **Rationale**: Provides accessible, customizable components following the "New York" style variant
- **Design System**: Event-list/timeline inspired interface with professional color palette
  - Light mode: Deep Navy text on Clean White background
  - Dark mode: Soft White text on Rich Charcoal background
  - Accent colors for different service categories (blue for legal, purple for consulting, green for coaching)

**Routing**
- **Library**: Wouter (lightweight client-side routing)
- **Rationale**: Minimal footprint alternative to React Router, suitable for simple page navigation
- **Structure**: Bottom navigation for Home, Services, Contact, and About pages

**State Management**
- **Library**: TanStack Query (React Query)
- **Rationale**: Handles server state management with caching and optimistic updates
- **Configuration**: Infinite stale time, no automatic refetching to minimize unnecessary requests

**Form Handling**
- **Library**: React Hook Form with Zod validation
- **Rationale**: Performant form management with schema-based validation
- **Validation**: Centralized schemas in shared directory for consistency between frontend and backend

**Styling Approach**
- **Framework**: Tailwind CSS with custom configuration
- **Design Tokens**: CSS variables for theme colors, enabling seamless dark mode switching
- **Mobile-First**: Responsive design optimized for mobile devices with bottom navigation

### Backend Architecture

**Server Framework**
- **Technology**: Express.js on Node.js
- **Rationale**: Lightweight, flexible server for handling API requests and serving static assets
- **Module System**: ES modules for modern JavaScript syntax

**API Design**
- **Pattern**: RESTful API with JSON responses
- **Endpoints**: Minimal surface area - single `/api/enquiry` POST endpoint
- **Validation**: Zod schemas shared between frontend and backend ensure type-safe validation
- **Error Handling**: Structured error responses with validation feedback

**Development Environment**
- **Vite Integration**: Development server runs Vite in middleware mode for HMR
- **Production Build**: Static assets built and served by Express
- **Logging**: Request/response logging with timing information for API endpoints

**Privacy-First Architecture**
- **No Database**: Enquiries are logged but not persisted
- **Rationale**: Privacy-focused design - user data is not stored permanently
- **Future Consideration**: Email notifications or third-party integrations could be added for enquiry handling

### Data Storage Strategy

**Current Implementation**
- **Storage**: In-memory only (MemStorage class pattern exists but unused)
- **User Authentication**: Not implemented - application is information-only
- **Rationale**: Service showcase application doesn't require persistent data storage

**Database Configuration Present**
- **ORM**: Drizzle ORM configured with PostgreSQL dialect
- **Note**: Database configuration exists (`drizzle.config.ts`) but is not actively used
- **Future-Ready**: Schema structure prepared for potential data persistence needs

### External Dependencies

**UI Component Libraries**
- **Radix UI**: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, popover, etc.)
- **Embla Carousel**: Carousel/slider functionality
- **cmdk**: Command menu component
- **Lucide React**: Icon library for consistent iconography

**Database & ORM** (configured but not in use)
- **Drizzle ORM**: Type-safe ORM with schema-to-TypeScript generation
- **Neon Serverless**: PostgreSQL adapter for serverless environments
- **connect-pg-simple**: PostgreSQL session store (configured but not actively used)

**Form & Validation**
- **React Hook Form**: Performant form state management
- **Zod**: Schema validation library
- **@hookform/resolvers**: Zod resolver for React Hook Form integration
- **drizzle-zod**: Zod schema generation from Drizzle schemas

**Utilities**
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Variant-based className management
- **clsx & tailwind-merge**: Utility for merging Tailwind classes

**Development Tools**
- **Replit Plugins**: Development banner, error modal, and cartographer for Replit environment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **tsx**: TypeScript execution for development server

**Build & Deployment**
- **Vite**: Frontend bundler and development server
- **esbuild**: Backend bundling for production
- **TypeScript**: Type checking across entire codebase