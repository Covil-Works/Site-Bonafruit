import { useEffect, useMemo, useRef } from 'react';

interface FrondSpec {
  id: string;
  originX: number;
  originY: number;
  length: number;
  angleDeg: number;
  arch: number;
  leafletCount: number;
  leafletLen: number;
  layer: 'far' | 'near';
}

interface Leaflet {
  d: string;
}

function buildFrondPaths(spec: FrondSpec) {
  const rad = (spec.angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const perpX = -sin;

  const endX = spec.originX + cos * spec.length;
  const endY = spec.originY + sin * spec.length + spec.arch * 0.35;
  const ctrlX = spec.originX + cos * spec.length * 0.52 + perpX * spec.arch * 0.25;
  const ctrlY = spec.originY + sin * spec.length * 0.52 - spec.arch * 0.45;

  const stemD = `M ${spec.originX.toFixed(1)} ${spec.originY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;

  const leaflets: Leaflet[] = [];
  for (let i = 1; i <= spec.leafletCount; i++) {
    const t = i / (spec.leafletCount + 1);
    const mt = 1 - t;
    const px = mt * mt * spec.originX + 2 * mt * t * ctrlX + t * t * endX;
    const py = mt * mt * spec.originY + 2 * mt * t * ctrlY + t * t * endY;

    const tx = 2 * mt * (ctrlX - spec.originX) + 2 * t * (endX - ctrlX);
    const ty = 2 * mt * (ctrlY - spec.originY) + 2 * t * (endY - ctrlY);
    const tangAngle = Math.atan2(ty, tx);

    const taper = Math.sin(t * Math.PI);
    const len = spec.leafletLen * (0.48 + 0.62 * taper);
    const width = len * 0.088;

    for (const side of [-1, 1] as const) {
      const leafAngle = tangAngle + side * (0.68 - t * 0.16);
      const lx = Math.cos(leafAngle);
      const ly = Math.sin(leafAngle);
      const nx = -ly;
      const ny = lx;

      const tipX = px + lx * len;
      const tipY = py + ly * len + len * 0.16;
      const midX = px + lx * len * 0.52 + nx * width * side;
      const midY = py + ly * len * 0.52 + ny * width * side + len * 0.05;
      const mid2X = px + lx * len * 0.52 - nx * width * 0.45 * side;
      const mid2Y = py + ly * len * 0.52 - ny * width * 0.45 * side + len * 0.05;

      leaflets.push({
        d: `M ${px.toFixed(1)} ${py.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${mid2X.toFixed(1)} ${mid2Y.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)} Z`,
      });
    }
  }

  return { stemD, leaflets };
}

const FROND_SPECS: FrondSpec[] = [
  {
    id: 'far-top',
    originX: 1180,
    originY: -30,
    length: 620,
    angleDeg: 152,
    arch: 95,
    leafletCount: 16,
    leafletLen: 150,
    layer: 'far',
  },
  {
    id: 'far-mid',
    originX: 1240,
    originY: 190,
    length: 560,
    angleDeg: 172,
    arch: 75,
    leafletCount: 14,
    leafletLen: 135,
    layer: 'far',
  },
  {
    id: 'near-top',
    originX: 1140,
    originY: -20,
    length: 540,
    angleDeg: 142,
    arch: 80,
    leafletCount: 15,
    leafletLen: 130,
    layer: 'near',
  },
  {
    id: 'near-low',
    originX: 1220,
    originY: 360,
    length: 460,
    angleDeg: 194,
    arch: 60,
    leafletCount: 12,
    leafletLen: 115,
    layer: 'near',
  },
];

interface AcaiPalmCanopyProps {
  variant?: 'hero' | 'banner';
}

/**
 * Crisp botanical açaí palm fronds for the deep purple Hero & page banners.
 * Combines subtle idle breeze sway with scroll-reactive parallax/tilt.
 */
export function AcaiPalmCanopy({ variant = 'hero' }: AcaiPalmCanopyProps) {
  const canopyRef = useRef<HTMLDivElement>(null);

  const layers = useMemo(() => {
    const built = FROND_SPECS.map((spec) => ({
      ...spec,
      ...buildFrondPaths(spec),
    }));
    return {
      far: built.filter((f) => f.layer === 'far'),
      near: built.filter((f) => f.layer === 'near'),
    };
  }, []);

  useEffect(() => {
    const el = canopyRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    // Underdamped spring state for Newton's 1st law (inertia) on scroll velocity
    let inertiaPos = 0;
    let inertiaVel = 0;
    const stiffness = 145;
    const damping = 13;

    const updateParallax = () => {
      const hero = el.parentElement;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(1.2, Math.max(0, -rect.top / total));
      el.style.setProperty('--palm-scroll', progress.toFixed(4));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      // Spring force pulling inertia back to 0
      const force = -stiffness * inertiaPos - damping * inertiaVel;
      inertiaVel += force * dt;
      inertiaPos += inertiaVel * dt;

      el.style.setProperty('--palm-inertia', inertiaPos.toFixed(2));
      updateParallax();

      if (Math.abs(inertiaPos) > 0.08 || Math.abs(inertiaVel) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        inertiaPos = 0;
        inertiaVel = 0;
        el.style.setProperty('--palm-inertia', '0');
        rafId = 0;
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;

      // Impulse proportional to scroll delta, clamped for large jumps
      const impulse = Math.max(-75, Math.min(75, dy * 0.55));
      inertiaVel += impulse * 18;
      inertiaVel = Math.max(-950, Math.min(950, inertiaVel));

      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={canopyRef}
      className={variant === 'banner' ? 'palm-canopy palm-canopy--banner' : 'palm-canopy'}
      aria-hidden="true"
    >
      <div className="palm-scroll-far">
        <svg
          className="palm-layer palm-layer-far"
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMaxYMin slice"
        >
          {layers.far.map((frond) => (
            <g key={frond.id}>
              <path d={frond.stemD} className="palm-stem" />
              {frond.leaflets.map((leaf, idx) => (
                <path key={idx} d={leaf.d} className="palm-leaflet" />
              ))}
            </g>
          ))}
        </svg>
      </div>

      <div className="palm-scroll-near">
        <svg
          className="palm-layer palm-layer-near"
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMaxYMin slice"
        >
          {layers.near.map((frond) => (
            <g key={frond.id}>
              <path d={frond.stemD} className="palm-stem" />
              {frond.leaflets.map((leaf, idx) => (
                <path key={idx} d={leaf.d} className="palm-leaflet" />
              ))}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
