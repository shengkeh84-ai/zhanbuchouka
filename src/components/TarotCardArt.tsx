import React from "react";
import { 
  Sun, Moon, Sparkles, Eye, Crown, Key, Heart, Shield, Infinity as InfinityIcon, 
  Hourglass, Globe, Scale, Anchor, Flame, Zap, Feather, Flower2, 
  Compass, Gem, Coins, Droplet, Skull
} from "lucide-react";

interface TarotCardArtProps {
  glyph: string;
  isFaceUp: boolean;
  className?: string;
  name?: string;
  value?: string;
  color?: string;
}

export const TarotCardArt: React.FC<TarotCardArtProps> = ({
  glyph,
  isFaceUp,
  className = "",
  name = "THE UNKNOWN",
  value = "I",
  color = "from-purple-900/40 to-black"
}) => {
  // Render the corresponding premium golden symbol/icon
  const renderGlyphSymbol = () => {
    const props = { className: "w-14 h-14 text-[#d4af37] stroke-[1.2] drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]" };
    switch (glyph) {
      case "sun":
        return <Sun {...props} />;
      case "moon":
        return <Moon {...props} />;
      case "sparkles":
        return <Sparkles {...props} />;
      case "eye":
        return <Eye {...props} />;
      case "crown":
        return <Crown {...props} />;
      case "key":
        return <Key {...props} />;
      case "heart":
        return <Heart {...props} />;
      case "shield":
        return <Shield {...props} />;
      case "infinity":
        return <InfinityIcon {...props} />;
      case "hourglass":
        return <Hourglass {...props} />;
      case "globe":
        return <Globe {...props} />;
      case "scale":
        return <Scale {...props} />;
      case "anchor":
        return <Anchor {...props} />;
      case "skull":
        return <Skull {...props} />;
      case "waves":
        return <Droplet {...props} />; // Elegant water droplets/waves
      case "flame":
        return <Flame {...props} />;
      case "lightning":
        return <Zap {...props} />;
      case "feather":
        return <Feather {...props} />;
      case "flower":
        return <Flower2 {...props} />;
      case "compass":
        return <Compass {...props} />;
      case "gem":
        return <Gem {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  if (!isFaceUp) {
    // Card Back - Luxurious mystic gold geometric card back
    return (
      <div 
        id="tarot-card-back"
        style={{ contentVisibility: "auto" }}
        className={`relative w-full h-full rounded-2xl bg-zinc-950 border-2 border-[#d4af37]/50 p-3 overflow-hidden shadow-[0_0_30px_rgba(138,43,226,0.3)] select-none ${className}`}
      >
        {/* Subtle texture aura */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(138,43,226,0.35)_0%,transparent_75%] pointer-events-none" />
        
        {/* Stars particles layer */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        {/* Ornate gold corner accents */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#d4af37]/70 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#d4af37]/70 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#d4af37]/70 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#d4af37]/70 rounded-br-sm pointer-events-none" />
        
        {/* Ornate thin inner border line */}
        <div className="w-full h-full border border-[#d4af37]/20 rounded-xl p-2 flex flex-col justify-between items-center relative">
          <div className="absolute inset-0 border border-dashed border-[#d4af37]/10 rounded-lg pointer-events-none m-1" />
          
          {/* Top celestial accent */}
          <div className="text-[#d4af37]/60 text-[9px] font-serif tracking-[0.3em] uppercase select-none mt-2">
            ☾ EVEORACLE ☽
          </div>

          {/* Central Sacred Geometry Mandala */}
          <div className="relative w-36 h-36 flex items-center justify-center my-auto">
            {/* outer glowing halo */}
            <div className="absolute inset-0 rounded-full border border-[#d4af37]/20 animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-dashed border-[#d4af37]/30 animate-[spin_25s_linear_infinite]" />
            
            {/* 45-deg square lines */}
            <div className="absolute inset-4 border border-[#d4af37]/10 rotate-45" />
            <div className="absolute inset-4 border border-[#d4af37]/10 -rotate-45" />

            {/* Inner moons circle */}
            <div className="absolute w-20 h-20 rounded-full border border-[#d4af37]/35 flex items-center justify-center bg-zinc-950/40">
              <Moon className="w-9 h-9 text-[#d4af37]/90 stroke-[1] drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            </div>

            {/* Cross lights overlay */}
            <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/35 to-transparent" />
            <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/35 to-transparent" />
          </div>

          {/* Bottom celestial accent */}
          <div className="text-[#d4af37]/60 text-[9px] font-serif tracking-[0.3em] uppercase select-none mb-2">
            ☾ REVELATION ☽
          </div>
        </div>
      </div>
    );
  }

  // Card Front - Exquisite high-end custom celestial card face
  return (
    <div 
      id="tarot-card-front"
      style={{ contentVisibility: "auto" }}
      className={`relative w-full h-full rounded-2xl bg-zinc-950 border-[2.5px] border-[#d4af37] p-3 overflow-hidden shadow-[0_0_40px_rgba(138,43,226,0.35)] flex flex-col select-none ${className}`}
    >
      {/* Dynamic aura coloring based on card's theme */}
      <div className={`absolute inset-0 bg-gradient-to-b ${color} pointer-events-none opacity-80`} />
      
      {/* Background stardust */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />

      {/* Ornate gold corners */}
      <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#d4af37] pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#d4af37] pointer-events-none" />

      {/* Inner frame */}
      <div className="w-full h-full border border-[#d4af37]/30 rounded-xl p-3 flex flex-col justify-between items-center relative z-10">
        
        {/* Card Number / Value */}
        <div className="text-[#d4af37]/90 font-serif text-sm tracking-[0.25em] pt-1">
          {value}
        </div>

        {/* Dynamic Sacred Mandala Art Centerpiece */}
        <div className="relative w-full aspect-square flex items-center justify-center my-auto max-w-[170px]">
          {/* Pulsing backlight */}
          <div className="absolute inset-2 bg-radial-[circle_at_center,rgba(212,175,55,0.18)_0%,transparent_70%] animate-pulse" />
          
          {/* Ornate Gold circular framing */}
          <div className="absolute inset-0 rounded-full border border-[#d4af37]/25" />
          <div className="absolute inset-3 rounded-full border border-dashed border-[#d4af37]/30" />
          <div className="absolute inset-6 rounded-full border border-[#d4af37]/45" />

          {/* Golden diamonds alignment */}
          <svg className="absolute w-[124%] h-[124%] text-[#d4af37]/15 pointer-events-none" viewBox="0 0 100 100">
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.3" />
            {/* Elegant outer rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="50"
                y1="50"
                x2="50"
                y2="5"
                stroke="currentColor"
                strokeWidth="0.4"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
          </svg>

          {/* Central Golden Symbolic Glyph */}
          <div className="relative z-10 p-4 rounded-full bg-zinc-950/70 border border-[#d4af37]/25 shadow-inner">
            {renderGlyphSymbol()}
          </div>
        </div>

        {/* Card Title Header */}
        <div className="text-center w-full pb-1 flex flex-col items-center">
          <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-2.5" />
          <h2 className="text-[#d4af37] font-serif text-base tracking-[0.16em] uppercase drop-shadow-md text-balance">
            {name}
          </h2>
        </div>
      </div>
    </div>
  );
};
