# Visual Color Perception Analyzer

## Overview

The Visual Color Perception Analyzer is an interactive web application that allows users to upload images and adjust color properties in real-time to explore how different color perceptions affect visual interpretation. The tool is particularly designed to help users understand phenomena like the famous "blue/black vs gold/white dress" optical illusion by providing precise control over color balance, brightness, saturation, and contrast.

The application features a canvas-first design with a dominant image viewing area, accessible adjustment controls, and an AI-powered chat assistant to help users understand color perception and visual science.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, configured for HMR and fast rebuilds
- Wouter for lightweight client-side routing (single-page application with home and 404 routes)

**UI Component System:**
- shadcn/ui component library based on Radix UI primitives
- Tailwind CSS with custom design tokens for consistent styling
- Custom theme system with light/dark mode support stored in localStorage
- Design inspired by modern creative tools (Figma, Photoshop) with Material Design principles

**State Management:**
- React hooks (useState, useRef, useEffect) for local component state
- TanStack Query (React Query) for server state management and API data fetching
- Custom context providers for theme and form management

**Image Processing:**
- Client-side canvas-based image manipulation using HTML5 Canvas API
- Real-time filter application with requestAnimationFrame for smooth 60fps updates
- Efficient pixel manipulation using ImageData API with separate original and output buffers
- Support for image upload via file input and drag-and-drop interface

**Layout Structure:**
- Desktop: Side-by-side layout with fixed 320px sidebar for controls
- Canvas area dominates the viewport for maximum image visibility
- Responsive behavior: collapsible sidebar on tablets, bottom sheet controls on mobile

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- Node.js runtime with ESM module system
- Custom Vite middleware integration for development mode with HMR

**API Design:**
- RESTful endpoint structure under `/api` prefix
- Single chat endpoint (`POST /api/chat`) for AI assistant interactions
- JSON request/response format with Zod schema validation
- Error handling with appropriate HTTP status codes

**Development vs Production:**
- Development: Vite dev server middleware with source maps and hot reload
- Production: Pre-built static assets served from `dist/public`
- Conditional plugin loading for Replit-specific features (cartographer, dev banner)

### Data Storage

**In-Memory Storage:**
- MemStorage class implementing IStorage interface for user management
- Map-based data structures for fast lookups
- UUID-based ID generation for user records
- No persistent database currently implemented (designed for future PostgreSQL integration via Drizzle ORM)

**Schema Management:**
- Drizzle ORM configuration for PostgreSQL (prepared but not actively used)
- Zod schemas for runtime type validation and TypeScript type inference
- Shared schema definitions between client and server in `/shared` directory

**Data Models:**
- ChatMessage: Conversation history with role, content, and timestamp
- ImageAdjustment: Five adjustment parameters (blueBalance, goldTone, brightness, saturation, contrast)
- PresetMode: Predefined adjustment configurations (original, blue-black, gold-white, mixed)

### External Dependencies

**AI Integration:**
- OpenAI API (GPT-5 model) for conversational AI assistant
- Specialized system prompt for color perception and visual science expertise
- Conversation history management (last 20 messages retained)
- 500 token max completion limit for concise responses

**Database:**
- Neon Database serverless PostgreSQL (configured via DATABASE_URL environment variable)
- Drizzle ORM for schema management and migrations
- Connection pooling via @neondatabase/serverless

**UI Components:**
- Radix UI primitives for accessible, unstyled component foundation
- Custom styling via Tailwind CSS with component variants
- Inter font family for UI elements, JetBrains Mono for technical values

**Development Tools:**
- TypeScript for static type checking
- ESBuild for production builds
- PostCSS with Tailwind and Autoprefixer
- Replit-specific plugins for error overlay and development banners

### Authentication & Authorization

Currently not implemented. User management schema exists but no authentication flow is active.

### Image Processing Pipeline

1. **Upload**: User selects image via file input or drag-and-drop
2. **Canvas Initialization**: Image loaded into HTML5 Canvas, resized to max 800x600 maintaining aspect ratio
3. **Original Buffer**: ImageData captured and stored in ref for non-destructive editing
4. **Filter Application**: Adjustments applied to pixel data using matrix transformations
5. **Real-time Updates**: Changes render at 60fps using requestAnimationFrame batching
6. **Download**: Processed image exported as PNG (lossless) or JPG (with quality slider)

### Design System

**Color Tokens:**
- CSS custom properties for theme-aware colors
- Light/dark mode variants for all semantic colors
- HSL color space for better manipulation

**Typography Scale:**
- Inter for UI (300-700 weights)
- JetBrains Mono for monospace values
- Responsive text sizing from text-xs to text-3xl

**Spacing System:**
- Tailwind spacing units (2, 4, 6, 8, 12) for consistent rhythm
- Border radius: lg (9px), md (6px), sm (3px)