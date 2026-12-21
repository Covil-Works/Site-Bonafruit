interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export function FluidWaveDivider({
  topColor = '#FAF7F2',
  bottomColor = '#240B33',
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      className="fluid-divider"
      style={{
        backgroundColor: topColor,
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 88" preserveAspectRatio="none">
        <path
          d="M0,32 C240,84 480,0 720,42 C960,84 1200,16 1440,48 L1440,88 L0,88 Z"
          fill={bottomColor}
        />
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
        opacity="0.1"
      />
      <path
        className="svg-blob-reverse"
        d="M640 120 C790 140, 860 280, 810 430 C760 580, 590 640, 440 580 C290 520, 290 340, 370 220 C450 100, 490 100, 640 120 Z"
        fill="#240B33"
      />
      <path
        d="M270 150 Q340 90 420 125"
        stroke="#266B2B"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="310" cy="540" r="14" fill="#D9A404" opacity="0.7" />
      <circle cx="282" cy="566" r="9" fill="#266B2B" opacity="0.55" />
    </svg>
  );
}
