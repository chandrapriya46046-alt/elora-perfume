import { useId, useRef } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import './PerfumeBottleStage.css';

/**
 * Architectural bottle showcase stage with multi-plane 3D scroll choreography
 * and pointer-reactive parallax. Preserves the exact ELORA flacon SVG artwork
 * while separating background halo, inner elixir, crystal shell, and front
 * cap/plaque into perspective-compensated 3D depth planes.
 */
export default function PerfumeBottleStage({ variant = 'hero', engraving = '' }) {
  const stageRef = useRef(null);
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  useScrollProgress(stageRef, variant === 'hero' ? 'hero' : 'compact');

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(nx * 10).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(ny * -8).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  const ids = {
    goldCap: `${uid}-goldCapGrad`,
    goldCollar: `${uid}-goldCollarGrad`,
    crystalShell: `${uid}-crystalShellGrad`,
    elixir: `${uid}-elixirGrad`,
    specularLeft: `${uid}-specularLeft`,
    plaque: `${uid}-plaqueGrad`,
    plaqueStroke: `${uid}-plaqueStroke`,
    pedestalShadow: `${uid}-pedestalShadow`,
    sheen: `${uid}-studioSheen`,
    bottleClip: `${uid}-bottleClip`,
  };

  return (
    <div
      ref={stageRef}
      className={`bottle-stage bottle-stage--${variant}`}
      data-stage="elora-3d-bottle"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
    >
      {/* Background Depth Plane: Ambient studio halo & orbital ring */}
      <div className="bottle-stage__halo" aria-hidden="true" />
      <div className="bottle-stage__ring" aria-hidden="true" />

      {/* GPU-composited floating motion wrapper */}
      <div className="bottle-stage__float">
        {/* Scroll-driven 3D Scrub Container */}
        <div className="bottle-stage__sculpt">
          {/* Pointer-hover Tilt Container */}
          <div className="bottle-stage__tilt">
          {/* Plane 1 (Back): Ground shadow, inner wall, amber elixir & dip tube */}
          <svg
            className="bottle-svg bottle-svg--back"
            viewBox="0 0 420 580"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={ids.elixir} x1="112" y1="230" x2="308" y2="478" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6C38E" stopOpacity="0.52" />
                <stop offset="35%" stopColor="#B8894B" stopOpacity="0.72" />
                <stop offset="75%" stopColor="#6B4720" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#2B1B0C" stopOpacity="0.96" />
              </linearGradient>

              <radialGradient id={ids.pedestalShadow} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D4B483" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#000000" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ground Contact Glow & Shadow */}
            <ellipse cx="210" cy="526" rx="135" ry="20" fill={`url(#${ids.pedestalShadow})`} />
            <ellipse cx="210" cy="518" rx="96" ry="7" fill="rgba(0,0,0,0.9)" />

            {/* Inner Glass Wall Refraction */}
            <path
              d="M124 196 H296 C308 196 318 206 318 218 V462 C318 476 306 488 292 488 H128 C114 488 102 476 102 462 V218 C102 206 112 196 124 196 Z"
              fill="rgba(12, 10, 8, 0.45)"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="0.8"
            />

            {/* Amber Extrait Liquid Chamber */}
            <path
              d="M107 242 C155 236 265 248 313 240 V460 C313 473 302 483 289 483 H131 C118 483 107 473 107 460 V242 Z"
              fill={`url(#${ids.elixir})`}
            />

            {/* Liquid Surface Meniscus Line */}
            <path
              d="M108 242 C160 237 260 247 312 240"
              stroke="rgba(245, 224, 185, 0.58)"
              strokeWidth="1.4"
            />

            {/* Internal Atomizer Dip Tube */}
            <line
              x1="210"
              y1="184"
              x2="210"
              y2="478"
              stroke="rgba(235, 212, 173, 0.28)"
              strokeWidth="2.2"
            />
          </svg>

          {/* Plane 2 (Mid): Crystal outer flacon shell, collar & specular glass pillars */}
          <svg
            className="bottle-svg bottle-svg--mid"
            viewBox="0 0 420 580"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="ELORA Extrait de Parfum luxury sculpted crystal flacon"
          >
            <defs>
              <linearGradient id={ids.goldCollar} x1="168" y1="150" x2="252" y2="184" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7E6138" />
                <stop offset="35%" stopColor="#F1DCBA" />
                <stop offset="65%" stopColor="#B89057" />
                <stop offset="100%" stopColor="#694E2B" />
              </linearGradient>

              <linearGradient id={ids.crystalShell} x1="88" y1="184" x2="332" y2="510" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="18%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="50%" stopColor="rgba(212,180,131,0.06)" />
                <stop offset="85%" stopColor="rgba(255,255,255,0.12)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
              </linearGradient>

              <linearGradient id={ids.specularLeft} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              <linearGradient id={ids.sheen} x1="0" y1="0" x2="1" y2="0.2">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#F5E4C3" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              <clipPath id={ids.bottleClip}>
                <path d="M114 184 H306 C322 184 334 196 334 212 V478 C334 498 318 514 298 514 H122 C102 514 86 498 86 478 V212 C86 196 98 184 114 184 Z" />
              </clipPath>
            </defs>

            {/* Neck & Atomizer Collar */}
            <rect x="169" y="148" width="82" height="28" rx="4" fill={`url(#${ids.goldCollar})`} />
            <rect x="160" y="172" width="100" height="12" rx="3" fill={`url(#${ids.goldCollar})`} />
            <line x1="160" y1="172" x2="260" y2="172" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />

            {/* Outer Beveled Crystal Flacon */}
            <path
              d="M114 184 H306 C322 184 334 196 334 212 V478 C334 498 318 514 298 514 H122 C102 514 86 498 86 478 V212 C86 196 98 184 114 184 Z"
              fill={`url(#${ids.crystalShell})`}
              stroke="rgba(234, 210, 170, 0.35)"
              strokeWidth="1.2"
            />

            {/* Scroll-linked Specular Light Sweep inside Crystal Silhouette */}
            <g clipPath={`url(#${ids.bottleClip})`}>
              <rect
                className="bottle-svg__sheen"
                x="40"
                y="180"
                width="96"
                height="340"
                fill={`url(#${ids.sheen})`}
              />
            </g>

            {/* Thick Crystal Base Refraction */}
            <path
              d="M94 484 H326 C322 501 310 510 296 510 H124 C110 510 98 501 94 484 Z"
              fill="rgba(235, 212, 173, 0.12)"
              stroke="rgba(255, 255, 255, 0.16)"
              strokeWidth="0.8"
            />

            {/* Architectural Left & Right Glass Specular Pillars */}
            <rect x="93" y="200" width="16" height="278" rx="8" fill={`url(#${ids.specularLeft})`} />
            <rect x="315" y="206" width="6" height="266" rx="3" fill="rgba(255, 255, 255, 0.18)" />
            <path d="M104 190 H316" stroke="rgba(255,255,255,0.45)" strokeWidth="1" strokeLinecap="round" />
          </svg>

          {/* Plane 3 (Front): Heavyweight Magnetic Brass Cap & Obsidian-Gold Label Plaque */}
          <svg
            className="bottle-svg bottle-svg--front"
            viewBox="0 0 420 580"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={ids.goldCap} x1="145" y1="42" x2="275" y2="152" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6D5330" />
                <stop offset="22%" stopColor="#EBD4AD" />
                <stop offset="48%" stopColor="#C8A26A" />
                <stop offset="76%" stopColor="#F5E4C3" />
                <stop offset="100%" stopColor="#7C5E36" />
              </linearGradient>

              <linearGradient id={ids.plaque} x1="142" y1="274" x2="278" y2="418" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#141312" />
                <stop offset="50%" stopColor="#09090A" />
                <stop offset="100%" stopColor="#181512" />
              </linearGradient>

              <linearGradient id={ids.plaqueStroke} x1="142" y1="274" x2="278" y2="418" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0D9B5" />
                <stop offset="50%" stopColor="#9C7A49" />
                <stop offset="100%" stopColor="#E5C898" />
              </linearGradient>
            </defs>

            {/* Heavyweight Magnetic Brass Cap */}
            <g>
              <rect x="148" y="44" width="124" height="104" rx="14" fill={`url(#${ids.goldCap})`} />
              {/* Cap Bevel Top Highlight */}
              <rect x="156" y="47" width="108" height="3" rx="1.5" fill="rgba(255,255,255,0.55)" />
              {/* Cap Vertical Fluting Lines */}
              <line x1="176" y1="48" x2="176" y2="144" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <line x1="244" y1="48" x2="244" y2="144" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
              {/* Subtle Engraved Monogram on Cap */}
              <text
                x="210"
                y="102"
                textAnchor="middle"
                fill="#2F2212"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="14"
                letterSpacing="0.35em"
                opacity="0.7"
              >
                E
              </text>
            </g>

            {/* Obsidian & Champagne Gold Label Plaque */}
            <g>
              <rect
                x="140"
                y="274"
                width="140"
                height="148"
                rx="4"
                fill={`url(#${ids.plaque})`}
                stroke={`url(#${ids.plaqueStroke})`}
                strokeWidth="1.15"
              />
              <rect
                x="146"
                y="280"
                width="128"
                height="136"
                rx="2"
                stroke="rgba(212, 180, 131, 0.25)"
                strokeWidth="0.6"
              />

              <text
                x="210"
                y="310"
                textAnchor="middle"
                fill="#D4B483"
                fontFamily="Inter, sans-serif"
                fontSize="7"
                letterSpacing="0.34em"
              >
                MAISON
              </text>

              <text
                x="210"
                y="346"
                textAnchor="middle"
                fill="#F6F1EA"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="26"
                fontWeight="400"
                letterSpacing="0.28em"
              >
                ELORA
              </text>

              <line x1="184" y1="360" x2="236" y2="360" stroke="rgba(212, 180, 131, 0.45)" strokeWidth="0.7" />

              <text
                x="210"
                y="379"
                textAnchor="middle"
                fill="#C9BFAE"
                fontFamily="Inter, sans-serif"
                fontSize="7.5"
                letterSpacing="0.26em"
              >
                EXTRAIT DE PARFUM
              </text>

              <text
                x="210"
                y="402"
                textAnchor="middle"
                fill="#A98653"
                fontFamily="Inter, sans-serif"
                fontSize="6.5"
                letterSpacing="0.28em"
              >
                {engraving ? engraving.toUpperCase() : 'PARIS · 100 ML'}
              </text>
            </g>
          </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
