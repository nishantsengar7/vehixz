# Vehixz EV Frontend Application

A modern, responsive React application showcasing Vehixz EV's electric bus manufacturing and innovation services. Built with Vite, React, and Tailwind CSS, featuring smooth animations and a professional design.

## 🚀 Project Overview

Vehixz EV is a leading bus manufacturing and EV innovation company based in Karnataka, India. This frontend application serves as their corporate website, highlighting their services, capabilities, and commitment to sustainable electric mobility solutions.

### Key Features

- **Responsive Design**: Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Single Page Application**: Fast navigation with React Router
- **Modern UI**: Clean, professional design using Tailwind CSS
- **SEO Friendly**: Optimized structure for search engines

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2.0** - Modern React with concurrent features
- **Vite 7.2.4** - Fast build tool and development server
- **React Router DOM 7.11.0** - Client-side routing
- **Framer Motion 12.23.26** - Animation library
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Lucide React 0.469.0** - Modern icon library

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
Frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Additional assets
│   ├── images/            # Image assets
│   ├── pages/             # Page components
│   │   └── about.jsx      # Simple about page (placeholder)
│   ├── AboutPage.jsx      # Detailed about page component
│   ├── App.css            # Component-specific styles
│   ├── App.jsx            # Main application component
│   ├── index.css          # Global styles and Tailwind imports
│   └── main.jsx           # Application entry point
├── package.json           # Dependencies and scripts
├── tailwind.config.cjs    # Tailwind CSS configuration
├── vite.config.js         # Vite configuration
└── README.md              # This documentation
```

## 🏗️ Code Architecture

### Main Components

#### App.jsx (621 lines)
The root component that orchestrates the entire application.

**Key Features:**
- Routing setup with React Router
- Global layout with navigation and footer
- Responsive navigation bar with mobile menu
- Scroll-based navbar styling changes

**Sub-components:**
- `NavBar` - Fixed navigation with scroll effects and mobile responsiveness
- `HomePage` - Container for home page sections
- `Hero` - Landing section with background image and call-to-action
- `About` - Company overview cards
- `Services` - Three main service offerings with images and descriptions
- `EVTechFocus` - Technical capabilities showcase
- `WhyPartnerWithUs` - Partnership benefits
- `OurCapabilities` - Manufacturing achievements
- `Footer` - Contact information and links

#### AboutPage.jsx (202 lines)
Dedicated about page with detailed company information.

**Sections:**
- Hero section with background image
- Company story and mission
- Vision and mission cards
- Call-to-action section

#### Supporting Files

**main.jsx**
- Application bootstrap
- BrowserRouter setup for routing
- StrictMode for development checks

**index.css**
- Global styles
- Tailwind CSS imports
- Custom scrollbar styling
- Font imports (Inter)

**App.css**
- Legacy styles (partially used)
- Custom component styles

## 🎨 Styling & Design

### Color Scheme
```css
primary: '#0ca789'    /* Fresh green */
secondary: '#2d3748'  /* Dark elegant grey */
accent: '#38b2ac'     /* Teal */
dark: '#1a202c'       /* Dark background */
light: '#f7fafc'      /* Light background */
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 600, 700
- Responsive text sizing for all screen sizes

### Animations
- **Framer Motion**: Used throughout for smooth transitions
- **Scroll-triggered animations**: Elements animate in as they enter viewport
- **Hover effects**: Interactive elements with scale and color transitions
- **Page transitions**: Smooth navigation between routes

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/nishantsengar7/vehixz.git
   cd vehixz/Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Usage

### Navigation
- **Home (/)**: Main landing page with all sections
- **About (/about)**: Detailed company information
- **Capabilities (#capabilities)**: Scroll to capabilities section
- **Contact (#contact)**: Scroll to footer contact section

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Code Quality
- ESLint configuration for React and modern JavaScript
- Consistent code formatting
- TypeScript-ready setup (types included)

## 🌟 Key Features Implementation

### Navigation System
- Fixed navbar with backdrop blur effect on scroll
- Smooth scroll to sections
- Mobile hamburger menu with animations
- Active link highlighting

### Hero Section
- Full-screen background image
- Animated text and button
- Scroll indicator animation

### Services Section
- Card-based layout with hover effects
- Image overlays with gradient backgrounds
- Responsive grid system

### EV Technology Focus
- Split layout with images and feature lists
- Dark theme section
- Technical specifications display

### Animations
- Viewport-triggered animations
- Staggered entrance effects
- Hover interactions
- Loading animations

## 📊 Performance

### Optimization Features
- **Vite**: Fast HMR and optimized builds
- **Lazy Loading**: Components load as needed
- **Image Optimization**: Proper alt texts and responsive images
- **CSS Optimization**: Tailwind purging unused styles

### Bundle Analysis
- Tree-shakable dependencies
- Minimal bundle size through Vite
- Optimized asset loading

## 🔒 Security

- No sensitive data in client-side code
- Secure external links
- Input sanitization where applicable
- HTTPS-ready configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Test your changes
6. Submit a pull request

## 📄 License

This project is proprietary to Vehixz EV. All rights reserved.

## 📞 Contact

For inquiries about the codebase or collaboration opportunities:

- **Email**: info@vehixz.com
- **Location**: Karoshi, Belagavi, Karnataka, India
- **Website**: [vehixz.com](https://vehixz.com)

---

**Built with ❤️ for sustainable mobility**
