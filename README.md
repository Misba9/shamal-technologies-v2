# Shamal Technologies Website v2

A modern, responsive website built with Next.js 14, Framer Motion, GSAP, and Tailwind CSS.

## Features

- ✨ **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 🎨 **Custom Cursor** - Interactive cursor with hover effects
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎬 **Smooth Animations** - Framer Motion and GSAP for scroll-triggered animations
- 🎯 **Vertical Scroll Sections** - Industries section with scroll progress indicator
- 🖼️ **Masonry Gallery** - Beautiful image gallery with hover effects
- ⚡ **Performance Optimized** - Built with Next.js 14 App Router

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **GSAP** - Professional animation library with ScrollTrigger

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── CustomCursor.tsx    # Custom cursor component
│   ├── SmoothScroll.tsx    # Smooth scroll wrapper
│   └── sections/
│       ├── Hero.tsx        # Hero section with video background
│       ├── Services.tsx    # Services grid cards
│       ├── HowItWorks.tsx  # Timeline section
│       ├── Industries.tsx # Vertical scroll with progress
│       ├── Benefits.tsx    # Benefits section
│       ├── BlogPreview.tsx # Blog preview cards
│       ├── Gallery.tsx     # Masonry grid gallery
│       └── Footer.tsx      # Footer with columns
├── public/                 # Static assets
└── package.json
```

## Sections

### Hero Section
- Full-screen hero with video background
- Parallax scrolling effects
- Animated call-to-action buttons
- Scroll indicator

### Services
- Grid layout with hover effects
- Gradient backgrounds on hover
- Smooth scroll-triggered animations

### How It Works
- Vertical timeline with alternating layout
- Animated timeline line
- Step-by-step process visualization

### Industries
- Vertical scrolling cards
- Scroll progress indicator
- Parallax image effects
- Active card highlighting

### Benefits
- Card grid layout
- 3D hover effects
- Icon-based design

### Blog Preview
- Article cards with images
- Category badges
- Hover animations

### Gallery
- Masonry grid layout
- Image hover effects
- Responsive columns

### Footer
- Multi-column layout
- Social media links
- Animated link lists

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Your color palette
  }
}
```

### Content
All content is placeholder text. Replace with your actual content in each component file.

### Images & Videos
Replace placeholder images in the components with your own images. Update the `image` URLs in:
- Hero section (video fallback) - Add your hero video to `/public/videos/hero-bg.mp4` or update the video source
- Industries section
- Blog Preview section
- Gallery section

**Note:** The Hero section includes a video background. If you don't have a video, the gradient fallback will display automatically.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for demonstration purposes.

