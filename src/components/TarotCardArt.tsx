import React from "react";
import { getTarotFrontArt, type TarotArtAccent, type TarotMotif } from "../tarotArtData";

interface TarotCardArtProps {
  glyph: string;
  isFaceUp: boolean;
  className?: string;
  name?: string;
  value?: string;
  color?: string;
  cardId?: string;
}

const accentColor: Record<TarotArtAccent | "fallback", string> = {
  gold: "#d4af37",
  fire: "#f59e0b",
  water: "#93c5fd",
  violet: "#c4b5fd",
  shadow: "#b45309",
  fallback: "#d4af37"
};

const motifFromGlyph: Record<string, TarotMotif> = {
  waves: "overflowing-cup",
  flame: "bound-flame",
  moon: "veiled-moon",
  star: "star-pool",
  compass: "open-path"
};

function GeometryLayer({ accent = "#d4af37" }: { accent?: string }) {
  return (
    <g opacity="0.55" stroke={accent} strokeWidth="0.55" fill="none">
      <circle cx="50" cy="50" r="42" opacity="0.35" />
      <circle cx="50" cy="50" r="31" opacity="0.45" strokeDasharray="2.5 4" />
      <path d="M50 8 L86 50 L50 92 L14 50 Z" opacity="0.28" />
      <path d="M50 14 V86 M14 50 H86" opacity="0.28" strokeDasharray="3 5" />
    </g>
  );
}

function BackGeometry() {
  return (
    <svg className="absolute inset-0 h-full w-full text-[#d4af37]" viewBox="0 0 100 150" aria-hidden="true">
      <defs>
        <radialGradient id="card-back-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="rgba(212,175,55,0.18)" />
          <stop offset="72%" stopColor="rgba(88,28,135,0.16)" />
          <stop offset="100%" stopColor="rgba(5,2,8,0)" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="100" height="150" fill="url(#card-back-glow)" />
      <g stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="82" height="132" rx="7" opacity="0.24" strokeWidth="0.7" />
        <rect x="14" y="14" width="72" height="122" rx="5" opacity="0.18" strokeWidth="0.5" strokeDasharray="2 4" />
        <circle cx="50" cy="75" r="31" opacity="0.34" strokeWidth="0.65" />
        <circle cx="50" cy="75" r="22" opacity="0.42" strokeWidth="0.55" strokeDasharray="3 5" />
        <path d="M50 34 L80 75 L50 116 L20 75 Z" opacity="0.32" strokeWidth="0.55" />
        <path d="M50 23 V127 M14 75 H86" opacity="0.25" strokeWidth="0.5" />
        <path d="M41 75a10 10 0 1 0 18 0a10 10 0 1 1-18 0" opacity="0.92" strokeWidth="1" />
        <path d="M50 47l2.4 7.2h7.6l-6.1 4.5l2.3 7.3l-6.2-4.4l-6.2 4.4l2.3-7.3l-6.1-4.5h7.6z" opacity="0.88" strokeWidth="0.75" />
        <path d="M33 33l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z" opacity="0.55" strokeWidth="0.5" />
        <path d="M67 105l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z" opacity="0.55" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

function PathSpark({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M22 76 C34 67 38 55 49 47 C60 39 68 31 77 23" strokeWidth="1.2" />
      <path d="M20 88 H45 M45 88 L53 96" opacity="0.42" strokeWidth="0.8" />
      <path d="M77 23l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z" fill={accent} opacity="0.92" stroke="none" />
      <circle cx="66" cy="32" r="18" opacity="0.28" strokeWidth="0.7" />
    </g>
  );
}

function VeiledMoon({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M34 28 V82 M66 28 V82" opacity="0.7" strokeWidth="1.1" />
      <path d="M39 30 C52 42 52 67 39 79 M61 30 C48 42 48 67 61 79" opacity="0.45" strokeWidth="0.8" />
      <path d="M50 33a16 16 0 1 0 0 32a11 16 0 1 1 0-32z" fill={accent} opacity="0.78" stroke="none" />
      <path d="M28 88 C40 79 60 79 72 88" opacity="0.5" strokeWidth="0.75" />
    </g>
  );
}

function ManifestationBeam({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M50 13 V87" strokeWidth="1.35" />
      <path d="M39 25 C45 18 55 18 61 25 M39 75 C45 82 55 82 61 75" opacity="0.62" strokeWidth="0.85" />
      <circle cx="50" cy="50" r="11" opacity="0.78" strokeWidth="1" />
      <circle cx="50" cy="28" r="5" fill={accent} opacity="0.42" stroke="none" />
      <circle cx="50" cy="72" r="5" fill={accent} opacity="0.24" stroke="none" />
      <path d="M30 50 H41 M59 50 H70" opacity="0.5" strokeWidth="0.8" />
    </g>
  );
}

function FloralBloom({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={deg}
          d="M50 49 C42 37 47 27 50 22 C53 27 58 37 50 49z"
          opacity="0.62"
          strokeWidth="0.9"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="9" fill={accent} opacity="0.24" strokeWidth="0.9" />
      <path d="M28 78 C40 68 60 68 72 78" opacity="0.46" strokeWidth="0.8" />
    </g>
  );
}

function ThroneGeometry({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M31 76 V34 L41 25 H59 L69 34 V76" strokeWidth="1.15" />
      <path d="M37 76 V45 H63 V76 M31 76 H69" opacity="0.78" strokeWidth="1" />
      <path d="M31 82 L42 69 L50 82 L58 69 L69 82" opacity="0.55" strokeWidth="0.85" />
      <path d="M38 34 H62 M42 41 H58" opacity="0.45" strokeWidth="0.75" />
    </g>
  );
}

function RitualGate({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M29 80 V31 H71 V80 M36 80 V40 H64 V80" strokeWidth="1.05" />
      <path d="M25 31 H75 M32 24 H68" opacity="0.64" strokeWidth="0.85" />
      <circle cx="50" cy="55" r="12" opacity="0.72" strokeWidth="0.95" />
      <path d="M50 43 V67 M38 55 H62 M43 48 L57 62 M57 48 L43 62" opacity="0.42" strokeWidth="0.7" />
    </g>
  );
}

function MirroredUnion({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M33 31 C20 48 33 69 50 79 C67 69 80 48 67 31 C59 21 51 31 50 39 C49 31 41 21 33 31z" opacity="0.72" strokeWidth="1" />
      <path d="M35 45 C42 43 46 47 50 54 C54 47 58 43 65 45" opacity="0.55" strokeWidth="0.85" />
      <path d="M50 22 V84" opacity="0.32" strokeDasharray="3 4" strokeWidth="0.7" />
      <circle cx="50" cy="55" r="4" fill={accent} opacity="0.5" stroke="none" />
    </g>
  );
}

function ChariotForces({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M27 72 L50 28 L73 72 Z" opacity="0.82" strokeWidth="1.05" />
      <path d="M50 28 V86 M36 72 C41 62 45 53 50 43 C55 53 59 62 64 72" opacity="0.62" strokeWidth="0.85" />
      <path d="M23 82 C36 74 64 74 77 82" opacity="0.46" strokeWidth="0.8" />
      <path d="M29 54 L17 48 M71 54 L83 48" opacity="0.6" strokeWidth="0.85" />
    </g>
  );
}

function LionSun({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="50" r="20" opacity="0.52" strokeWidth="1" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path key={deg} d="M50 24 V16" opacity="0.5" strokeWidth="0.75" transform={`rotate(${deg} 50 50)`} />
      ))}
      <path d="M39 54 C45 45 55 45 61 54 M42 60 C47 64 53 64 58 60" opacity="0.72" strokeWidth="0.9" />
      <path d="M31 34 C42 27 58 27 69 34" opacity="0.45" strokeWidth="0.8" />
      <path d="M28 80 C40 69 60 69 72 80" opacity="0.35" strokeWidth="0.75" />
      <path d="M35 84 C45 76 55 92 65 84" opacity="0.7" strokeWidth="0.9" />
    </g>
  );
}

function HermitLantern({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M50 20 V34 M41 34 H59 L56 63 H44z" strokeWidth="1.05" />
      <path d="M46 42 H54 V55 H46z" fill={accent} opacity="0.24" strokeWidth="0.8" />
      <path d="M50 63 V84 M35 89 C42 82 58 82 65 89" opacity="0.68" strokeWidth="0.9" />
      <path d="M50 48 L26 38 M50 48 L74 38" opacity="0.28" strokeWidth="0.7" />
    </g>
  );
}

function FortuneWheel({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="50" r="25" opacity="0.8" strokeWidth="1.05" />
      <circle cx="50" cy="50" r="10" opacity="0.62" strokeWidth="0.9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path key={deg} d="M50 25 V40" opacity="0.72" strokeWidth="0.75" transform={`rotate(${deg} 50 50)`} />
      ))}
      <path d="M65 25 C75 35 78 50 72 63" opacity="0.55" strokeWidth="0.9" />
      <path d="M72 63 L69 54 L78 57" fill={accent} opacity="0.55" stroke="none" />
    </g>
  );
}

function JusticeScale({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M50 22 V79 M34 34 H66 M31 34 L23 58 H39z M69 34 L61 58 H77z" strokeWidth="1" />
      <path d="M24 58 H38 M62 58 H76 M40 83 H60" opacity="0.66" strokeWidth="0.9" />
      <circle cx="50" cy="34" r="3" fill={accent} opacity="0.55" stroke="none" />
    </g>
  );
}

function InvertedSuspension({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M50 18 V78" opacity="0.62" strokeWidth="0.95" />
      <path d="M28 25 H72 L50 76 Z" opacity="0.52" strokeWidth="0.9" />
      <path d="M50 35 C43 43 43 56 50 64 C57 56 57 43 50 35z" fill={accent} opacity="0.26" strokeWidth="0.85" />
      <path d="M38 52 H62 M43 70 C48 74 52 74 57 70" opacity="0.56" strokeWidth="0.8" />
    </g>
  );
}

function EclipseThreshold({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M29 82 V38 C29 25 71 25 71 38 V82" opacity="0.72" strokeWidth="1.05" />
      <circle cx="50" cy="48" r="17" opacity="0.58" strokeWidth="0.9" />
      <path d="M43 48a12 12 0 1 0 14 0a9 12 0 1 1-14 0z" fill={accent} opacity="0.28" stroke="none" />
      <path d="M25 70 C39 61 61 61 75 70" opacity="0.45" strokeWidth="0.8" />
      <path d="M32 86 L68 34" opacity="0.66" strokeWidth="0.9" />
    </g>
  );
}

function AlchemyVessels({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M29 39 H45 L42 68 C41 77 33 77 32 68z M55 39 H71 L68 68 C67 77 59 77 58 68z" strokeWidth="1" />
      <path d="M42 45 C49 50 51 58 58 63 M58 45 C51 50 49 58 42 63" opacity="0.75" strokeWidth="0.95" />
      <path d="M31 84 C42 78 58 78 69 84" opacity="0.48" strokeWidth="0.8" />
      <circle cx="50" cy="54" r="4" fill={accent} opacity="0.34" stroke="none" />
    </g>
  );
}

function StarPool({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M50 24l4.1 12.2H67l-10.4 7.6l4 12.2L50 48.5L39.4 56l4-12.2L33 36.2h12.9z" fill={accent} opacity="0.9" stroke="none" />
      <path d="M27 76 C38 70 62 70 73 76 M31 84 C42 79 58 79 69 84 M36 91 C45 88 55 88 64 91" opacity="0.58" strokeWidth="0.85" />
      <path d="M50 57 V70" opacity="0.55" strokeWidth="0.8" />
    </g>
  );
}

function FracturedTower({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M38 81 V32 H62 V81 M34 32 H66" strokeWidth="1" />
      <path d="M54 18 L43 45 H55 L45 77" fill={accent} opacity="0.28" strokeWidth="1.1" />
      <path d="M38 52 L50 48 L62 55 M38 66 L49 61 L62 68" opacity="0.62" strokeWidth="0.85" />
      <path d="M26 84 L38 76 M74 84 L62 76" opacity="0.42" strokeWidth="0.8" />
    </g>
  );
}

function MoonTides({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M49 24a17 17 0 1 0 0 34a11 17 0 1 1 0-34z" fill={accent} opacity="0.66" stroke="none" />
      <path d="M29 72 C38 66 44 78 50 72 C56 66 62 78 71 72 M27 82 C37 76 44 88 50 82 C56 76 63 88 73 82" opacity="0.65" strokeWidth="0.85" />
      <path d="M50 58 C42 66 42 74 50 91 C58 74 58 66 50 58z" opacity="0.38" strokeWidth="0.8" />
    </g>
  );
}

function SolarDisc({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="50" r="18" fill={accent} opacity="0.24" strokeWidth="1" />
      {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg) => (
        <path key={deg} d="M50 19 V29" opacity="0.64" strokeWidth="0.75" transform={`rotate(${deg} 50 50)`} />
      ))}
      <path d="M37 68 C44 74 56 74 63 68" opacity="0.45" strokeWidth="0.8" />
    </g>
  );
}

function AwakeningSignal({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M36 43 L61 31 V69 L36 57z M61 37 C70 43 70 57 61 63" strokeWidth="1" />
      <path d="M69 31 C82 42 82 58 69 69 M76 24 C94 40 94 60 76 76" opacity="0.42" strokeWidth="0.8" />
      <path d="M33 82 C38 72 45 67 50 60 C55 67 62 72 67 82" opacity="0.62" strokeWidth="0.9" />
      <path d="M50 60 V86" opacity="0.45" strokeDasharray="3 4" strokeWidth="0.75" />
    </g>
  );
}

function WorldMandala({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="50" r="27" opacity="0.76" strokeWidth="1" />
      <path d="M50 23 C66 36 66 64 50 77 C34 64 34 36 50 23z" opacity="0.58" strokeWidth="0.85" />
      <path d="M23 50 C36 34 64 34 77 50 C64 66 36 66 23 50z" opacity="0.58" strokeWidth="0.85" />
      <path d="M31 31 C42 25 58 25 69 31 M31 69 C42 75 58 75 69 69" opacity="0.48" strokeWidth="0.75" />
      <circle cx="50" cy="50" r="5" fill={accent} opacity="0.42" stroke="none" />
    </g>
  );
}

function BoundFlame({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="56" r="24" opacity="0.55" strokeWidth="1" />
      <path d="M50 32 C59 45 44 48 56 63 C61 70 55 79 50 82 C43 77 37 69 43 59 C48 51 43 44 50 32z" fill={accent} opacity="0.42" strokeWidth="1" />
      <path d="M26 82 C36 72 64 72 74 82 M29 89 C38 80 62 80 71 89" opacity="0.48" strokeWidth="0.85" />
      <path d="M26 57 C34 49 38 49 44 55 M56 55 C62 49 66 49 74 57" opacity="0.72" strokeWidth="1.15" />
      <path d="M22 39 L37 50 M78 39 L63 50" opacity="0.45" strokeWidth="0.8" />
    </g>
  );
}

function OverflowingCup({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <path d="M34 43 H66 L61 76 C59 85 41 85 39 76z" opacity="0.82" strokeWidth="1.15" />
      <path d="M39 76 H61 M44 86 H56" opacity="0.7" strokeWidth="0.9" />
      <path d="M37 38 C45 33 55 33 63 38" opacity="0.6" strokeWidth="0.85" />
      <path d="M50 34 C49 47 42 48 42 57 C42 64 47 67 50 68 C53 67 58 64 58 57 C58 48 51 47 50 34z" fill={accent} opacity="0.32" strokeWidth="0.75" />
      <path d="M27 92 C39 86 61 86 73 92 M32 99 C42 95 58 95 68 99" opacity="0.5" strokeWidth="0.8" />
    </g>
  );
}

function SolarFlame({ accent }: { accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="55" r="27" opacity="0.42" strokeWidth="0.85" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <path key={deg} d="M50 18 V27" opacity="0.58" strokeWidth="0.8" transform={`rotate(${deg} 50 55)`} />
      ))}
      <path d="M50 31 C62 48 43 52 58 68 C64 75 57 85 50 90 C41 83 36 74 43 62 C49 52 42 43 50 31z" fill={accent} opacity="0.36" strokeWidth="1.1" />
      <path d="M50 90 V102 M42 102 H58" opacity="0.75" strokeWidth="1.05" />
      <path d="M33 74 C42 68 58 68 67 74" opacity="0.45" strokeWidth="0.8" />
    </g>
  );
}

function SparkGlyph({ x, y, scale = 1, opacity = 0.88 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <path
      d={`M${x} ${y - 5 * scale}l${1.7 * scale} ${3.3 * scale}l${3.8 * scale} ${1.7 * scale}l-${3.8 * scale} ${1.7 * scale}l-${1.7 * scale} ${3.3 * scale}l-${1.7 * scale}-${3.3 * scale}l-${3.8 * scale}-${1.7 * scale}l${3.8 * scale}-${1.7 * scale}z`}
      fill="currentColor"
      opacity={opacity}
      stroke="none"
    />
  );
}

function FlameSeed({ x, y, scale = 1, opacity = 0.42 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <path
      d={`M${x} ${y - 15 * scale} C${x + 9 * scale} ${y - 2 * scale} ${x - 7 * scale} ${y + 2 * scale} ${x + 5 * scale} ${y + 13 * scale} C${x + 11 * scale} ${y + 19 * scale} ${x + 4 * scale} ${y + 27 * scale} ${x} ${y + 30 * scale} C${x - 8 * scale} ${y + 22 * scale} ${x - 12 * scale} ${y + 14 * scale} ${x - 6 * scale} ${y + 5 * scale} C${x - 1 * scale} ${y - 3 * scale} ${x - 6 * scale} ${y - 8 * scale} ${x} ${y - 15 * scale}z`}
      fill="currentColor"
      opacity={opacity}
      strokeWidth="0.8"
    />
  );
}

function CrownGlyph({ x, y, scale = 1, opacity = 0.78 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <path
      d={`M${x - 9 * scale} ${y + 4 * scale} L${x - 6 * scale} ${y - 4 * scale} L${x} ${y + 1 * scale} L${x + 6 * scale} ${y - 4 * scale} L${x + 9 * scale} ${y + 4 * scale} Z`}
      opacity={opacity}
      strokeWidth="0.85"
    />
  );
}

function WandRod({
  x,
  y,
  size = 44,
  angle = 0,
  opacity = 0.82,
  crowned = false,
  ember = false
}: {
  x: number;
  y: number;
  size?: number;
  angle?: number;
  opacity?: number;
  crowned?: boolean;
  ember?: boolean;
}) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`} opacity={opacity}>
      <path d={`M${x} ${y + size / 2} L${x} ${y - size / 2}`} strokeWidth="1.25" />
      <path d={`M${x - 3} ${y + size / 8} H${x + 3} M${x - 3} ${y - size / 8} H${x + 3}`} opacity="0.42" strokeWidth="0.65" />
      <circle cx={x} cy={y - size / 2} r="2" fill="currentColor" opacity="0.45" stroke="none" />
      {crowned && <CrownGlyph x={x} y={y - size / 2 - 8} />}
      {ember && <FlameSeed x={x} y={y - size / 2 + 1} scale={0.34} opacity={0.5} />}
    </g>
  );
}

function CupShape({
  x,
  y,
  scale = 1,
  tilt = 0,
  opacity = 0.82,
  filled = false,
  spilled = false
}: {
  x: number;
  y: number;
  scale?: number;
  tilt?: number;
  opacity?: number;
  filled?: boolean;
  spilled?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`} opacity={opacity}>
      <path d="M-10 -9 H10 L7 11 C6 17 -6 17 -7 11 Z" strokeWidth="1" fill={filled ? "currentColor" : "none"} fillOpacity="0.16" />
      <path d="M-6 12 H6 M-4 18 H4" opacity="0.68" strokeWidth="0.8" />
      {spilled && <path d="M10 4 C18 5 21 11 25 15 M13 10 C18 13 21 17 24 22" opacity="0.58" strokeWidth="0.75" />}
    </g>
  );
}

function WandsMotif({ motif, accent }: { motif: TarotMotif; accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: accent }}>
      <GeometryLayer accent={accent} />
      {motif === "wands-ace" && (
        <>
          <WandRod x={50} y={58} size={58} ember />
          <FlameSeed x={50} y={29} scale={0.6} />
          <circle cx="50" cy="51" r="24" opacity="0.32" strokeWidth="0.75" />
        </>
      )}
      {motif === "wands-two" && (
        <>
          <WandRod x={38} y={55} size={50} angle={-18} />
          <WandRod x={62} y={55} size={50} angle={18} />
          <path d="M24 73 C37 64 63 64 76 73" opacity="0.55" strokeWidth="0.8" />
          <circle cx="50" cy="45" r="19" opacity="0.24" strokeWidth="0.7" />
        </>
      )}
      {motif === "wands-three" && (
        <>
          {[36, 50, 64].map((x, index) => (
            <WandRod key={x} x={x} y={58 - index * 4} size={44 + index * 7} ember={index === 1} />
          ))}
          <path d="M26 82 C38 70 62 70 74 82" opacity="0.52" strokeWidth="0.85" />
          <path d="M33 31 C43 23 57 23 67 31" opacity="0.36" strokeWidth="0.7" />
        </>
      )}
      {motif === "wands-four" && (
        <>
          {[32, 43, 57, 68].map((x) => (
            <WandRod key={x} x={x} y={57} size={45} ember />
          ))}
          <path d="M29 39 C39 31 61 31 71 39 M31 76 H69" opacity="0.62" strokeWidth="0.9" />
          <path d="M36 42 C43 48 57 48 64 42" opacity="0.42" strokeWidth="0.75" />
        </>
      )}
      {motif === "wands-five" && (
        <>
          <WandRod x={50} y={54} size={58} angle={58} opacity={0.82} />
          <WandRod x={50} y={54} size={58} angle={-58} opacity={0.82} />
          <WandRod x={50} y={54} size={52} angle={18} opacity={0.72} />
          <WandRod x={50} y={54} size={52} angle={-18} opacity={0.72} />
          <WandRod x={50} y={54} size={47} angle={90} opacity={0.68} />
          <SparkGlyph x={50} y={54} scale={1.2} opacity={0.45} />
        </>
      )}
      {motif === "wands-six" && (
        <>
          <WandRod x={50} y={58} size={58} crowned ember />
          <path d="M32 70 C28 52 35 39 45 31 M68 70 C72 52 65 39 55 31" opacity="0.58" strokeWidth="0.8" />
          <path d="M35 83 C44 76 56 76 65 83" opacity="0.45" strokeWidth="0.75" />
          <SparkGlyph x={50} y={21} scale={0.9} opacity={0.66} />
        </>
      )}
      {motif === "wands-seven" && (
        <>
          <WandRod x={50} y={50} size={61} crowned opacity={0.9} />
          {[
            "M18 76 L42 62",
            "M22 60 L43 54",
            "M26 42 L44 48",
            "M82 76 L58 62",
            "M78 60 L57 54",
            "M74 42 L56 48"
          ].map((d) => (
            <path key={d} d={d} opacity="0.62" strokeWidth="1" />
          ))}
          <path d="M30 82 H70 L61 72 H39z" opacity="0.45" strokeWidth="0.8" />
        </>
      )}
      {motif === "wands-eight" && (
        <>
          {Array.from({ length: 8 }, (_, index) => (
            <path key={index} d={`M${18 + index * 5} ${32 + index * 5} L${53 + index * 5} ${18 + index * 5}`} opacity="0.72" strokeWidth="1.05" />
          ))}
          <path d="M24 79 C39 70 61 70 76 79" opacity="0.34" strokeWidth="0.75" />
          <SparkGlyph x={77} y={25} scale={0.75} opacity={0.55} />
        </>
      )}
      {motif === "wands-nine" && (
        <>
          {Array.from({ length: 9 }, (_, index) => (
            <WandRod key={index} x={22 + index * 7} y={61} size={33} opacity={index === 4 ? 0.9 : 0.55} ember={index === 4} />
          ))}
          <path d="M18 80 H82 M26 88 C38 82 62 82 74 88" opacity="0.5" strokeWidth="0.8" />
          <FlameSeed x={50} y={45} scale={0.34} opacity={0.34} />
        </>
      )}
      {motif === "wands-ten" && (
        <>
          {Array.from({ length: 10 }, (_, index) => (
            <WandRod key={index} x={37 + index * 3} y={57} size={55} angle={-23 + index * 5} opacity={0.58 + index * 0.025} />
          ))}
          <path d="M27 83 C38 92 62 92 73 83" opacity="0.56" strokeWidth="0.95" />
          <path d="M33 33 C43 42 57 42 67 33" opacity="0.26" strokeWidth="0.75" />
        </>
      )}
      {motif === "wands-page" && (
        <>
          <WandRod x={47} y={59} size={44} ember />
          <path d="M57 39 C66 46 65 59 56 66" opacity="0.48" strokeWidth="0.8" />
          <SparkGlyph x={57} y={29} scale={1.25} opacity={0.84} />
          <path d="M31 80 C40 73 58 73 67 80" opacity="0.42" strokeWidth="0.8" />
        </>
      )}
      {motif === "wands-knight" && (
        <>
          <WandRod x={51} y={53} size={60} angle={-52} ember opacity={0.9} />
          <FlameSeed x={36} y={66} scale={0.42} opacity={0.34} />
          <path d="M21 75 C39 65 57 52 78 31 M23 84 C43 75 62 62 83 43" opacity="0.48" strokeWidth="0.9" />
          <path d="M67 30 L79 28 L72 38" opacity="0.7" strokeWidth="0.9" />
        </>
      )}
      {motif === "wands-queen" && (
        <>
          <circle cx="50" cy="55" r="26" opacity="0.42" strokeWidth="0.85" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path key={deg} d="M50 23 V31" opacity="0.52" strokeWidth="0.75" transform={`rotate(${deg} 50 55)`} />
          ))}
          <FlameSeed x={50} y={44} scale={0.58} opacity={0.38} />
          <path d="M37 76 C45 68 55 68 63 76 M42 84 H58" opacity="0.65" strokeWidth="0.9" />
          <CrownGlyph x={50} y={30} scale={0.78} opacity={0.66} />
        </>
      )}
      {motif === "wands-king" && (
        <>
          <WandRod x={50} y={58} size={66} crowned ember opacity={0.92} />
          <circle cx="50" cy="50" r="23" opacity="0.36" strokeWidth="0.8" />
          <path d="M31 73 L50 28 L69 73 M35 82 H65" opacity="0.62" strokeWidth="0.9" />
          <path d="M42 44 H58 M39 52 H61" opacity="0.38" strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

function CupsMotif({ motif, accent }: { motif: TarotMotif; accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: accent }}>
      {motif !== "cups-ace" && <GeometryLayer accent={accent} />}
      {motif === "cups-ace" && <OverflowingCup accent={accent} />}
      {motif === "cups-two" && (
        <>
          <CupShape x={36} y={56} scale={0.86} filled />
          <CupShape x={64} y={56} scale={0.86} filled />
          <path d="M35 41 C43 31 57 31 65 41 M42 47 C48 53 52 53 58 47" opacity="0.68" strokeWidth="0.9" />
          <circle cx="50" cy="45" r="3" fill="currentColor" opacity="0.42" stroke="none" />
        </>
      )}
      {motif === "cups-three" && (
        <>
          <CupShape x={50} y={35} scale={0.72} filled />
          <CupShape x={35} y={64} scale={0.72} filled />
          <CupShape x={65} y={64} scale={0.72} filled />
          <circle cx="50" cy="55" r="27" opacity="0.38" strokeWidth="0.75" />
          <path d="M31 78 C41 85 59 85 69 78" opacity="0.42" strokeWidth="0.8" />
        </>
      )}
      {motif === "cups-four" && (
        <>
          {[34, 50, 66].map((x) => (
            <CupShape key={x} x={x} y={71} scale={0.58} opacity={0.5} />
          ))}
          <CupShape x={50} y={45} scale={0.92} filled opacity={0.9} />
          <path d="M34 38 C43 30 57 30 66 38" opacity="0.26" strokeWidth="0.75" />
          <path d="M29 83 H71" opacity="0.32" strokeWidth="0.75" />
        </>
      )}
      {motif === "cups-five" && (
        <>
          <CupShape x={35} y={67} scale={0.65} tilt={-70} spilled opacity={0.68} />
          <CupShape x={48} y={72} scale={0.62} tilt={58} spilled opacity={0.58} />
          <CupShape x={64} y={58} scale={0.7} filled opacity={0.78} />
          <CupShape x={76} y={58} scale={0.58} opacity={0.62} />
          <path d="M22 86 C34 80 66 80 78 86" opacity="0.42" strokeWidth="0.8" />
          <path d="M28 78 C35 82 43 84 52 82" opacity="0.38" strokeWidth="0.7" />
        </>
      )}
      {motif === "cups-six" && (
        <>
          <CupShape x={36} y={59} scale={0.78} filled />
          <CupShape x={64} y={59} scale={0.78} filled />
          <path d="M38 43 C45 35 55 35 62 43 M38 43 C45 51 55 51 62 43" opacity="0.58" strokeWidth="0.85" />
          {[36, 64].map((x) => (
            <SparkGlyph key={x} x={x} y={42} scale={0.7} opacity={0.6} />
          ))}
          <path d="M28 82 C39 74 61 74 72 82" opacity="0.38" strokeWidth="0.75" />
        </>
      )}
      {motif === "cups-seven" && (
        <>
          {[
            [50, 29],
            [33, 42],
            [67, 42],
            [27, 63],
            [50, 60],
            [73, 63],
            [50, 81]
          ].map(([x, y], index) => (
            <g key={`${x}-${y}`}>
              <CupShape x={x} y={y} scale={0.42} opacity={0.54 + index * 0.04} filled={index % 2 === 0} />
              <circle cx={x} cy={y - 10} r={2.3} opacity="0.28" fill="currentColor" stroke="none" />
            </g>
          ))}
          <path d="M25 51 C39 35 61 35 75 51 M29 74 C41 66 59 66 71 74" opacity="0.24" strokeWidth="0.7" />
        </>
      )}
      {motif === "cups-eight" && (
        <>
          {Array.from({ length: 8 }, (_, index) => (
            <CupShape key={index} x={29 + (index % 4) * 9} y={73 - Math.floor(index / 4) * 16} scale={0.37} opacity={0.58} />
          ))}
          <path d="M26 88 C45 69 58 49 76 28" opacity="0.7" strokeWidth="1" />
          <path d="M72 28a8 8 0 1 0 0 16a5.5 8 0 1 1 0-16z" fill="currentColor" opacity="0.28" stroke="none" />
          <path d="M61 50 L75 35 L75 47" opacity="0.48" strokeWidth="0.8" />
        </>
      )}
      {motif === "cups-nine" && (
        <>
          {Array.from({ length: 9 }, (_, index) => {
            const x = 22 + index * 7;
            const y = 64 - Math.sin((index / 8) * Math.PI) * 22;
            return <CupShape key={index} x={x} y={y} scale={0.36} opacity={0.58 + index * 0.025} filled={index === 4} />;
          })}
          <path d="M23 78 C37 70 63 70 77 78 M31 87 C42 82 58 82 69 87" opacity="0.48" strokeWidth="0.8" />
        </>
      )}
      {motif === "cups-ten" && (
        <>
          {Array.from({ length: 10 }, (_, index) => {
            const x = 20 + index * 6.7;
            const y = 67 - Math.sin((index / 9) * Math.PI) * 30;
            return <CupShape key={index} x={x} y={y} scale={0.32} opacity={0.58} filled={index % 3 === 0} />;
          })}
          <path d="M18 72 C33 35 67 35 82 72 M24 79 C37 49 63 49 76 79" opacity="0.42" strokeWidth="0.75" />
          <path d="M34 86 C43 80 57 80 66 86" opacity="0.32" strokeWidth="0.7" />
        </>
      )}
      {motif === "cups-page" && (
        <>
          <CupShape x={50} y={61} scale={0.9} filled />
          <SparkGlyph x={50} y={35} scale={1.18} opacity={0.78} />
          <path d="M42 44 C49 39 51 39 58 44 M36 82 C45 76 55 76 64 82" opacity="0.44" strokeWidth="0.8" />
          <circle cx="50" cy="47" r="14" opacity="0.28" strokeWidth="0.7" />
        </>
      )}
      {motif === "cups-knight" && (
        <>
          <CupShape x={49} y={55} scale={0.84} tilt={-22} filled />
          <path d="M23 76 C39 62 55 48 77 38 M27 86 C45 73 61 61 82 51" opacity="0.52" strokeWidth="0.9" />
          <path d="M65 38 L78 36 L70 47" opacity="0.5" strokeWidth="0.8" />
          <circle cx="39" cy="66" r="3" fill="currentColor" opacity="0.22" stroke="none" />
        </>
      )}
      {motif === "cups-queen" && (
        <>
          <CupShape x={50} y={58} scale={0.96} filled opacity={0.9} />
          <path d="M31 77 C39 63 61 63 69 77 M34 86 H66" opacity="0.62" strokeWidth="0.9" />
          <path d="M50 24a13 13 0 1 0 0 26a8 13 0 1 1 0-26z" fill="currentColor" opacity="0.28" stroke="none" />
          <path d="M36 40 C44 32 56 32 64 40" opacity="0.45" strokeWidth="0.75" />
          <CrownGlyph x={50} y={41} scale={0.64} opacity={0.5} />
        </>
      )}
      {motif === "cups-king" && (
        <>
          <CupShape x={50} y={42} scale={0.88} filled opacity={0.9} />
          <path d="M50 57 V76 M37 76 H63" opacity="0.76" strokeWidth="1" />
          <path d="M24 80 C34 73 42 87 50 80 C58 73 66 87 76 80 M27 90 C37 84 44 96 50 90 C56 84 63 96 73 90" opacity="0.58" strokeWidth="0.85" />
          <path d="M33 30 H67 M38 24 H62" opacity="0.38" strokeWidth="0.7" />
          <circle cx="50" cy="42" r="24" opacity="0.28" strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

function BladeShape({
  x,
  y,
  size = 48,
  angle = 0,
  opacity = 0.82
}: {
  x: number;
  y: number;
  size?: number;
  angle?: number;
  opacity?: number;
}) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`} opacity={opacity}>
      <path
        d={`M${x} ${y - size / 2} L${x - 3.3} ${y + size / 2 - 5} L${x} ${y + size / 2 + 4} L${x + 3.3} ${y + size / 2 - 5} Z`}
        fill="currentColor"
        fillOpacity="0.12"
        strokeWidth="0.95"
      />
      <path d={`M${x} ${y - size / 2 + 5} V${y + size / 2 - 5}`} opacity="0.5" strokeWidth="0.55" />
      <path d={`M${x - 6} ${y + size / 2 - 4} H${x + 6}`} opacity="0.75" strokeWidth="0.85" />
    </g>
  );
}

function CoinSeal({
  x,
  y,
  r = 7,
  opacity = 0.82,
  filled = false
}: {
  x: number;
  y: number;
  r?: number;
  opacity?: number;
  filled?: boolean;
}) {
  const points = Array.from({ length: 5 }, (_, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 5;
    return [x + Math.cos(angle) * r * 0.72, y + Math.sin(angle) * r * 0.72];
  });
  const starOrder = [0, 2, 4, 1, 3, 0];
  const starPath = starOrder
    .map((pointIndex, index) => `${index === 0 ? "M" : "L"}${points[pointIndex][0].toFixed(2)} ${points[pointIndex][1].toFixed(2)}`)
    .join(" ");

  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={filled ? "currentColor" : "none"} fillOpacity="0.14" strokeWidth="0.85" />
      <circle cx={x} cy={y} r={r * 0.62} opacity="0.42" strokeWidth="0.55" />
      <path d={starPath} opacity="0.76" strokeWidth="0.6" />
    </g>
  );
}

function SwordsMotif({ motif, accent }: { motif: TarotMotif; accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: accent }}>
      <GeometryLayer accent={accent} />
      {motif === "swords-ace" && (
        <>
          <BladeShape x={50} y={54} size={64} opacity={0.92} />
          <path d="M50 12 V88 M35 28 C43 20 57 20 65 28 M35 80 C43 88 57 88 65 80" opacity="0.45" strokeWidth="0.8" />
          <SparkGlyph x={50} y={19} scale={0.8} opacity={0.62} />
        </>
      )}
      {motif === "swords-two" && (
        <>
          <BladeShape x={50} y={54} size={56} angle={-45} />
          <BladeShape x={50} y={54} size={56} angle={45} />
          <circle cx="50" cy="54" r="22" opacity="0.26" strokeWidth="0.75" />
          <path d="M30 78 C40 70 60 70 70 78" opacity="0.38" strokeWidth="0.75" />
        </>
      )}
      {motif === "swords-three" && (
        <>
          <path d="M35 37 C25 50 36 67 50 77 C64 67 75 50 65 37 C58 29 51 38 50 44 C49 38 42 29 35 37z" opacity="0.52" strokeWidth="0.9" />
          <BladeShape x={50} y={54} size={62} opacity={0.88} />
          <BladeShape x={42} y={56} size={48} angle={-28} opacity={0.72} />
          <BladeShape x={58} y={56} size={48} angle={28} opacity={0.72} />
          <path d="M39 63 L47 57 L52 66 L62 56" opacity="0.54" strokeWidth="0.8" />
        </>
      )}
      {motif === "swords-four" && (
        <>
          <path d="M28 34 H72 V73 H28 Z" opacity="0.34" strokeWidth="0.75" />
          <BladeShape x={50} y={55} size={50} angle={90} opacity={0.9} />
          {[36, 50, 64].map((x) => (
            <BladeShape key={x} x={x} y={39} size={27} opacity={0.42} />
          ))}
          <path d="M33 79 H67" opacity="0.42" strokeWidth="0.8" />
        </>
      )}
      {motif === "swords-five" && (
        <>
          <BladeShape x={40} y={57} size={56} angle={-32} opacity={0.84} />
          <BladeShape x={54} y={53} size={48} angle={-10} opacity={0.68} />
          <BladeShape x={67} y={61} size={42} angle={35} opacity={0.58} />
          <BladeShape x={31} y={72} size={30} angle={82} opacity={0.5} />
          <BladeShape x={72} y={34} size={28} angle={-75} opacity={0.48} />
          <path d="M23 82 C36 73 61 78 77 67" opacity="0.36" strokeWidth="0.8" />
        </>
      )}
      {motif === "swords-six" && (
        <>
          {Array.from({ length: 6 }, (_, index) => (
            <BladeShape key={index} x={28 + index * 9} y={51} size={36} opacity={0.56 + index * 0.04} />
          ))}
          <path d="M22 75 C32 68 41 82 50 75 C59 68 68 82 78 75 M25 84 C35 78 43 90 50 84 C57 78 65 90 75 84" opacity="0.55" strokeWidth="0.8" />
          <path d="M31 66 C43 58 57 58 69 66" opacity="0.34" strokeWidth="0.7" />
        </>
      )}
      {motif === "swords-seven" && (
        <>
          <path d="M24 77 C39 65 57 50 78 30" opacity="0.58" strokeWidth="1" strokeDasharray="4 5" />
          {Array.from({ length: 7 }, (_, index) => (
            <BladeShape key={index} x={31 + index * 7} y={66 - index * 5} size={26} angle={-52} opacity={0.45 + index * 0.05} />
          ))}
          <path d="M64 32 L78 30 L72 43" opacity="0.46" strokeWidth="0.8" />
          <circle cx="34" cy="74" r="9" opacity="0.18" strokeWidth="0.7" />
        </>
      )}
      {motif === "swords-eight" && (
        <>
          <path d="M33 31 H67 V81 H33 Z" opacity="0.3" strokeWidth="0.75" />
          {[30, 36, 43, 57, 64, 70].map((x, index) => (
            <BladeShape key={x} x={x} y={57} size={48} angle={index % 2 === 0 ? 0 : 180} opacity={0.55} />
          ))}
          <BladeShape x={39} y={57} size={41} angle={90} opacity={0.44} />
          <BladeShape x={61} y={57} size={41} angle={90} opacity={0.44} />
          <circle cx="50" cy="57" r="7" fill="currentColor" opacity="0.14" stroke="none" />
        </>
      )}
      {motif === "swords-nine" && (
        <>
          {Array.from({ length: 9 }, (_, index) => (
            <BladeShape key={index} x={22 + index * 7} y={32 + index * 4} size={30} opacity={0.5 + index * 0.04} />
          ))}
          <path d="M30 82 C40 72 60 72 70 82" opacity="0.42" strokeWidth="0.8" />
          <path d="M38 25 C45 18 55 18 62 25" opacity="0.28" strokeWidth="0.7" />
          <circle cx="50" cy="66" r="14" opacity="0.16" strokeWidth="0.7" />
        </>
      )}
      {motif === "swords-ten" && (
        <>
          {Array.from({ length: 10 }, (_, index) => (
            <BladeShape key={index} x={24 + index * 5.8} y={62 + Math.sin(index) * 6} size={35} angle={73 + index * 4} opacity={0.48 + index * 0.03} />
          ))}
          <path d="M20 83 C36 77 64 77 80 83 M31 90 H69" opacity="0.48" strokeWidth="0.85" />
          <path d="M27 35 C40 43 60 43 73 35" opacity="0.2" strokeWidth="0.7" />
        </>
      )}
      {motif === "swords-page" && (
        <>
          <BladeShape x={50} y={57} size={58} opacity={0.9} />
          <path d="M29 42 C40 32 60 32 71 42 M26 55 C37 47 63 47 74 55 M33 76 C43 70 57 70 67 76" opacity="0.45" strokeWidth="0.75" />
          <SparkGlyph x={61} y={31} scale={0.7} opacity={0.5} />
        </>
      )}
      {motif === "swords-knight" && (
        <>
          <BladeShape x={50} y={54} size={64} angle={-58} opacity={0.9} />
          <path d="M18 78 C36 63 56 47 81 29 M21 88 C42 74 61 60 84 46" opacity="0.55" strokeWidth="0.9" />
          <path d="M68 28 L82 27 L74 39" opacity="0.68" strokeWidth="0.9" />
          <circle cx="38" cy="66" r="4" fill="currentColor" opacity="0.16" stroke="none" />
        </>
      )}
      {motif === "swords-queen" && (
        <>
          <BladeShape x={50} y={56} size={60} opacity={0.92} />
          <CrownGlyph x={50} y={23} scale={0.7} opacity={0.6} />
          <path d="M34 76 C42 68 58 68 66 76 M37 83 H63" opacity="0.55" strokeWidth="0.85" />
          <path d="M31 45 H69 M38 36 H62" opacity="0.32" strokeWidth="0.7" />
          <circle cx="50" cy="53" r="23" opacity="0.24" strokeWidth="0.75" />
        </>
      )}
      {motif === "swords-king" && (
        <>
          <BladeShape x={50} y={55} size={66} opacity={0.94} />
          <path d="M27 75 L50 23 L73 75 Z M34 82 H66" opacity="0.62" strokeWidth="0.9" />
          <path d="M27 50 H73 M50 23 V88" opacity="0.34" strokeDasharray="3 4" strokeWidth="0.7" />
          <CrownGlyph x={50} y={25} scale={0.78} opacity={0.58} />
          <circle cx="50" cy="55" r="27" opacity="0.22" strokeWidth="0.75" />
        </>
      )}
    </g>
  );
}

function PentaclesMotif({ motif, accent }: { motif: TarotMotif; accent: string }) {
  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: accent }}>
      <GeometryLayer accent={accent} />
      {motif === "pentacles-ace" && (
        <>
          <CoinSeal x={50} y={52} r={18} opacity={0.92} filled />
          <path d="M50 70 V86 M40 85 H60 M32 77 C41 70 59 70 68 77" opacity="0.48" strokeWidth="0.8" />
          <SparkGlyph x={50} y={25} scale={0.8} opacity={0.5} />
        </>
      )}
      {motif === "pentacles-two" && (
        <>
          <CoinSeal x={36} y={50} r={11} opacity={0.84} />
          <CoinSeal x={64} y={50} r={11} opacity={0.84} />
          <path d="M36 50 C36 28 64 28 64 50 C64 72 36 72 36 50z" opacity="0.64" strokeWidth="0.95" />
          <path d="M28 77 C39 70 61 70 72 77" opacity="0.36" strokeWidth="0.75" />
        </>
      )}
      {motif === "pentacles-three" && (
        <>
          <CoinSeal x={50} y={32} r={9} opacity={0.78} />
          <CoinSeal x={33} y={67} r={9} opacity={0.78} />
          <CoinSeal x={67} y={67} r={9} opacity={0.78} />
          <path d="M50 41 L33 58 H67 Z M30 80 H70" opacity="0.56" strokeWidth="0.85" />
          <path d="M39 56 H61" opacity="0.34" strokeWidth="0.7" />
        </>
      )}
      {motif === "pentacles-four" && (
        <>
          {[
            [35, 39],
            [65, 39],
            [35, 69],
            [65, 69]
          ].map(([x, y]) => (
            <CoinSeal key={`${x}-${y}`} x={x} y={y} r={8} opacity={0.78} filled />
          ))}
          <path d="M35 39 H65 V69 H35 Z M42 46 H58 V62 H42 Z" opacity="0.56" strokeWidth="0.85" />
          <circle cx="50" cy="54" r="5" fill="currentColor" opacity="0.16" stroke="none" />
        </>
      )}
      {motif === "pentacles-five" && (
        <>
          {[
            [31, 40],
            [55, 35],
            [72, 55],
            [40, 67],
            [59, 80]
          ].map(([x, y], index) => (
            <CoinSeal key={`${x}-${y}`} x={x} y={y} r={5.6} opacity={0.38 + index * 0.05} />
          ))}
          <path d="M25 84 V52 C25 41 75 41 75 52 V84 M31 84 H69" opacity="0.28" strokeWidth="0.75" />
          <path d="M33 90 C43 85 57 85 67 90" opacity="0.34" strokeWidth="0.7" />
        </>
      )}
      {motif === "pentacles-six" && (
        <>
          <path d="M50 24 V78 M33 37 H67 M31 37 L23 59 H39z M69 37 L61 59 H77z" opacity="0.62" strokeWidth="0.9" />
          {[29, 36, 64, 71, 45, 55].map((x, index) => (
            <CoinSeal key={index} x={x} y={index < 2 ? 61 : index < 4 ? 61 : 82} r={4.8} opacity={0.56 + index * 0.04} filled={index >= 4} />
          ))}
          <circle cx="50" cy="37" r="3" fill="currentColor" opacity="0.3" stroke="none" />
        </>
      )}
      {motif === "pentacles-seven" && (
        <>
          {Array.from({ length: 7 }, (_, index) => {
            const x = 30 + (index % 4) * 13;
            const y = 70 - Math.floor(index / 4) * 18 - (index % 2) * 4;
            return (
              <g key={index}>
                <path d={`M${x} ${y + 7} C${x - 4} ${y + 16} ${x - 2} ${y + 23} ${x} ${y + 29}`} opacity="0.32" strokeWidth="0.65" />
                <CoinSeal x={x} y={y} r={5.2} opacity={0.56 + index * 0.035} filled={index === 6} />
              </g>
            );
          })}
          <path d="M24 88 C36 80 64 80 76 88" opacity="0.45" strokeWidth="0.8" />
        </>
      )}
      {motif === "pentacles-eight" && (
        <>
          {Array.from({ length: 8 }, (_, index) => (
            <CoinSeal key={index} x={32 + (index % 4) * 12} y={38 + Math.floor(index / 4) * 28} r={5.6} opacity={0.56 + index * 0.035} filled={index % 3 === 0} />
          ))}
          <path d="M28 29 H72 V75 H28 Z M28 52 H72" opacity="0.26" strokeWidth="0.7" />
          <path d="M33 84 C43 78 57 78 67 84" opacity="0.36" strokeWidth="0.75" />
        </>
      )}
      {motif === "pentacles-nine" && (
        <>
          {Array.from({ length: 9 }, (_, index) => {
            const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 9;
            return <CoinSeal key={index} x={50 + Math.cos(angle) * 24} y={55 + Math.sin(angle) * 22} r={4.8} opacity={0.55 + index * 0.035} filled={index % 2 === 0} />;
          })}
          <path d="M32 79 C41 69 59 69 68 79 M38 86 H62" opacity="0.48" strokeWidth="0.8" />
          <path d="M50 35 C44 47 44 64 50 76 C56 64 56 47 50 35z" opacity="0.22" strokeWidth="0.7" />
        </>
      )}
      {motif === "pentacles-ten" && (
        <>
          {Array.from({ length: 10 }, (_, index) => {
            const row = index < 4 ? 0 : index < 7 ? 1 : 2;
            const position = index < 4 ? index : index < 7 ? index - 4 : index - 7;
            const x = row === 0 ? 32 + position * 12 : row === 1 ? 38 + position * 12 : 44 + position * 12;
            const y = row === 0 ? 33 : row === 1 ? 55 : 77;
            return <CoinSeal key={index} x={x} y={y} r={4.8} opacity={0.54 + index * 0.035} filled={index === 9} />;
          })}
          <path d="M27 86 V38 C27 27 73 27 73 38 V86 M34 86 H66" opacity="0.34" strokeWidth="0.75" />
          <path d="M32 44 C44 36 56 36 68 44 M38 66 C45 61 55 61 62 66" opacity="0.3" strokeWidth="0.7" />
        </>
      )}
      {motif === "pentacles-page" && (
        <>
          <CoinSeal x={50} y={42} r={14} opacity={0.92} filled />
          <path d="M36 71 C43 61 57 61 64 71 M40 81 H60" opacity="0.56" strokeWidth="0.9" />
          <path d="M42 56 L37 70 M58 56 L63 70" opacity="0.42" strokeWidth="0.75" />
          <SparkGlyph x={50} y={22} scale={0.75} opacity={0.5} />
        </>
      )}
      {motif === "pentacles-knight" && (
        <>
          <CoinSeal x={40} y={56} r={11} opacity={0.82} filled />
          <path d="M24 77 C39 68 57 60 76 50 M28 86 C43 78 61 70 80 62" opacity="0.46" strokeWidth="0.9" />
          <path d="M50 56 L74 45 L68 58" opacity="0.5" strokeWidth="0.85" />
          <path d="M31 42 H65 M36 35 H58" opacity="0.3" strokeWidth="0.7" />
        </>
      )}
      {motif === "pentacles-queen" && (
        <>
          <CoinSeal x={50} y={53} r={14} opacity={0.9} filled />
          <circle cx="50" cy="53" r="27" opacity="0.32" strokeWidth="0.8" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path key={deg} d="M50 26 C47 34 47 43 50 51 C53 43 53 34 50 26z" opacity="0.34" strokeWidth="0.65" transform={`rotate(${deg} 50 53)`} />
          ))}
          <path d="M34 79 C42 68 58 68 66 79 M38 87 H62" opacity="0.56" strokeWidth="0.85" />
          <CrownGlyph x={50} y={35} scale={0.62} opacity={0.44} />
        </>
      )}
      {motif === "pentacles-king" && (
        <>
          <CoinSeal x={50} y={53} r={20} opacity={0.94} filled />
          <path d="M50 20 L76 53 L50 86 L24 53 Z" opacity="0.52" strokeWidth="0.9" />
          <path d="M31 75 L50 27 L69 75 M36 84 H64" opacity="0.48" strokeWidth="0.8" />
          <CrownGlyph x={50} y={27} scale={0.76} opacity={0.58} />
          <path d="M40 53 H60 M50 43 V63" opacity="0.3" strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

function FallbackMotif({ glyph, accent }: { glyph: string; accent: string }) {
  const motif = motifFromGlyph[glyph];

  if (motif === "overflowing-cup") return <OverflowingCup accent={accent} />;
  if (motif === "bound-flame") return <BoundFlame accent={accent} />;
  if (motif === "veiled-moon") return <VeiledMoon accent={accent} />;
  if (motif === "star-pool") return <StarPool accent={accent} />;
  if (motif === "open-path") return <PathSpark accent={accent} />;

  return (
    <g stroke={accent} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <GeometryLayer accent={accent} />
      <circle cx="50" cy="50" r="16" opacity="0.8" strokeWidth="1" />
      <path d="M50 25 V75 M25 50 H75" opacity="0.58" strokeWidth="0.85" />
      <path d="M50 31l3.2 9.5h10l-8.1 5.9l3.1 9.6l-8.2-5.8l-8.2 5.8l3.1-9.6l-8.1-5.9h10z" fill={accent} opacity="0.42" stroke="none" />
    </g>
  );
}

function ArtMotif({ motif, glyph, accent }: { motif?: TarotMotif; glyph: string; accent: string }) {
  if (motif === "open-path") return <PathSpark accent={accent} />;
  if (motif === "manifestation-beam") return <ManifestationBeam accent={accent} />;
  if (motif === "veiled-moon") return <VeiledMoon accent={accent} />;
  if (motif === "floral-bloom") return <FloralBloom accent={accent} />;
  if (motif === "throne-geometry") return <ThroneGeometry accent={accent} />;
  if (motif === "ritual-gate") return <RitualGate accent={accent} />;
  if (motif === "mirrored-union") return <MirroredUnion accent={accent} />;
  if (motif === "chariot-forces") return <ChariotForces accent={accent} />;
  if (motif === "lion-sun") return <LionSun accent={accent} />;
  if (motif === "hermit-lantern") return <HermitLantern accent={accent} />;
  if (motif === "fortune-wheel") return <FortuneWheel accent={accent} />;
  if (motif === "justice-scale") return <JusticeScale accent={accent} />;
  if (motif === "inverted-suspension") return <InvertedSuspension accent={accent} />;
  if (motif === "eclipse-threshold") return <EclipseThreshold accent={accent} />;
  if (motif === "alchemy-vessels") return <AlchemyVessels accent={accent} />;
  if (motif === "star-pool") return <StarPool accent={accent} />;
  if (motif === "bound-flame") return <BoundFlame accent={accent} />;
  if (motif === "fractured-tower") return <FracturedTower accent={accent} />;
  if (motif === "moon-tides") return <MoonTides accent={accent} />;
  if (motif === "solar-disc") return <SolarDisc accent={accent} />;
  if (motif === "awakening-signal") return <AwakeningSignal accent={accent} />;
  if (motif === "world-mandala") return <WorldMandala accent={accent} />;
  if (motif === "overflowing-cup") return <OverflowingCup accent={accent} />;
  if (motif === "solar-flame") return <SolarFlame accent={accent} />;
  if (motif?.startsWith("wands-")) return <WandsMotif motif={motif} accent={accent} />;
  if (motif?.startsWith("cups-")) return <CupsMotif motif={motif} accent={accent} />;
  if (motif?.startsWith("swords-")) return <SwordsMotif motif={motif} accent={accent} />;
  if (motif?.startsWith("pentacles-")) return <PentaclesMotif motif={motif} accent={accent} />;

  return <FallbackMotif glyph={glyph} accent={accent} />;
}

export const TarotCardArt: React.FC<TarotCardArtProps> = ({
  glyph,
  isFaceUp,
  className = "",
  name = "THE UNKNOWN",
  value = "I",
  color = "from-purple-900/40 to-black",
  cardId
}) => {
  const art = getTarotFrontArt(cardId);
  const marker = art?.marker ?? value;
  const title = art?.title ?? name;
  const accent = accentColor[art?.accent ?? "fallback"];

  if (!isFaceUp) {
    return (
      <div
        id="tarot-card-back"
        style={{ contentVisibility: "auto" }}
        className={`relative w-full h-full rounded-2xl bg-zinc-950 border-2 border-[#d4af37]/50 p-3 overflow-hidden shadow-[0_0_30px_rgba(138,43,226,0.3)] select-none ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(88,28,135,0.42)_0%,rgba(9,4,18,0.8)_48%,rgba(5,2,8,1)_100%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        <BackGeometry />
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#d4af37]/70 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#d4af37]/70 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#d4af37]/70 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#d4af37]/70 rounded-br-sm pointer-events-none" />
        <div className="relative z-10 w-full h-full border border-[#d4af37]/20 rounded-xl flex flex-col justify-between items-center">
          <div className="text-[#d4af37]/60 text-[9px] font-serif tracking-[0.3em] uppercase select-none mt-4">
            EVE ORACLE
          </div>
          <div className="text-[#d4af37]/55 text-[9px] font-serif tracking-[0.28em] uppercase select-none mb-4">
            REVELATION
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="tarot-card-front"
      style={{ contentVisibility: "auto" }}
      className={`relative w-full h-full rounded-2xl bg-zinc-950 border-[2.5px] border-[#d4af37] p-3 overflow-hidden shadow-[0_0_40px_rgba(138,43,226,0.35)] flex flex-col select-none ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${color} pointer-events-none opacity-80`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />
      <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#d4af37] pointer-events-none" />

      <div className="w-full h-full border border-[#d4af37]/30 rounded-xl p-3 flex flex-col justify-between items-center relative z-10">
        <div className="text-[#d4af37]/90 font-serif text-sm tracking-[0.25em] pt-1 uppercase">
          {marker}
        </div>

        <div className="relative w-full aspect-square flex items-center justify-center my-auto max-w-[170px]">
          <div className="absolute inset-2 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18)_0%,transparent_70%)] animate-pulse" />
          <svg className="relative z-10 w-full h-full drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]" viewBox="0 0 100 100" aria-hidden="true">
            <ArtMotif motif={art?.motif} glyph={glyph} accent={accent} />
          </svg>
        </div>

        <div className="text-center w-full pb-1 flex flex-col items-center">
          <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-2.5" />
          <h2 className="text-[#d4af37] font-serif text-base tracking-[0.16em] uppercase drop-shadow-md text-balance">
            {title}
          </h2>
          {art && (
            <p className="mt-1 text-[7px] tracking-[0.18em] uppercase text-[#d4af37]/45 font-mono">
              {art.keywords.slice(0, 3).join(" / ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
