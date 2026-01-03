# ACQUA Installation Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- Three.js & React Three Fiber
- Framer Motion
- TailwindCSS
- Lucide React Icons

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
acqua/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Admin dashboard
│   ├── page.tsx          # Home page
│   └── layout.tsx        # Root layout
├── components/
│   ├── dashboard/        # Dashboard components
│   ├── effects/          # Visual effects (shaders, particles)
│   └── sections/         # Home page sections
└── public/               # Static assets (if any)
```

## Key Features

### Home Page (`/`)
- Hero section with 3D liquid effects
- Problem & Solution sections
- Interactive 3D Watershed Digital Twin
- About & Trust sections

### Admin Dashboard (`/dashboard`)
- Live Water Map
- AI Alert Center
- Field Team Status
- Public Report Feed

## Browser Requirements

- Modern browser with WebGL support
- Chrome, Firefox, Safari, or Edge (latest versions)
- Hardware acceleration enabled for best 3D performance

## Performance Tips

- For best 3D performance, use a dedicated GPU
- Reduce particle count in `BubbleParticles.tsx` if needed
- Lower terrain resolution in `Watershed3D.tsx` for slower devices

## Troubleshooting

### 3D Scene Not Loading
- Check browser console for WebGL errors
- Ensure WebGL is enabled in browser settings
- Try a different browser

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### TypeScript Errors
- Run `npm run build` to check for type errors
- Ensure all dependencies are installed

## Next Steps

1. Integrate real map data (Mapbox/Cesium)
2. Connect to backend API for live data
3. Add authentication for dashboard
4. Deploy to production (Vercel recommended)

