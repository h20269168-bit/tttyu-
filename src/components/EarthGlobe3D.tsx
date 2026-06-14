import React, { useEffect, useRef, useState, useMemo } from 'react';

interface EarthGlobe3DProps {
  size?: number;
  interactive?: boolean;
}

export default function EarthGlobe3D({ size = 320, interactive = true }: EarthGlobe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Interactive rotation state stored in refs for smooth animation and zero re-renders
  const rotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0.15 });
  const isDraggingRef = useRef<boolean>(false);
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentRotationStart = useRef<{ x: number; y: number }>({ x: 0, y: 0.15 });
  const autoSpinSpeed = useRef<number>(0.003); // slow continuous spin
  const animationFrameId = useRef<number | null>(null);

  // 1. Generate a high-fidelity Earth texture procedurally on an off-screen canvas once
  // Texture dimensions: width = 512, height = 256 (2:1 aspect ratio)
  const textureCanvas = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Background ocean: deep blue gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 256);
    oceanGrad.addColorStop(0, '#020d20'); // Polar ocean
    oceanGrad.addColorStop(0.5, '#041635'); // Deep tropical ocean
    oceanGrad.addColorStop(1, '#020d20');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 512, 256);

    // Procedural noise continent layout: Americas, Africa, Eurasia, Australia, Antarctica, Greenland
    const width = 512;
    const height = 256;

    // Helper to evaluate if a point (longitude in degrees, latitude in degrees) is land
    const evaluateLand = (lon: number, lat: number) => {
      // Base shapes (rough boundaries)
      let isBase = false;

      // 1. Americas (approx -120 to -35 lon)
      if (lon > -130 && lon < -35) {
        if (lat > -55 && lat < 75) {
          // Narrow North/South America neck
          const widthAtLat = lat > 8 && lat < 18 ? 8 : (lat > 15 ? 45 : 35);
          const centerLon = lat > 15 ? -95 : -60;
          if (Math.abs(lon - centerLon) < widthAtLat) {
            isBase = true;
          }
        }
      }
      // 2. Eurasia & Africa (approx -15 to 140 lon)
      if (lon > -20 && lon < 145) {
        // Africa (south of ~30 degrees)
        if (lat > -35 && lat < 30) {
          const africaWidth = lat > 10 ? 40 : (lat < -15 ? 12 : 25);
          const centerLon = lat > 10 ? 15 : 22;
          if (Math.abs(lon - centerLon) < africaWidth) {
            isBase = true;
          }
        }
        // Eurasia (north of ~15 degrees)
        if (lat >= 15 && lat < 80) {
          const blocks = (lon > -10 && lon < 135 && lat > 15 && lat < 75);
          if (blocks) isBase = true;
        }
      }
      // 3. Australia (approx 113 to 153 lon, -39 to -10 lat)
      if (lon > 110 && lon < 155 && lat > -42 && lat < -10) {
        isBase = true;
      }
      // 4. Greenland (approx -70 to -10 lon, 60 to 83 lat)
      if (lon > -75 && lon < -15 && lat > 60 && lat < 83) {
        isBase = true;
      }
      // 5. Antarctica (extreme south)
      if (lat < -72) {
        isBase = true;
      }

      if (!isBase) return false;

      // Perturb the boundaries with harmonic sines (simulates complex coastlines, islands & lakes)
      // Standard latitude/longitude harmonics
      const rOuter = 
        Math.sin(lon * 0.15) * Math.cos(lat * 0.18) * 4 +
        Math.sin(lat * 0.4) * Math.cos(lon * 0.3) * 2 +
        Math.sin((lon + lat) * 1.1) * 0.8;

      // If close to ocean or deep land, check value
      return rOuter > -1.2;
    };

    // Draw the textures pixel-by-pixel
    const imgData = ctx.createImageData(width, height);
    for (let y = 0; y < height; y++) {
      // Map y to latitude in degrees: +90 (top) to -90 (bottom)
      const lat = 90 - (y / height) * 180;
      
      for (let x = 0; x < width; x++) {
        // Map x to longitude in degrees: -180 to +180
        const lon = (x / width) * 360 - 180;
        const idx = (y * width + x) * 4;

        const isLand = evaluateLand(lon, lat);

        if (isLand) {
          // Draw Land: Greenish-brown with terrain variations and polar caps
          if (lat > 70 || lat < -65) {
            // Ice Caps
            imgData.data[idx] = 230;     // R
            imgData.data[idx + 1] = 235; // G
            imgData.data[idx + 2] = 245; // B
          } else {
            // Standard Terrain (forests, hills, desert coastlines)
            const noiseFactor = Math.sin(lon * 2) * Math.cos(lat * 1.5) + Math.cos(lon * 5) * 0.2;
            const isDesert = Math.abs(lat) < 22 && noiseFactor > 0.1; // Deserts near equator
            
            if (isDesert) {
              imgData.data[idx] = 185;     // R (Rocky beige)
              imgData.data[idx + 1] = 158; // G
              imgData.data[idx + 2] = 118; // B
            } else {
              // Forest/grasslands
              const variation = Math.floor(noiseFactor * 15);
              imgData.data[idx] = 32 + variation;       // R
              imgData.data[idx + 1] = 95 - variation;   // G
              imgData.data[idx + 2] = 52 - Math.floor(noiseFactor * 5);  // B
            }
          }
        } else {
          // Deep oceans / Coastal shallow waters
          const boundaryDist = Math.sin(lon * 0.1) * Math.cos(lat * 0.1); // simple coast proximity estimate
          const isCoast = Math.sin(lon * 2) * Math.sin(lat * 2) > 0.5; // patchy coastal shelf
          
          if (isCoast && Math.abs(lat) < 65) {
            // Shallow tropical shelf (earth blue/teal)
            imgData.data[idx] = 4;
            imgData.data[idx + 1] = 68;
            imgData.data[idx + 2] = 112;
          } else {
            // Deep Space ocean blue
            imgData.data[idx] = 5;
            imgData.data[idx + 1] = 18;
            imgData.data[idx + 2] = 42;
          }
        }
        imgData.data[idx + 3] = 255; // Alpha
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // 2. Overlay soft atmospheric atmospheric clouds on top of texture
    // Generate clouds using overlapping sweeping vector arcs
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      // Wave routes representing planetary wind cells
      const cy = 60 + i * 30;
      ctx.moveTo(0, cy);
      for (let cx = 0; cx <= 512; cx += 32) {
        const offset = Math.sin(cx * 0.05 + i) * 12 + Math.cos(cx * 0.12) * 4;
        ctx.lineTo(cx, cy + offset);
      }
      ctx.lineTo(512, cy + 30);
      ctx.lineTo(512, cy - 20);
      ctx.lineTo(0, cy - 20);
      ctx.closePath();
      ctx.fill();
    }

    return canvas;
  }, []);

  // Main rendering loop
  useEffect(() => {
    if (!textureCanvas) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      // Clear with absolute black to transparent
      ctx.clearRect(0, 0, size, size);

      const R = size / 2 - 10; // Sphere radius (leaves ambient space for glow outline)
      const cx = size / 2;
      const cy = size / 2;

      // 1. Precalculate lightning parameters (Sun coming from slightly top-right front)
      const lx = 0.55;
      const ly = -0.35;
      const lz = 0.75;
      const length = Math.sqrt(lx * lx + ly * ly + lz * lz);
      const sunX = lx / length;
      const sunY = ly / length;
      const sunZ = lz / length;

      // Create destination image data for the projected sphere
      const sphereImgData = ctx.createImageData(size, size);
      
      // Get pointer to the texture data
      const texCtx = textureCanvas.getContext('2d');
      if (!texCtx) return;
      const texData = texCtx.getImageData(0, 0, 256 * 2, 256);
      const tw = texData.width;
      const th = texData.height;

      // Loop through each canvas screen pixel inside the bounding square of the sphere
      const xStart = Math.floor(cx - R);
      const xEnd = Math.ceil(cx + R);
      const yStart = Math.floor(cy - R);
      const yEnd = Math.ceil(cy + R);

      const localRotX = rotationRef.current.x;
      const localRotY = rotationRef.current.y;

      for (let sy = yStart; sy < yEnd; sy++) {
        if (sy < 0 || sy >= size) continue;
        const dy = sy - cy;
        
        for (let sx = xStart; sx < xEnd; sx++) {
          if (sx < 0 || sx >= size) continue;
          const dx = sx - cx;
          
          const distSq = dx * dx + dy * dy;
          if (distSq <= R * R) {
            // Inside sphere! Calculate Z-coordinate on the hemisphere facing us
            const dz = Math.sqrt(R * R - distSq);

            // Calculate Normal Vector of this point on the sphere surface (normalized coordinates)
            const nx = dx / R;
            const ny = dy / R;
            const nz = dz / R;

            // Rotate normal based on rotationY (pitch)
            // (Rotate around X-axis for latitude tilt)
            const cosY = Math.cos(localRotY);
            const sinY = Math.sin(localRotY);
            
            const rny = ny * cosY - nz * sinY;
            const rnz = ny * sinY + nz * cosY;
            const rnx = nx;

            // Convert to Spherical coordinates to find texture mapping coordinates (u, v)
            // Latitude phi from -pi/2 to pi/2
            const phi = Math.asin(rny);
            // Longitude lambda from -pi to pi
            let lambda = Math.atan2(rnx, rnz) + localRotX;

            // Wrap lambda in range [-pi, pi]
            while (lambda < -Math.PI) lambda += Math.PI * 2;
            while (lambda > Math.PI) lambda -= Math.PI * 2;

            // Map Spherical coordinates to Texture pixels (u in [0, tw-1], v in [0, th-1])
            const u = Math.floor(((lambda + Math.PI) / (Math.PI * 2)) * (tw - 1));
            // Latitude -PI/2 is bottom, +PI/2 is top. Texture y coordinate starts from 0 (top of map)
            const v = Math.floor(((Math.PI / 2 - phi) / Math.PI) * (th - 1));

            // Ensure pixel bounds are correct
            const tu = Math.max(0, Math.min(tw - 1, u));
            const tv = Math.max(0, Math.min(th - 1, v));
            const texIdx = (tv * tw + tu) * 4;

            // Directional solar lighting coefficient (dot product with sun normal)
            const dot = nx * sunX + ny * sunY + nz * sunZ;
            
            // Subtle ambient lighting so dark side isn't pitch black, maintains deep space NASA fidelity
            const shadowIntensity = 0.05;
            const diffuse = Math.max(0, dot);
            // High-fidelity shading curve
            const intensity = shadowIntensity + (1.0 - shadowIntensity) * Math.pow(diffuse, 1.2);

            // Apply texture color multiplied by intensity
            const screenIdx = (sy * size + sx) * 4;
            sphereImgData.data[screenIdx] = Math.min(255, texData.data[texIdx] * intensity);
            sphereImgData.data[screenIdx + 1] = Math.min(255, texData.data[texIdx + 1] * intensity);
            sphereImgData.data[screenIdx + 2] = Math.min(255, texData.data[texIdx + 2] * intensity);
            sphereImgData.data[screenIdx + 3] = 255;
          }
        }
      }

      ctx.putImageData(sphereImgData, 0, 0);

      // 2. Draw subtle limb-glow atmosphere (a pristine, realistic blue rim on the outline)
      const atmosphereGrad = ctx.createRadialGradient(cx, cy, R - 6, cx, cy, R + 3);
      atmosphereGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
      atmosphereGrad.addColorStop(0.5, 'rgba(14, 165, 233, 0.45)'); // Earth Blue atmospheric corona
      atmosphereGrad.addColorStop(0.8, 'rgba(139, 92, 246, 0.2)'); // Galaxy Purple atmospheric scattering
      atmosphereGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, R + 4, 0, Math.PI * 2);
      ctx.fillStyle = atmosphereGrad;
      ctx.fill();

      // Slow automated spin if not actively dragged
      if (!isDraggingRef.current) {
        rotationRef.current.x += autoSpinSpeed.current;
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [textureCanvas, size, interactive]);

  // Drag interaction events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    isDraggingRef.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    currentRotationStart.current = { x: rotationRef.current.x, y: rotationRef.current.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || !interactive) return;
    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;

    // Convert mouse movement to scale drag
    const sensitivity = 0.007;
    rotationRef.current.x = currentRotationStart.current.x - dx * sensitivity;
    // Limit pitch tilt so we don't flip upside down
    const nextTilt = currentRotationStart.current.y + dy * sensitivity;
    rotationRef.current.y = Math.max(-0.6, Math.min(0.6, nextTilt));
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  return (
    <div id="canvas-container" className="relative select-none flex items-center justify-center p-2">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className={`rounded-full transition-shadow duration-300 ${
          interactive ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        style={{
          boxShadow: 'inset 0 0 40px rgba(0, 0, 0, 0.9), 0px 10px 40px -15px rgba(14, 165, 233, 0.25)',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      />
    </div>
  );
}
