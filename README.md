# HUCO Studio - Premium Digital Agency Website

A modern, sleek landing page built with Next.js 16, featuring parallax effects, glassmorphism design, and beautiful animations.

## ✨ Features

- **Parallax Effects** - Interactive mouse-following background gradients
- **Glassmorphism Design** - Modern frosted glass UI elements
- **Responsive Layout** - Perfect on all devices
- **Smooth Animations** - Engaging fade-in and floating animations
- **Component-Based** - Clean, modular architecture
- **SEO Optimized** - Built with best practices

## 🎨 Design Highlights

- **Hero Section** - Eye-catching landing with interactive parallax backgrounds and stats
- **Services Section** - Four service cards with glassmorphism effects showcasing:
  - Website Design & Management
  - Process Automation
  - Modern SEO
  - Facebook & Google Ads
- **About Section** - Value proposition with feature highlights
- **Contact Section** - Professional contact form with company information
- **Navigation** - Sticky header with scroll-based backdrop blur

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
├── components/
│   ├── Navigation.tsx    # Sticky navigation with glassmorphism
│   ├── Hero.tsx          # Hero section with parallax effects
│   ├── Services.tsx      # Services grid with hover effects
│   ├── About.tsx         # Value proposition section
│   ├── Contact.tsx       # Contact form and info
│   └── Footer.tsx        # Site footer
├── globals.css           # Global styles and animations
├── layout.tsx            # Root layout with fonts
└── page.tsx              # Main page composition
```

## 🎯 Customization

### Colors & Branding

Update colors in `app/globals.css`:

```css
:root {
  --accent: #6366f1;        /* Primary brand color */
  --accent-light: #818cf8;  /* Secondary brand color */
}
```

### Contact Information

Update contact details in `app/components/Contact.tsx`.

### Services

Modify services array in `app/components/Services.tsx` to match your offerings.

## 🛠️ Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS
- **Geist Font** - Modern typography

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

Private - HUCO Studio

---

Built with 💜 by HUCO Studio
