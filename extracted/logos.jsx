// Animated logo concepts for HumanFirstFinance
// Brand: dark warm-charcoal bg, red emotional accent, cream

const BRAND = {
  bg: 'oklch(0.18 0.012 40)',
  bgDeep: 'oklch(0.13 0.012 40)',
  red: 'oklch(0.62 0.21 27)',
  redDeep: 'oklch(0.52 0.20 27)',
  cream: 'oklch(0.96 0.012 80)',
  creamDim: 'oklch(0.78 0.010 80)'
};

// ---------- Concept 1: Pulse "h" — heartbeat through a serif h ----------
function PulseH() {
  return (
    <div style={c1.frame}>
      <style>{`
        @keyframes hff-pulse-line {
          0%, 100% { stroke-dashoffset: 280; }
          40% { stroke-dashoffset: 0; }
          70% { stroke-dashoffset: -280; }
        }
        @keyframes hff-pulse-dot {
          0%, 35%, 75%, 100% { transform: scale(1); opacity: 0.9; }
          45% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes hff-pulse-glow {
          0%, 100% { opacity: 0.3; }
          45% { opacity: 0.85; }
        }
      `}</style>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
        <text x="100" y="138" textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="148" fill={BRAND.cream} fontStyle="italic">h</text>
        <circle cx="100" cy="100" r="46" fill={BRAND.red}
        style={{ transformOrigin: '100px 100px', animation: 'hff-pulse-glow 2.4s ease-in-out infinite', filter: 'blur(14px)', opacity: 0.4 }} />
        <path d="M 30 110 L 60 110 L 72 86 L 88 130 L 102 96 L 116 118 L 128 110 L 170 110"
        fill="none" stroke={BRAND.red} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="280"
        style={{ animation: 'hff-pulse-line 2.4s ease-in-out infinite' }} />
        <circle cx="170" cy="110" r="3.5" fill={BRAND.red}
        style={{ transformOrigin: '170px 110px', animation: 'hff-pulse-dot 2.4s ease-in-out infinite' }} />
      </svg>
    </div>);

}
const c1 = { frame: { width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' } };

// ---------- Concept 2: Two figures forming a heart ----------
function TwoFigures() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes hff-fig-left {
          0%, 100% { transform: translateX(-6px) rotate(-2deg); }
          50% { transform: translateX(0) rotate(0deg); }
        }
        @keyframes hff-fig-right {
          0%, 100% { transform: translateX(6px) rotate(2deg); }
          50% { transform: translateX(0) rotate(0deg); }
        }
        @keyframes hff-heart-fade {
          0%, 30%, 100% { opacity: 0; transform: scale(0.6); }
          50%, 80% { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
        <g style={{ transformOrigin: '70px 110px', animation: 'hff-fig-left 3.6s ease-in-out infinite' }}>
          <circle cx="70" cy="78" r="14" fill={BRAND.cream} />
          <path d="M 50 140 Q 70 95 90 140 L 90 158 Q 70 162 50 158 Z" fill={BRAND.cream} />
        </g>
        <g style={{ transformOrigin: '130px 110px', animation: 'hff-fig-right 3.6s ease-in-out infinite' }}>
          <circle cx="130" cy="78" r="14" fill={BRAND.creamDim} />
          <path d="M 110 140 Q 130 95 150 140 L 150 158 Q 130 162 110 158 Z" fill={BRAND.creamDim} />
        </g>
        <g style={{ transformOrigin: '100px 60px', animation: 'hff-heart-fade 3.6s ease-in-out infinite' }}>
          <path d="M 100 70 C 96 60 84 58 84 70 C 84 80 100 90 100 90 C 100 90 116 80 116 70 C 116 58 104 60 100 70 Z"
          fill={BRAND.red} />
        </g>
      </svg>
    </div>);

}

// ---------- Concept 3: Concentric rings — "long term value" radiating ----------
function ConcentricRings() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes hff-ring {
          0% { r: 8; opacity: 0; }
          15% { opacity: 0.7; }
          100% { r: 88; opacity: 0; }
        }
      `}</style>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
        <circle cx="100" cy="100" r="14" fill={BRAND.red} />
        <circle cx="100" cy="100" fill="none" stroke={BRAND.red} strokeWidth="1.5"
        style={{ animation: 'hff-ring 3.6s ease-out infinite' }} />
        <circle cx="100" cy="100" fill="none" stroke={BRAND.red} strokeWidth="1.5"
        style={{ animation: 'hff-ring 3.6s ease-out infinite', animationDelay: '1.2s' }} />
        <circle cx="100" cy="100" fill="none" stroke={BRAND.red} strokeWidth="1.5"
        style={{ animation: 'hff-ring 3.6s ease-out infinite', animationDelay: '2.4s' }} />
        <text x="100" y="106" textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="20" fill={BRAND.cream} fontStyle="italic" letterSpacing="0.5">hf</text>
      </svg>
    </div>);

}

// ---------- Concept 4: Breathing dot — minimal, calm ----------
function BreathingDot() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes hff-breath-outer {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.18); opacity: 0.6; }
        }
        @keyframes hff-breath-inner {
          0%, 100% { transform: scale(0.9); }
          50% { transform: scale(1); }
        }
      `}</style>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
        <circle cx="100" cy="100" r="64" fill="none" stroke={BRAND.red} strokeWidth="1"
        style={{ transformOrigin: '100px 100px', animation: 'hff-breath-outer 4s ease-in-out infinite' }} />
        <circle cx="100" cy="100" r="44" fill="none" stroke={BRAND.red} strokeWidth="1.5" opacity="0.6"
        style={{ transformOrigin: '100px 100px', animation: 'hff-breath-outer 4s ease-in-out infinite', animationDelay: '0.3s' }} />
        <circle cx="100" cy="100" r="22" fill={BRAND.red}
        style={{ transformOrigin: '100px 100px', animation: 'hff-breath-inner 4s ease-in-out infinite' }} />
        <circle cx="100" cy="100" r="6" fill={BRAND.cream} />
      </svg>
    </div>);

}

// ---------- Concept 5: Wordmark with red dot drop ----------
function Wordmark() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8%' }}>
      <style>{`
        @keyframes hff-dot-fall {
          0% { transform: translateY(-40px); opacity: 0; }
          15% { opacity: 1; }
          35% { transform: translateY(0); opacity: 1; }
          70% { transform: translateY(0); opacity: 1; }
          85% { transform: translateY(0) scale(1.6); opacity: 0; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
        @keyframes hff-word-fade {
          0%, 20%, 100% { opacity: 0.92; }
          40%, 70% { opacity: 1; }
        }
      `}</style>
      <div style={{ textAlign: 'center', animation: 'hff-word-fade 4s ease-in-out infinite' }}>
        <div style={{
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 700,
          fontSize: 'clamp(24px, 5.2vw, 72px)',
          color: BRAND.cream,
          letterSpacing: '-0.02em',
          lineHeight: 1,
          textTransform: 'lowercase',
          position: 'relative'
        }}>
          human<span style={{ position: 'relative', display: 'inline-block' }}>
            f
            <span style={{
              position: 'absolute', top: '0.06em', left: '0.30em',
              width: '0.16em', height: '0.16em', borderRadius: '50%',
              background: BRAND.red,
              animation: 'hff-dot-fall 4s ease-in-out infinite'
            }}></span>
          </span>irst
        </div>
        <div style={{
          marginTop: 10,
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 400,
          fontSize: 'clamp(8px, 1.3vw, 14px)',
          color: BRAND.creamDim,
          letterSpacing: '0.42em',
          textTransform: 'uppercase'
        }}>finance</div>
      </div>
    </div>);

}

// ---------- Concept 6: Lockup — mark + wordmark, breathing red orb ----------
function Lockup() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5%', padding: '0 6%' }}>
      <style>{`
        @keyframes hff-orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes hff-orb-glow {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.7; }
        }
        @keyframes hff-arc {
          0% { stroke-dashoffset: 220; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -220; }
        }
      `}</style>
      <div style={{ width: '28%', aspectRatio: '1', position: 'relative', flexShrink: 0 }}>
        <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
          <circle cx="50" cy="50" r="34" fill={BRAND.red} opacity="0.5"
          style={{ filter: 'blur(8px)', transformOrigin: '50px 50px', animation: 'hff-orb-glow 3s ease-in-out infinite' }} />
          <circle cx="50" cy="50" r="22" fill={BRAND.red}
          style={{ transformOrigin: '50px 50px', animation: 'hff-orb-pulse 3s ease-in-out infinite' }} />
          <circle cx="50" cy="50" r="38" fill="none" stroke={BRAND.cream} strokeWidth="0.8" opacity="0.5"
          strokeDasharray="220" strokeLinecap="round"
          style={{ animation: 'hff-arc 3s ease-in-out infinite' }} />
        </svg>
      </div>
      <div style={{ textAlign: 'left' }}>
        <div style={{
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 700,
          fontSize: 'clamp(20px, 4.2vw, 56px)',
          color: BRAND.cream,
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          textTransform: 'lowercase'
        }}>humanfirst</div>
        <div style={{
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 400,
          fontSize: 'clamp(8px, 1.4vw, 16px)',
          color: BRAND.creamDim,
          letterSpacing: '0.46em',
          textTransform: 'uppercase',
          marginTop: 8
        }}>finance</div>
      </div>
    </div>);

}

// ---------- Concept 7: HFF square — dot drop on the F ----------
function HFFSquare() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes hff-sq-dot {
          0% { transform: translateY(-32%); opacity: 0; }
          18% { opacity: 1; }
          38% { transform: translateY(0); opacity: 1; }
          72% { transform: translateY(0); opacity: 1; }
          86% { transform: translateY(0) scale(1.8); opacity: 0; }
          100% { transform: translateY(-32%); opacity: 0; }
        }
        @keyframes hff-sq-fade {
          0%, 20%, 100% { opacity: 0.94; }
          50% { opacity: 1; }
        }
      `}</style>
      <div style={{
        fontFamily: "'League Spartan', sans-serif",
        fontWeight: 800,
        fontSize: 'clamp(64px, 30vw, 220px)',
        color: BRAND.cream,
        letterSpacing: '-0.04em',
        lineHeight: 1,
        textTransform: 'lowercase',
        position: 'relative',
        animation: 'hff-sq-fade 3.6s ease-in-out infinite'
      }}>
        h<span style={{ position: 'relative', display: 'inline-block' }}>
          ff
          <span style={{
            position: 'absolute', top: '0.10em', left: '0.50em',
            width: '0.18em', height: '0.18em', borderRadius: '50%',
            background: BRAND.red,
            animation: 'hff-sq-dot 3.6s ease-in-out infinite'
          }}></span>
        </span>
      </div>
    </div>);

}

// ---------- Concept 8: HFF square with breathing orb behind ----------
function HFFOrb() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <style>{`
        @keyframes hff-orb-breathe {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.15); opacity: 0.85; }
        }
        @keyframes hff-orb-arc {
          0% { stroke-dashoffset: 320; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -320; }
        }
      `}</style>
      <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <circle cx="100" cy="100" r="42" fill={BRAND.red} opacity="0.7"
        style={{ filter: 'blur(18px)', transformOrigin: '100px 100px', animation: 'hff-orb-breathe 3.4s ease-in-out infinite' }} />
        <circle cx="100" cy="100" r="54" fill="none" stroke={BRAND.cream} strokeWidth="0.6" opacity="0.4"
        strokeDasharray="320" strokeLinecap="round"
        style={{ animation: 'hff-orb-arc 3.4s ease-in-out infinite' }} />
      </svg>
      <div style={{
        position: 'relative',
        fontFamily: "'League Spartan', sans-serif",
        fontWeight: 700,
        fontSize: 'clamp(48px, 22vw, 160px)',
        color: BRAND.cream,
        letterSpacing: '-0.02em',
        lineHeight: 1
      }}>HFF<span style={{ color: BRAND.red }}>.</span></div>
    </div>);

}

// ---------- Concept 9: HFF stacked monogram with dot pulse ----------
function HFFStacked() {
  return (
    <div style={{ width: '100%', height: '100%', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <style>{`
        @keyframes hff-stack-dot {
          0%, 100% { transform: scale(0.85); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes hff-rule {
          0%, 100% { transform: scaleX(0.4); opacity: 0.3; }
          50% { transform: scaleX(1); opacity: 0.85; }
        }
      `}</style>
      <div style={{ textAlign: 'center', position: 'relative' }}>
        <div style={{
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(56px, 26vw, 190px)',
          color: BRAND.cream,
          letterSpacing: '-0.05em',
          lineHeight: 0.85,
          textTransform: 'lowercase',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.04em'
        }}>
          h
          <span style={{
            display: 'inline-block',
            width: '0.16em',
            height: '0.16em',
            borderRadius: '50%',
            background: BRAND.red,
            transformOrigin: 'center',
            animation: 'hff-stack-dot 2.8s ease-in-out infinite'
          }}></span>
          ff
        </div>
        <div style={{
          margin: '14% auto 0',
          height: 1.5,
          width: '70%',
          background: BRAND.creamDim,
          opacity: 0.5,
          transformOrigin: 'center',
          animation: 'hff-rule 2.8s ease-in-out infinite'
        }}></div>
        <div style={{
          marginTop: '4%',
          fontFamily: "'League Spartan', sans-serif",
          fontWeight: 400,
          fontSize: 'clamp(8px, 2vw, 16px)',
          color: BRAND.creamDim,
          letterSpacing: '0.42em',
          textTransform: 'uppercase'
        }}>human first finance</div>
      </div>
    </div>);

}

Object.assign(window, { PulseH, TwoFigures, ConcentricRings, BreathingDot, Wordmark, Lockup, HFFSquare, HFFOrb, HFFStacked, BRAND });