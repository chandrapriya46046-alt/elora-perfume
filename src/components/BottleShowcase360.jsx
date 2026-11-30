import {
  useEffect,
  useRef,
  useState,
  useCallback,
  lazy,
  Suspense,
} from 'react';
import { SHOWCASE_CARDS } from '../data/showcaseCards';
import './BottleShowcase360.css';

const EloraBottle3D = lazy(() => import('./EloraBottle3D'));

const norm = (a) => ((a % 360) + 360) % 360;

function inArc(angle, start, end) {
  const a = norm(angle);
  const s = norm(start);
  const e = norm(end);
  if (s <= e) return a >= s && a < e;
  return a >= s || a < e;
}

/**
 * Sequential checkpoint scroll controller.
 *
 * The showcase is split into 4 equal quadrants (0–90, 90–180, 180–270, 270–360).
 * The user must scroll through each quadrant fully before the next one begins —
 * fast scrolling cannot skip checkpoints. After all 4 are done, normal scroll resumes.
 *
 * Implementation: the section is 300vh tall (unchanged). We normalise the raw scroll
 * progress (0→1) into a "checkpoint-gated" progress (also 0→1) that is clamped at
 * each 0.25 boundary until the raw scroll reaches that boundary.
 */
function getGatedProgress(rawPct) {
  // Each checkpoint occupies 25% of raw progress.
  // We allow the display to run no more than one checkpoint ahead of where
  // the raw progress "gate" has actually been reached.
  const checkpoints = [0.25, 0.5, 0.75, 1.0];
  let gated = rawPct;
  for (let i = 0; i < checkpoints.length; i++) {
    const gate = checkpoints[i];
    const prevGate = i === 0 ? 0 : checkpoints[i - 1];
    if (rawPct < gate) {
      // Clamp to the gate ceiling for this segment
      gated = Math.min(rawPct, gate);
      break;
    }
  }
  return Math.min(Math.max(gated, 0), 1);
}

export default function BottleShowcase360() {
  const sectionRef = useRef(null);
  const [rotDeg, setRotDeg] = useState(0);
  const [activeCards, setActiveCards] = useState([SHOWCASE_CARDS[0]]);
  const [scrollPct, setScrollPct] = useState(0);
  const [inView, setInView] = useState(false);

  // Checkpoint state: which quadrant (0–3) has the user committed to.
  // A quadrant is "committed" once raw scroll reaches its gate.
  const committedCheckpoint = useRef(0);
  // Raw scroll progress cached for gating logic
  const rawPctRef = useRef(0);

  const dragRef = useRef({ active: false, startX: 0, startRot: 0 });

  const onScrollUpdate = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const trackH = section.offsetHeight - window.innerHeight;
    if (trackH <= 0) return;

    const raw = Math.min(Math.max(-rect.top / trackH, 0), 1);
    rawPctRef.current = raw;

    // Advance committed checkpoint when raw progress crosses each gate
    const gates = [0.25, 0.5, 0.75, 1.0];
    for (let i = committedCheckpoint.current; i < gates.length; i++) {
      if (raw >= gates[i]) {
        committedCheckpoint.current = i + 1;
      } else {
        break;
      }
    }

    // Gated progress: within the current committed segment, allow full progress;
    // beyond the next gate, clamp to it until the raw scroll reaches it.
    const maxAllowedCheckpoint = committedCheckpoint.current;
    const maxPct = maxAllowedCheckpoint >= gates.length ? 1 : gates[maxAllowedCheckpoint];
    const gatedPct = Math.min(raw, maxPct);

    const deg = gatedPct * 360;
    setScrollPct(gatedPct);
    setRotDeg(deg);
    setActiveCards(
      SHOWCASE_CARDS.filter((c) => inArc(deg, c.angle, c.exitAngle)),
    );
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setActiveCards(SHOWCASE_CARDS);
      setInView(true);
      return;
    }

    window.addEventListener('scroll', onScrollUpdate, { passive: true });
    onScrollUpdate();

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    return () => {
      window.removeEventListener('scroll', onScrollUpdate);
      io.disconnect();
    };
  }, [onScrollUpdate]);

  const onPointerDown = useCallback(
    (e) => {
      dragRef.current = {
        active: true,
        startX: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
        startRot: rotDeg,
      };
    },
    [rotDeg],
  );

  const onPointerMove = useCallback((e) => {
    if (!dragRef.current.active) return;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const delta = (dragRef.current.startX - clientX) * 0.6;
    const deg = norm(dragRef.current.startRot + delta);
    setRotDeg(deg);
    setActiveCards(
      SHOWCASE_CARDS.filter((c) => inArc(deg, c.angle, c.exitAngle)),
    );
  }, []);

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="showcase360"
      aria-label="360° Interactive ELORA Perfume Bottle Showcase"
    >
      <div className="showcase360__sticky">
        <div className="showcase360__bg" aria-hidden="true">
          <div className="showcase360__bg-glow" />
        </div>

        <div className="showcase360__top-header">
          <span className="eyebrow eyebrow--light">360° Atelier Inspection</span>
          <h2 className="display-title showcase360__heading">
            Crafted in every <span className="display-italic--light">angle.</span>
          </h2>
        </div>

        <div
          className="showcase360__stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onTouchStart={onPointerDown}
          onTouchMove={onPointerMove}
          onTouchEnd={onPointerUp}
        >
          <div className="showcase360__cards showcase360__cards--left">
            {activeCards
              .filter((c) => c.side === 'left')
              .map((card) => (
                <FloatingCard key={card.id} card={card} deg={rotDeg} />
              ))}
          </div>

          <div className="showcase360__bottle-wrap">
            <div className="showcase360__halo" aria-hidden="true" />

            <Suspense fallback={<FlaconSVGFallback />}>
              {inView ? (
                <EloraBottle3D
                  rotationDeg={rotDeg}
                  className="showcase360__canvas"
                />
              ) : (
                <FlaconSVGFallback />
              )}
            </Suspense>

            <div
              className={`showcase360__hint ${scrollPct > 0.03 ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              <span>Scroll or drag to rotate 360°</span>
            </div>
          </div>

          <div className="showcase360__cards showcase360__cards--right">
            {activeCards
              .filter((c) => c.side === 'right')
              .map((card) => (
                <FloatingCard key={card.id} card={card} deg={rotDeg} />
              ))}
          </div>
        </div>

        <div className="showcase360__mobile-dock">
          {activeCards.slice(0, 1).map((card) => (
            <FloatingCard key={card.id} card={card} deg={rotDeg} mobile />
          ))}
        </div>

        <ProgressArc pct={scrollPct} />

        <div className="showcase360__scroll-label" aria-hidden="true">
          <span className="showcase360__scroll-pct">
            {Math.round(scrollPct * 360)}°
          </span>
          <span className="showcase360__scroll-text">of 360°</span>
        </div>
      </div>
    </section>
  );
}

function FloatingCard({ card, deg, mobile = false }) {
  const arcSize = norm(card.exitAngle - card.angle) || 1;
  const pct = norm(deg - card.angle) / arcSize;
  const entranceClass = pct < 0.12 ? 'is-entering' : pct > 0.85 ? 'is-exiting' : 'is-visible';

  return (
    <article className={`info-card ${entranceClass} ${mobile ? 'info-card--mobile' : ''}`}>
      {!mobile && (
        <div className={`info-card__line info-card__line--${card.side}`} aria-hidden="true" />
      )}

      <span className="info-card__eyebrow">{card.eyebrow}</span>
      <h3 className="info-card__headline">{card.headline}</h3>
      <ul className="info-card__list">
        {card.lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </article>
  );
}

function ProgressArc({ pct }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = circ * Math.min(pct, 1);

  return (
    <svg className="showcase360__arc" viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r={r} strokeWidth="1" stroke="rgba(223,196,150,0.22)" fill="none" />
      <circle
        cx="44"
        cy="44"
        r={r}
        strokeWidth="1.6"
        stroke="#C5A36B"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={circ / 4}
        style={{ transition: 'stroke-dasharray 0.1s linear' }}
      />
      <circle cx="44" cy="44" r="3.2" fill="#DFC496" opacity="0.7" />
    </svg>
  );
}

function FlaconSVGFallback() {
  return (
    <svg
      className="showcase360__fallback-svg"
      viewBox="0 0 420 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="210" cy="526" rx="110" ry="16" fill="rgba(197,163,107,0.16)" />
      <rect x="148" y="44" width="124" height="104" rx="14" fill="#C5A36B" />
      <rect x="169" y="148" width="82" height="28" rx="4" fill="#C5A36B" />
      <rect x="160" y="172" width="100" height="12" rx="3" fill="#C5A36B" />
      <path d="M114 184H306C322 184 334 196 334 212V478C334 498 318 514 298 514H122C102 514 86 498 86 478V212C86 196 98 184 114 184Z" fill="rgba(248,243,234,0.12)" stroke="rgba(223,196,150,0.38)" strokeWidth="1" />
      <path d="M107 242C155 236 265 248 313 240V460C313 473 302 483 289 483H131C118 483 107 473 107 460V242Z" fill="rgba(197,146,72,0.72)" />
      <rect x="140" y="274" width="140" height="148" rx="4" fill="#18110e" stroke="rgba(223,196,150,0.55)" strokeWidth="1" />
      <text x="210" y="346" textAnchor="middle" fill="#F8F3EA" fontFamily="Georgia,serif" fontSize="26" letterSpacing="8">ELORA</text>
      <text x="210" y="380" textAnchor="middle" fill="#EDE2D1" fontFamily="Arial,sans-serif" fontSize="8" letterSpacing="3">EXTRAIT DE PARFUM</text>
    </svg>
  );
}
