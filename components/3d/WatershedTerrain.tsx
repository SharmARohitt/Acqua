'use client'

import { forwardRef, useMemo } from 'react'
import * as THREE from 'three'

// Terrain shader: ridged mountains + correct normals (finite difference) so relief “pops” like DEM
const terrainVertexShader = `
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  uniform float uLevel;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec2 p) {
    float n = noise(p) * 2.0 - 1.0;
    return 1.0 - abs(n);
  }

  float ridgedFbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    float f = 1.0;
    for (int i = 0; i < 6; i++) {
      float r = ridged(p * f);
      // Softer than r*r (avoids “spiky” look); still keeps ridgelines
      v += a * pow(r, 1.35);
      f *= 2.0;
      a *= 0.55;
    }
    return v;
  }

  float heightAt(vec2 uv) {
    // Map UV to a working domain; “level” shifts detail frequency
    float baseScale = mix(5.0, 9.0, step(4.0, uLevel)); // more local detail at micro
    vec2 p = (uv - 0.5) * baseScale;

    // Longitudinal profile (source -> transition -> floodplain)
    float sourceMask = smoothstep(0.62, 0.98, uv.y);
    float transMask = smoothstep(0.25, 0.85, uv.y) * (1.0 - sourceMask * 0.75);
    float plainMask = 1.0 - smoothstep(0.05, 0.35, uv.y);

    // Domain warp (breaks the “procedural” look into organic ridges)
    vec2 warp = vec2(fbm(p * 1.8 + 7.1), fbm(p * 1.8 - 3.4));
    p += (warp - 0.5) * (0.65 * sourceMask + 0.28 * transMask + 0.12);

    // Mountains: ridged multifractal + high-frequency crags
    float mBase = fbm(p * 0.9) * 6.0;
    float mRidged = ridgedFbm(p * 2.0) * 6.5;
    float mCrags = ridgedFbm(p * 6.0) * 1.1;
    float mountains = (mBase * 0.75 + mRidged + mCrags) * sourceMask;

    // Transition hills: smoother, but still structured
    float hills = fbm(p * 1.2) * 2.8 * transMask;

    // Floodplain: very low relief with subtle levees
    float plains = (fbm(p * 0.6) * 0.5 + ridgedFbm(p * 1.1) * 0.25) * plainMask;

    // Macro slope so everything drains “downstream”
    float macroSlope = pow(uv.y, 1.6) * 3.0;

    float z = mountains + hills + plains + macroSlope;

    // River valley carve: consistent meander from source to mouth, widening at floodplain
    float meander =
      0.5
      + sin(uv.y * 8.0) * 0.18
      + sin(uv.y * 3.0 + 1.2) * 0.08;
    float reduceInSource = 1.0 - sourceMask * 0.75;
    meander = mix(0.5, meander, reduceInSource);

    float dist = abs(uv.x - meander);
    float width = mix(0.012, 0.06, smoothstep(0.0, 0.35, uv.y)); // wider near mouth
    float channel = exp(-pow(dist / width, 2.0));
    float depth = mix(0.7, 3.2, smoothstep(0.2, 0.9, uv.y));
    z -= channel * depth;

    // Tributary valleys (headwaters) that merge into main channel (confluence)
    float confluence = smoothstep(0.45, 0.55, uv.y); // 1 upstream, 0 downstream

    float trib1 =
      0.28
      + sin(uv.y * 10.5 + 0.4) * 0.06
      + sin(uv.y * 3.7) * 0.025;
    float trib2 =
      0.72
      + sin(uv.y * 10.0 - 0.2) * 0.06
      + sin(uv.y * 3.3 + 1.0) * 0.025;

    // Pull tributaries into main channel around the confluence zone
    trib1 = mix(meander, trib1, confluence);
    trib2 = mix(meander, trib2, confluence);

    float tribMask = smoothstep(0.52, 0.92, uv.y); // only in headwaters
    float d1 = abs(uv.x - trib1);
    float d2 = abs(uv.x - trib2);
    float wT = 0.020; // narrow mountain streams
    float c1 = exp(-pow(d1 / wT, 2.0));
    float c2 = exp(-pow(d2 / wT, 2.0));
    z -= (c1 + c2) * tribMask * 1.4;

    // Micro-drainage gullies (prevents “smooth plain” look in slopes)
    float g = fbm(p * 5.0);
    float gullies = pow(g, 3.5) * 0.9 * transMask;
    z -= gullies;

    // Keep the “mouth” flat so it reads like a delta/coast
    z *= smoothstep(0.0, 0.08, uv.y);

    return z;
  }

  void main() {
    vUv = uv;

    float h = heightAt(uv);
    vElevation = h;

    vec3 newPosition = position;
    newPosition.z = h;

    // Finite-difference normal in object space (the key to DEM-like ridge lighting)
    float eps = 1.0 / 512.0;
    float hx = heightAt(uv + vec2(eps, 0.0));
    float hy = heightAt(uv + vec2(0.0, eps));
    float stepObj = 50.0 * eps; // plane is 50x50
    vec3 dx = vec3(stepObj, 0.0, hx - h);
    vec3 dy = vec3(0.0, stepObj, hy - h);
    vec3 n = normalize(cross(dx, dy));

    vec3 worldPos = (modelMatrix * vec4(newPosition, 1.0)).xyz;
    vec3 worldNormal = normalize(mat3(modelMatrix) * n);
    vWorldPos = worldPos;
    vWorldNormal = worldNormal;

    gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  }
`

const terrainFragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  uniform vec3 uSunDirection;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDirection);

    float ndl = clamp(dot(N, L), 0.0, 1.0);
    float ambient = 0.35;
    float light = ambient + ndl * 0.75;

    // Slope proxy: steeper = rockier
    float slope = 1.0 - clamp(N.y, 0.0, 1.0);

    // Biome palette
    vec3 snow = vec3(0.92, 0.94, 1.0);
    vec3 rock = vec3(0.45, 0.40, 0.35);
    vec3 forest = vec3(0.10, 0.30, 0.12);
    vec3 grass = vec3(0.38, 0.58, 0.22);
    vec3 sand = vec3(0.70, 0.68, 0.52);

    // Elevation bands
    float snowMask = smoothstep(8.2, 10.5, vElevation);
    float rockMask = smoothstep(3.0, 8.0, vElevation);
    float vegMask = 1.0 - smoothstep(0.2, 3.2, vElevation);

    // Rock dominates steep slopes even at mid elevation
    float slopeRock = smoothstep(0.25, 0.65, slope);

    vec3 base =
      mix(sand, grass, smoothstep(0.0, 0.9, vElevation)) *
      (0.85 + 0.15 * (1.0 - slope));

    vec3 withForest = mix(base, forest, smoothstep(0.4, 2.5, vElevation) * (1.0 - slopeRock));
    vec3 withRock = mix(withForest, rock, rockMask * (0.35 + 0.65 * slopeRock));
    vec3 withSnow = mix(withRock, snow, snowMask);

    // Darken river bed (matches meander carve)
    float meander =
      0.5
      + sin(vUv.y * 8.0) * 0.18
      + sin(vUv.y * 3.0 + 1.2) * 0.08;
    float sourceMask = smoothstep(0.62, 0.98, vUv.y);
    meander = mix(0.5, meander, 1.0 - sourceMask * 0.75);
    float dist = abs(vUv.x - meander);
    float width = mix(0.012, 0.06, smoothstep(0.0, 0.35, vUv.y));
    float bed = 1.0 - smoothstep(width * 0.9, width * 3.0, dist);
    vec3 riverBedColor = vec3(0.05, 0.10, 0.14);
    vec3 color = mix(withSnow, riverBedColor, bed * 0.85);

    // Subtle atmospheric depth
    float fog = smoothstep(35.0, 75.0, length(vWorldPos));
    vec3 haze = vec3(0.03, 0.10, 0.17);
    color = mix(color * light, haze, fog * 0.25);

    gl_FragColor = vec4(color, 1.0);
  }
`

const WatershedTerrain = forwardRef<THREE.Mesh, { level?: number }>(function WatershedTerrain(
  { level = 6 },
  ref
) {
  const uniforms = useMemo(() => ({
    uSunDirection: { value: new THREE.Vector3(10, 10, 5) },
    uLevel: { value: level }
  }), [level])

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[50, 50, level > 4 ? 512 : 256, level > 4 ? 512 : 256]} />
      <shaderMaterial
        vertexShader={terrainVertexShader}
        fragmentShader={terrainFragmentShader}
        uniforms={uniforms}
        wireframe={false}
      />
    </mesh>
  )
})

WatershedTerrain.displayName = 'WatershedTerrain'

export default WatershedTerrain

