# Instagram-Inspired Landing Page Design Guidelines

## Design Approach
**Reference-Based Approach**: Instagram's clean, mobile-first social platform aesthetic serves as primary inspiration. This design emphasizes visual content, simple interactions, and a welcoming onboarding experience.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary):**
- Background: Pure white (#FFFFFF)
- Primary Brand: Instagram Blue (214 89% 52%) for CTAs and links
- Border/Dividers: Light gray (0 0% 92%)
- Text Primary: Near black (0 0% 15%)
- Text Secondary: Medium gray (0 0% 55%)
- Error/Warning: Red (0 91% 60%)

**Instagram Gradient** (for logo/accents):
- Gradient: 45deg from Purple-Pink (291 79% 56%) through Red-Orange (18 93% 57%) to Yellow-Orange (38 100% 62%)

### B. Typography

**Font Stack:**
- Primary: 'Segoe UI', Helvetica, Arial, sans-serif (Instagram's system font approach)

**Hierarchy:**
- Logo/Brand: 48px, Weight 700
- Form Headers: 24px, Weight 600
- Body Text: 14px, Weight 400
- Links/CTAs: 14px, Weight 600
- Footer Links: 12px, Weight 400
- Input Labels: 12px, Weight 400

### C. Layout System

**Spacing Units:** Tailwind units of 1, 2, 3, 4, 6, 8, 12, 16 for consistent rhythm

**Grid Structure:**
- Desktop (lg+): Two-column split (50/50) - Phone showcase left, Form right
- Tablet (md): Stacked layout, form-first
- Mobile: Single column, form-focused

**Container:**
- Max-width: 935px (Instagram's content width)
- Padding: px-4 on mobile, px-8 on desktop

### D. Component Library

**Phone Showcase Section:**
- Carousel of 4 phone mockup images showing app features
- Automatic rotation every 4 seconds
- Phone frame: Semi-transparent border with subtle shadow
- Images: Screenshots of Instagram feed, stories, reels, profile
- Positioning: Sticky on desktop, scrolls naturally on mobile

**Login/Signup Form Container:**
- White background with 1px light gray border
- Rounded corners (8px)
- Padding: p-8
- Box shadow: Subtle (0 2px 8px rgba(0,0,0,0.05))

**Input Fields:**
- Height: 38px
- Border: 1px solid light gray (0 0% 86%)
- Border radius: 4px
- Background: Very light gray (0 0% 98%)
- Focus state: Blue border (Instagram brand blue)
- Font size: 12px
- Padding: px-2

**Primary Button (Login/Sign Up):**
- Background: Instagram Blue (214 89% 52%)
- Text: White, Weight 600
- Height: 32px
- Border radius: 8px
- Full width
- Disabled state: Light blue with 50% opacity

**Divider with Text:**
- "OR" text centered with horizontal lines
- Lines: 1px solid light gray
- Text: Gray, uppercase, font-size 13px, weight 600

**Social Login Button (Facebook):**
- Background: Transparent
- Border: None
- Color: Facebook Blue (214 89% 42%)
- Icon + Text layout
- Font weight: 600

**App Download Buttons:**
- Black badges with App Store/Google Play branding
- Height: 40px
- Margin between: m-2
- Hover: Slight opacity reduction (90%)

**Footer Navigation:**
- Links arranged in horizontal rows (5-6 per row on desktop)
- Color: Text secondary gray
- Font size: 12px
- Spacing: mx-3
- Language selector: Dropdown aligned left

**Get the App Section:**
- Centered text: "Get the app"
- Download buttons below in row layout

### E. Page Sections

**Header** (if logged out):
- Minimal, no visible header
- Start directly with main content

**Main Split Layout:**
- Left (Desktop): Phone mockup carousel with 4 rotating screenshots
- Right: Login/Signup form stack

**Form Sections (Stacked Vertically):**

1. **Instagram Logo Box**
   - Gradient logo (55px height)
   - Border, white background, p-8

2. **Login Form Box** (Default View)
   - Username/Email input
   - Password input
   - Login button
   - OR divider
   - "Log in with Facebook" button
   - "Forgot password?" link (right-aligned, small)

3. **Signup Prompt Box**
   - White background, border
   - Text: "Don't have an account? Sign up"
   - Sign up text in brand blue, clickable

4. **Get the App Box**
   - "Get the app." heading
   - App Store and Google Play buttons

**Footer:**
- Links: About, Blog, Jobs, Press, API, Privacy, Terms, Locations, Language, Meta Verified
- Copyright: "© 2024 Instagram from Meta"
- Language dropdown (English selected)
- Background: Transparent
- Padding: py-12

### Images

**Hero Images:**
- **Phone Mockup Frame**: Use a PNG of iPhone frame (transparent background, black device outline)
- **Carousel Screenshots** (4 images rotating):
  1. Instagram Feed view (colorful posts)
  2. Instagram Stories interface
  3. Instagram Reels feed
  4. Instagram Profile page

Position: Left half of split-screen on desktop (centered), above form on mobile

**Dimensions:**
- Phone frame: ~454px height
- Screenshots fit within phone frame dimensions

**Logo:**
- Instagram wordmark with gradient overlay
- SVG format preferred

### Interactions & Animations

**Carousel Animation:**
- Fade transition between phone screenshots (500ms)
- Auto-rotate every 4 seconds
- No manual controls visible

**Form Interactions:**
- Input focus: Border color change to brand blue
- Button hover: Slight darkening (5%)
- Link hover: Underline appears

**No Distracting Animations:** Keep interactions minimal and functional

### Responsive Behavior

**Desktop (1024px+):**
- Split-screen 50/50 layout
- Phone mockup visible and sticky
- Forms max-width 350px, centered in right column

**Tablet (768px-1023px):**
- Forms centered, max-width 350px
- Phone mockup hidden or minimized

**Mobile (<768px):**
- Single column, full-width forms
- Form boxes: m-2 for breathing room
- Hide phone mockup entirely
- Stack all elements vertically

This design captures Instagram's welcoming, mobile-centric, and visually clean approach to user onboarding.