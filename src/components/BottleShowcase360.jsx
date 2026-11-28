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

/** Normalize an angle to [0, 360) */
const norm = (a) => ((a % 360) + 360) % 360;

/** Returns true if `angle` is within [start, end) with wrap-around */
function inArc(angle, start, end) {
  const a = norm(angle), s = norm(start), e = norm(end);
  if (s <= e) return a >= s && a < e;
  return a >= s || a < e;
}

export default function BottleShowcase360() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const [rotDeg, setRotDeg] = useState(0);
  const [activeCards, setActiveCards] = useState([]);
  const [scrollPct, setScrollPct] = useState(0);
  const [inView, setInView] = useState(false);

  // Touch & pointer drag for manual spin
  const dragRef = useRef({ active: false, startX: 0, startRot: 0 });

  const onScrollUpdate = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const trackH = section.offsetHeight - window.innerHeight;
    if (trackH <= 0) return;
    const pct = Math.min(Math.max(-rect.top / trackH, 0), 1);
    const deg = pct * 360;
    setScrollPct(pct);
    setRotDeg(deg);
    setActiveCards(
      SHOWCASE_CARDS.filter((c) => inArc(deg, c.angle, c.exitAngle)),
    );
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // Show all cards statically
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

  // Pointer / touch drag — adds to rotation without blocking scroll
  const onPointerDown = useCallback((e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
      startRot: rotDeg,
    };
  }, [rotDeg]);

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

  // Progress indicator segments
  const totalDeg = 360;

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="showcase360"
      aria-label="360° Interactive ELORA Perfume Bottle Showcase"
    >
      {/* Sticky viewport frame */}
      <div className="showcase360__sticky">
        {/* Background ambient gradients */}
        <div className="showcase360__bg" aria-hidden="true">
          <div className="showcase360__bg-glow" />
        </div>

        {/* Stage: canvas + floating cards */}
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
          {/* Floating cards — left side */}
          <div className="showcase360__cards showcase360__cards--left">
            {activeCards
              .filter((c) => c.side === 'left')
              .map((card) => (
                <FloatingCard key={card.id} card={card} deg={rotDeg} />
              ))}
          </div>

          {/* 3D Bottle Canvas */}
          <div className="showcase360__bottle-wrap" ref={trackRef}>
            {/* Halo ring */}
            <div className="showcase360__halo" aria-hidden="true" />

            <Suspense fallback={<FlaconSVGFallback />}>
              {inView && (
                <EloraBottle3D
                  rotationDeg={rotDeg}
                  className="showcase360__canvas"
                />
              )}
              {!inView && <FlaconSVGFallback />}
            </Suspense>

            {/* Rotation hint */}
            <div
              className={`showcase360__hint ${scrollPct > 0.03 ? 'is-hidden' : ''}`}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M3 12a9 9 0 1 0 18 0" />
                <path d="M21 12l-3-3m3 3l-3 3" />
              </svg>
              <span>Scroll to rotate</span>
            </div>
          </div>

          {/* Floating cards — right side */}
          <div className="showcase360__cards showcase360__cards--right">
            {activeCards
              .filter((c) => c.side === 'right')
              .map((card) => (
                <FloatingCard key={card.id} card={card} deg={rotDeg} />
              ))}
          </div>
        </div>

        {/* Mobile stacked card dock (single active card below bottle) */}
        <div className="showcase360__mobile-dock">
          {activeCards.slice(0, 1).map((card) => (
            <FloatingCard key={card.id} card={card} deg={rotDeg} mobile />
          ))}
        </div>

        {/* Rotation progress arc */}
        <ProgressArc pct={scrollPct} />

        {/* Scroll indicator */}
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

/* ── Floating Card ─────────────────────────────────────────────── */
function FloatingCard({ card, deg, mobile = false }) {
  const pct = norm(deg - card.angle) / (norm(card.exitAngle - card.angle) || 1);
  const entranceClass = pct < 0.15 ? 'is-entering' : pct > 0.82 ? 'is-exiting' : 'is-visible';

  return (
    <article className={`info-card ${entranceClass} ${mobile ? 'info-card--mobile' : ''}`}>
      {/* Champagne gold connecting line (desktop only) */}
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
      {card.cta && (
        <a href={card.cta.href} className="btn-gold info-card__cta">
          {card.cta.label}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      )}
    </article>
  );
}

/* ── Rotation Progress Arc ────────────────────────────────────── */
function ProgressArc({ pct }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = circ * Math.min(pct, 1);

  return (
    <svg className="showcase360__arc" viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r={r} strokeWidth="1" stroke="rgba(212,180,131,0.14)" fill="none" />
      <circle
        cx="44"
        cy="44"
        r={r}
        strokeWidth="1.4"
        stroke="#D4B483"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={circ / 4}
        style={{ transition: 'stroke-dasharray 0.1s linear' }}
      />
      <circle cx="44" cy="44" r="3.2" fill="#D4B483" opacity="0.6" />
    </svg>
  );
}

/* ── Instant SVG Fallback while WebGL loads ───────────────────── */
function FlaconSVGFallback() {
  return (
    <svg
      className="showcase360__fallback-svg"
      viewBox="0 0 420 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fb-gold" x1="145" y1="42" x2="275" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D5330" />
          <stop offset="48%" stopColor="#C8A26A" />
          <stop offset="100%" stopColor="#7C5E36" />
        </linearGradient>
        <linearGradient id="fb-glass" x1="88" y1="184" x2="332" y2="510" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="50%" stopColor="rgba(212,180,131,0.06)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
        </linearGradient>
        <linearGradient id="fb-elixir" x1="112" y1="230" x2="308" y2="478" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C38E" stopOpacity="0.5" />
          <stop offset="75%" stopColor="#6B4720" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#2B1B0C" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="526" rx="110" ry="16" fill="rgba(212,180,131,0.12)" />
      <rect x="148" y="44" width="124" height="104" rx="14" fill="url(#fb-gold)" />
      <rect x="169" y="148" width="82" height="28" rx="4" fill="url(#fb-gold)" />
      <rect x="160" y="172" width="100" height="12" rx="3" fill="url(#fb-gold)" />
      <path d="M114 184H306C322 184 334 196 334 212V478C334 498 318 514 298 514H122C102 514 86 498 86 478V212C86 196 98 184 114 184Z" fill="url(#fb-glass)" stroke="rgba(234,210,170,0.3)" strokeWidth="1" />
      <path d="M107 242C155 236 265 248 313 240V460C313 473 302 483 289 483H131C118 483 107 473 107 460V242Z" fill="url(#fb-elixir)" />
      <rect x="140" y="274" width="140" height="148" rx="4" fill="#09090a" stroke="rgba(212,180,131,0.5)" strokeWidth="1" />
      <text x="210" y="346" textAnchor="middle" fill="#F6F1EA" fontFamily="Georgia,serif" fontSize="26" letterSpacing="8">ELORA</text>
      <text x="210" y="380" textAnchor="middle" fill="#C9BFAE" fontFamily="Arial,sans-serif" fontSize="8" letterSpacing="3">EXTRAIT DE PARFUM</text>
    </svg>
  );
}
