# ACQUA - India's Real-Time Water Intelligence System

A next-generation government-grade water protection platform featuring advanced 3D visualization, real-time monitoring, and AI-driven governance.

## 🌊 Overview

ACQUA is a comprehensive water intelligence system designed for:
- **Water Department Admins**
- **Pollution Control Authorities**
- **District Officers**
- **Environmental Analysts**

## ✨ Features

### 🏠 Home Page
- **Hero Section**: Full-screen immersive background with liquid shader effects and floating bubbles
- **Problem Section**: Scroll-triggered animations highlighting water pollution challenges
- **Solution Section**: 4 floating glass cards showcasing core features
- **3D Watershed Digital Twin**: Interactive terrain visualization with pollution tracking
- **About Section**: Mission and values
- **Trust & Authority**: Government partnerships and credibility

### 🎛️ Admin Dashboard
- **Live Water Map**: Interactive 2D/3D map with real-time pollution markers
- **AI Alert Center**: Real-time pollution detection and anomaly alerts
- **Field Team Status**: Inspector locations and investigation progress
- **Public Report Feed**: Verified citizen reports with trust scoring

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **3D Graphics**: Three.js / React Three Fiber
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🎨 Design System

### Color Palette
- **Deep Ocean Blue**: `#031A2B`
- **Aqua Cyan**: `#00E5FF`
- **Emerald Green**: `#00C896`
- **Soft White**: `#EAFBFF`
- **Dark Graphite**: `#0A0F14`

### Visual Style
- Liquid glass UI with backdrop blur
- Water refraction effects
- Smooth flowing gradients
- Bubble particle animations
- Glow highlights on interaction
- Micro-animations throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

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

## 📁 Project Structure

```
acqua/
├── app/
│   ├── dashboard/          # Admin dashboard page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── dashboard/          # Dashboard components
│   │   ├── AlertCenter.tsx
│   │   ├── Dashboard.tsx
│   │   ├── FieldTeamStatus.tsx
│   │   ├── LiveMap.tsx
│   │   ├── PublicReports.tsx
│   │   └── Sidebar.tsx
│   ├── effects/            # Visual effects
│   │   ├── BubbleParticles.tsx
│   │   ├── LiquidShader.tsx
│   │   └── ScrollEffects.tsx
│   └── sections/           # Page sections
│       ├── About.tsx
│       ├── Footer.tsx
│       ├── Hero.tsx
│       ├── Problem.tsx
│       ├── Solution.tsx
│       ├── Trust.tsx
│       └── Watershed3D.tsx
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🌍 3D Watershed Digital Twin

The signature feature of ACQUA includes:
- **Terrain Elevation**: Procedurally generated mountains and valleys
- **Dynamic Rivers**: Flowing water with pollution color gradients
- **Interactive Markers**: Click water bodies for real-time stats
- **Pollution Visualization**: Green (clean) → Yellow (warning) → Red (hazardous)
- **Time Slider**: Historical data visualization
- **Camera Controls**: Smooth orbit, zoom, and rotation

## 🎯 Key Features

### Real-Time Monitoring
- Live sensor streams
- AI-based anomaly detection
- Continuous water health scoring

### 3D Visualization
- Interactive terrain
- Pollution flow simulation
- Source tracing visualization

### Decentralized Intelligence
- AI-controlled micro-treatment units
- Hotspot-based deployment logic
- Automated response systems

### Citizen Integration
- Inspector Expo App
- Public reporting ecosystem
- Verified evidence pipeline

## 🔐 Trust & Authority

Built for:
- Policy-grade decisions
- Legal-grade evidence
- Transparent accountability

## 📝 License

This project is built for the Government of India and environmental protection agencies.

## 🤝 Contributing

This is a government-grade platform. For contributions, please contact the development team.

---

**ACQUA** - *From Detection to Action — Protecting Every Drop*

