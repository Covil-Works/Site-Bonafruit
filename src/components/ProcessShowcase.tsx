import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PRODUCTION_STEPS } from '../data/bonafruit';
import { useReveal } from '../hooks/useReveal';

const STEP_DELAYS = ['90ms', '150ms', '200ms', '240ms', '275ms', '305ms'];

function StepVectorArt({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      return (
        <img
          src="/images/etapa-colheita.png"
          alt="Ilustração flat design da colheita de açaí na palmeira"
          className="process-png process-png--sway"
          decoding="async"
        />
      );

    case 1:
      // Lavagem: Sanitizing water waves + floating berries
      return (
        <svg viewBox="0 0 320 240" className="process-svg" aria-hidden="true">
          <rect
            x="44"
            y="84"
            width="232"
            height="108"
            rx="24"
            fill="#F4EDF9"
            stroke="#36134B"
            strokeWidth="2.5"
          />
          <g className="svg-wave">
            <path
              d="M46 124 Q86 110 126 124 T206 124 T274 124 L274 176 Q274 190 260 190 L60 190 Q46 190 46 176 Z"
              fill="#D8C7E5"
              opacity="0.55"
            />
            <path
              d="M46 140 Q90 128 134 140 T222 140 T274 140"
              fill="none"
              stroke="#266B2B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
          {/* Floating clean berries */}
          <g className="svg-float">
            <circle cx="104" cy="122" r="10" fill="#240B33" />
            <circle cx="144" cy="114" r="11" fill="#36134B" />
            <circle cx="186" cy="124" r="10" fill="#4C1D69" />
            <circle cx="222" cy="116" r="9.5" fill="#240B33" />
          </g>
          {/* Clean water droplets */}
          <g className="svg-drop">
            <path d="M126 42 Q134 56 126 64 Q118 56 126 42 Z" fill="#266B2B" />
            <path d="M164 32 Q172 46 164 54 Q156 46 164 32 Z" fill="#D9A404" />
            <path d="M202 44 Q210 58 202 66 Q194 58 202 44 Z" fill="#266B2B" />
          </g>
        </svg>
      );

    case 2:
      // Despolpação: Rotating pulper drum + flowing purple pulp stream
      return (
        <svg viewBox="0 0 320 240" className="process-svg" aria-hidden="true">
          <circle
            cx="132"
            cy="108"
            r="56"
            fill="#F4EDF9"
            stroke="#240B33"
            strokeWidth="3"
          />
          <g className="svg-spin" style={{ transformOrigin: '132px 108px' }}>
            <circle cx="132" cy="108" r="38" fill="none" stroke="#36134B" strokeWidth="2.5" strokeDasharray="10 8" />
            <path d="M132 70 L132 146 M94 108 L170 108" stroke="#D9A404" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="132" cy="108" r="12" fill="#240B33" />
          {/* Pulp stream */}
          <path
            d="M188 108 C222 108, 224 140, 224 182"
            fill="none"
            stroke="#4C1D69"
            strokeWidth="12"
            strokeLinecap="round"
            className="svg-flow"
          />
          <rect
            x="192"
            y="174"
            width="64"
            height="34"
            rx="8"
            fill="#36134B"
          />
          <text
            x="224"
            y="196"
            textAnchor="middle"
            fill="#FAF7F2"
            fontSize="11"
            fontWeight="700"
          >
            8–14%
          </text>
        </svg>
      );

    case 3:
      // Pasteurização: Thermal wave curves + protective shield
      return (
        <svg viewBox="0 0 320 240" className="process-svg" aria-hidden="true">
          <rect
            x="64"
            y="64"
            width="192"
            height="120"
            rx="20"
            fill="#240B33"
          />
          <g className="svg-wave">
            <path
              d="M84 110 Q114 90 144 110 T204 110 T236 110"
              fill="none"
              stroke="#D9A404"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M84 134 Q114 114 144 134 T204 134 T236 134"
              fill="none"
              stroke="#FAF7F2"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M84 158 Q114 138 144 158 T204 158 T236 158"
              fill="none"
              stroke="#D9A404"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          </g>
          {/* Shield badge */}
          <g className="svg-float">
            <path
              d="M236 42 L262 52 V74 C262 90 248 102 236 108 C224 102 210 90 210 74 V52 Z"
              fill="#266B2B"
              stroke="#FAF7F2"
              strokeWidth="2.5"
            />
            <path
              d="M226 74 L234 82 L248 66"
              fill="none"
              stroke="#FAF7F2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 4:
      // Resfriamento: Cold-chain crystal & thermal drop
      return (
        <svg viewBox="0 0 320 240" className="process-svg" aria-hidden="true">
          <circle cx="160" cy="120" r="68" fill="#F4EDF9" stroke="#C8B8D4" strokeWidth="2" />
          <g className="svg-spin-slow" style={{ transformOrigin: '160px 120px' }}>
            <path
              d="M160 66 V174 M106 120 H214 M122 82 L198 158 M198 82 L122 158"
              stroke="#36134B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="160" cy="66" r="5" fill="#266B2B" />
            <circle cx="160" cy="174" r="5" fill="#266B2B" />
            <circle cx="106" cy="120" r="5" fill="#266B2B" />
            <circle cx="214" cy="120" r="5" fill="#266B2B" />
          </g>
          <circle cx="160" cy="120" r="18" fill="#240B33" />
          <circle cx="160" cy="120" r="7" fill="#D9A404" />
        </svg>
      );

    default:
      // Envase: Pouch & industrial drum filling + sealing
      return (
        <svg viewBox="0 0 320 240" className="process-svg" aria-hidden="true">
          {/* Pouch */}
          <rect
            x="80"
            y="64"
            width="78"
            height="122"
            rx="10"
            fill="#36134B"
            stroke="#240B33"
            strokeWidth="2.5"
          />
          <path d="M80 86 H158" stroke="#D9A404" strokeWidth="3" />
          <circle cx="119" cy="126" r="16" fill="#FAF7F2" opacity="0.9" />
          <circle cx="119" cy="126" r="8" fill="#266B2B" />
          {/* Drum */}
          <g className="svg-float">
            <rect
              x="182"
              y="76"
              width="64"
              height="110"
              rx="8"
              fill="#4C1D69"
              stroke="#240B33"
              strokeWidth="2.5"
            />
            <path d="M182 108 H246 M182 152 H246" stroke="#FAF7F2" strokeWidth="2" opacity="0.45" />
            <rect x="198" y="120" width="32" height="20" rx="4" fill="#D9A404" />
          </g>
        </svg>
      );
  }
}

export function ProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reveal = useReveal(0.04);
  const activeStep = PRODUCTION_STEPS[activeIndex];
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndexRef = useRef(activeIndex);
  const lockUntilRef = useRef(0);

  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 900px)');
    let rafId = 0;

    const evaluateCenterStep = () => {
      rafId = 0;
      if (!mobileQuery.matches) return;
      if (performance.now() < lockUntilRef.current) return;

      const focalY = window.innerHeight * 0.44;
      const currentIdx = activeIndexRef.current;
      let candidateIdx = -1;
      let bestDist = Infinity;

      for (let i = 0; i < PRODUCTION_STEPS.length; i++) {
        const el = stepRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;

        if (focalY >= rect.top && focalY <= rect.bottom) {
          candidateIdx = i;
          bestDist = 0;
          break;
        }

        const center = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          candidateIdx = i;
        }
      }

      if (candidateIdx !== -1 && candidateIdx !== currentIdx) {
        // Brief cooldown so the 380ms expand/collapse animation plays smoothly without jitter
        lockUntilRef.current = performance.now() + 420;
        setActiveIndex(candidateIdx);
      }
    };

    const onScroll = () => {
      if (!mobileQuery.matches) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateCenterStep);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelect = (idx: number) => {
    lockUntilRef.current = performance.now() + 550;
    setActiveIndex(idx);
  };

  const handleHover = (idx: number) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setActiveIndex(idx);
    }
  };

  return (
    <section className="section section-fluid-tint">
      <div ref={reveal.ref} className="container">
        <div className="section-header">
          <div>
            <h2
              className={`section-title reveal reveal-lead ${reveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
            >
              Da colheita ao envase em seis etapas
            </h2>
            <p
              className={`section-lead reveal reveal-support ${reveal.visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': '65ms' } as CSSProperties}
            >
              Clique ou passe o cursor sobre cada fase para ver como mantemos o
              padrão industrial e orgânico do pomar à expedição.
            </p>
          </div>
          <Link
            to="/sobre-nos"
            className={`btn btn-outline reveal reveal-support ${reveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '115ms' } as CSSProperties}
          >
            Conhecer nossa fábrica
            <ArrowRight size={17} className="icon-arrow-right" />
          </Link>
        </div>

        <div className="process-stage-grid">
          <div className="process-steps-list" role="tablist" aria-label="Etapas de produção">
            {PRODUCTION_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`process-step-btn reveal reveal-support ${reveal.visible ? 'is-visible' : ''} ${isActive ? 'is-active' : ''}`}
                  style={{ '--reveal-delay': STEP_DELAYS[idx] ?? '305ms' } as CSSProperties}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => handleHover(idx)}
                >
                  <div className="process-step-head">
                    <span className="process-step-title-group">
                      <span className="process-step-index mono">{item.step}</span>
                      <span className="process-step-name">{item.title}</span>
                    </span>
                    <span className="process-step-control-group">
                      <span className="process-step-control">{item.controlPoint}</span>
                      <ChevronDown
                        size={18}
                        className="process-step-chevron"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="process-step-summary">{item.summary}</p>
                  <div
                    className="process-step-mobile-collapse"
                    aria-hidden={!isActive}
                  >
                    <div className="process-step-mobile-collapse-inner">
                      <div className="process-step-mobile-art">
                        <StepVectorArt stepIndex={idx} />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className={`process-visual-panel reveal reveal-stage ${reveal.visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '130ms' } as CSSProperties}
            role="tabpanel"
          >
            <div key={activeStep.step} className="process-visual-inner">
              <StepVectorArt stepIndex={activeIndex} />
              <div className="process-visual-caption">
                <strong>{activeStep.title}</strong>
                <span>{activeStep.controlPoint}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
