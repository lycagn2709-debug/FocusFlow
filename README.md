# FocusFlow v2

A premium dark theme SaaS landing page built with React, Vite, and Tailwind CSS.

## Features

✨ **Modern SaaS Design**
- Premium dark theme with geometric F logo
- Hero section with CTA buttons
- Feature showcase with 6 powerful capabilities
- Tiered pricing ($14.99/month Pro plan)
- Enterprise solutions section
- FAQ with accordion
- Waitlist form with stats
- Fully responsive mobile design

🎨 **Design Elements**
- Gradient text effects
- Glass morphism cards
- Smooth animations and transitions
- Glow effects and floating elements
- Custom Tailwind utilities

🚀 **Tech Stack**
- React 18
- Vite for fast development
- Tailwind CSS for styling
- Lucide React for icons
- Responsive design

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header with mobile menu
│   ├── Hero.jsx            # Hero section with main CTA
│   ├── Features.jsx        # 6 key features showcase
│   ├── Pricing.jsx         # 3-tier pricing plans
│   ├── Enterprise.jsx      # Enterprise solutions
│   ├── FAQ.jsx             # FAQ accordion
│   ├── Waitlist.jsx        # Email waitlist form
│   ├── Footer.jsx          # Footer with links
│   └── Logo.jsx            # Geometric F logo component
├── App.jsx                 # Main app component
├── index.css               # Global styles & utilities
└── main.jsx                # React entry point
```

## Customization

### Colors
Modify the color palette in `tailwind.config.js`:
```javascript
colors: {
  slate: { /* ... */ },
  violet: { /* ... */ }
}
```

### Content
Update text, features, and pricing in respective component files.

### Pricing
The Pro plan is set to $14.99/month. Edit in `src/components/Pricing.jsx`

## Key Features

### 1. Responsive Design
- Mobile-first approach
- Breakpoints for sm, md, lg screens
- Touch-friendly interactive elements

### 2. Premium Dark Theme
- Slate 950 background
- Gradient accents (violet to cyan)
- Glass morphism effects

### 3. Geometric F Logo
- Custom SVG-style logo component
- Gradient fill with accent dot
- Scalable and animatable

### 4. Interactive Elements
- Smooth accordion FAQ
- Email form with submission states
- Hover effects on cards
- Mobile navigation menu

### 5. Performance Optimized
- Vite for fast bundling
- Tailwind CSS purging
- Minimal dependencies

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

MIT

## Support

For questions or issues, please open an issue on GitHub.
