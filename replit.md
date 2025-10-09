# Educational Platform for Children

## Overview
This interactive educational platform targets children aged 2-8, offering a Google-like search experience for various topics. It provides age-appropriate learning content through AI-generated Cue Cards, Quizzes, Games, and Stories. The platform ensures continuous functionality with comprehensive fallback content when AI API quotas are exceeded.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite.
- **UI Components**: Radix UI primitives and shadcn/ui for consistent, accessible elements. Tabs on the Results page display content.
- **Styling**: Tailwind CSS with a custom design system inspired by Khan Academy Kids and ABCmouse, using custom HSL CSS variables and kid-friendly rounded fonts (Baloo Bhai 2, Fredoka). Age-appropriate design scaling is applied.
- **State Management**: TanStack Query for server state and API caching, localStorage for child profile data, and React hooks for local component state.
- **Routing**: Single-page application with conditional rendering based on user selections.
- **Key Design Patterns**: Component composition, custom hooks for mobile detection and toast notifications, and query key-based data fetching.

### Backend Architecture
- **Server Framework**: Express.js with TypeScript in ES Module mode.
- **API Endpoints**: Dedicated POST endpoints for generating Cue Cards, Quizzes, Games, Stories, and Text-to-Speech audio.
- **AI Integration Strategy**: Primary content generation uses OpenAI GPT-5 (text) and Google Gemini 2.0 (images). The system gracefully degrades to detailed, age-appropriate fallback content when API limits are reached, ensuring continuous learning. Parallel image generation optimizes load times.
- **Production Deployment**: 
  - Health check endpoint at `/health` responds with `{"status": "ok"}` for deployment monitoring
  - Environment detection via `NODE_ENV` (automatically set to "production" by Replit when published)
  - Static file serving in production mode with SPA fallback routing
  - Development mode uses Vite with HMR for rapid development

### Data Storage
- **Current Implementation**: In-memory storage (`MemStorage` class).
- **Client-Side Storage**: localStorage for persisting child profiles.
- **Content Caching**: TanStack Query manages client-side caching.

## External Dependencies

### AI Services
- **OpenAI API**: Utilizes GPT-5 for generating educational content (text) and Text-to-Speech (TTS) API for narration.
- **Google Gemini API**: Uses Gemini 2.0 Flash Preview for child-friendly image generation.

### Database
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless` (currently unused).

### UI Framework
- Radix UI primitives.
- shadcn/ui component system (New York style).
- Tailwind CSS.

### Build & Development
- Vite for frontend bundling.
- esbuild for server-side bundling.
- TypeScript.

### Fonts
- Google Fonts CDN for Baloo Bhai 2 and Fredoka.