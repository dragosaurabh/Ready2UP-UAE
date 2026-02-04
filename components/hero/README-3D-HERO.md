# 3D Hero Scene Implementation Guide

## 📋 Overview

This directory contains a **production-grade 3D hero scene** built with React Three Fiber (R3F) for the Ready2UP UAE corporate website. The implementation prioritizes **performance, accessibility, and progressive enhancement**.

---

## 🏗️ Architecture

### Component Structure

```
components/hero/
├── ThreeHero.tsx              # Main R3F scene (procedural geometry)
├── ThreeHeroWrapper.tsx       # Dynamic import wrapper (SSR-safe)
├── ThreeHeroLoader.tsx        # Loading placeholder
├── ThreeHeroStatic.tsx        # 2D fallback (no WebGL)
└── README-3D-HERO.md          # This file

data/
└── heroNodes.json             # Node configuration data

public/3d/                      # (To be created)
└── hero-draco.glb             # Production GLB asset (when available)
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# Dependencies: @react-three/fiber @react-three/drei three
# Dev: @types/three
```

### 2. Basic Usage

```tsx
// app/page.tsx
import ThreeHeroWrapper from '@/components/hero/ThreeHeroWrapper';

export default function HomePage() {
  return (
    <section className="relative min-h-screen">
      {/* 3D Canvas Container */}
      <div className="absolute right-0 top-0 w-1/2 h-full">
        <ThreeHeroWrapper enable3D={true} />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 max-w-xl p-8">
        <h1>Your Headline</h1>
        <p>Your description</p>
        <button>CTA Button</button>
      </div>
    </section>
  );
}
```

### 3. Mobile Fallback Strategy

The component automatically:
- Detects mobile devices via `matchMedia('(pointer: coarse)')`
- Reduces DPR to 1 on mobile (vs 1.5 on desktop)
- Disables auto-rotation and parallax on mobile
- Can be configured to show static fallback instead

```tsx
<ThreeHeroWrapper
  enable3D={!isMobile}  // Disable 3D on mobile
  className="rounded-2xl"
/>
```

---

## 🎨 Current Implementation: Procedural Scene

**Status:** The current scene uses **procedural Three.js geometry** (no GLB asset required).

### What's Included

- **Central Globe**: Low-poly icosahedron with wireframe overlay
- **Network Nodes**: 6 floating nodes representing services (Web, SEO, AI, etc.)
- **Connection Lines**: Animated lines connecting nodes to center
- **Ambient Particles**: 50 small points for depth (desktop only)
- **Interactive Tooltips**: Hover/click nodes to see labels

### Visual Style

- Brand gradient colors: Blue (#4e46e5) → Purple (#a855f7) → Pink (#ec4899)
- Metallic/emissive materials for premium feel
- Subtle floating animation (sin-based Y oscillation)
- Gentle auto-rotation (0.3 speed, disabled on mobile)
- Parallax camera movement on pointer (desktop only)

---

## 🔄 Replacing with Custom GLB Asset

### Step 1: Prepare Your 3D Model

**Requirements:**
- Triangle count: < 20,000 (target < 10,000)
- Format: glTF 2.0 Binary (.glb)
- Compression: Draco
- Textures: KTX2/Basis (optional, for texture compression)
- Materials: PBR (Metallic-Roughness workflow)

**Recommended Tools:**
- **Blender** (free, export with glTF-Binary + Draco)
- **gltf-transform** CLI for optimization:
  ```bash
  npx gltf-transform optimize input.glb output.glb \
    --compress draco \
    --texture-compress webp
  ```

### Step 2: Export from Blender

1. File → Export → glTF 2.0 (.glb)
2. **Settings:**
   - Format: glTF Binary (.glb)
   - ✅ Compression: Enable Draco
   - ✅ Limit to: Selected Objects (clean export)
   - ✅ Apply Modifiers
   - ❌ Animations (unless needed)
   - ❌ Cameras, Lights (bake lighting instead)

3. Optimize:
   - Remove extra objects, cameras, lights
   - Merge materials where possible
   - Bake ambient occlusion to texture
   - Delete unused UV maps and vertex colors

### Step 3: Place Asset

```bash
mkdir -p public/3d
cp your-model.glb public/3d/hero-draco.glb
```

### Step 4: Update ThreeHero.tsx

Replace the procedural `<Scene>` component:

```tsx
import { useGLTF } from '@react-three/drei';

function Scene({ reduceMotion, isMobile }: SceneProps) {
  // Load GLB with Draco decoder
  const { scene } = useGLTF('/3d/hero-draco.glb', true);

  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.2}
      floatIntensity={reduceMotion ? 0 : 0.3}
    >
      <primitive object={scene} scale={1} />
    </Float>
  );
}

// Preload for better UX
useGLTF.preload('/3d/hero-draco.glb');
```

### Step 5: Configure Draco Decoder (if not auto-detected)

```tsx
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';

// Add to your R3F Canvas setup
extend({ DRACOLoader });

// In useGLTF hook
const { scene } = useGLTF('/3d/hero-draco.glb', true, undefined, (loader) => {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('/draco/'); // Copy from node_modules/three/examples/jsm/libs/draco
  loader.setDRACOLoader(dracoLoader);
});
```

---

## ⚡ Performance Optimization

### Current Optimizations

✅ **DPR Clamping**: `Math.min(1.5, window.devicePixelRatio)` (1 on mobile)
✅ **Conditional Rendering**: Particles disabled on mobile
✅ **Lazy Loading**: Dynamic import with `Suspense`
✅ **Reduced Motion**: Respects `prefers-reduced-motion`
✅ **Simple Lighting**: 1 ambient + 1 directional + 2 point lights (no shadows)
✅ **No Postprocessing**: Avoids bloom/SSAO overhead
✅ **Throttled Events**: Pointer move uses `useFrame` lerp

### Additional Optimizations for Production

1. **LOD (Level of Detail):**
   ```tsx
   <Lod>
     <mesh geometry={highPolyGeo} distance={0} />
     <mesh geometry={lowPolyGeo} distance={10} />
   </Lod>
   ```

2. **Frustum Culling:**
   ```tsx
   <mesh frustumCulled={true} />
   ```

3. **Instance Rendering** (for repeated objects):
   ```tsx
   <Instances limit={100}>
     <sphereGeometry args={[0.1]} />
     <meshStandardMaterial />
     {nodes.map((node, i) => (
       <Instance key={i} position={node.position} />
     ))}
   </Instances>
   ```

4. **Demand Rendering:**
   ```tsx
   <Canvas frameloop="demand">
     {/* Manually trigger renders */}
     <YourComponent onUpdate={() => invalidate()} />
   </Canvas>
   ```

---

## ♿ Accessibility

### Current Features

✅ **Semantic HTML**: `role="img"` with `aria-label`
✅ **Reduced Motion**: Disables animations if `prefers-reduced-motion: reduce`
✅ **Keyboard Navigation**: Canvas doesn't trap focus; overlay CTAs are focusable
✅ **Tooltips**: Html overlays have proper contrast and are dismissable
✅ **Screen Reader**: Loading states announced with `aria-live`

### WCAG AA Compliance Checklist

- [ ] Color contrast >= 4.5:1 for overlay text
- [x] Tooltips dismissable via click/ESC
- [x] No flashing content (> 3Hz)
- [x] Reduced motion respected
- [ ] Alternative static image for users who disable JS

---

## 📱 Responsive Design

### Breakpoint Strategy

| Screen Size | Behavior |
|-------------|----------|
| **Mobile** (< 768px) | Show `ThreeHeroStatic` OR simplified 3D (DPR=1, no parallax) |
| **Tablet** (768-1024px) | Full 3D, DPR=1.5, limited particles |
| **Desktop** (> 1024px) | Full 3D, DPR=1.5, all features enabled |
| **4K** (> 1920px) | Full 3D, DPR clamped to 1.5 max |

### Container Sizing

```tsx
// Mobile
<div className="h-[360px] md:h-[480px] lg:h-[640px]">
  <ThreeHeroWrapper />
</div>
```

---

## 🎬 Animation Details

### Entrance Animation

- **Duration**: 1 second
- **Effect**: Scale from 0.8 → 1.0 with fade
- **Trigger**: Component mount (no ScrollTrigger needed)
- **Reduced Motion**: Instant appearance

### Idle Animation

- **Rotation**: 0.003 rad/frame on global group
- **Float**: Sin-based Y oscillation (amplitude: 0.1, frequency: 0.5Hz)
- **Node Pulse**: Individual nodes rotate at 0.002 rad/frame

### Interaction Animation

- **Parallax**: Camera position lerps to mouse offset (factor: 0.05)
- **Hover Scale**: Nodes scale 1.0 → 1.2
- **Click Tooltip**: Fade-in Html overlay

---

## 🧪 Testing Checklist

### Before Deployment

- [ ] **Lighthouse Score**: Performance >= 80 on mobile
- [ ] **LCP**: < 2.5s (ensure poster image loads first)
- [ ] **CLS**: < 0.1 (3D canvas doesn't shift layout)
- [ ] **Mobile Test**: Works on iPhone 12, Samsung Galaxy S21
- [ ] **Reduced Motion**: Animations disabled when set
- [ ] **Fallback**: Static version loads if WebGL unavailable
- [ ] **Accessibility**: Screen reader can navigate overlay content
- [ ] **Bundle Size**: R3F bundle < 200KB gzipped

### Performance Metrics

```bash
# Test bundle size
npm run build
# Check .next/static/chunks for R3F chunk size

# Test Lighthouse
npx lighthouse https://your-site.com --view
```

---

## 🐛 Common Issues & Solutions

### Issue: "Canvas is blank/black"

**Causes:**
- Camera too far/close
- Lights missing
- Model scale too small

**Solution:**
```tsx
<Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
  <ambientLight intensity={0.5} />
  <directionalLight position={[5, 5, 5]} />
  <primitive object={scene} scale={1} />
</Canvas>
```

### Issue: "Poor performance on mobile"

**Solutions:**
1. Reduce DPR: `dpr={1}`
2. Simplify geometry: Use `<Lod>` or separate mobile model
3. Disable shadows, postprocessing, particles
4. Use `frameloop="demand"` for static scenes

### Issue: "Hydration mismatch"

**Cause:** SSR rendering R3F canvas

**Solution:**
```tsx
const ThreeHero = dynamic(() => import('./ThreeHero'), { ssr: false });
```

### Issue: "Draco decompression failed"

**Solution:**
Copy Draco decoder from `node_modules`:
```bash
cp -r node_modules/three/examples/jsm/libs/draco/ public/draco/
```

---

## 📦 Dependencies

### Required

```json
{
  "@react-three/fiber": "^8.15.12",
  "@react-three/drei": "^9.92.7",
  "three": "^0.160.0",
  "framer-motion": "^11.3.19"
}
```

### Optional (for advanced features)

```json
{
  "@react-three/postprocessing": "^2.15.0",  // Bloom, SSAO effects
  "r3f-perf": "^7.1.2",                      // Performance monitoring
  "gsap": "^3.12.0",                         // Advanced animations
  "zustand": "^4.4.0"                        // State management
}
```

---

## 🔧 Advanced Customization

### Adding Bloom Effect (Optional)

```tsx
import { EffectComposer, Bloom } from '@react-three/postprocessing';

<Canvas>
  <Scene />
  <EffectComposer>
    <Bloom
      intensity={0.5}
      luminanceThreshold={0.9}
      luminanceSmoothing={0.9}
    />
  </EffectComposer>
</Canvas>
```

### Adding Performance Monitoring

```tsx
import { Perf } from 'r3f-perf';

<Canvas>
  {process.env.NODE_ENV === 'development' && <Perf position="top-left" />}
  <Scene />
</Canvas>
```

### GSAP ScrollTrigger Integration

```tsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

function Scene() {
  const groupRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(groupRef.current.rotation, {
      y: Math.PI * 2,
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  return <group ref={groupRef}>...</group>;
}
```

---

## 📚 Resources

### Official Documentation

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Drei Helpers](https://github.com/pmndrs/drei)
- [Three.js Manual](https://threejs.org/manual/)
- [glTF 2.0 Spec](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

### Tools

- [gltf.report](https://gltf.report/) - Analyze GLB files
- [glTF Transform](https://gltf-transform.donmccurdy.com/) - Optimize GLBs
- [Blender](https://www.blender.org/) - 3D modeling
- [r3f-perf](https://github.com/utsuboco/r3f-perf) - Performance profiling

### Learning

- [Bruno Simon's Three.js Journey](https://threejs-journey.com/)
- [Discover Three.js](https://discoverthreejs.com/)
- [R3F Examples](https://docs.pmnd.rs/react-three-fiber/getting-started/examples)

---

## 🤝 Contributing

When updating the 3D scene:

1. **Test Performance**: Run Lighthouse on mobile
2. **Check Accessibility**: Verify reduced-motion and screen readers
3. **Update Docs**: Document new features in this README
4. **Optimize Assets**: Keep GLB < 500KB, textures < 1MB total
5. **Version Control**: Commit GLB files with Git LFS if > 1MB

---

## 📄 License

This 3D hero implementation is part of the Ready2UP UAE corporate website.

---

**Last Updated**: 2025-11-18
**Version**: 1.0.0
**Maintainer**: Ready2UP Development Team
