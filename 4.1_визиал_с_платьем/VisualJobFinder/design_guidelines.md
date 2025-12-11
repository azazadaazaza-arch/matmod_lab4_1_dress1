# Visual Color Perception Analyzer - Design Guidelines

## Design Approach
**System Selected:** Custom design system inspired by modern creative tools (Figma, Photoshop) with Material Design principles for controls and feedback.

**Rationale:** This utility-focused image manipulation tool requires precision, clarity, and distraction-free interface. Design prioritizes functionality while maintaining visual refinement.

## Core Design Principles
1. **Canvas-First:** Image viewing area dominates the interface
2. **Control Accessibility:** Adjustment tools always visible but unobtrusive
3. **Immediate Feedback:** Zero-latency visual updates during adjustments
4. **Clean Workspace:** Minimal chrome, maximum content visibility

## Typography System

**Font Family:** 
- Primary: 'Inter' (UI elements, labels, buttons)
- Monospace: 'JetBrains Mono' (numerical values, technical info)

**Scale:**
- Hero/Headers: text-2xl to text-3xl, font-semibold
- Section Titles: text-lg, font-medium  
- Body/Labels: text-sm, font-normal
- Captions/Values: text-xs, font-medium (monospace)

## Layout Architecture

**Spacing System:** Tailwind units of 2, 4, 6, 8, 12 for consistent rhythm throughout interface (p-4, gap-6, mt-8, etc.)

**Primary Layout Structure:**
```
┌─────────────────────────────────────┐
│   Header (h-16, px-6)               │
├──────────────┬──────────────────────┤
│   Controls   │   Canvas Area        │
│   Sidebar    │   (Dominant space)   │
│   (w-80)     │                      │
│              │   Image Display +    │
│   Sliders    │   Comparison View    │
│   Presets    │                      │
│   Download   │                      │
├──────────────┴──────────────────────┤
│   Chat Widget (fixed bottom-right)  │
└─────────────────────────────────────┘
```

**Responsive Behavior:**
- Desktop (lg+): Side-by-side layout with fixed sidebar
- Tablet (md): Collapsible sidebar, stacked when collapsed
- Mobile: Bottom sheet controls, full-width canvas

## Component Library

### 1. Header Navigation
- Full-width container with max-w-7xl centered
- Logo/title left-aligned
- Upload button prominently positioned right-aligned
- Height: h-16 with flex items-center
- Padding: px-6

### 2. Upload Zone (Initial State)
- Centered card in viewport (min-h-96)
- Dashed border treatment for drop target
- Large icon (upload cloud) with size w-16 h-16
- Primary CTA button and supporting text
- Drag-over state with subtle scale animation

### 3. Control Sidebar
- Fixed width w-80 on desktop
- Sections with clear hierarchy:
  - Adjustment Sliders (group with py-6 spacing)
  - Preset Modes (grid-cols-2 gap-3)
  - Download Options (pt-6 border-top)
- Each slider group: label, value display, range input
- Consistent internal padding p-6

### 4. Slider Controls
Each adjustment control includes:
- Label with current value (flex justify-between)
- Range input with custom styling
- Reset button (icon only, subtle)
- Vertical spacing mb-6 between controls
- Value display in monospace font

**Slider Specifications:**
- Blue Balance: 0.5 to 2.0, step 0.1
- Gold Tone: 0.5 to 2.0, step 0.1  
- Brightness: 0.5 to 1.5, step 0.05
- Saturation: 0.5 to 2.0, step 0.1
- Contrast: 0.5 to 2.0, step 0.1

### 5. Preset Mode Buttons
- Grid layout: grid-cols-2 gap-3
- Individual preset cards with:
  - Icon representation
  - Mode name (text-sm font-medium)
  - Active state indication
  - Padding p-3
- Modes: "Original", "Blue/Black", "Gold/White", "Mixed Perception"

### 6. Canvas Display Area
- Flexible container taking remaining space
- Centered image with max dimensions
- Comparison mode: grid-cols-2 with gap-4
- Image labels above each view
- Zoom controls overlay (top-right position)
- Padding p-8 around content

### 7. Download Section
- Grouped controls with pt-6 spacing
- Format selector (PNG/JPG radio buttons or dropdown)
- Quality slider (for JPG)
- Primary download button (full width)

### 8. Live Chat Widget
- Fixed positioning bottom-6 right-6
- Collapsed state: Circular button (w-14 h-14) with chat icon
- Expanded state: Card (w-96 h-[500px])
- Chat interface includes:
  - Header with title and minimize button (h-14)
  - Messages area (flex-1 overflow-auto p-4)
  - Input field with send button (h-16 px-4)
- Message bubbles with distinct alignment
- Smooth slide-up animation on expand

## Images

**Hero/Feature Images:** Not applicable - this is a tool-based interface where user-uploaded images are the primary visual content.

**Icon Usage:**
- Upload icon: Cloud with arrow (heroicons)
- Adjustment icons: Sliders, sun (brightness), contrast, palette
- Chat icon: Chat bubble or support symbol
- Download icon: Arrow down to tray
Use Heroicons via CDN for all interface icons

## Special Interactions

**Drag-and-Drop:**
- Highlight drop zone on drag-over
- Instant preview on drop
- Loading state during image processing

**Real-time Updates:**
- Slider adjustments update canvas immediately
- Debounced rendering for performance (if needed)
- Visual feedback during adjustment

**Comparison View:**
- Toggle between single/split view
- Synchronized zoom/pan in split mode
- Divider control for sliding between views

**Chat Integration:**
- Slide-in animation (300ms ease)
- Typing indicator for AI responses
- Auto-scroll to latest message
- Unread badge when minimized

## Accessibility
- Slider controls keyboard navigable
- ARIA labels on all interactive elements
- Focus indicators on all controls
- Screen reader announcements for value changes
- Sufficient contrast for all text/controls

## Performance Considerations
- Canvas-based rendering for smooth manipulation
- Web Workers for image processing
- Lazy load chat interface
- Optimize image preview sizes
- Progressive enhancement for mobile