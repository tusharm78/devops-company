# DevOps & Cloud Training Website

A modern, responsive, and aesthetic training website for DevOps & Cloud content built with Vite + React.

## Features

- **Modern UI/UX**: Aesthetic design with glassmorphism, gradients, and micro-animations.
- **Theme Support**: Built-in Blue (default), Green, and Red themes using CSS variables.
- **Content Management**: Data-driven architecture fetching courses and projects from JSON.
- **Mobile First**: Fully responsive design for all devices.
- **SEO Optimized**: Meta tags and semantic HTML structure.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (CSS Variables)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customization

### Changing Themes

The color palette is defined in `src/index.css`. To change the theme, you can modify the default active theme variables:

```css
/* In src/index.css */
:root {
  /* Default Active Theme */
  --primary: var(--blue-primary);    /* Change to --green-primary or --red-primary */
  --secondary: var(--blue-secondary);
  --accent: var(--blue-accent);
}
```

### Updading Content

Edit `src/data/content.json` to add or modify:
- YouTube Courses
- Udemy Courses
- Freelance Projects

## Build for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist` folder.
