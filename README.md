# RippleX

<div align="center">

**Small Actions. Massive Futures.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

<p align="center">
  <strong>AI-Powered Habit Growth Forecasting Platform</strong>
</p>

<p align="center">
  Visualize how small daily habits compound into life-changing personal transformation.
</p>

</div>

---

## Overview

RippleX is an intelligent growth forecasting platform that leverages **Google Gemini AI** to help users understand the long-term impact of their daily habits. By inputting a habit and the time invested per day, users receive a personalized, AI-generated forecast spanning months to years — covering skill development, mindset shifts, life impact, identity transformation, and future opportunities.

The platform combines **compounding math** with **AI-driven narrative** to create a powerful visualization of personal growth that is both realistic and deeply motivating.

---

## Features

| Feature | Description |
|---------|-------------|
| **AI Growth Forecasting** | Personalized growth reports powered by Google Gemini AI |
| **Growth Timeline** | Visualize progress across 1 month, 6 months, 1 year, and 5 years |
| **Life Impact Analysis** | Deep insights into how a habit transforms different life dimensions |
| **Habit DNA Analysis** | Score-based breakdown of traits developed through consistent practice |
| **Identity Transformation Map** | See how your identity evolves from beginner to expert |
| **Future Projection** | A narrative describing who you may become after 5 years of consistent effort |
| **Dark / Light Theme** | Seamless theme switching for comfortable viewing |
| **Local Storage Persistence** | Save and revisit your habit forecasts anytime |
| **Export Functionality** | Export your growth forecast as an image to share or review |

---

## Screenshots

> 📸 *Screenshots coming soon. Stay tuned for visual walkthroughs of the platform.*

| Home & Habit Input | Growth Timeline | Future You |
|:---:|:---:|:---:|
| *Placeholder* | *Placeholder* | *Placeholder* |

| Life Impact Analysis | Habit DNA | Identity Map |
|:---:|:---:|:---:|
| *Placeholder* | *Placeholder* | *Placeholder* |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React** | Frontend UI framework |
| **Vite** | Build tool and development server |
| **Tailwind CSS** | Utility-first styling framework |
| **Framer Motion** | Animation and transition library |
| **Google Gemini AI** | AI-powered growth report generation |
| **html2canvas** | Export functionality for forecasts |

---

## Installation Guide

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (included with Node.js)
- A [Google Gemini API key](https://ai.google.dev/) (optional — fallback engine works without it)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/BHARATH07-mbr/RippleX-AI-Growth-Forecasting.git
   cd RippleX-AI-Growth-Forecasting/ripplex
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)

   Create a `.env` file in the `ripplex` directory:

   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

   > **Note:** RippleX works fully without an API key using its built-in deterministic AI engine. The Gemini API is only used for enhanced, AI-generated responses.

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**

   Navigate to [http://localhost:5173](http://localhost:5173)

---

## Local Development Setup

```bash
# Navigate to project directory
cd ripplex

# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
ripplex/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── HeroSection.jsx
│   │   ├── HabitForm.jsx
│   │   ├── GrowthVisualization.jsx
│   │   ├── Timeline.jsx
│   │   ├── TimelineCard.jsx
│   │   ├── LifeImpactAnalysis.jsx
│   │   ├── HabitDNA.jsx
│   │   ├── IdentityMap.jsx
│   │   ├── FutureYouCard.jsx
│   │   ├── InsightCards.jsx
│   │   ├── StatisticsSection.jsx
│   │   ├── CompoundLineChart.jsx
│   │   ├── RadialProgress.jsx
│   │   ├── BooksCounter.jsx
│   │   ├── SavedHabits.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── FloatingParticles.jsx
│   │   ├── RippleXLogo.jsx
│   │   ├── LoadingScreen.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx         # Main application page
│   ├── utils/
│   │   ├── geminiService.js # Gemini AI integration
│   │   ├── aiImpactEngine.js# Deterministic fallback engine
│   │   ├── calculations.js  # Compounding math utilities
│   │   └── exportImage.js   # Image export utility
│   ├── data/
│   │   └── habitMilestones.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── App.jsx              # Root application component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables (local only)
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## Deployment

### Build for Production

```bash
cd ripplex
npm run build
```

The build output will be in `ripplex/dist/`. You can deploy this folder to any static hosting provider.

### Recommended Platforms

| Platform | Guide |
|----------|-------|
| **Vercel** | [Deploy Vite on Vercel](https://vitejs.dev/guide/static-deploy.html#vercel) |
| **Netlify** | [Deploy Vite on Netlify](https://vitejs.dev/guide/static-deploy.html#netlify) |
| **GitHub Pages** | [Deploy Vite on GitHub Pages](https://vitejs.dev/guide/static-deploy.html#github-pages) |
| **Cloudflare Pages** | [Deploy Vite on Cloudflare Pages](https://vitejs.dev/guide/static-deploy.html#cloudflare-pages) |

### Deployment Configuration

For single-page application routing, add a `_redirects` file (Netlify) or `vercel.json` (Vercel) with:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Future Improvements

- [ ] User authentication and cloud-synced habit history
- [ ] Multi-habit comparison dashboard
- [ ] Habit streaks and progress tracking with reminders
- [ ] Community feature — share and explore habit forecasts
- [ ] Mobile app using React Native
- [ ] Gamification — badges, milestones, and achievements
- [ ] Advanced analytics with habit correlation insights
- [ ] API for third-party integrations (wearables, journals, etc.)

---

## Author

<div align="center">
  <p><strong>Bharath M</strong></p>
  <p>
    <a href="https://github.com/BHARATH07-mbr">GitHub</a> •
    <a href="https://linkedin.com/in/bharath-muddebihal">LinkedIn</a>
  </p>
  <p>
    Built with ❤️ using React, Vite, Tailwind CSS, and Google Gemini AI
  </p>
</div>

---

<div align="center">
  <small>© 2026 RippleX. All rights reserved.</small>
  <br />
  <small><em>Small Actions. Massive Futures.</em></small>
</div>