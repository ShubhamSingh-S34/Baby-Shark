# Educational Platform Design Guidelines

## Design Approach
**Reference-Based: Khan Academy Kids + ABCmouse**
This educational platform draws inspiration from industry leaders Khan Academy Kids and ABCmouse, focusing on playful, engaging, child-friendly interfaces that make learning fun and accessible for ages 2-8.

## Core Design Principles
- **Playful Simplicity**: Large, colorful elements with generous spacing for easy interaction by small fingers
- **Visual Delight**: Emoji integration, rounded corners, and vibrant colors create an inviting atmosphere
- **Age-Appropriate Hierarchy**: Clear visual distinction between age groups (2-4, 4-6, 6-8) through color intensity and complexity
- **Instant Gratification**: Immediate visual feedback for all interactions with celebratory animations

## Color Palette

### Primary Colors
- **Coral Red**: 12 85% 69% (Primary brand, CTAs, active states)
- **Turquoise**: 176 56% 57% (Secondary actions, success states)
- **Sky Blue**: 194 58% 55% (Accent, links, interactive elements)

### Background & Surfaces
- **Cream**: 48 100% 96% (Main background)
- **White**: 0 0% 100% (Card backgrounds, content surfaces)
- **Mint Green**: 153 37% 70% (Success messages, completed states)
- **Light Yellow**: 48 100% 81% (Warning, attention states)

### Color Usage Strategy
- Age 2-4: Softer, pastel variations of primary colors (reduce saturation by 20%)
- Age 4-6: Standard palette as defined
- Age 6-8: Slightly deeper tones (increase lightness contrast by 10%)
- Cards: White backgrounds with colored borders (4px solid, matching topic category)
- Buttons: Solid coral red primary, outline turquoise secondary

## Typography

### Font Families
- **Primary Display**: Comfortaa (headings, hero text, navigation)
- **Body Text**: Nunito (paragraphs, descriptions, card content)
- **Playful Accents**: Comic Neue (quiz questions, game instructions, story dialogue)

### Type Scale
- **Hero/Landing**: 48px Comfortaa Bold
- **Section Headers**: 36px Comfortaa SemiBold
- **Card Titles**: 24px Nunito Bold
- **Body Text**: 18px Nunito Regular (line-height: 1.6)
- **Button Text**: 20px Nunito Bold
- **Small Labels**: 14px Nunito Medium

### Special Typography Rules
- Age 2-4: Increase base font size by 20% (22px body)
- Age 4-6: Standard sizing
- Age 6-8: Can use slightly smaller (16px body)
- Letter spacing: +0.5px for all age groups for readability

## Layout System

### Spacing Primitives
Use Tailwind units: **4, 8, 12, 20** for consistent rhythm
- Component padding: p-8
- Card spacing: gap-8
- Section margins: my-20
- Button padding: px-12 py-4

### Grid Structure
- Dashboard: 4-column grid for cue cards (grid-cols-4 gap-8)
- Quiz section: 2-column layout (question left, options right)
- Stories: Single column with max-width of 800px
- Games: Centered game area (max-w-4xl mx-auto)

### Container Widths
- Main content: max-w-7xl mx-auto
- Registration form: max-w-md mx-auto
- Dashboard: w-full with inner max-w-7xl
- Cards: Fixed width 280px with aspect-ratio-square

## Component Library

### Navigation & Header
- Fixed top bar with logo (left), child name + age badge (center), logout (right)
- Background: white with subtle shadow (shadow-sm)
- Height: 80px with p-4
- Tab navigation: Rounded pills with active state in coral red

### Cards (Cue Cards, Quiz, Story)
- White background with rounded-xl (12px radius)
- Subtle shadow: shadow-md hover:shadow-lg transition
- AI-generated image at top (aspect-ratio-square, object-cover)
- Title in Nunito Bold 24px
- Content area with p-6
- Colored border-t-4 based on topic category

### Buttons
- **Primary**: Coral red background, white text, rounded-lg, px-12 py-4, shadow-md
- **Secondary**: Outline turquoise border-2, turquoise text, rounded-lg
- **Icon Buttons**: 56px square, rounded-full, centered icon
- **Disabled**: Opacity 50%, cursor-not-allowed
- All buttons: Minimum height 56px for touch targets

### Forms (Registration)
- Large input fields: h-16, rounded-xl, border-2 border-sky-blue
- Age selection: Three large card buttons (grid-cols-3)
- Topic selection: Colorful icon cards in scrollable grid
- Submit button: Full-width coral red, h-16

### Quiz Components
- Question card: White background, large Comic Neue text
- Answer options: 4 large buttons in 2x2 grid, rounded-xl
- Feedback: Animated checkmark (mint green) or X (coral red)
- Progress bar: Turquoise fill with cream background

### Game Elements
- Drag items: Colorful cards with dashed border (border-dashed border-4)
- Drop zones: Large outlined areas with animated pulse when draggable is near
- Success animation: Confetti-like emoji explosion

### Stories Section
- Two-column layout: AI illustration left (400px width), text right
- Paragraph styling: Comic Neue 20px, line-height 1.8
- Navigation: Previous/Next arrows as large circular buttons

## AI Image Integration (Nano Banana)

### Image Specifications
- **Cue Cards**: Square (512x512), colorful cartoon style, simple compositions
- **Quiz Illustrations**: Horizontal (768x512), depicts question context
- **Story Images**: Vertical (512x768), storybook illustration style
- **Game Elements**: Transparent background PNG when possible, playful objects

### Image Prompts Style Guide
- Age 2-4: "cute cartoon style, simple shapes, bright colors, minimal details, friendly faces"
- Age 4-6: "colorful illustration, moderate detail, expressive characters, educational context"
- Age 6-8: "detailed cartoon art, realistic colors, action-oriented, learning scenario"
- Always include: "child-friendly, educational, safe for kids, no scary elements"

### Image Placement
- Hero section: Large banner image (1200x400) showing happy children learning
- Dashboard background: Subtle pattern of educational icons at 10% opacity
- Card headers: Primary AI-generated content image
- Loading states: Animated placeholder with emoji (🎨📚🎮📖)

## Animations & Interactions

### Micro-interactions (Minimal)
- Button hover: Scale 1.05, transition 200ms
- Card hover: Lift effect (translateY -4px), shadow increase
- Tab switch: Slide transition 300ms ease-in-out
- Success states: Single bounce animation

### Page Transitions
- Content fade-in: opacity 0 to 1, 400ms
- No route transitions (instant page changes)

### Feedback Animations
- Correct answer: Green checkmark with single scale pulse
- Wrong answer: Red X with gentle shake (2px left-right once)
- Quiz completion: Confetti emoji rain (3 seconds)

## Special Design Considerations

### Age Group Visual Differentiation
- **2-4 years**: Extra large buttons (h-20), maximum spacing (gap-12), pastel colors, simple icons
- **4-6 years**: Standard sizing as defined, balanced color palette, moderate complexity
- **6-8 years**: Slightly compact (gap-8), bolder colors, more detailed illustrations

### Emoji Integration Strategy
- Section headers: Relevant emoji before text (📚 Cue Cards, ❓ Quizzes, 🎮 Games, 📖 Stories)
- Success messages: Celebration emojis (🎉🌟⭐)
- Loading states: Rotating emoji (🔄)
- Empty states: Relevant emoji with message (🔍 No results found)

### Accessibility Notes
- Maintain WCAG AA contrast (minimum 4.5:1 for text)
- Focus states: 3px solid sky blue outline with offset
- Keyboard navigation: Clear focus indicators on all interactive elements
- Screen reader labels: Descriptive aria-labels for all icons and images

This design system creates a joyful, educational environment that balances playfulness with functionality, ensuring young learners stay engaged while parents trust the platform's educational value.