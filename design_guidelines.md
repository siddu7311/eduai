# EduAI Hub Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern educational platforms like Notion, Linear, and Coursera for clean, academic interfaces with emphasis on content readability and learning-focused interactions.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: 239 84% 67% (vibrant blue for education/trust)
- Dark mode: 239 84% 45% (deeper blue for dark theme)

**Background & Neutrals:**
- Light backgrounds: 0 0% 98%
- Dark backgrounds: 222 84% 5%
- Text: 222 84% 15% (light) / 210 40% 95% (dark)

**Accent Colors (minimal use):**
- Success: 142 76% 36% (for quiz correct answers)
- Warning: 38 92% 50% (for quiz highlights)

### Typography
**Fonts:** Inter (primary), Source Code Pro (code/technical content)
**Scale:** text-sm (14px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px)
**Weights:** font-normal (400), font-medium (500), font-semibold (600)

### Layout System
**Spacing Units:** Tailwind units of 3, 4, 6, 8, 12, 16
- Consistent padding: p-6, p-8
- Component gaps: gap-4, gap-6
- Margins: m-4, m-8

### Component Library

**Navigation:**
- Persistent top navbar with clean, minimal design
- Logo left, user actions right
- Height: h-16, background matches theme

**Content Cards:**
- Rounded corners: rounded-lg
- Subtle shadows: shadow-sm
- Border: border border-gray-200/300
- Padding: p-6, p-8 for larger cards

**Forms & Uploads:**
- Drag-and-drop file areas with dashed borders
- Progress indicators for uploads/AI processing
- Input fields: rounded-md, focus:ring-2 focus:ring-primary

**Buttons:**
- Primary: bg-primary, text-white
- Secondary: variant="outline" with blur backdrop on images
- Loading states with spinners

**Data Display:**
- Clean tables for quiz results
- Expandable sections for notes/summaries
- Download buttons for PDF exports

### Visual Treatments

**Hero Section:**
- Minimal, focused on value proposition
- Gradient background: subtle blue to purple (239 84% 67% to 259 94% 51%)
- Single powerful headline with CTA
- Height: approximately 60vh

**Content Sections:**
- Generous whitespace between sections
- Maximum 4 key sections: Hero, Features, How It Works, CTA
- Each section serves specific conversion purpose

**Educational Context:**
- Academic color scheme promoting focus and learning
- Clean typography hierarchy for content readability
- Generous spacing for reduced cognitive load
- Professional appearance suitable for students and educators

### Images
- **Hero Image:** Large illustration or graphic showing AI-powered learning
- **Feature Icons:** Simple line icons for upload, generate, quiz functions
- **Dashboard Screenshots:** Clean interface previews showing the platform in action
- Place hero image as background with overlay text, feature images as supporting visuals in content sections

### Animations
Minimal and purposeful only:
- Loading spinners during AI processing
- Subtle fade-ins for generated content
- Smooth transitions between quiz questions