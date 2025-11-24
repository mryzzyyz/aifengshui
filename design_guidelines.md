# AI Fengshui Assistant - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern wellness and spiritual apps with emphasis on calm, meditative aesthetics. Think Headspace meets traditional Eastern design sensibilities.

## Visual Identity

### Color Palette
- **Primary**: Soft jade greens (#A8DADC, #7FB3B5)
- **Secondary**: Warm beige/sand tones (#F5E6D3, #E8D5C4)
- **Accent**: Muted gold (#D4AF37, #C9A86A)
- **Neutrals**: Off-white backgrounds (#FDFCF8), soft grays for text
- **Gradients**: Subtle beige-to-jade, gold shimmer overlays for special elements

### Typography
- **Headings**: Elegant serif font (Playfair Display or Lora) for app title and section headers
- **Body Text**: Clean sans-serif (Inter or DM Sans) for chat messages and UI elements
- **Accents**: Optional: Subtle Chinese-style decorative elements in section dividers

## Layout System

### Spacing Units
Use Tailwind spacing: **2, 4, 6, 8, 12, 16** units for consistent rhythm
- Mobile padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Component gaps: gap-4 to gap-6

### Container Structure
- Full-width mobile-first design
- Max-width: 480px centered for larger screens
- Rounded cards with soft shadows: `rounded-2xl shadow-lg`
- Layered depth: Cards sit on subtle gradient backgrounds

## Core Components

### Tab Navigation (Top)
- Two large tabs: "Chat" and "Compass"
- Active tab: Bold text with bottom border (gold accent)
- Smooth slide transition when switching tabs
- Fixed position at top with backdrop blur

### Chatbot Interface
**Chat Container**:
- Scrollable message area with gradient fade at top/bottom edges
- Soft background with subtle texture or pattern

**Message Bubbles**:
- User messages: Aligned right, jade gradient background, rounded-3xl
- AI responses: Aligned left, beige gradient background, rounded-3xl
- Generous padding (p-4), drop shadows for depth
- Avatar icons: Small circular icons with soft glow

**Input Area**:
- Fixed bottom position with backdrop blur
- Large rounded input field (rounded-full)
- Send button: Circular with gold accent, subtle glow effect
- Typing indicator: Three animated dots with gentle bounce

### Compass Interface
**Compass Dial**:
- Large SVG circle (70-80% of viewport width)
- Centered on screen
- Ornate markings: 8 cardinal directions with elegant Chinese characters
- Layered design: Outer ring (decorative), middle ring (directions), inner dial (needle)
- Soft glow/halo effect around compass

**Compass Needle**:
- SVG arrow with gold gradient
- Smooth CSS rotation animation
- Drop shadow for 3D effect
- Continuous gentle float/pulse animation

**Placement Suggestions Panel**:
- Appears below compass when item selected
- Card-style with rounded corners
- Dropdown/button group to select items (Bed, Desk, Plant)
- Suggestion text fades in with gentle animation
- Icon representations for each item type

## Animations & Interactions

### Micro-Interactions
- **Button taps**: Ripple effect from tap point, scale-down on press
- **Card entry**: Fade-in + slide-up (stagger for multiple items)
- **Compass rotation**: Smooth CSS transform with easing
- **Message appearance**: Fade-in from bottom with slight scale
- **Typing indicator**: Bouncing dots with sequential delay

### Transitions
- Tab switching: Horizontal slide with fade
- All transitions: 300-400ms with ease-in-out
- Compass glow: Subtle pulse animation (2-3s cycle)

## Special Elements

### Decorative Accents
- Subtle Chinese knot or cloud patterns in backgrounds
- Delicate line dividers between sections
- Soft gradient overlays on cards
- Optional: Floating particle effects (very subtle) in background

### Visual Hierarchy
- Large, welcoming app title at top
- Clear visual separation between functional areas
- Important CTAs (send button, item selection) use gold accents
- Secondary actions use softer tones

## Accessibility
- High contrast between text and backgrounds
- Large tap targets (minimum 44px)
- Clear visual feedback for all interactions
- Readable font sizes: 16px minimum for body text

## Images
**No hero image required** - This is a utility app focused on the two core tools (chat and compass). The compass SVG itself serves as the primary visual element. Background can use subtle gradient textures instead of photos.

## Key Experience Goals
1. **Calmness**: Soft colors, gentle animations create meditative feel
2. **Playfulness**: Micro-interactions make exploration delightful
3. **Elegance**: Refined typography and spacing elevate the experience
4. **Smoothness**: All transitions feel polished and intentional
5. **Focus**: Clean layout guides user to core functions without distraction