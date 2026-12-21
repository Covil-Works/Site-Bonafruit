import { useEffect, useMemo, useRef } from 'react';

type FrondVariant = 'graceful' | 'upright';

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
  variant: FrondVariant;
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

  const isUpright = spec.variant === 'upright';
  const leaflets: Leaflet[] = [];

  for (let i = 1; i <= spec.leafletCount; i++) {
    const t = i / (spec.leafletCount + 1);
    const mt = 1 - t;
    const px = mt * mt * spec.originX + 2 * mt * t * ctrlX + t * t * endX;
    const py = mt * mt * spec.originY + 2 * mt * t * ctrlY + t * t * endY;

    const tx = 2 * mt * (ctrlX - spec.originX) + 2 * t * (endX - ctrlX);
    const ty = 2 * mt * (ctrlY - spec.originY) + 2 * t * (endY - ctrlY);
    const tangAngle = Math.atan2(ty, tx);

    const taper = isUpright
      ? Math.pow(Math.sin(t * Math.PI), 0.72)
      : Math.sin(t * Math.PI);
    const len = spec.leafletLen * (isUpright ? 0.48 + 0.56 * taper : 0.4 + 0.65 * taper);
    const width = len * (isUpright ? 0.105 : 0.082);
    const droop = isUpright ? 0.12 : 0.24;

    for (const side of [-1, 1] as const) {
      // Wider angle from stem so adjacent leaflets stay separated with breathing room
      const spread = isUpright ? 1.04 - t * 0.14 : 0.92 - t * 0.16;
      const leafAngle = tangAngle + side * spread;
      const lx = Math.cos(leafAngle);
      const ly = Math.sin(leafAngle);
      const nx = -ly;
      const ny = lx;

      const tipX = px + lx * len;
      const tipY = py + ly * len + len * droop;
      const midX = px + lx * len * 0.48 + nx * width * side;
      const midY = py + ly * len * 0.48 + ny * width * side + len * (droop * 0.36);
      const mid2X = px + lx * len * 0.5 - nx * width * 0.42 * side;
      const mid2Y = py + ly * len * 0.5 - ny * width * 0.42 * side + len * (droop * 0.36);

      leaflets.push({
        d: `M ${px.toFixed(1)} ${py.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${mid2X.toFixed(1)} ${mid2Y.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)} Z`,
      });
    }
  }

  return { stemD, leaflets };
}

const FROND_SPECS: FrondSpec[] = [
  {
    id: 'near-upright',
    originX: 1195,
    originY: 575,
    length: 440,
    angleDeg: 234,
    arch: 135,
    leafletCount: 13,
    leafletLen: 135,
    layer: 'near',
    variant: 'upright',
  },
  {
    id: 'far-arch',
    originX: 1175,
    originY: 550,
    length: 485,
    angleDeg: 210,
    arch: 165,
    leafletCount: 16,
    leafletLen: 145,
    layer: 'far',
    variant: 'graceful',
  },
  {
    id: 'near-sweep',
    originX: 1165,
    originY: 585,
    length: 460,
    angleDeg: 194,
    arch: 160,
    leafletCount: 15,
    leafletLen: 140,
    layer: 'near',
    variant: 'graceful',
  },
  {
    id: 'far-top',
    originX: 1215,
    originY: 115,
    length: 410,
    angleDeg: 158,
    arch: 95,
    leafletCount: 13,
    leafletLen: 130,
    layer: 'far',
    variant: 'upright',
  },
];

const LEFT_FROND_SPECS: FrondSpec[] = [
  {
    id: 'left-upright',
    originX: -20,
    originY: 560,
    length: 410,
    angleDeg: -38,
    arch: 120,
    leafletCount: 13,
    leafletLen: 130,
    layer: 'far',
    variant: 'upright',
  },
  {
    id: 'left-sweep',
    originX: -25,
    originY: 525,
    length: 360,
    angleDeg: -18,
    arch: 110,
    leafletCount: 12,
    leafletLen: 120,
    layer: 'near',
    variant: 'graceful',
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
    const left = LEFT_FROND_SPECS.map((spec) => ({
      ...spec,
      ...buildFrondPaths(spec),
    }));
    return {
      far: built.filter((f) => f.layer === 'far'),
      near: built.filter((f) => f.layer === 'near'),
      left,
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
          preserveAspectRatio="xMaxYMax slice"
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
          preserveAspectRatio="xMaxYMax slice"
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

      {variant === 'hero' && (
        <div className="palm-scroll-left">
          <svg
            className="palm-layer palm-layer-left"
            viewBox="0 0 1200 620"
            preserveAspectRatio="xMinYMax slice"
          >
            {layers.left.map((frond) => (
              <g key={frond.id}>
                <path d={frond.stemD} className="palm-stem" />
                {frond.leaflets.map((leaf, idx) => (
                  <path key={idx} d={leaf.d} className="palm-leaflet" />
                ))}
              </g>
            ))}
          </svg>
        </div>
      )}
    </div>
  );
}
