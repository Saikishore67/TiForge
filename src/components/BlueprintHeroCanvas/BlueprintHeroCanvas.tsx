import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Vec3 = [number, number, number];

// 3D nested architectural cube + octahedron wireframe
const CUBE_VERTS: Vec3[] = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  [-0.52, -0.52, -0.52], [0.52, -0.52, -0.52], [0.52, 0.52, -0.52], [-0.52, 0.52, -0.52],
  [-0.52, -0.52, 0.52], [0.52, -0.52, 0.52], [0.52, 0.52, 0.52], [-0.52, 0.52, 0.52],
];

const EDGES: [number, number][] = [
  // Outer cube
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
  // Inner cube
  [8, 9], [9, 10], [10, 11], [11, 8],
  [12, 13], [13, 14], [14, 15], [15, 12],
  [8, 12], [9, 13], [10, 14], [11, 15],
  // Structural diagonals connecting outer & inner
  [0, 8], [1, 9], [2, 10], [3, 11],
  [4, 12], [5, 13], [6, 14], [7, 15],
];

export function BlueprintHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let angleX = 0.45;
    let angleY = 0.6;
    let targetRotX = 0;
    let targetRotY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.65;
      targetRotX = ny * 0.45;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReducedMotion) {
        angleY += 0.0045;
        angleX += 0.002;
      }

      const rx = angleX + targetRotX;
      const ry = angleY + targetRotY;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const scale = Math.min(w, h) * 0.25;
      const cx = w * 0.5;
      const cy = h * 0.5;

      const projected = CUBE_VERTS.map(([vx, vy, vz]) => {
        // Rotate Y
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        // Rotate X
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;

        const perspective = 3.2 / (3.2 - z2);
        return {
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
          z: z2,
        };
      });

      // Draw edges
      EDGES.forEach(([a, b], idx) => {
        const pa = projected[a];
        const pb = projected[b];
        const isInner = idx >= 12 && idx < 24;
        const isConnector = idx >= 24;

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (isInner) {
          ctx.strokeStyle = 'rgba(66, 221, 245, 0.72)';
          ctx.lineWidth = 1.5;
        } else if (isConnector) {
          ctx.strokeStyle = 'rgba(40, 123, 255, 0.48)';
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = 'rgba(66, 221, 245, 0.35)';
          ctx.lineWidth = 1.3;
        }
        ctx.stroke();
      });

      // Draw glowing nodes
      projected.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx >= 8 ? 2.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = idx >= 8 ? '#42ddf5' : '#edf6ff';
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="hero__canvas"
      aria-hidden="true"
    />
  );
}
