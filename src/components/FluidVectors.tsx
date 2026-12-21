interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
  fillTop?: boolean;
}

export function FluidWaveDivider({
  topColor = '#FAF7F2',
  bottomColor = '#240B33',
  flip = false,
  className,
  fillTop = false,
}: WaveDividerProps) {
  const pathD = fillTop
    ? 'M-2,-2 L1442,-2 L1442,48 C1200,16 960,84 720,42 C480,0 240,84 -2,32 Z'
    : 'M-2,32 C240,84 480,0 720,42 C960,84 1200,16 1442,48 L1442,90 L-2,90 Z';

  return (
    <div
      className={className ? `fluid-divider ${className}` : 'fluid-divider'}
      style={{
        backgroundColor: fillTop ? 'transparent' : topColor,
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 88" preserveAspectRatio="none">
        <path d={pathD} fill={fillTop ? topColor : bottomColor} />
      </svg>
    </div>
  );
}

export function HeroFluidBackdrop() {
  return (
    <svg
      className="hero-fluid-svg"
      viewBox="0 0 900 720"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="svg-blob-slow"
        d="M580 60 C740 40, 860 180, 840 360 C820 540, 680 670, 490 650 C300 630, 220 480, 260 310 C300 140, 420 80, 580 60 Z"
        fill="#36134B"
        opacity="0.14"
      />
      <path
        className="svg-blob-reverse"
        d="M640 120 C790 140, 860 280, 810 430 C760 580, 590 640, 440 580 C290 520, 290 340, 370 220 C450 100, 490 100, 640 120 Z"
        fill="#240B33"
      />
    </svg>
  );
}
