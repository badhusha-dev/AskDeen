# Overview

AskDeen is an Islamic guidance chatbot application that provides answers from an Islamic perspective. The project is built as a full-stack web application with a React frontend using shadcn/ui components and an Express.js backend. The application features a landing page showcasing the service and a chat interface for users to interact with the AI assistant. The system is designed to provide educational Islamic perspectives with proper citations from Qur'an and Hadith, while emphasizing that it's not a substitute for qualified scholars.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **Animation**: Framer Motion for smooth animations and transitions
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Custom Vite integration for development mode
- **Data Layer**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful API structure with `/api` prefix routing
- **Error Handling**: Centralized error handling middleware

## Component Structure
- **Modular Design**: Landing page broken into focused sections (Hero, About, Features, Disclaimer, Demo, Scholar, CTA, Footer)
- **Reusable Components**: Custom Logo component with size variants, extensive UI component library
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

## Data Storage
- **Current Implementation**: In-memory storage with User entity
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Migration Support**: Drizzle Kit configured for database migrations

## Development Environment
- **Hot Reloading**: Vite HMR integration with Express server
- **TypeScript**: Strict TypeScript configuration across frontend and backend
- **Path Aliases**: Configured for clean imports (@/ for client, @shared for shared code)
- **Development Tools**: Runtime error overlay and dev banner for Replit environment

# External Dependencies

## Database
- **Drizzle ORM**: Type-safe SQL toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database connection
- **Session Storage**: PostgreSQL session store for Express sessions

## UI Framework
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Framer Motion**: Animation library for enhanced user experience

## Development Tools
- **Vite**: Frontend build tool and development server
- **ESBuild**: Backend bundling for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **TSX**: TypeScript execution for development server

## Validation & Forms
- **Zod**: Schema validation library
- **React Hook Form**: Form state management
- **Drizzle Zod**: Integration between Drizzle ORM and Zod validation

## Utility Libraries
- **clsx**: Conditional class name utility
- **class-variance-authority**: Component variant management
- **date-fns**: Date manipulation library
- **nanoid**: Unique ID generation