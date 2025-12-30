# Aura Fitness - Premium Gym Website

A modern, high-end gym website built with React, Tailwind CSS, and Framer Motion. Features a sleek dark-mode design with smooth animations and an immersive user experience.

## 🎨 Features

- **Modern Dark Theme**: Minimalist dark-mode aesthetic with glassmorphism effects
- **Custom Blob Cursor**: Interactive cursor that follows mouse movement and changes color on hover
- **Smooth Animations**: Powered by Framer Motion for fluid transitions and interactions
- **Responsive Design**: Fully responsive layout that works on all devices
- **Interactive Carousels**: Auto-scrolling image carousels with drag functionality
- **Section Indicators**: Dynamic section numbering system (e.g., "01/05")
- **Smooth Scrolling Navigation**: Seamless navigation between sections

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **TypeScript** - Type safety (for some components)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/zackderlah/gym-site.git
cd gym-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🚀 Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## 📁 Project Structure

```
gym-site/
├── src/
│   ├── components/
│   │   ├── BentoGrid.tsx      # Training programs grid
│   │   ├── Button.tsx          # Reusable button component
│   │   ├── Cursor.tsx          # Custom blob cursor
│   │   ├── Footer.tsx          # Footer component
│   │   ├── GymGallery.tsx      # Facilities carousels
│   │   ├── Hero.tsx            # Hero section
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Pricing.tsx         # Membership tiers
│   │   ├── Schedule.tsx        # Class schedule
│   │   ├── SectionIndicator.tsx # Section numbering
│   │   ├── Stats.tsx           # Statistics section
│   │   └── Trainers.tsx        # Trainers carousel
│   ├── constants/
│   │   └── index.ts            # Data constants
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
└── vite.config.js              # Vite configuration
```

## 🎯 Key Components

### Hero Section
- Ultra-large typography with stroke effects
- Vertical text indicators
- Smooth scroll to membership section

### Facilities Gallery
- Two main categories: "Training area" and "Recovery and amenities"
- Horizontal auto-scrolling carousels
- Drag-to-scroll functionality
- Seamless infinite loop

### Membership Tiers
- Three pricing tiers with different features
- Glassmorphism card design
- Hover animations

### Training Programs
- Bento grid layout
- Multiple training categories
- Interactive hover effects

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
- `midnight-slate` - Primary dark background
- `burnt-orange` - Accent color
- `platinum` - Text color

### Content
Update `src/constants/index.ts` to modify:
- Navigation links
- Services/training programs
- Pricing tiers
- Footer information

## 📝 License

This project is open source and available for personal and commercial use.

## 👤 Author

**zackderlah**

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- Animations powered by Framer Motion

