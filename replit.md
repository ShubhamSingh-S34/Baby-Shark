# Educational Platform for Children

## Overview

This is an interactive educational platform designed for children aged 2-8 years. The platform features a Google-like search experience where children can explore ANY topic they're curious about (e.g., "dinosaurs", "India", "fractions", "space"). The application provides age-appropriate learning content through four main activity types: Cue Cards, Quizzes, Games, and Stories. All content is dynamically generated using AI (OpenAI GPT-5 and Google Gemini) with comprehensive fallback content when API quotas are exceeded, ensuring the platform remains fully functional at all times.

**User Flow**: Registration (name + age + mascot) → Search page (Google-like interface) → Activity Selection page (choose Cue Cards, Quizzes, Games, or Stories) → Results page (all 4 tabs visible with selected activity open by default)

## Recent Changes

### October 9, 2025 (Bug Fixes & Content Update - Latest Session)
- **Matching Game UI Fix**:
  - Fixed critical text overlap bug in matching game for 6-8 age group with long questions
  - Changed buttons from fixed height (`h-24`) to flexible layout (`min-h-24 h-auto`)
  - Added text wrapping (`whitespace-normal`) and left alignment for readability
  - Buttons now properly expand to accommodate long content without overflow
  - Enhanced button internal structure with flex container for better spacing
- **Age-Specific Fallback Content**:
  - Completely rewrote fallback content system with comprehensive age-appropriate content
  - Added 10 topics for each age group: Space, Animals, Dinosaurs, Colors, Numbers, India, Music, Ocean, Food, Alphabets
  - **Ages 2-4 (Explorers)**: Simple content (e.g., "Cow says Moo", "Sun is big and bright")
  - **Ages 4-6 (Curious Learners)**: Medium complexity (e.g., "Lions are kings of jungle", "Moon changes shape")
  - **Ages 6-8 (Young Thinkers)**: Detailed facts (e.g., "Cheetahs run 100 km/h", "Earth orbits Sun in 365 days")
  - Updated routes to pass ageGroup parameter to all fallback functions
  - Fallback content now perfectly aligns with AI-generated content complexity levels
- **Google Gemini API**: Updated API key for image generation

### October 9, 2025 (Voiceover Feature)
- **Text-to-Speech Voiceover System**:
  - Implemented OpenAI Text-to-Speech API for narrating Cue Cards and Stories
  - Voice style: Cheerful, nurturing "nova" voice with age-appropriate speed (0.9 for ages 2-4, 1.0 for others)
  - Audio features:
    - **Intro Messages**: "Let's learn together!" (Cue Cards), "Story time!" (Stories) with giggle sound on first visit
    - **Narration**: Full text-to-speech for card/story content with sparkle sound before, chime after
    - **Celebration**: "Yay! You did it! High five, superstar!" with applause/giggle when completing all cue cards
  - UI: Speaker icon button with "Listen"/"Stop" states in CueCardGrid and StoryCard components
  - **Critical Cleanup Implementation**:
    - Tracked all setTimeout handles (narrationTimeout, celebrationTimeout, introTimeout) in component state
    - Complete cleanup on unmount: clears all timeouts and stops audio via audioService.stopNarration()
    - Complete cleanup on navigation: card/story changes clear timeouts and reset button state
    - No audio leaks: narration stops immediately when switching tabs or navigating
    - Tested with rapid tab switching and interrupting celebrations - all cleanup working correctly
  - Server endpoint: POST `/api/narrate` generates audio using OpenAI TTS and returns base64 data URL

### October 9, 2025 (Navigation System)
- **Navigation System Enhancements**:
  - Fixed quiz navigation bug where answer button remained disabled after first question (added useEffect to reset state)
  - Removed all emojis from quiz feedback messages, matching game buttons/titles per user request for cleaner UI
  - Replaced ThemedBackground with EducationalBackground component featuring subtle educational SVG icons (books, calculator, globe, laptop, pencil, trophy, scissors)
  - **Tab Navigation System**:
    - Added "Next: Quizzes" button on last cue card that navigates to Quizzes tab
    - Added "Next: Games" button on last quiz that navigates to Games tab
    - Added "Next: Stories" button on Games tab that navigates to Stories tab
    - Implemented controlled tabs with activeTab state for programmatic navigation
    - All tabs remain manually clickable for direct navigation
  - Applied EducationalBackground consistently across Search, SelectActivity, and Results pages

### October 9, 2025 (Previous Session)
- **API Keys Updated**: Successfully configured new OpenAI and Google Gemini API keys for content generation
- **Age-Appropriate Content System**: Implemented comprehensive age-based content differentiation
  - **Ages 2-4 (Toddlers)**: 
    - Cue cards use "E for Elephant" letter-learning format with one simple sentence
    - Quizzes have 3 options with basic "What sound/color?" questions
    - Games match single words to sounds (Dog → Woof!)
    - Stories are 2-3 sentences with simplest vocabulary
  - **Ages 4-6 (Preschool)**:
    - Cue cards have clear titles with 1-2 short sentences
    - Quizzes have 4 options with simple everyday questions
    - Games match names to simple facts
    - Stories are 4-6 sentences with beginning/middle/end structure
  - **Ages 6-8 (Early Elementary)**:
    - Cue cards have descriptive titles with 2-3 detailed sentences and scientific facts
    - Quizzes have complex questions testing understanding
    - Games match concepts to detailed explanations
    - Stories are 6-10 sentences with educational narrative and richer vocabulary
- **Registration Enhancements**:
  - Replaced baby face emoji with age-appropriate fun emojis (2-4: 🐻, 4-6: 🦁, 6-8: 🚀)
  - Added mascot selection step with 4 options (🦁 Leo, 🐻 Buddy, 🦊 Foxy, 🐼 Panda Pat)
  - Mascot now appears on all pages (Search, SelectActivity, Results) for personalized experience
- **Cue Cards Improvements**:
  - Reduced from 15 to 3 cards per topic for better focus and engagement
  - Added interactive "click to learn more" feature opening detail dialog
  - Detail view shows large image and full description in a modal
  - **NEW: Framer Motion Animations**
    - Smooth slide-in/fade transitions using AnimatePresence
    - Cards slide from right with fade-in on appear
    - Exit animation slides to left with fade-out
    - Scale animation (0.9 → 1.0) for subtle 3D pop effect
    - 0.5s duration with easeInOut timing for smooth feel
- **Matching Game Fixes & Enhancements**:
  - Fixed shuffle algorithm using useState instead of useMemo for proper randomization
  - Right column answers now properly shuffled (not in matching order with left column)
  - Added visual feedback: checkmarks for correct matches, red pulse for wrong matches
  - Completion message "Perfect! You matched them all! 🎉" appears when game complete
  - **NEW: Celebration Animations**
    - Triggers when correct match is made
    - 8 celebration emojis (⭐✨🎉🌟) burst from center
    - Emojis fly to random positions with rotation (0-720°)
    - Scale animation: 0 → 1.5 → 0 over 0.8s
    - Proper DOM cleanup with conditional rendering (no accumulation)
- **UI/UX Enhancements**:
  - **Kid-Friendly Rounded Fonts**
    - Replaced previous fonts with Baloo Bhai 2 and Fredoka
    - font-display: "Baloo Bhai 2" (primary), "Fredoka" (fallback)
    - font-body: "Fredoka" (primary), "Baloo Bhai 2" (fallback)
    - Applied via Google Fonts CDN for consistent rounded appearance
  - **Themed Background Animations**
    - Created ThemedBackground component with topic-based detection
    - **Space**: Twinkling stars (⭐✨🌟) with rotation & opacity pulse
    - **Animals/Jungle**: Floating leaves (🍃🌿🌱) falling from top
    - **Dinosaurs**: Static footprint (🦶) pattern
    - **Colors**: Paint splashes (🎨💧✨) with scale pulse
    - **Ocean**: Rising bubbles (🫧💧🔵) from bottom
    - **Default**: Pulsing sparkles (✨) for unlisted topics
    - 15-20% opacity overlay, pointer-events-none for non-interference
    - Integrated into Results page for all activity tabs
- **Technical Improvements**:
  - Fixed JSON parsing in AI responses by using proper object format with root keys
  - Enhanced OpenAI prompts with age-specific instructions and examples
  - All content types now generate reliably with appropriate complexity for each age group
  - All animations tested for performance and proper cleanup

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript and Vite as the build tool

**UI Components**: 
- Radix UI primitives with shadcn/ui component library for consistent, accessible interface elements
- Tabbed interface on Results page using shadcn Tabs to display one content type at a time
- Colorful gradient SVG placeholder images when AI image generation fails or hits quota limits

**Styling Strategy**: 
- Tailwind CSS with custom design system inspired by Khan Academy Kids and ABCmouse
- Custom CSS variables for theme colors defined in HSL format
- Age-appropriate design scaling (2-4, 4-6, 6-8 age groups with different font sizes and color intensities)
- Kid-friendly rounded fonts: Baloo Bhai 2 (display), Fredoka (body) with fallback support

**State Management**:
- TanStack Query (React Query) for server state and API caching with automatic POST request handling
- localStorage for persisting child profile data (name, age group)
- Local component state using React hooks
- Query keys with topic parameters trigger automatic POST requests via default queryFn

**Routing**: Single-page application with conditional rendering (Registration → Search → SelectActivity → Results) based on localStorage profile and user selections

**Key Design Patterns**:
- Component composition with reusable UI primitives
- Custom hooks for mobile detection and toast notifications
- Query key-based data fetching with automatic caching and refetching

### Backend Architecture

**Server Framework**: Express.js with TypeScript in ES Module mode

**Request/Response Flow**:
- JSON body parsing middleware
- Request logging with duration tracking for API endpoints
- Error handling middleware for consistent error responses

**API Endpoints**:
- POST `/api/content/cuecards` - Generates 3 cue cards with AI-generated images
- POST `/api/content/quizzes` - Creates multiple-choice quiz questions
- POST `/api/content/games` - Generates matching/interactive game content
- POST `/api/content/stories` - Creates narrative story content with images
- POST `/api/narrate` - Generates text-to-speech audio using OpenAI TTS API (returns base64 data URL)

**AI Integration Strategy**:
- Primary content generation via OpenAI GPT-5 (text) and Google Gemini 2.0 (images)
- Graceful degradation to fallback content when API limits exceeded:
  - Uses detailed templates for predefined topics (animals, space, nature, colors, numbers, music)
  - Generates generic topic-specific content for any other search term (e.g., "dinosaurs" → "Dinosaurs Fact 1-15")
  - Topic normalization to lowercase for consistent matching
- Parallel image generation for cue cards to optimize load times
- Base64-encoded data URLs for image delivery

**Development Tooling**:
- Vite development server with HMR in middleware mode
- Custom logging with formatted timestamps
- Runtime error overlay for development

### Data Storage

**Current Implementation**: In-memory storage via `MemStorage` class (no database persistence)

**Client-Side Storage**: 
- localStorage for child profile persistence across sessions
- No server-side session management

**Content Caching**: TanStack Query handles client-side caching of generated content with query key invalidation

### External Dependencies

**AI Services**:
- **OpenAI API**: 
  - GPT-5 model for generating educational content (cue cards, quizzes, stories, games) with structured JSON responses
  - Text-to-Speech (TTS) API using "nova" voice for narrating Cue Cards and Stories with age-appropriate speed settings
- **Google Gemini API**: Gemini 2.0 Flash Preview for image generation with child-friendly, educational styling

**Database**:
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Connection URL expected via `DATABASE_URL` environment variable
- Currently not actively used (storage layer is in-memory only)

**UI Framework**:
- Radix UI primitives for accessible component foundation
- shadcn/ui component system (New York style variant)
- Tailwind CSS for utility-first styling

**Build & Development**:
- Vite for frontend bundling and dev server
- esbuild for server-side bundling
- TypeScript with strict mode enabled

**Fonts**: Google Fonts CDN for Baloo Bhai 2 and Fredoka font families

**Key Environment Variables Required**:
- `OPENAI_API_KEY` - For content generation
- `GOOGLE_API_KEY` - For image generation
- `DATABASE_URL` - For PostgreSQL connection (currently configured but unused)